---
title: "Sensor fusion on an STM32, shown live in the browser"
summary: "A small board works out its own tilt 100 times a second and moves a 3D model in the browser, with an Arduino Uno standing in for the USB adapter I didn't have."
date: 2026-11-11
tags: ["Embedded"]
hook: "Tilt a board, move a model"
pictureAlt: "Tall grass leaning in the wind in front of misty hills at dusk"
figure: tilt
---

An STM32 Blue Pill reads a motion sensor 100 times a second, works out how it is tilted, and sends the angles over USB. A web page reads the port and moves a 3D model, so the aircraft on the screen tilts with the board in your hand.

I built the first version in one evening in May 2026, with parts from a local shop. In November I rewrote the firmware, and that second version is the one described here. If you don't have the board, the [live page](https://jeyavardhan-l.github.io/STM32-Flight_Telemetry/?demo) plays a simulated flight.

## Reading the sensor

The sensor is an MPU6050, which holds a three-axis accelerometer and a three-axis gyroscope. It talks to the board over I²C at 400 kHz.

```cpp
mpu.setAccelerometerRange(MPU6050_RANGE_8_G);
mpu.setGyroRange(MPU6050_RANGE_500_DEG);
mpu.setFilterBandwidth(MPU6050_BAND_44_HZ);  // the sensor's own low-pass filter
```

This is not bare-metal code. It uses the Arduino core for STM32 and Adafruit's library for the sensor. Moving it to ST's own tools is still on my list.

## Two sensors that are each half right

The accelerometer feels gravity. When the board is still, that tells you which way is down, and pitch and roll follow from it:

```text
pitch = atan2(ay, az)
roll  = atan2(-ax, sqrt(ay² + az²))
```

It is also noisy, and sliding the board sideways fools it.

The gyroscope measures how fast the board is turning. Adding up its readings gives a smooth angle that reacts quickly, but every small error is added up too, so the angle slowly drifts.

A complementary filter uses both. On every reading it takes 98% from the gyroscope and 2% from the accelerometer. The movement comes from the gyroscope, and the accelerometer keeps pulling the angle back to the truth.

```cpp
static float fuse(float angle, float rateDps, float accAngle, float dt) {
  const float predicted = angle + rateDps * dt;
  return wrap180(predicted + (1.0f - ALPHA) * wrap180(accAngle - predicted));
}
```

`ALPHA` is 0.98. The inner `wrap180` is for when the board is upside down, where the angle jumps from 180° to -180°. Without it, the correction would pull the angle the long way round.

## Timing and calibration

Adding up gyroscope readings only works if you know how much time passed between them. My first version used `delay(10)` and `millis()`, which counts whole milliseconds. On a 10 ms loop that is an error of up to about 10% in every step. The new version runs on a fixed 10 ms tick and measures it with `micros()`.

At start-up the board also averages 500 gyroscope readings, which takes about two seconds while you keep it still. That average is the sensor's constant error, and it is subtracted from every reading afterwards. This fixed more of the drift than any tuning did.

Yaw still drifts slowly. Gravity says nothing about which way the board is facing, and this sensor has no compass. Turning slower than half a degree per second is ignored, so a board at rest doesn't creep.

## The adapter I didn't have

The ST-Link that programs the STM32 doesn't carry its serial output, so I needed a USB-to-serial adapter. I didn't have one, but I did have an Arduino Uno.

Every Uno has a second chip, an ATmega16U2, whose only job is USB. If you wire the Uno's RESET pin to ground, its main processor stays asleep and lets go of the serial pins. The second chip is then free to work for another board.

| Blue Pill | Arduino Uno |
| --- | --- |
| PA9 (TX) | D1 (TX) |
| PA10 (RX) | D0 (RX) |
| GND | GND |

TX to TX looks wrong, and here it is right. The label on D1 is written for the main processor, which is asleep. For the USB chip, D1 is the pin it listens on.

## From the USB port to the screen

Each reading travels as one line of text with pitch, roll and yaw in degrees:

```text
12.48,-3.07,0.00
```

Chrome and Edge can open a serial port from a web page through the Web Serial API. There is nothing to install and no server in between, but not every browser supports it.

```javascript
const port = await navigator.serial.requestPort();
await port.open({ baudRate: 115200 });
```

The data arrives in pieces that can end in the middle of a line, so the page keeps the unfinished part and waits for the rest:

```javascript
buffer += decoder.decode(value, { stream: true });
const lines = buffer.split("\n");
buffer = lines.pop();  // keep the partial last line for the next chunk
```

Each line is also checked before it is used. In JavaScript `Number("")` is 0, so a line that got cut off could otherwise snap the model back to level.

After that, Three.js needs one line. The model applies yaw first, then pitch, then roll.

```javascript
model.rotation.set(pitch * DEG, yaw * DEG, -roll * DEG);
```

## What I got wrong the first time

In November I read the repository again the way a stranger would. My write-up described a filter that the firmware never had. The code took pitch and roll from the accelerometer alone, and yaw from the raw gyroscope.

The filter, the calibration and the timing described above are all in version 2. The [development log](https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry/blob/main/Report.md) now says what each version really did, and the first version is kept under its own tag.

There are limits left. Close to 90° of pitch the angles stop making sense, which a filter based on quaternions would fix. A long, steady push also confuses the accelerometer, because the filter assumes the only force on the board is gravity.

The firmware, the wiring diagram and the web page are on [GitHub](https://github.com/JeyaVardhan-L/STM32-Flight_Telemetry).

---

[← back to the blog](/blog/)
