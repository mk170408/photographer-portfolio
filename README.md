# Aarav Mehta Photography — Portfolio Website

A premium, responsive, multi-page photographer portfolio built with **HTML5, CSS3, JavaScript, and Bootstrap 5**. Designed with a black, charcoal, warm ivory, and subtle antique gold editorial palette.

## Pages Included

1. **`index.html` (Home)** — Full-screen hero showcase, photographer portrait introduction, stats strip, featured photography collection with lightbox, services preview, client quote, and closing CTA.
2. **`about.html` (About Me)** — Biography, behind-the-scenes editorial feature, signature visual style, career timeline, awards/exhibitions, and selected gear.
3. **`portfolio.html` (Portfolio / Gallery)** — 14 curated photographs across 6 filterable categories (*Wedding, Portrait, Fashion, Nature & Landscape, Travel, Events & Celebrations*) with interactive category filtering and a custom full-screen lightbox (keyboard arrow navigation, Escape to close, touch swipe on mobile).
4. **`services.html` (Services)** — Detailed editorial overview of *Wedding, Pre-wedding, Portrait & Personal, Fashion & Commercial, Product,* and *Event* photography with working enquiry links that pre-fill the booking form.
5. **`packages.html` (Packages)** — Four editable sample tiers (*Basic, Premium, Wedding, Custom*) with pre-filled *Book Now* links and an FAQ accordion.
6. **`contact.html` (Contact)** — Studio details, social links, LinkedIn profile, and a validated booking enquiry form with URL query-parameter pre-selection (`?service=...&package=...`).

## Folder Structure

```text
photographer-portfolio/
├── index.html
├── about.html
├── portfolio.html
├── services.html
├── packages.html
├── contact.html
├── vercel.json
├── README.md
├── css/
│   └── style.css          # Common design tokens, layout, lightbox, animations
├── js/
│   └── main.js            # Common JS: nav, reveal, filtering, lightbox, form
└── assets/
    └── images/            # Optimized progressive JPEGs (~2.2 MB total)
```

## Editing in VS Code

- **Photographer details & copy:** Edit directly in each HTML file.
- **Colors & typography:** Update CSS custom properties inside `:root` at the top of `css/style.css`.
- **Package prices:** Search for `EDITABLE SAMPLE PRICE` inside `packages.html`.
- **Photos:** Replace any file inside `assets/images/` keeping the same filename, or add new gallery items in `portfolio.html` with matching `data-category` attributes.
- **Live booking form emails:** Point `#bookingForm` to a free static form endpoint such as Formspree or Web3Forms.

## Deploying to GitHub & Vercel

1. Push the contents of `photographer-portfolio/` to a GitHub repository.
2. Import the repository in [Vercel](https://vercel.com/) — no build step is needed.
3. Deploy! (`vercel.json` enables clean URLs automatically.)

---

**Designed & Developed by [Parth Patel](https://www.linkedin.com/in/parth-patel-6868a6434/)**
