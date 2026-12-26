// Ambient sound, off until the reader turns it on in the header: the water wheel
// on the projects pages, rain everywhere else. The choice is kept from page to
// page. Each loop is faded into the next, so there is no click at the join.
import rain from '../assets/footer/blog.m4a?url';
import wheel from '../assets/footer/projects.m4a?url';

const button = document.querySelector<HTMLButtonElement>('[data-sound-switch]');
const track = location.pathname.includes('/projects') ? wheel : rain;
const FADE = 1.5;

let context: AudioContext | undefined;
let master: GainNode;
let loading: Promise<void> | undefined;
let on = false;
try {
  on = localStorage.getItem('sound') === 'on';
} catch {}

const curve = (from: number, to: number) =>
  Float32Array.from({ length: 64 }, (_, i) => Math.sin(((from + ((to - from) * i) / 63) * Math.PI) / 2));

async function load() {
  const audio = context!;
  const buffer = await audio.decodeAudioData(await (await fetch(track)).arrayBuffer());
  const length = buffer.duration;
  let next = audio.currentTime + 0.05;
  const queue = () => {
    // one loop ahead is enough; the clock stands still while sound is off
    while (next < audio.currentTime + length) {
      const source = audio.createBufferSource();
      const gain = audio.createGain();
      source.buffer = buffer;
      gain.gain.setValueAtTime(0, next);
      gain.gain.setValueCurveAtTime(curve(0, 1), next, FADE);
      gain.gain.setValueCurveAtTime(curve(1, 0), next + length - FADE, FADE - 0.01);
      source.connect(gain).connect(master);
      source.start(next);
      next += length - FADE;
    }
  };
  queue();
  setInterval(queue, 1000);
}

async function start() {
  if (!context) {
    context = new AudioContext();
    master = context.createGain();
    master.gain.value = 0;
    master.connect(context.destination);
  }
  loading ??= load().catch(() => {
    loading = undefined;
  });
  await context.resume();
  await loading;
  if (!on) return;
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(0.9, context.currentTime, 0.2);
}

function stop() {
  if (!context) return;
  master.gain.cancelScheduledValues(context.currentTime);
  master.gain.setTargetAtTime(0, context.currentTime, 0.08);
  setTimeout(() => !on && context?.suspend(), 400);
}

const show = () => button?.setAttribute('aria-pressed', String(on));

/** a browser may hold sound back until the reader touches the new page */
const wake = () => {
  if (on) start();
};

if (button) {
  show();
  button.addEventListener('click', () => {
    on = !on;
    try {
      localStorage.setItem('sound', on ? 'on' : 'off');
    } catch {}
    show();
    if (on) start();
    else stop();
  });
  if (on) {
    start();
    for (const event of ['pointerdown', 'keydown']) addEventListener(event, wake, { once: true });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) context?.suspend();
    else if (on) context?.resume();
  });
}
