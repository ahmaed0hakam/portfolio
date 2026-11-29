# Portfolio

Personal portfolio of Ahmad Alhafi, built with Angular 18 (standalone components, signals).

Live: https://ahmaed0hakam.github.io/portfolio/

## Structure

- `src/app/data` - all content (`portfolio.data.ts`) and date formatting
- `src/app/sections` - one component per page section
- `src/app/layout` - navbar, footer, back-to-top
- `src/app/shared` - section wrapper and reveal-on-scroll directive
- `src/app/core` - theme and scroll services
- `src/styles` - global styles, one file per area

## Develop

```bash
npm ci
npx ng serve
npx ng test
```

## Publish

`master` holds the source. GitHub Pages serves `docs/` from `prod`: merge `master` into `prod`, run `npx ng build`, then commit and push `docs/`.
