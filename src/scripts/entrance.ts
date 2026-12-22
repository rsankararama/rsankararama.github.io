import gsap from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

// Plays as the visitor comes through the "o". The portrait is already in place.
export function createEntrance(glitch: { start(): void }) {
  const name = SplitText.create('.hero .line', { type: 'words,chars', aria: 'hidden' });

  const timeline = gsap
    .timeline({ paused: true })
    .from(name.chars, { yPercent: 70, rotation: 12, autoAlpha: 0, duration: 0.55, ease: 'back.out(1.7)', stagger: 0.018 }, 0)
    .call(glitch.start, undefined, 0.3)
    .from('.hero .role', { clipPath: 'inset(0 100% 0 0)', duration: 0.5, ease: 'power3.inOut' }, 0.3)
    .from('[data-hero]', { y: 20, autoAlpha: 0, duration: 0.45, stagger: 0.06, ease: 'power3.out' }, 0.4);

  return { timeline, revert: () => name.revert() };
}
