---
title: "Sensor fusion on an STM32, shown live in the browser"
summary: "A small board works out its own tilt 100 times a second and moves a 3D model in the browser, with an Arduino Uno standing in for the USB adapter I didn't have."
date: 2026-11-11
tags: ["Embedded"]
hook: "Tilt a board, move a model"
pictureAlt: "Tall grass leaning in the wind in front of misty hills at dusk"
figure: tilt
---

An STM32 Blue Pill reads a motion sensor 100 times a second, works out how it is tilted and sends the angles over USB. A web page reads the port and moves a 3D model, so when you tilt the board in your hand, the aircraft on the screen tilts with it.

I built the first version in one evening in May 2026, with parts from a local shop. In November I rewrote the firmware, and that second version is the one I'm describing here. If you don't have the board, the [live page](https://jeyavardhan-l.github.io/STM32-Flight_Telemetry/?demo) plays a simulated flight.

<figure class="fg">
<svg viewBox="0 0 400 322" role="img" aria-label="The sensor sends readings to the Blue Pill, which sends angles as text to the Uno USB chip, which passes them over USB to a web page">
<g class="fg-box"><rect x="60" y="4" width="280" height="50"/><rect x="60" y="92" width="280" height="50"/><rect x="60" y="180" width="280" height="50"/><rect x="60" y="268" width="280" height="50"/></g>
<g text-anchor="middle" class="fg-h"><text x="200" y="25">MPU6050 sensor</text><text x="200" y="113">STM32 Blue Pill</text><text x="200" y="201">Arduino Uno's USB chip</text><text x="200" y="289">Web page</text></g>
<g text-anchor="middle" class="fg-m"><text x="200" y="44">accelerometer and gyroscope</text><text x="200" y="132">filters 100 times a second</text><text x="200" y="220">ATmega16U2</text><text x="200" y="308">moves the 3D model</text></g>
<path class="fg-ln" d="M200 54V86M200 142V174M200 230V262"/>
<path class="fg-dot" d="M195 84l5 8 5-8zM195 172l5 8 5-8zM195 260l5 8 5-8z"/>
<g class="fg-m"><text x="212" y="76">I²C, 400 kHz</text><text x="212" y="164">12.48,-3.07,0.00</text><text x="212" y="252">USB</text></g>
</svg>
<figcaption>The path of one reading.</figcaption>
</figure>

## Reading the sensor

The sensor is an [MPU6050](https://invensense.tdk.com/products/motion-tracking/6-axis/mpu-6050/), with a three-axis accelerometer and a three-axis gyroscope. I talk to it over I²C at 400 kHz.

```cpp
mpu.setAccelerometerRange(MPU6050_RANGE_8_G);
mpu.setGyroRange(MPU6050_RANGE_500_DEG);
mpu.setFilterBandwidth(MPU6050_BAND_44_HZ);  // the sensor's own low-pass filter
```

This isn't bare-metal code. I used the [Arduino core for STM32](https://github.com/stm32duino/Arduino_Core_STM32) and [Adafruit's library](https://github.com/adafruit/Adafruit_MPU6050) for the sensor. Moving it to ST's own tools is still on my list.

## Two sensors that are each half right

The accelerometer feels gravity. When the board is still, that tells me which way is down, and pitch and roll follow from it:

```text
pitch = atan2(ay, az)
roll  = atan2(-ax, sqrt(ay² + az²))
```

It is also noisy, and sliding the board sideways fools it.

The gyroscope measures how fast the board is turning. Adding up its readings gives me a smooth angle that reacts quickly, but every small error gets added up too, so the angle slowly drifts.

So I use both, through a complementary filter. On every reading it takes 98% from the gyroscope and 2% from the accelerometer. The movement comes from the gyroscope, and the accelerometer keeps pulling the angle back to the truth.

```cpp
static float fuse(float angle, float rateDps, float accAngle, float dt) {
  const float predicted = angle + rateDps * dt;
  return wrap180(predicted + (1.0f - ALPHA) * wrap180(accAngle - predicted));
}
```

`ALPHA` is 0.98. The inner `wrap180` is there for when the board is upside down, where the angle jumps from 180° to -180°. Without it, the correction would pull the angle the long way round.

## Timing and calibration

Adding up gyroscope readings only works if I know how much time passed between them. My first version used `delay(10)` and `millis()`, which counts whole milliseconds. On a 10 ms loop that is an error of up to about 10% in every step. Now the loop runs on a fixed 10 ms tick and I measure it with `micros()`.

At start-up the board also averages 500 gyroscope readings, which takes about two seconds while you hold it still. That average is the sensor's constant error, and I subtract it from every reading afterwards. This fixed more of the drift than any tuning did.

Yaw still drifts slowly. Gravity says nothing about which way the board is facing, and this sensor has no compass. I ignore turning slower than half a degree per second, so a board at rest doesn't creep.

## The adapter I didn't have

The ST-Link that programs the STM32 doesn't carry its serial output, so I needed a USB-to-serial adapter. I didn't have one. I did have an Arduino Uno.

Every Uno has a second chip, an ATmega16U2, whose only job is USB. Wire the Uno's RESET pin to ground and its main processor stays asleep and lets go of the serial pins, which leaves the second chip free to work for another board.

| Blue Pill | Arduino Uno |
| --- | --- |
| PA9 (TX) | D1 (TX) |
| PA10 (RX) | D0 (RX) |
| GND | GND |

TX to TX looks wrong, and here it is right. The label on D1 is written for the main processor, which is asleep. For the USB chip, D1 is the pin it listens on.

## From the USB port to the screen

Each reading goes out as one line of text with pitch, roll and yaw in degrees:

```text
12.48,-3.07,0.00
```

Chrome and Edge can open a serial port from a web page through the [Web Serial API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Serial_API), so there is nothing to install and no server in between. Not every browser supports it.

```javascript
const port = await navigator.serial.requestPort();
await port.open({ baudRate: 115200 });
```

The data arrives in pieces that can end halfway through a line, so the page keeps the unfinished part and waits for the rest:

```javascript
buffer += decoder.decode(value, { stream: true });
const lines = buffer.split("\n");
buffer = lines.pop();  // keep the partial last line for the next chunk
```

I also check each line before using it. In JavaScript `Number("")` is 0, so a line that got cut off could otherwise snap the model back to level.

After that, Three.js needs one line. The model applies yaw first, then pitch, then roll.

```javascript
model.rotation.set(pitch * DEG, yaw * DEG, -roll * DEG);
```

## What I got wrong the first time

In November I read my repository again the way a stranger would. My write-up described a filter that the firmware never had. The code took pitch and roll from the accelerometer alone, and yaw from the raw gyroscope.

The filter, the calibration and the timing above are all in version 2. The [development log](https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry/blob/main/Report.md) now says what each version really did, and I kept the first version under its own tag.

Some limits are left. Close to 90° of pitch the angles stop making sense, which a filter based on quaternions would fix. A long, steady push also confuses the accelerometer, because the filter assumes gravity is the only force on the board.

The firmware, the wiring diagram and the web page are on [GitHub](https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry).

---

[← back to the blog](/blog/)
