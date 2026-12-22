import { ScrollTrigger } from 'gsap/ScrollTrigger';

const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const items = document.querySelectorAll<HTMLElement>('[data-category]');

buttons.forEach((button) =>
  button.addEventListener('click', () => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    const wanted = button.dataset.filter;
    items.forEach((item) => (item.hidden = Boolean(wanted) && item.dataset.category !== wanted));
    ScrollTrigger.refresh();
  }),
);
