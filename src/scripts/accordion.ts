import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Eases each job open and shut. Done in script because CSS cannot yet do this in every browser. */
export function createAccordion() {
  const listeners = new AbortController();
  document.querySelectorAll('details').forEach((d) => {
    const summary = d.querySelector('summary')!;
    const body = d.querySelector('.roles')!;
    summary.addEventListener('click', (event) => {
      event.preventDefault();
      const opening = !d.open || d.classList.contains('closing');
      const from = d.offsetHeight;
      gsap.killTweensOf([d, body]);
      gsap.set(d, { clearProps: 'height' });
      d.open = true;
      d.classList.toggle('closing', !opening);
      const to = opening ? d.offsetHeight : summary.offsetHeight;
      gsap.fromTo(d, { height: from, overflow: 'clip' }, {
        height: to,
        duration: 0.45,
        ease: 'power3.inOut',
        onComplete: () => {
          d.open = opening;
          d.classList.remove('closing');
          gsap.set([d, body], { clearProps: 'all' });
          ScrollTrigger.refresh();
        },
      });
      gsap.fromTo(body, opening ? { autoAlpha: 0, y: -12 } : {}, { autoAlpha: opening ? 1 : 0, y: opening ? 0 : -12, duration: 0.4, delay: opening ? 0.1 : 0 });
    }, { signal: listeners.signal });
  });
  return () => listeners.abort();
}
