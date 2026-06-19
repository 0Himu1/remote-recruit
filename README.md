# RemoteRecruit Features Page

A responsive React implementation of the supplied RemoteRecruit Figma design.

## Setup

```bash
npm install
npm run dev
```

Production checks:

```bash
npm run lint
npm run format:check
npm run build
npm run test:e2e
npm run audit:lighthouse
```

## Stack

- React 18 with route-level lazy loading
- Vite
- Tailwind CSS
- Native Intersection Observer and CSS animations
- Responsive WebP image sources
- ESLint and Prettier

## Lighthouse

Audited against the local production preview. HTML and JSON evidence is stored in `reports/`.

| Profile | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Mobile  |          99 |           100 |            100 | 100 |
| Desktop |         100 |           100 |            100 | 100 |

The mobile initial DOM contains 154 elements. Forced reflow, unused JavaScript, image delivery,
and DOM-size Lighthouse diagnostics pass.

## Notes

- Product previews use responsive React/Tailwind compositions and optimized exported WebP assets.
- Membership and navigation actions are presentation-only and ready to connect to application routes or forms.
