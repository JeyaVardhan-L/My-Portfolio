// Clips on the home page: they load and play only while on screen, and never
// by themselves when the reader asked for less motion.

const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.querySelectorAll<HTMLElement>('[data-clip]').forEach((box) => {
  const video = box.querySelector('video');
  const btn = box.querySelector<HTMLButtonElement>('[data-clip-btn]');
  if (!video) return;
  let wanted = !still;
  let visible = false;

  const label = () => btn && (btn.textContent = video.paused ? 'Play' : 'Pause');
  const apply = () => {
    if (visible && wanted) video.play().catch(() => {});
    else video.pause();
  };

  btn?.addEventListener('click', () => {
    wanted = video.paused;
    apply();
  });
  video.addEventListener('play', label);
  video.addEventListener('pause', label);
  label();

  new IntersectionObserver(
    ([e]) => {
      visible = e.isIntersecting;
      apply();
    },
    { threshold: 0.35 },
  ).observe(box);
});
