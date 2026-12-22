import gsap from 'gsap';

// Shape of the "o" in Schibsted Grotesk 650, in em from the letter's box.
const O = { x: 0.305, y: 0.5935, outer: [0.273, 0.281], inner: [0.1265, 0.177] };

// "Hello" springs up, then the hole of the "o" opens onto the page and rushes
// past the viewer. The ring is drawn with gradients so it stays sharp at any size.
export function playWelcome(onArrive: () => void, onDone: () => void) {
  const panel = document.querySelector<HTMLElement>('.welcome')!;
  const greeting = panel.querySelector<HTMLElement>('.greeting')!;
  const letters = gsap.utils.toArray<HTMLElement>('.welcome .letter');
  const o = letters.at(-1)!;
  const css = getComputedStyle(document.documentElement);
  const deep = css.getPropertyValue('--deep');
  const peach = css.getPropertyValue('--peach');
  const view = { open: 0, zoom: 0 };
  let em = 0, cx = 0, cy = 0, reach = 1;

  function measure() {
    em = parseFloat(getComputedStyle(o).fontSize);
    const box = o.getBoundingClientRect();
    cx = box.left + O.x * em;
    cy = box.top + O.y * em;
    // Scale at which the hole covers the farthest corner of the screen.
    reach = 1.05 * Math.hypot(Math.max(cx, innerWidth - cx) / (O.inner[0] * em), Math.max(cy, innerHeight - cy) / (O.inner[1] * em));
    const at = greeting.getBoundingClientRect();
    gsap.set(greeting, { transformOrigin: `${cx - at.left}px ${cy - at.top}px` });
    gsap.set(o, { autoAlpha: 0 });
    panel.style.backgroundColor = 'transparent';
    draw();
  }

  function draw() {
    const scale = reach ** view.zoom;
    const ellipse = ([rx, ry]: number[]) => `radial-gradient(${rx * em * scale}px ${ry * em * scale}px at ${cx}px ${cy}px`;
    const hole = view.open * 100;
    panel.style.backgroundImage = [
      `${ellipse(O.inner)}, transparent ${hole}%, ${deep} ${hole}%, ${deep} 99.5%, transparent 100%)`,
      `${ellipse(O.outer)}, transparent 99.5%, ${deep} 100%)`,
      `${ellipse(O.inner)}, transparent 99.5%, ${peach} 100%)`,
    ].join();
    gsap.set(greeting, { scale });
  }

  gsap.set(greeting, { visibility: 'visible' });
  return gsap
    .timeline({ onComplete: onDone })
    .from(letters, {
      y: () => innerHeight * 0.35,
      rotation: () => gsap.utils.random(-30, 30),
      autoAlpha: 0,
      duration: 0.6,
      ease: 'back.out(1.8)',
      stagger: 0.06,
    })
    .from('.welcome p', { y: 16, autoAlpha: 0, duration: 0.35, ease: 'power3.out' }, 0.5)
    .to('.welcome .lattice, .welcome p', { autoAlpha: 0, duration: 0.2 }, 1.3)
    .call(measure, undefined, 1.35)
    .to(view, { open: 1, duration: 0.25, ease: 'power2.out', onUpdate: draw }, 1.36)
    .to(view, { zoom: 1, duration: 0.85, ease: 'power1.in', onUpdate: draw }, 1.55)
    .to(letters.slice(0, -1), { autoAlpha: 0, duration: 0.3 }, 1.7)
    .call(onArrive, undefined, 2);
}
