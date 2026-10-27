# Online Tirth Prasad Delivery & Puja Booking Platform
**Market Research, Business Model, Proposed Flow & Technical Implementation**
*Document Version: 1.0 | Initial Focus: Prasad delivery from Kashi, Ayodhya, and Vrindavan, followed by online puja booking.*

---

## 1. Executive Summary
The proposed platform connects devotees worldwide with sacred offerings and authentic religious services from India's most venerated pilgrimage destinations.
To ensure operational excellence, the business launches in 3 structured phases:

* **Phase 1 — Tirth Prasad Delivery (Current Focus):**
  Offer authentic, temple-associated prasad and devotional packages sourced from **Kashi (Varanasi)**, **Ayodhya**, and **Vrindavan**. Customers browse sacred offerings, select packages, input delivery PIN codes for freshness verification, pay online, provide a personalized dedication/Sankalp, and track refrigerated/food-safe courier delivery.
* **Phase 2 — Online Puja Booking:**
  Introduce a comprehensive puja catalogue organized by ritual type and destination, featuring transparent package pricing, astrologically guided tithi/date picker, personalized family Gotra & Sankalp collection, pandit coordination, and live/recorded video updates.
* **Phase 3 — Integrated Tirth Services:**
  Expand to Pind Daan & Shraddha rituals (Gaya, Kashi, Haridwar), Dosh Nivaran Pujas (Trimbakeshwar, Ujjain), live Tirth Darshan sevas, and verified local Tirth Yatra guides.

---

## 2. Market Research: Benchmark Platforms
| Platform | Key Features & Workflow | Application to Our Platform |
| :--- | :--- | :--- |
| **Sri Mandir** (`epuja.srimandir.com`) | Temple-associated pujas, personalised Sankalp details, tiered packages, ritual video updates, prasad delivery. | Group pujas by sacred destination and category; clear package inclusions; transparent post-booking updates. |
| **SevaPuja** (`sevapuja.app`) | Online temple puja bookings, devotee & gotra collection, scheduled rituals, WhatsApp video & prasad dispatch. | Frictionless booking steps, automated WhatsApp dispatch notifications, and devotion-first UI. |
| **99Pandit** (`99pandit.com`) | Puja discovery, custom date & pandit assignment, online vs in-person ritual options. | Separate fulfilment workflows for remote temple pujas, live online rituals, and physical pandit coordination. |
| **India Post — Holy Blessings** (`indiapost.gov.in`) | Shri Kashi Vishwanath doorstep prasad delivery, defined governmental ordering procedures, postal dispatch. | Dedicated e-commerce logistics engine: PIN-code serviceability, hygienic vacuum packaging, expiry tracking, tracking SMS/email. |

---

## 3. Recommended Flow Improvements & Enhancements (Our Value Additions)

To outperform existing platforms and create supreme trust among devotees:

1. **Pincode & Perishability Engine (Prasad Freshness Assurance):**
   * Traditional sweets (e.g., Mathura Peda, Ayodhya Besan Laddoo) have sensitive shelf-lives (7–10 days).
   * *Improvement:* Devotee enters PIN code upfront. If transit time is >3 days, system highlights dry prasad packages (Makhana, dry fruit panjiri, sacred Bhasma, Belpatra, Gangajal, silver-plated coin) to guarantee 100% sacred quality without spoilage.
2. **Personalized Devotee Prasad Sankalp Card (Digital + Physical):**
   * Even when ordering prasad, allow devotees to dedicate the offering in their family's name (Gotra, Nakshatra, occasion e.g., Birthday, Griha Pravesh).
   * We generate an instant auspicious PDF/WhatsApp blessing card and tuck a physical personalized blessing certificate inside the prasad box.
3. **Pavitrata (Sanctity) & Sourcing Transparency:**
   * Each product showcases:
     * Source Temple / Verified Matha
     * Date of Sourcing & Packaging
     * Food-grade tamper-evident brass-finish vacuum packaging
     * Blessed items list (e.g., Sacred Kalava, Vibhuti, Kumkum, Gangajal)
4. **Transparent Pricing Breakdown:**
   * Devotees value transparency. Clear line items:
     * Temple Offering / Seva Base Cost
     * Food-safe packaging & sacred storage
     * Express Speed Delivery
     * *Optional:* Gau Seva / Pandit Dakshina contribution (₹21, ₹51, ₹101, ₹251).
5. **Phase-Ready Modular Architecture:**
   * Built on unified database schema so a user profile retains all family gotras, past prasad shipments, and future puja bookings seamlessly.

---

## 4. Initial Business Focus: Prasad Delivery Catalogue

### 1. Kashi (Varanasi)
* **Kashi Vishwanath Mahaprasad Box:** Dry fruits, sacred Bhasma from Bhasma Aarti, authentic Belpatra, Rudraksha bead, and sealed Holy Ganga Jal vial.
* **Lal Peda & Devotional Sweets:** Traditional Banarasi Lal Peda packed in food-grade vacuum seal.
* **Annapurna Seva Package:** Sacred grain offering pouch, blessed coin, and sacred thread.

### 2. Ayodhya Dham
* **Ram Lalla Mahaprasad Box:** Ram Lalla Charan Paduka replica/yantra, Tulsi mala, sacred Ayodhya Besan Laddoo, and Sarayu holy water vial.
* **Hanuman Garhi Sindoor & Laddoo Prasad:** Authentic boondi laddoo offering, blessed sacred sindoor, and Hanuman Chalisa pocket edition.

### 3. Vrindavan & Mathura
* **Banke Bihari Chhappan Bhog Prasad Box:** Authentic Mathura Peda, dried Panchamrit misri, sacred Tulsi leaves, and blessed Chandan paste.
* **Radha Rani Brajraj Seva Pack:** Sacred Braj soil vial, Yamuna Jal, Gopichandan tilak, and Radhe-Radhe Dupatta/Angavastram.

---

## 5. Puja Catalogue & Pricing Structure (Phase 2 Preview)

### Categories:
* **A. Daily Puja & Temple Seva:** Daily Archana, Pushpanjali, Tulsi Seva.
* **B. Abhishek & Special Puja:** Rudrabhishek, Jalabhishek, Dudhabhishek.
* **C. Aarti & Havan:** Navgrah Shanti Havan, Maha Mrityunjaya Jaap, Chandi Path.
* **D. Personalized Sankalp Puja:** Individual, Couple, and Complete Family (Gotra, Rashi, Nakshatra).
* **E. Dosh Nivaran Tirth Puja:** Kaal Sarp Dosh, Pitra Dosh, Mangal Dosh Nivaran.
* **F. Pind Daan & Shraddha:** Kashi Manikarnika / Gaya Teerth Tarpan & Pind Daan packages.
* **G. Festive & Auspicious Occasion:** Shivratri, Ram Navami, Janmashtami, Diwali special sevas.

---

## 6. Technical Architecture & Tech Stack

* **Frontend:**
  * Framework: **Next.js 14+ (App Router)**
  * Language: **TypeScript**
  * UI Components: **shadcn/ui** + **Tailwind CSS**
  * Icons: **Lucide React** + Temple/Om icons
  * Animations: **Framer Motion** (gentle, sacred aura effects)
* **Backend:**
  * Framework: **NestJS** (Modular, robust, enterprise architecture)
  * ORM: **Prisma ORM**
  * Database: **PostgreSQL**
  * Authentication: JWT / Devotee Mobile OTP login
  * Payment Gateway: Razorpay / Cashfree (UPI, cards, netbanking)
  * Logistics Integration: Shiprocket / Delhivery API for Pincode serviceability & tracking
* **Repository Structure:**
  * `/frontend`: Next.js Web App (Devotee store + Admin dashboard)
  * `/backend`: NestJS REST/GraphQL API + Prisma Engine

---

## 7. 2-Day Implementation Sprint (3 Hours/Day)

### **Day 1: Design System & Prasad Discovery (3 Hours)**
* **Hour 1:** Project initialization, Sacred Temple Design System (Saffron, Vedic Gold, Sandalwood Chandan, Deep Slate), Responsive Navbar, Spiritual Top Banner, and Vedic Footer.
* **Hour 2:** Sacred Hero Banner with authentic temple atmosphere, Tirth Destination Selector (Kashi, Ayodhya, Vrindavan), and "How Prasad Delivery Works" visual timeline.
* **Hour 3:** Prasad Catalogue Grid, Destination Filter Tabs, Product Cards with Purity Badges, and Product Detail Drawer/Page with complete packaging & freshness specifications.

### **Day 2: Sacred Cart, Checkout & Puja Preview (3 Hours)**
* **Hour 1:** Sacred Cart Drawer with item adjustments, Gau Seva / Dakshina add-ons, and Pincode verification engine.
* **Hour 2:** Checkout Flow with personalized Devotee Sankalp Card generation (Devotee Name, Gotra, Family Blessing message) and transparent cost breakdown.
* **Hour 3:** Puja Booking Catalogue preview ("Coming Soon" reservation interest), Order Confirmation page, and Live Prasad Dispatch Tracking UI.
