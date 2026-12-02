# heyitsme

Personal portfolio for Prasoon Pathak. Built with Next.js 16, Tailwind 4, Framer Motion and three.js.

```bash
npm install
npm run dev
```

## Structure

- `/`: the opening scene (`src/components/intro/`). A black screen, the name typing itself out over a floating 3D form, and an Enter button.
  - `Intro.tsx`: the timeline (all timings live in the `T` object), keyboard handling, parallax and the exit.
  - `TypedName.tsx`, `EnterButton.tsx`: presentational pieces.
  - `Entity.tsx` + `entityShaders.ts`: the 3D form in plain three.js, lazy-loaded so the name never waits on it.
- `/home`: the portfolio, told in six scenes: Thesis, Proof, Method, Selected Works, Craft and Next Frame.
  - **All copy and facts** live in `src/content/portfolio.ts`. Its header lists the sources (resume, the Evident PRD, the Trail repos). Edit the copy there, not in the page.
  - `src/components/portfolio/`: the reveal primitives, count-up, project showcase with its dossier tabs, project visuals, scene nav and custom cursor.
  - Ambient motion and scene dissolves are CSS: scroll-driven animations where the browser supports them, and they pause while off screen. Framer Motion handles only one-shot reveals.

Keys: **Enter** fast-forwards the typing and then enters the site. **Esc** skips the intro.
With `prefers-reduced-motion`, the name appears without typing and the form renders as a single still frame.
