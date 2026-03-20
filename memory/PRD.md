# Marketing Freelancing Portfolio - PRD

## Original Problem Statement
Build a marketing freelancing portfolio landing page for Veronica Mirzincu:
- Sage green minimalist color scheme (soft, calm, professional)
- Serif fonts for headings (Crimson Text), sans-serif for body
- Sections: Home, Case Studies, Services, CV (downloadable), Contact (email only)
- No testimonials
- All user-provided content preserved exactly as written

## User Information
**Name:** Veronica Mirzincu
**Specialization:** Brand strategy and digital marketing
**Target Audience:** Small businesses seeking marketing clarity and strategic planning

## Core Requirements

### Design Requirements
- Soft sage green color palette (#5d7a5d, #4a6347) with white and subtle grey
- Serif typography (Crimson Text) for headings
- Sans-serif for body text
- Clean, minimalist design for clarity and calm
- Responsive design
- Smooth scrolling navigation

### Content Sections
1. **Header** - Fixed navigation: Home, Case Studies, Services, CV, Contact
2. **Home Section** 
   - Headline: "I am a marketing strategist that help small businesses turn overwhelming marketing activities into one clear, focused plan."
   - 3 numbered cards with core services
3. **Case Studies Section** - 4 detailed case studies:
   - Brand strategy & messaging alignment
   - Content Strategy & Social Planning
   - Campaign Strategy & Deployment (Webinar + Whitepaper)
   - HubSpot Marketing, CRM & Reporting Optimisation
   - Each with: Context, Problem, My role, Outcome, What's in for YOU?
4. **Services Section** - 4 services:
   - Marketing Clarity Session
   - Marketing Strategy & Planning
   - One-off Project Support
   - CRM Setup & Management
5. **CV Section** - Downloadable PDF with button
6. **Contact Section** - Email display only (no form)
7. **Footer** - Copyright notice

## What's Been Implemented (December 2025)

### ✅ Phase 2: Complete Restructure (Completed)
- **Date:** December 20, 2025

- **Major Changes:**
  - Removed: Hero images, testimonials, contact form
  - Added: CV download section, email-only contact
  - Restructured: All sections per user requirements
  - Updated: Sage green color scheme throughout
  - Typography: Crimson Text serif for headings

- **Components:**
  - Main landing page (`/app/frontend/src/pages/LandingPage.jsx`)
  - Sage green color palette in tailwind.config.js
  - Crimson Text font from Google Fonts
  
- **Features:**
  - Home section with 3 numbered service cards
  - 4 detailed case studies with full content structure
  - 4 services with "You get" benefits
  - CV download button (opens PDF in new tab)
  - Simple email contact display
  - Smooth scroll navigation
  - Minimalist sage green design

- **Technical Stack:**
  - React 19.0.0
  - Tailwind CSS with custom sage colors
  - Crimson Text (Google Fonts) for headings
  - Lucide React icons
  - Shadcn/ui Button component

## Prioritized Backlog

### P0 Features (Not Yet Implemented)
- [ ] Replace placeholder email (veronica@example.com) with actual email

### P1 Features (Future Enhancements)
- [ ] Add profile photo to home section
- [ ] Analytics integration
- [ ] SEO optimization (meta tags, structured data)
- [ ] Add more case studies as portfolio grows
- [ ] Blog section for thought leadership

### P2 Features (Nice to Have)
- [ ] Dark mode toggle
- [ ] Print-friendly CV view
- [ ] Case study detail pages with expanded content
- [ ] Animated transitions
- [ ] LinkedIn badge/integration

## Next Action Items
1. Update email address from placeholder to actual email
2. Consider adding profile photo to home section
3. Test CV download functionality
4. Add meta tags for SEO
5. Test responsiveness on mobile devices

## Notes
- No backend required - fully static site
- CV is hosted and downloaded from external URL
- All content preserved exactly as provided by user
- No form submissions - email contact only
- Testimonials removed per user request

---
*Last Updated: December 20, 2025*
