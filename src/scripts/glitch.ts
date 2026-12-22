import gsap from 'gsap';

// Short bursts: tinted slices of the portrait slip sideways, then snap back.
export function createGlitch(frame: HTMLElement) {
  const photo = frame.querySelector('img')!;
  const layers = ['amber', 'green'].map((tint) => {
    const layer = document.createElement('div');
    layer.className = `slice ${tint}`;
    layer.setAttribute('aria-hidden', 'true');
    const copy = photo.cloneNode() as HTMLImageElement;
    copy.alt = '';
    layer.append(copy);
    frame.append(layer);
    return layer;
  });

  const burst = gsap.timeline({ paused: true });
  for (let step = 0; step < 6; step++) {
    layers.forEach((layer, i) =>
      burst.set(
        layer,
        {
          autoAlpha: 0.85,
          x: () => (i ? 1 : -1) * gsap.utils.random(5, 14),
          clipPath: () => {
            const top = gsap.utils.random(0, 94);
            return `inset(${top}% 0 ${100 - top - gsap.utils.random(2, 6)}% 0)`;
          },
        },
        step * 0.07,
      ),
    );
    burst.set(photo, { x: () => gsap.utils.random(-3, 3) }, step * 0.07);
  }
  burst.set(layers, { autoAlpha: 0 }, 0.42).set(photo, { x: 0 }, 0.42);

  const play = () => {
    if (!burst.isActive()) burst.invalidate().restart();
  };
  const loop = gsap.delayedCall(6, () => {
    play();
    loop.restart(true);
  });
  loop.pause();
  frame.addEventListener('pointerenter', play);

  return {
    play,
    start() {
      play();
      loop.restart(true);
    },
    destroy() {
      frame.removeEventListener('pointerenter', play);
      loop.kill();
      burst.kill();
      gsap.set(photo, { x: 0 });
      layers.forEach((layer) => layer.remove());
    },
  };
}
