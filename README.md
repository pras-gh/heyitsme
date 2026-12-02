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
- `/home`: the portfolio homepage. It's a placeholder for now; Enter always navigates here.

Keys: **Enter** fast-forwards the typing and then enters the site. **Esc** skips the intro.
With `prefers-reduced-motion`, the name appears without typing and the form renders as a single still frame.
