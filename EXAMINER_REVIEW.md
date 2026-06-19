# RemoteRecruit Technical Examination Review

## Verdict

**Revision required — provisional score: 68/100**

The project demonstrates solid React and Tailwind fundamentals. However, mobile overflow defects and a broken primary call-to-action prevent it from fully meeting the examination requirements.

## Findings

### 1. High — Pricing cards overflow on mobile

**File:** `src/sections/Pricing.jsx:52`

The feature list retains desktop positioning (`left: 224px; width: 256px`) at every breakpoint. On 320–375px screens, it extends beyond the card and can create horizontal scrolling.

**Required correction:** Use a stacked mobile layout and apply absolute positioning only at desktop breakpoints.

### 2. High — Pricing actions target a missing section

**File:** `src/sections/Pricing.jsx:58`

Both “Get Started” buttons link to `#cta`, but `Home.jsx` does not render the existing `CTA` component. The primary conversion action therefore has no valid destination.

**Required correction:** Render the CTA section or change the links to a valid destination.

### 3. High — Fee-free mockup exceeds the mobile viewport

**File:** `src/components/ui/FeeFreeMockup.jsx:35`

The fixed-width panel is scaled but also offset from the left. Its total rendered extent remains wider than the available content area on small screens. The payment and logo elements have similar fixed-position behavior.

**Required correction:** Make the composition scale from a single responsive wrapper or provide a dedicated mobile layout.

### 4. Medium — Footer overflows at the `lg` breakpoint

**File:** `src/components/layout/Footer.jsx:59`

At a 1024px viewport, placing the social navigation at `left: 980px` leaves insufficient space for the icons and gaps. This can cause horizontal overflow until the viewport approaches the original 1440px design width.

**Required correction:** Use responsive flex/grid alignment instead of canvas-specific absolute coordinates.

### 5. Medium — Image lazy loading is incomplete

**File:** `src/components/ui/GlobalJobBoard.jsx:59`

The below-fold job-board image does not use `loading="lazy"` or `decoding="async"`. Several footer and mockup images have the same issue.

**Required correction:** Lazy-load non-critical images while keeping only the hero/LCP asset eager.

### 6. Medium — Animations ignore reduced-motion preferences

**File:** `src/components/ui/MotionSection.jsx:7`

Every section applies movement and opacity animation without checking `prefers-reduced-motion`.

**Required correction:** Disable or reduce motion when the user requests reduced motion.

### 7. Medium — Deliverables are incomplete or unverifiable

- The supplied workspace is not a Git repository.
- No GitHub repository URL is provided.
- No deployed URL is provided.
- No Lighthouse report is included to demonstrate the required score of 90 or higher.

### 8. Low — Interactive labels do not match their destinations

“Sign In,” “Sign Up,” social links, and “More Questions” point to unrelated in-page anchors. The README calls some actions presentation-only, but the resulting behavior is still misleading.

### 9. Low — Unused large assets remain in the project

The asset directory contains unused images of approximately 3 MB and 1 MB. They are not emitted in the current production build, but they should be removed from the final submission.

## Requirement Assessment

| Requirement                             | Result                  |
| --------------------------------------- | ----------------------- |
| React 17 or above                       | Pass — React 18         |
| Tailwind CSS                            | Pass                    |
| Component-based architecture            | Pass                    |
| Desktop responsiveness                  | Likely pass             |
| Mobile and tablet responsiveness        | Fail — overflow defects |
| Scroll reveal animations                | Pass                    |
| Hover states and transitions            | Pass                    |
| Mock FAQ data                           | Pass                    |
| Scroll-to-top functionality             | Pass                    |
| Image lazy loading                      | Partial                 |
| Accessibility and performance score ≥90 | Not demonstrated        |
| Production build                        | Pass                    |
| ESLint                                  | Pass                    |
| Prettier                                | Pass                    |
| README setup instructions               | Pass                    |
| README framework/library list           | Pass                    |
| README limitations                      | Pass                    |
| GitHub repository                       | Not verifiable          |
| Deployed application                    | Missing                 |

## Verification Performed

- `npm run lint` — passed
- `npm run format:check` — passed
- `npm run build` — passed
- Local development page — returned HTTP 200
- Production JavaScript — approximately 110 KB gzip

## Design-review limitation

A pixel-level comparison could not be completed. The recreation file reached the Figma Starter-plan API limit, while the original view-only file rejected API access. The design-fidelity score is therefore provisional.

## Final Recommendation

Do not approve the submission in its current state. Require correction of the mobile layouts and broken CTA, then repeat visual checks at 320px, 375px, 768px, 1024px, and 1440px and provide Lighthouse evidence plus repository and deployment URLs.
