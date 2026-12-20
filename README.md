# IndEx — Industrial Textile Experts

IndEx is a static, industry-oriented technical textile education website built for textile students, mill professionals, and entrepreneurs. It covers six core domains:

1. **Fabric Designing & CAD** (Dobby & Jacquard)
2. **Weaving Technology** (Airjet, Rapier & Shuttle Looms)
3. **Textile Fibres & Yarn** (Count, Spinning & Testing)
4. **Fabric Analysis & Costing** (GSM, Reed/Denting & Export Sheets)
5. **Production Planning** (Warping, Sizing & Mill Scheduling)
6. **Processing & Quality** (Wet Processing, Defects & 4-Point Inspection)

## Tech Stack

- Pure HTML5, CSS3, and vanilla JavaScript (no frameworks or build step)
- Tailwind CSS CDN with centralized semantic color tokens in `js/tailwind-config.js`
- Google Fonts (`Inter` + trimmed `Material Symbols Outlined`)

## Project Structure

```text
IndEx/
├── index.html          # Home page, hero carousel, learning areas, trending & filterable catalog
├── about.html          # Founders story, 4-stage methodology, audience, and mission
├── contact.html        # Direct support panel (WhatsApp/email/phone) + role-based inquiry form
├── course-cad.html     # Dedicated detail page for Fabric Designing & CAD: Dobby & Jacquard
├── css/
│   └── styles.css      # Shared base styles, focus rings, and nav pill glide transitions
├── js/
│   ├── tailwind-config.js  # Canonical runtime brand palette & typography config
│   ├── courses-data.js     # Single source of truth for all 6 courses and categories
│   └── app.js              # Shared nav, dropdowns, cart drawer, modals, focus trap & SR announcer
├── images/             # Local photography (1344×756, 16:9)
├── DESIGN.md           # Brand identity and design token specification
├── robots.txt          # Crawler directives
└── sitemap.xml         # XML sitemap
```

## Local Preview

Open `index.html` directly in a modern browser, or serve the folder over HTTP for clean URL/clipboard behavior:

```bash
# Python 3
python -m http.server 8000

# or Node.js
npx serve .
```

Then visit `http://localhost:8000`.

## Image Optimization (Optional)

All 9 photography assets in `images/` are currently `.jpg` (`1344×756`, ~6.6 MB total). To convert them to compressed `.webp` (max width `1280px`, quality `80`) once a converter is installed:

```bash
# Using cwebp (WebP CLI tools)
for f in images/*.jpg; do cwebp -q 80 -resize 1280 0 "$f" -o "${f%.jpg}.webp"; done

# Or using PowerShell + ImageMagick
Get-ChildItem images\*.jpg | ForEach-Object { magick $_.FullName -resize "1280>" -quality 80 ($_.FullName -replace '\.jpg$','.webp') }
```

## Pre-Launch Checklist

- [ ] Replace the placeholder WhatsApp / phone number (`+91 98765 43210`) in `contact.html` (including `wa.me` links and `ContactPage` JSON-LD).
- [ ] Update the canonical, Open Graph, Twitter Card, JSON-LD, `robots.txt`, and `sitemap.xml` base URL from `https://indextextile.com` to the final production domain.
- [ ] Convert `images/*.jpg` to optimized `.webp` files and update image references once verified.
- [ ] Connect the Auth modal and Contact inquiry form to a live backend or form endpoint if server-side submission is needed.
- [ ] Once individual course detail pages or a dynamic `course.html?id=...` page are added, update `sitemap.xml` and the `ItemList` JSON-LD in `index.html`.
