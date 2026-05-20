# Blue Dolphin Pool Service – Website

Single-page marketing site for Blue Dolphin Pool Service (Hattiesburg, MS). Vanilla HTML, CSS, and JavaScript. No build step.

## Structure

```
.
├── netlify.toml            # publish = "site"
├── vercel.json             # outputDirectory = "site"
├── research/               # Brand + competitor + brief markdown
└── site/                   # Publish directory
    ├── index.html
    ├── competitive-analysis.html
    ├── 404.html
    ├── robots.txt
    ├── sitemap.xml
    ├── css/styles.css
    ├── js/main.js
    └── assets/
```

## Local dev

```bash
cd site
python -m http.server 8765
# open http://localhost:8765
```

## Deploy

### Netlify
Drop the project root into Netlify. `netlify.toml` pins the publish dir to `site/`.

### Vercel
```bash
vercel deploy
# or vercel --prod
```
`vercel.json` sets the output directory.

## Replace these before launch

- `site/assets/founders/owner.jpg` – real founder portrait (about section currently shows a placeholder).
- Testimonials – swap the three placeholder quotes for verified Google reviews.
- Gallery – add 8 to 12 real before/after pool photos.
- `<meta property="og:image">` – generate a real social share image.
- LocalBusiness schema founding date and exact address.
- Form endpoint – the quote form currently uses a `mailto:` fallback. Wire it to Formspree, Basin, or the host's form handler before production.

## Brand tokens

- Royal `#1947B8`
- Navy `#0A1F44`
- Teal `#2DBFA5`
- Water `#E6F4F9`
- Sand `#F7FAFC`

Pulled directly from the logo.

Created by [Chatbot Boy AI](https://www.chatbotboy.ai/).
