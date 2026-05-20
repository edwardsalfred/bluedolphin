# Blue Dolphin Pool Service — Website Build Brief

## Design Direction

**Palette (from logo + competitor research):**
- `--royal: #1947B8` — primary, used for headings, links, primary buttons
- `--navy: #0A1F44` — deep ink and footer surface
- `--teal: #2DBFA5` — accent for active states, hover, small graphic flourishes
- `--water: #E6F4F9` — light pool-water surface tint
- `--sand: #F8FAFC` — page background warmth
- `--paper: #FFFFFF` — card surface
- `--ink: #0B1220` — body text

**Type:**
- Headings: `Bricolage Grotesque` 700/600 (variable, friendly, modern, echoes the logo's bold optimism)
- Body: `Inter` 400/500/600

**Visual style:**
- Photography-first. Real pool water carries the design. No stock smiling families.
- Tile-edge straight lines + occasional curved swoosh accents (echo the dolphin's leap).
- Generous whitespace. Cards with soft shadows, rounded 20px corners.
- Subtle water-shimmer gradient on hero. SVG wave dividers between sections.

**Animation:**
- Scroll-triggered fade-and-rise on every section.
- Parallax depth on hero pool image.
- Number count-up on stats (years in business, pools serviced).
- Hover lift on service cards (translateY(-4px) + shadow bloom).
- Hamburger morph to X on mobile.
- `prefers-reduced-motion` respected (everything still readable without animation).

**What to avoid (lessons from the bottom of the scorecard):**
- Red palette (Kincan) reads emergency, not poolside.
- Stock-photo families (Serenity) tells visitors "we don't have real work to show."
- Generic "Welcome to our website" copy (current Blue Dolphin homepage).
- Service list with no detail (current site).
- No CTA strategy (current site).

## Site Architecture

Single page, scroll-driven. Anchor links from nav. Plus a `/competitive-analysis.html` client deliverable.

1. **Hero** — Headline + subhead + primary CTA + secondary CTA (call). Trust line ("Serving the Pine Belt since [year]").
2. **Trust bar** — Star rating + years in business + "Family-owned" + "Warranty center".
3. **Services** — 4 cards: Monthly Service, Liner Replacement, Equipment Repair, Renovations.
4. **About** — Founder/owner placeholder + story of Blue Dolphin in the Pine Belt.
5. **Process** — How a service call works: Call, Quote, Schedule, Service, Follow-up.
6. **Service area** — Hattiesburg, Petal, Purvis, Sumrall, Oak Grove, Forrest/Lamar counties.
7. **Testimonials** — 3 placeholder testimonial cards with location tags.
8. **Renovation gallery preview** — 4 portfolio shots with hover zoom.
9. **FAQ** — 6 expandable items covering pricing, scheduling, service area, warranties.
10. **CTA block** — "Ready for a worry-free pool?" with quote form trigger and phone.
11. **Footer** — Contact, hours, social, sitemap, Chatbot Boy AI credit.

## Content Framework

### Hero headline options
1. **"Worry-free pools, Pine Belt strong."**
2. **"Your pool, perfectly kept."**
3. **"Cleaner water. Calmer weekends. Hattiesburg's pool team."**

Recommend #1 for the build (most ownable, references the logo's local roots and the existing "worry-free" language the client already uses).

### Subhead
"Weekly service, repairs, and renovations from the Hattiesburg team that's been keeping the Pine Belt cool for over forty years."

### Primary CTA
**"Get a Free Quote"** opens the contact form. Repeated in nav, hero, after every services section, footer.

### Secondary CTA
**"Call 601-544-7319"** as a tel: link, visible on mobile sticky bar.

### Section copy direction
- Lead with what the customer gets (clear water, no surprises) before what we do (chemistry, vacuum, brush).
- Use "you" not "we" in headlines. Switch to "we" inside the body.
- One sentence per idea. No long paragraphs.
- Zero em-dashes. Periods, commas, colons.

### SEO targets (homepage + service sections)
- pool service Hattiesburg MS
- pool cleaning Pine Belt
- pool liner replacement Hattiesburg
- pool equipment repair Mississippi
- pool renovation Hattiesburg

## Conversion Playbook

- **Primary goal:** Quote request via form (name, phone, email, pool type, message).
- **Secondary goal:** Phone call (tracked via `tel:` clicks).
- **Tertiary:** Facebook follow.
- **Social proof:** Star rating + years in business + Google reviews link + Master Pools / certification badges as the client provides them. Three named testimonials with location tags (placeholder ready).
- **Trust signals:** Family-owned, Pine Belt local, warranty center, free quotes, licensed/insured.
- **Friction reducers:** Form is short (5 fields), phone is one tap on mobile, sticky CTA bar at the bottom of mobile viewport.

## Technical Spec

- Stack: HTML, CSS, vanilla JS. No framework. GSAP + ScrollTrigger via CDN.
- Mobile-first responsive. Breakpoints at 720px, 1080px.
- Lighthouse 90+ targets across the board.
- LocalBusiness + Service schema on homepage.
- Lazy loading on all images. AVIF/WebP with PNG/JPG fallback.
- `prefers-reduced-motion` respected.
- Sitemap + robots.txt (with `Disallow: /competitive-analysis.html`).
- `netlify.toml` pins publish dir to `site/`.
- Em-dash audit before commit.

## Deliverables

- `site/index.html` — single-page main site
- `site/competitive-analysis.html` — PDF-ready client report
- `site/css/styles.css`
- `site/js/main.js`
- `site/assets/` — logo, portfolio, founders, favicon
- `site/robots.txt`, `site/sitemap.xml`, `site/404.html`
- `netlify.toml` at root
- `research/` — all four research markdown files
- `README.md`
