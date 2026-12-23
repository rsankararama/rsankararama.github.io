import { createAccordion } from './accordion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import Lenis from 'lenis';
import { createEntrance } from './entrance';
import { createGlitch } from './glitch';
import { flyName, showName, trackSection } from './nav';
import { createRecords } from './records';
import { playWelcome } from './welcome';

gsap.registerPlugin(ScrollTrigger, SplitText);

const field = document.querySelector<HTMLElement>('[data-field]')!;
const records = createRecords(
  document.querySelector<HTMLCanvasElement>('.records')!,
  field,
  document.querySelector<HTMLElement>('.hero')!,
);

// Opening a role changes the page height, so trigger positions must be remeasured.
document.querySelectorAll('details').forEach((d) => d.addEventListener('toggle', () => ScrollTrigger.refresh()));

const mm = gsap.matchMedia();

mm.add('(prefers-reduced-motion: reduce)', () => {
  const render = () => {
    records.resize();
    records.draw(1, 0);
  };
  render();
  showName();
  trackSection(false);
  const observer = new ResizeObserver(render);
  observer.observe(document.querySelector('.intro')!);
  return () => observer.disconnect();
});

mm.add('(prefers-reduced-motion: no-preference)', () => {
  const lenis = new Lenis({ anchors: true });
  lenis.on('scroll', ScrollTrigger.update);
  const raf = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  const removeAccordion = createAccordion();
  const root = document.documentElement;
  const portrait = document.querySelector<HTMLElement>('.portrait')!;
  const glitch = createGlitch(portrait);
  const { timeline: entrance, revert } = createEntrance(glitch);

  if (root.classList.contains('welcoming')) {
    lenis.stop();
    const welcome = playWelcome(() => entrance.play(), () => {
      root.classList.remove('welcoming');
      lenis.start();
    });
    const skip = () => {
      welcome.timeScale(5);
      entrance.timeScale(3);
    };
    addEventListener('pointerdown', skip, { once: true });
    addEventListener('keydown', skip, { once: true });
  } else {
    entrance.progress(1);
  }

  const settle = { progress: 0 };
  gsap.to(settle, {
    progress: 1,
    ease: 'none',
    scrollTrigger: { trigger: '.hero', start: 'top top', endTrigger: field, end: 'center 60%', scrub: 0.6 },
  });
  const drawRecords = (time: number) => {
    if (visible.isActive) records.draw(settle.progress, time);
  };
  const visible = ScrollTrigger.create({ trigger: '.intro', start: 'top bottom', end: 'bottom top' });
  const observer = new ResizeObserver(() => records.resize());
  observer.observe(document.querySelector('.intro')!);
  gsap.ticker.add(drawRecords);

  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) =>
    gsap.from(el, { y: 32, autoAlpha: 0, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%' } }),
  );

  gsap.from('.rail', {
    scaleY: 0,
    ease: 'none',
    scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true },
  });

  gsap.utils.toArray<HTMLElement>('#projects article').forEach((card) => {
    const chart = { trigger: card, start: 'top 65%' };
    const bars = card.querySelectorAll('.bar');
    const dots = card.querySelectorAll('.dots i');
    if (bars.length) gsap.from(bars, { scaleX: 0, duration: 1.1, ease: 'power3.out', stagger: 0.1, scrollTrigger: chart });
    if (dots.length) gsap.from(dots, { scale: 0, duration: 0.4, ease: 'power2.out', stagger: { amount: 0.8 }, scrollTrigger: chart });
  });

  // Closing section: the panel opens like a card, then its words come into focus.
  gsap.fromTo(
    '#contact',
    { clipPath: 'inset(6% 3% 0% 3% round 40px)' },
    { clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none', scrollTrigger: { trigger: '#contact', start: 'top bottom', end: 'bottom bottom', scrub: true } },
  );
  const closing = SplitText.create('#contact h2', { type: 'words' });
  gsap
    .timeline({
      scrollTrigger: { trigger: '#contact', start: 'clamp(top 50%)' },
      defaults: { filter: 'blur(14px)', autoAlpha: 0, duration: 0.9, ease: 'power2.out', clearProps: 'filter' },
    })
    .from(closing.words, { stagger: 0.12 }, 0)
    .from('#contact .invite', {}, 0.45)
    .from('#contact .email', {}, 0.65)
    .from('#contact li', { stagger: 0.08 }, 0.8);

  const landName = flyName();
  trackSection(true);

  return () => {
    landName();
    removeAccordion();
    gsap.ticker.remove(raf);
    gsap.ticker.remove(drawRecords);
    observer.disconnect();
    glitch.destroy();
    revert();
    lenis.destroy();
  };
});

// Desktop: each card recedes as the next one slides over it.
mm.add('(prefers-reduced-motion: no-preference) and (min-width: 56.01rem) and (min-height: 44rem)', () => {
  const cards = gsap.utils.toArray<HTMLElement>('#projects article');
  cards.slice(0, -1).forEach((card, i) =>
    gsap.to(card, {
      scale: 0.94,
      ease: 'none',
      scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 88px', scrub: true },
    }),
  );
});
