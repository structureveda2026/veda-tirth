# 📜 VedaTirth Platform — Architectural & Development History

This document logs significant architectural milestones, user-mandated design shifts, and resolved bugs.

---

## [2026-11-02] — Modernization, De-Modalization & Mobile UX Overhaul

### 1. Complete Elimination of Overlapping Modals
- **Context:** The application previously used overlay popups (`PujaBookingModal`, `TrackOrderModal`) when devotees clicked on Puja booking cards or order tracking links.
- **Decision:** Shifted to a 100% full-page navigation architecture.
  - All booking CTAs now route to the dedicated `/puja-booking` page with URL query parameters for pre-selected pujas and modes.
  - All tracking CTAs route directly to `/track-order`.
  - Removed popup overlays from all 7 major pages to eradicate nested scroll trapping and mobile keyboard clashes.

### 2. Removal of `A`, `A+`, `A++` and Text-Scaling Controls
- **Context:** Font scaler buttons (`A`, `A+`, `A++`) and "Elder Mode" toggles were causing severe visual regression, card clipping, and grid collapse across various screen resolutions.
- **Action:**
  - Eradicated all `A`, `A+`, `A++` buttons from `Navbar.tsx`, `tirthas/page.tsx`, and `DevoteeAccessibilityControl.tsx`.
  - Removed `isElderMode` toggle from `TrackOrderClient.tsx`.
  - Replaced the navbar control with a pure Temple Bell Sound toggle with automated cleanup for any legacy browser zoom state in `localStorage`.

### 3. Mobile Hero Video & Viewport Optimization
- **Context:** The home hero video was rendered as a generic full-viewport background with desktop-oriented padding, causing the video of pandit puja and aarti to be heavily cropped, zoomed in, or obscured on mobile viewports.
- **Action:**
  - Implemented mobile-responsive video framing and scaling in `HeroSection.tsx` so the sacred pandit footage is presented clearly in mobile proportions.

### 4. Mobile Menu Drawer Navigation Integrity
- **Context:** When tapping menu links inside the mobile drawer, internal hash links (`#tirth-kashi`, `#reviews`) failed if devotees were browsing subpages (`/prasad`, `/tirthas`). Additionally, scroll-locking on `body` could freeze viewport scrolling.
- **Action:**
  - Prefixed all section anchors with root path (`/#tirth-kashi`, `/#reviews`).
  - Added deterministic scroll unlock and drawer closure handlers on every interactive link.

### 5. Removal of Mobile Sticky Bottom Bar
- **Context:** The floating `MobileStickyBar` consumed critical vertical real estate on small smartphone screens and duplicated primary navigation functions.
- **Action:** Removed `MobileStickyBar` from `RootLayout` (`frontend/src/app/layout.tsx`) and eliminated unnecessary bottom padding (`pb-16`).

### 6. Pincode Delivery Bar Realignment & High-Contrast Redesign
- **Context:** Pincode check card was located within the Hero and suffered from poor contrast and misaligned inputs on medium screens.
- **Action:**
  - Moved card directly underneath the Hero Section.
  - Applied deep Royal Velvet Maroon (`#3D0A0A` to `#5A0F0F`) background with gold foil borders (`#D4AF37`) and pure white input with dark text.
  - Standardized on a 12-column responsive grid with aligned `h-11` input and button components.

### 7. Technical SEO Implementation
- Added canonical URL (`https://vedatirth.com`) in root layout metadata.
- Implemented Schema.org JSON-LD structured data for `ReligiousOrganization` and `WebSite` with `SearchAction`.
- Dynamic sitemaps and crawler rules in `sitemap.ts` and `robots.ts`.
