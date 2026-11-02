# 🕉️ VedaTirth Platform — Core Architectural & UX Rules

> **MANDATORY POLICY FOR ALL DEVELOPERS & AI AGENTS**  
> Any change that violates these rules must be rejected immediately during code review and QA.

---

## 1. Zero-Modal Architecture for Core User Flows (पूर्ण पृष्ठ नीति)
- **STRICT PROHIBITION:** **NEVER USE POPUPS OR MODALS FOR BOOKING, CHECKOUT, OR TRACKING.**
- **MANDATORY PATTERN:** Core actions MUST navigate to dedicated full-page routes:
  - **Puja Booking:** Always route to `/puja-booking` or `/puja-booking?puja=[id]&mode=[online|in-person]`. Never mount or trigger `PujaBookingModal`.
  - **Order Tracking:** Always route to `/track-order` or `/track-order?id=[order_id]`. Never mount or trigger `TrackOrderModal`.
  - **Tirth Showcases:** Always route to `/tirthas`.
  - **Prasad Offerings:** Always route to `/prasad`.
- **Reason:** Modals trap scrollbars on mobile devices, break deep linking, disrupt back-button navigation, and fail to provide the expansive spiritual dignity and comprehensive Gotra input experience required for Vedic ceremonies.

---

## 2. Prohibition of Font-Scaling / Zoom Controls (नो फॉन्ट स्केलर)
- **STRICT PROHIBITION:** **DO NOT RENDER `A`, `A+`, `A++` BUTTONS OR ZOOM TOGGLES ANYWHERE.**
- **Reason:** Arbitrary font-size scaling breaks complex responsive Tailwind grids, triggers unwanted word wraps, clips sacred badges, and distorts UI cards across mobile devices.
- **Accessibility Standard:** Rely on native browser responsive pinch-to-zoom and system text scaling (`rem`/fluid typography). Devotee accessibility controls must strictly be dedicated to sacred audio toggles (Temple Bell / Shankh sound).

---

## 3. Mobile Navigation Integrity (मोबाइल नेविगेशन नियम)
- **All mobile menu drawer items must close the menu drawer immediately on tap** and restore `document.body.style.overflow = ""` to prevent scroll-locking.
- **Section anchor links must always be route-qualified** (`/#tirth-kashi`, `/#reviews`, etc.) so they execute reliably whether the devotee is on the homepage or on deep pages (`/prasad`, `/sanctity`, `/support`).

---

## 4. Mobile Hero Video Framing (मोबाइल वीडियो स्केलिंग)
- The Hero background video must be tailored for mobile screen dimensions.
- Landscape 16:9 video must never be crudely stretched across tall vertical viewports. It must utilize mobile-optimized framing, aspect ratio, and positioning so the authentic pandit puja and sanctum aarti remain clearly visible without being obscured by desktop padding.

---

## 5. Clean Mobile Canvas (नो बॉटम स्टिकी बार)
- Sticky bottom bars are forbidden unless explicitly requested. The mobile layout must remain clean, breathable, and allow natural thumb scrolling without floating bars blocking content.
