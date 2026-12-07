# Veda Tirth — Unified Design System

> Scope: Visual/UI only. Never alter routes, booking logic, pricing, or content meaning. Applies to both Mobile and Desktop.

---

## 1. Fonts

- **English / UI:** `Inter` (`400`, `500`, `600`, `700`) via `next/font/google`, CSS variable `--font-inter`.
- **Hindi / Devanagari:** `Noto Sans Devanagari` (`400`, `500`, `600`, `700`) via `next/font/google`, CSS variable `--font-devanagari`.
- **No Serif Fonts:** Do NOT load or use `Lora`, `Noto Serif Devanagari`, or `Times New Roman`. Remove `font-serif` / `font-sacred` or map them to `var(--font-inter), var(--font-devanagari), system-ui, sans-serif`.
- **Type Scale:**
  - `H1`: `40px / 48px` desktop, `30px / 38px` mobile, weight `700`
  - `H2`: `28px / 36px` desktop, `24px / 32px` mobile, weight `700`
  - `H3`: `20px / 28px`, weight `600`
  - `Body`: `16px / 26px`, weight `400`
  - `Secondary`: `14px / 22px`
  - `Caption`: `12px / 18px` (ONLY for badges and legal text)
- **Devanagari Rule:** Apply `line-height: 1.7` on Devanagari text.
- **Size Floor:** No `13px` text anywhere. Nothing smaller than `14px` except `12px` captions (badges and legal).

---

## 2. Colors (Strict Palette)

- **Background (Default Canvas):** `#FFFFFF`
- **Soft Section Background (Alternate Sections):** `#FFF8DB` (subtle yellow tint)
- **Text Primary:** `#111111`
- **Text Secondary:** `#555555`
- **Border:** `#EAEAEA`
- **Brand Yellow:** `#FFD21F` — chips, active tab, announcement strip, single CTA band. Never use as a large section background.
- **Premium Gold:** `#D9A441` — ONLY for the Home Hero `H1` highlight word and small icons. Never use in every heading.
- **Spiritual Red:** `#C62828` — ONLY for mandir name/location text and error states.
- **Primary CTA (Action / Book / Add):** `#E65100` background, `#FFFFFF` text, `16px` semibold (`600`), hover `#BF360C`.
- **Secondary CTA:** `#FFFFFF` background, `1px solid #111111` border, `#111111` text.
- **Success:** Green (`#166534` / `#ECFDF5`) ONLY for `"Saved"` / confirmation states.
- **Footer:** Keep the existing cream footer background unchanged.
- **Prohibited:** Remove Tailwind `stone-*` / `gray-*` / `slate-*` palettes, `emerald` tints (except Saved/confirmation), and `#FAF5EB` cream surfaces (outside Footer).

---

## 3. Components & Layout Rules

- **Card:** `#FFFFFF` background, `1px solid #EAEAEA` border, consistent border radius (`12px`), consistent subtle shadow, max `1` badge on the image.
- **Button:** Max `1` primary CTA (`#E65100`) per card. Never place two filled button colors (yellow + orange) side by side.
- **Headings:** Plain `#111111` (no gold highlights on H2s, no `"Sacred"`, `"Consecrated"`, `"Divine"`, or `"Holy"` in headings, no `"• हिंदी"` duplicate subtitles).
- **Icons:** Lucide SVG icons only; no raw emoji or text glyph icons.
- **Metadata:** Consolidate `"Prasad Included"`, `"Save x%"`, and duration pill into a single clean meta line.
