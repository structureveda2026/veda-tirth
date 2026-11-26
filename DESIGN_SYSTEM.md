# Sacred Vedic Temple Design System & SEO Guidelines
**Brand Identity, Visual Language, Typography & SEO Engine for Tirth Platform**
*Always read and adhere to this design system when building or modifying frontend components.*

---

## 1. Brand Essence & Spiritual Philosophy
* **Core Spirit:** Authentic, Sacred, Pavitra (Pure), Trustworthy, Majestic, Serene.
* **Feeling:** Visiting a holy tirth, smelling sandalwood and dhoop, receiving direct temple blessings at your doorstep.
* **Visual Theme:** Traditional Indian Temple heritage infused with modern, luxurious, crisp e-commerce aesthetics.

---

## 2. Divine Color Palette

| Token Name | Hex Code | Meaning / Usage | Tailwind Class Hint |
| :--- | :--- | :--- | :--- |
| **Sacred Saffron (Bhagwa/Kesari)** | `#E65100` / `#FF6F00` | Primary action buttons, badges, sacred highlights | `bg-amber-600`, `bg-orange-600`, `text-amber-600` |
| **Vedic Gold (Suvarna)** | `#D4AF37` / `#B8860B` | Borders, sacred accents, stars, premium cards | `border-[#D4AF37]`, `text-[#B8860B]`, `bg-[#D4AF37]` |
| **Temple Kumkum (Maroon/Gairik)** | `#7A1B1B` / `#8B0000` | Header banners, royal announcement bars, footers | `bg-[#7A1B1B]`, `text-[#7A1B1B]` |
| **Chandan Sandalwood (Ivory/Snan)** | `#FDFBF7` / `#F7F2E7` | Background canvas, card backgrounds (warm, pure) | `bg-[#FDFBF7]`, `bg-[#F7F2E7]` |
| **Rudraksha Deep Brown** | `#261612` / `#1F140E` | Primary typography, deep contrast headings | `text-[#261612]` |
| **Holy Tulsi Green** | `#166534` / `#22C55E` | In-stock tags, 100% Pavitra certified badges | `bg-emerald-700`, `text-emerald-700` |
| **Ganga Jal Pure Aqua** | `#0F766E` / `#E6FFFA` | Freshness guarantee badge, purity tags | `text-teal-700`, `bg-teal-50` |

---

## 3. Typography Architecture

### A. Majestic Heading Font: `Cinzel` & `Marcellus`
* **Style:** Classical, regal, timeless temple inscription serif.
* **Usage:** `h1`, `h2`, `h3`, hero banner titles, destination names, product titles.
* **Google Font:** `Marcellus` / `Cinzel` via `next/font/google`.

### B. Clean Modern E-Commerce Body: `Plus Jakarta Sans`
* **Style:** High-legibility, geometric, warm modern sans-serif.
* **Usage:** Body paragraphs, prices, reviews, checkout forms, filters.
* **Google Font:** `Plus_Jakarta_Sans` via `next/font/google`.

### C. Sacred Devanagari Font: `Noto Serif Devanagari`
* **Style:** Authentic Sanskrit mantras & Hindi text (e.g., *ॐ नमः शिवाय*, *जय श्री राम*, *राधे राधे*).
* **Usage:** Auspicious shlokas, temple mantras, multilingual labels.

---

## 4. UI Elements & Sacred Motifs
* **Borders & Dividers:** Subtle gold foil gradients (`bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent`) and sacred temple arch frames.
* **Badges:**
  * `Temple Verified Source` (Gold & Maroon)
  * `100% Pure & Food Safe Vacuum Pack` (Emerald & Sandalwood)
  * `Blessed with Holy Gangajal` (Teal & Ivory)
* **Shadows:** Warm amber/gold soft glows (`shadow-[0_4px_25px_rgba(212,175,55,0.12)]`).
* **Corner Radius:** Refined rounded curves (`rounded-xl` to `rounded-2xl`).
* **Iconography Standard (Strict React Icons Policy):**
  * **No AI Icons & No Emojis:** Never use AI-generated icons, synthetic clipart, or raw emojis anywhere in the project.
  * **Installed Library Only (`lucide-react`):** All standard icons must strictly be imported from `lucide-react`.
  * **Spiritual Sacred Motifs:** Traditional temple icons must use dedicated SVG components in `VedicIcons.tsx` (`DiyaIcon`, `OmIcon`, `KalashIcon`, `LotusIcon`).
  * **Styling:** Standard stroke 1.5px/2px, explicit sizing (`w-3.5 h-3.5`, `w-4 h-4`, etc.), dynamic color inheritance (`text-[#D4AF37]`, `text-amber-500`, `currentColor`).

---

## 5. Premium UI & User-Friendly UX Principles (Devotee-First Design)

To ensure that both tech-savvy youth and elderly devotees (माता-पिता, वरिष्ठ नागरिक) can navigate without any confusion:

### A. Frictionless 3-Step Ordering Journey
1. **Discover by Sacred Tirth:** Intuitive visual selector for Kashi, Ayodhya, and Vrindavan with authentic temple imagery.
2. **Transparent "What's in the Box" Visual Breakdown:**
   * Instead of long confusing paragraphs, use clear icon chips with React icons / SVGs:
     * `Package` 250g Authentic Banarasi Peda / Mathura Peda
     * `DiyaIcon` 50ml Sealed Sacred Ganga Jal / Yamuna Jal
     * `Sparkles` Blessed Rudraksha Bead / Tulsi Mala
     * `Flower2` Belpatra / Tulsi Leaves from sanctum sanctorum
     * `Scroll` Personalized Family Blessing Certificate
3. **Instant PIN-Code & Freshness Checker:**
   * Devotee enters their 6-digit PIN code to instantly see:
     * *“Delivers in 2-3 Days to Mumbai (400001) with Freshness Guarantee”*
     * Eliminates anxiety over food spoilage.

### B. Elderly & Senior-Citizen Friendly Accessibility
* **Generous Typography:** High-contrast text, minimum 16px body font size, large touch targets (minimum 48px height on buttons).
* **Bilingual Devotional Subtitles:** Important headings have clean English with revered Devanagari Hindi (e.g., *“Kashi Vishwanath Mahaprasad • श्री काशी विश्वनाथ महाप्रसाद”*).
* **Mobile Sticky Order Bar:** On mobile screens, a persistent bottom bar displays the current product/cart total and an unambiguous, bright saffron button: `Order Sacred Prasad (पवित्र प्रसाद मंगवाएं)`.

### C. Supreme Trust & Sanctity Builders (पवित्रता प्रमाण)
* **Tamper-Evident Packaging Badges:** Highlights vacuum-sealed brass-finish packaging, FSSAI compliance, and food-grade safety.
* **Zero Hidden Charges:** Clear price breakdown showing Item Price + Courier Speed Post + Optional Gau Seva / Pandit Dakshina.
* **Real-time SMS & WhatsApp Updates:** Step-by-step dispatch notifications with live courier tracking links.

---

## 6. SEO Architecture & Strategy (Search Engine Optimization)

### A. Next.js App Router Metadata Engine
* Every page exports a comprehensive dynamic `generateMetadata`:
  * **Title Template:** `%s | MandirPrasad.com - Sacred Tirth Prasad & Puja`
  * **Meta Description:** Keyword-rich, naturally worded with destination, temple authenticity, and delivery promise.
  * **Canonical URLs:** Prevent duplicate content across filter states.
  * **Open Graph (OG) & Twitter Cards:** Rich 1200x630px social previews with sacred imagery, price, and temple name.

### B. Structured Data (JSON-LD Schemas)
1. **Product Schema (`schema.org/Product`):**
   * Name, Image, Description, Brand (e.g. *Shri Kashi Vishwanath Mandir Trust Authorized*), Offers (Price in INR, InStock, Delivery Time), AggregateRating.
2. **BreadcrumbList Schema:**
   * Home > Kashi > Kashi Vishwanath Mahaprasad Box.
3. **FAQPage Schema:**
   * Immediate rich snippet accordion answers on Google search results for queries like "How is Ayodhya Ram Mandir prasad delivered?".
4. **LocalBusiness / PlaceOfWorship Schema:**
   * Temple coordinates, associated rituals, and pilgrim information.
5. **Organization Schema:**
   * Business name, logo, contact, verified credentials.

### C. URL Structure
* Tirth Destinations: `/tirth/kashi`, `/tirth/ayodhya`, `/tirth/vrindavan`
* Prasad Products: `/prasad/kashi-vishwanath-mahaprasad`, `/prasad/ayodhya-ram-lalla-prasad`
* Pujas: `/puja/rudrabhishek-kashi`, `/puja/chhappan-bhog-vrindavan`
* Guides & Blog: `/blog/kashi-vishwanath-prasad-significance`

### D. Semantic HTML & Performance
* 100% semantic tags: `<main>`, `<article>`, `<section>`, `<nav>`, `<aside>`, `<h1>` strictly one per page.
* Next.js `<Image>` component with explicit `width`, `height`, WebP/AVIF auto-conversion, and descriptive `alt` tags including target keywords.
* Static site generation (SSG) with ISR for lightning-fast Core Web Vitals (LCP < 1.2s).
