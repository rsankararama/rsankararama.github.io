import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const header = document.querySelector<HTMLElement>('header')!;
const me = header.querySelector<HTMLElement>('.me')!;
const label = header.querySelector<HTMLElement>('.where span')!;
const brand = header.querySelector<HTMLElement>('.brand')!;
const bigName = document.querySelector<HTMLElement>('.hero .line')!;
// Until the name is (nearly) home, phones keep the bar to one row. See Nav.astro.
const oneRow = (on: boolean) => header.toggleAttribute('data-unnamed', on);
const fontSize = (el: Element) => parseFloat(getComputedStyle(el).fontSize);
// Scroll distance at which the big name reaches the middle of the bar.
const distance = () => {
  const box = bigName.getBoundingClientRect();
  return box.top + scrollY + box.height / 2 - brand.offsetTop - brand.offsetHeight / 2;
};

/** The hero's "Rahul Ram" shrinks into the bar as it scrolls up to it. */
export function flyName() {
  const swap = (progress: number) => {
    const flying = progress > 0;
    gsap.set(me, { autoAlpha: flying ? 1 : 0 });
    oneRow(progress < 0.9);
    gsap.set(bigName, { opacity: flying ? 0 : 1 });
  };
  swap(0);
  gsap.fromTo(
    me,
    { y: distance, scale: () => fontSize(bigName) / fontSize(me), letterSpacing: '-0.05em' },
    {
      y: 0,
      scale: 1,
      letterSpacing: '-0.02em',
      ease: 'none',
      scrollTrigger: {
        start: 0,
        end: distance,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => swap(self.progress),
        onRefresh: (self) => swap(self.progress),
      },
    },
  );
  return () => {
    gsap.set([me, bigName], { clearProps: 'all' });
    oneRow(false);
  };
}

/** Without motion, the name simply appears once the big one is gone. */
export function showName() {
  gsap.set(me, { autoAlpha: 0 });
  oneRow(true);
  ScrollTrigger.create({ start: distance, end: () => ScrollTrigger.maxScroll(window) + 1, onToggle: (self) => {
    gsap.set(me, { autoAlpha: self.isActive ? 1 : 0 });
    oneRow(!self.isActive);
  } });
}

/** Names the last section to have crossed the upper part of the screen. */
export function trackSection(animate: boolean) {
  const starts = gsap.utils
    .toArray<HTMLElement>('[data-section]')
    .map((trigger) => ScrollTrigger.create({ trigger, start: 'top 40%' }));
  let current = '';
  let change: gsap.core.Timeline | undefined;

  function update() {
    // The last section can be too short to reach the line, so the page end counts too.
    const atEnd = scrollY >= ScrollTrigger.maxScroll(window) - 2;
    const reached = (atEnd ? starts.at(-1) : starts.findLast((t) => t.start <= scrollY))?.trigger as HTMLElement | undefined;
    const next = reached?.dataset.section ?? '';
    if (next === current) return;
    current = next;
    const write = () => {
      label.textContent = next;
      header.toggleAttribute('data-in-section', next !== '');
    };
    change?.kill();
    if (!animate) return write();
    change = gsap
      .timeline()
      .to(label, { yPercent: -110, duration: 0.16, ease: 'power2.in' })
      .call(write)
      .fromTo(label, { yPercent: 110 }, { yPercent: 0, duration: 0.28, ease: 'power3.out' });
  }
  ScrollTrigger.create({ start: 0, end: () => ScrollTrigger.maxScroll(window) + 1, onUpdate: update, onRefresh: update });
}
