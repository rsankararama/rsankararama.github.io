// 400 dots: scattered over the hero, settling into a grid inside [data-field].
const COUNT = 400;
const smooth = (t: number) => t * t * (3 - 2 * t);

export function createRecords(canvas: HTMLCanvasElement, field: HTMLElement, hero: HTMLElement) {
  const ctx = canvas.getContext('2d')!;
  const dots = Array.from({ length: COUNT }, (_, i) => ({
    i,
    u: Math.random(),
    v: Math.random(),
    phase: Math.random() * Math.PI * 2,
    delay: Math.random() * 0.4,
    amber: Math.random() < 0.18,
  }));
  let width = 0, height = 0, heroHeight = 0, left = 0, top = 0, cell = 0, cols = 40;

  function resize() {
    const box = canvas.getBoundingClientRect();
    const target = field.getBoundingClientRect();
    const dpr = Math.min(devicePixelRatio, 1.5);
    width = box.width;
    height = box.height;
    heroHeight = hero.offsetHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = target.width > target.height * 2 ? 40 : 20;
    cell = target.width / cols;
    left = target.left - box.left;
    top = target.top - box.top;
  }

  // progress 0 = scattered, 1 = structured
  function draw(progress: number, time: number) {
    ctx.clearRect(0, 0, width, height);
    for (const d of dots) {
      const t = smooth(Math.min(1, Math.max(0, (progress - d.delay) / 0.6)));
      const x0 = d.u * width + Math.sin(time * 0.35 + d.phase) * 14;
      const y0 = d.v * heroHeight + Math.cos(time * 0.3 + d.phase) * 14;
      const x1 = left + ((d.i % cols) + 0.5) * cell;
      const y1 = top + (Math.floor(d.i / cols) + 0.5) * cell;
      // Stay faint and small until nearly home, so dots never fight the text they cross.
      const solid = t ** 6;
      ctx.globalAlpha = 0.28 + 0.72 * solid;
      ctx.fillStyle = d.amber ? '#974a2e' : '#40594f';
      ctx.beginPath();
      ctx.arc(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, 2 + (cell * 0.3 - 2) * solid, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  return { resize, draw };
}
