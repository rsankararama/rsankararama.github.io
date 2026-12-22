# Rahul Ram Sankararaman

Portfolio of Rahul Ram Sankararaman, AI Engineer and Forward Deployed Engineer.

**Live site:** https://rsankararama.github.io/

Built with [Astro](https://astro.build), [GSAP](https://gsap.com) and [Lenis](https://lenis.dev).

## Run it locally

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site at `http://localhost:4321` with live reload |
| `npm run check` | Type-checks the project |
| `npm run build` | Builds the site into `dist/` |
| `npm run preview` | Serves the built site |

## Update the content

| To change | Edit |
|---|---|
| Name, role, intro, contact links, education | `src/data/profile.ts` |
| Work experience | `src/data/experience.ts` |
| Projects | `src/data/projects.ts` |
| Skills | `src/data/skills.ts` |
| Impact numbers | `src/components/Impact.astro` |
| Colors and fonts | `src/styles/global.css` |
| Portrait | `src/assets/portrait.jpg` |
| Resume | `public/Rahul-Ram-Sankararaman-Resume.pdf` |
| Image shown when the link is shared (1200 × 630) | `public/link-preview.jpg` |

Each section of the page has its own file in `src/components/`, and the animations are in `src/scripts/`.

The "Hello" intro plays once per browser tab. Open a new tab to see it again. Visitors who prefer reduced motion get the page without animations.

## Deployment

Every push to `main` is type-checked, built and published to GitHub Pages by [`deploy.yml`](.github/workflows/deploy.yml). Pull requests are checked and built, but not published.

The repository must be named `rsankararama.github.io`, with **Settings → Pages → Source** set to **GitHub Actions**.

## License

The code is available under the [MIT License](LICENSE).

The license does not cover the personal content: the portrait, the resume, and the text about Rahul's work and experience. Please replace these if you reuse the code.
