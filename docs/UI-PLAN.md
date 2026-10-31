# Voice Agent — UI Redesign Plan

## Goal
Replace the plain dark UI with a light, teal, polished one, and add a public landing page. The visual reference is the Nugget voice AI landing page. Only the style is borrowed: names, copy and graphics are our own, and there are no invented customers, numbers or certificates.

## Look
- **Colour:** white and pale teal gradients, teal primary `#007c86`, navy `#0e1f31` for dark bands, near-black text.
- **Type:** Figtree, medium weight, large two-tone headings (black, then teal).
- **Shape:** floating pill navigation, pill buttons, 24 px cards, thin teal borders.
- **Motion:** short fade-up on scroll, a moving waveform, a pulsing orb during calls. All of it respects the reduced-motion setting.

## Tools
- **shadcn/ui** for button, input, label and tabs, restyled through theme tokens
- **Motion** for animation
- **Lucide** for icons

## Pages
| Route | Content |
|---|---|
| `/` | Public landing page; signed-in users go to `/talk` |
| `/login`, `/signup`, `/forgot-password`, `/reset-password` | Glass card on a teal gradient, email and phone tabs |
| `/talk` | Voice orb, call status and live transcript |
| `/history`, `/history/[id]` | Conversation cards and chat transcript |
| `/settings` | Phone number and memory cards |

## Landing sections
Header, centred hero with one sign-up button and an animated example call, technology strip, product facts, feature tabs with call visual, three steps, use cases carousel, privacy, closing call to action, footer.

## Commits
1. `docs: add UI redesign plan`
2. `feat(web): set up shadcn/ui and teal theme`
3. `feat(web): redesign sign-in and sign-up pages`
4. `feat(web): add landing header and footer`
5. `feat(web): add landing page hero`
6. `feat(web): add landing feature tabs`
7. `feat(web): add landing steps, uses and privacy`
8. `feat(web): redesign app shell and talk screen`
9. `feat(web): redesign history and settings`

## Rules
Same as `PLAN.md` section 6: no code comments, no AI attribution, 1–2 line messages, about 300 lines per commit, two commits per day, and every commit passes typecheck, lint and tests.
