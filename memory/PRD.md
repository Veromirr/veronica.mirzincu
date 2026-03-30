# Marketing Freelancing Portfolio - PRD

## Original Problem Statement
Build a marketing freelancing portfolio landing page for Veronica Mirzincu. The page should showcase Brand Strategy and Digital Marketing services, include a section for Case Studies, a Services overview, a simple email Contact section, and a separate route for a Resume/CV.

## Design Palette: Nordic Minimal
- **#FFFFFF** - Pure white (cards, backgrounds)
- **#F2F2F2** - Very light grey (alternating sections)
- **#D9D9D9** - Light grey (borders)
- **#222222** - Dark charcoal (text)
- **#7BAE7F** - Muted sage (accents, prominently in contact)

**Design Philosophy:** Calm, nature-aligned clarity with Scandinavian simplicity

## Implementation Status (February 2026)

### Completed Features
- **Home Section:** 2-column layout with personal photo, numbered cards with illustrations, muted sage numbers
- **Case Studies:** 4-column grid with user-uploaded images, clickable boxes opening simple text modals
- **Services:** 2x2 grid with numbered cards, description paragraphs, and "What you get" bullet points
- **Resume/CV Page:** Separate `/cv` route with formatted CV content (maternity leave row removed)
- **Contact Section:** Muted sage circular icon with mailto link to Veronicamirzincu@gmail.com
- **Mobile Optimization:** Hamburger navigation menu, responsive layouts
- **Typography:** Crimson Text serif for headings

### Technical Stack
- React 19.0.0 with React Router
- Tailwind CSS with custom Nordic color palette
- Lucide-React icons
- Modal components with backdrop blur
- Fully static SPA (no backend needed)

### User Details
- Email: Veronicamirzincu@gmail.com
- Navigation: "Resume" (not "CV")

## Design Notes
- Fully static site — no backend
- Contact section uses mailto link only (no form, per user request)
- Case study modals kept simple/plain text (per user request)
- Nordic Minimal aesthetic must be preserved — no complex gradients, heavy shadows, or vibrant colors

## Key Files
- `/app/frontend/src/pages/LandingPage.jsx` - Main portfolio view
- `/app/frontend/src/pages/CVPage.jsx` - Resume view
- `/app/frontend/src/components/Modal.jsx` - Case study modal
- `/app/frontend/tailwind.config.js` - Nordic color palette

## Bug Fixes
- Feb 2026: Fixed syntax error in LandingPage.jsx (missing parenthesis in services .map() arrow function causing compilation failure)

---
*Last Updated: February 2026*
