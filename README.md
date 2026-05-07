# Variant Image Automator

> **Show the right image for the right variant. Every time.**

A headless Shopify utility that dynamically filters your store's native product image gallery by the selected variant — no custom section, no app, no monthly fee.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-OS%202.0-96BF48)](https://shopify.dev/docs/themes/os20)
[![Free Download](https://img.shields.io/badge/Download-Free-brightgreen)](https://liquidshop.co/script/variant-image-automator)

---

## The Problem

By default, Shopify shows **every product image** regardless of which variant is selected. A customer picking "Red / Large" sees blue, green, and black photos alongside their red ones — it's confusing and kills conversions.

## The Solution

A lightweight headless JS utility that listens for variant change events and shows/hides images in your **existing native gallery** based on the selected variant's image association. Zero custom sections needed.

---

## Features

- ✅ Filters your existing native gallery — no UI replacement
- ✅ Detects variant changes from the native Shopify variant picker
- ✅ Works with any number of variants and images
- ✅ Fallback: shows all images if no variant-specific images are found
- ✅ Smooth show/hide transitions
- ✅ Zero impact on your theme's gallery layout or lightbox

## Tech Specs

| Property | Value |
|---|---|
| **Language** | Liquid + Vanilla JS |
| **Weight** | 3.2kb |
| **Theme Compat** | Shopify OS 2.0 (Dawn-ready) |
| **JS Required** | Yes (variant change listener) |
| **API Version** | 2024-01+ |
| **Replaces** | Variant Image Gallery apps (~$15/mo) |

---

## How It Works

1. On page load, the script reads all product images and maps them to their associated variant via Shopify's `product.images` and `variant.featured_image` data
2. When a customer selects a variant, the script hides non-matching gallery thumbnails and main images
3. If a variant has no specifically associated images, all images are shown (graceful fallback)

---

## Installation

### Option 1 — Self Install (Free)

1. Copy `variant-images.js` into your theme's `assets/` folder
2. Add the following to your product page template (just before `</body>` or in the product section):
   ```liquid
   {{ 'variant-images.js' | asset_url | script_tag }}
   ```
3. That's it — the script auto-detects your gallery and variant picker

> See `installation.md` for detailed instructions and theme-specific notes.

### Option 2 — Professional Installation ($20)

Let our team handle it within 24 hours.
👉 [Request Installation](https://liquidshop.co/script/variant-image-automator)

---

## File Structure

```
variant-image-automator/
├── variant-images.js      ← Main script (add to assets/)
├── installation.md        ← Detailed installation guide
├── installation.txt       ← Plain text quick reference
└── README.md
```

---

## License

MIT © [LiquidShop by Vsteq Softwares Private Limited](https://liquidshop.co)

Free to use, modify, and distribute. See [LICENSE](LICENSE) for full terms.

---

## More Free Tools

Visit **[liquidshop.co](https://liquidshop.co)** for the full collection of native Liquid tools that replace Shopify apps.
