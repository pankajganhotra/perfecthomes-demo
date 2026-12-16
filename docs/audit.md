# Perfect Homes (perfecthomes.co.in) site audit, 2026-12-16

Crawled with headless Chromium (desktop 1440 and mobile 390) plus Lighthouse mobile. Raw link data: `links-before.json`. Screenshots: `shots/`.

## Broken links and pages
| Where | URL | Status | Impact |
|---|---|---|---|
| Header nav and buttons, every page (9 occurrences across 4 pages) | `/about` | **404** | Real page is `/about.html` (200). Host is Hostinger PHP with no extensionless rewrite. |
| same (11 occurrences) | `/services` | **404** | Real page `/services.html`. The nav item labelled "Properties" points here. |
| same (22 occurrences, every "Talk to an Expert" CTA) | `/contact` | **404** | Real page `/contact.html`. Every primary CTA on the site dead-ends. |
| Nav "Properties" / "Achievements" | `/properties.html`, `/achievements.html` | **404** | No such pages. "Properties" is mislabelled to the services page; "Achievements" is only a home-page anchor. |
| Footer, all pages (20 links) | `#` | dead | Quick Links "Locations", "Investment", "Sell Property" and Legal "Privacy Policy", "Terms & Conditions", "Disclaimer" go nowhere. No privacy/terms pages exist (also needed because the form collects phone and email). |
| Instagram links | `instagram.com/perfecthomesfaridabad/` | 429 to bots | Not a site fault (Instagram rate-limits crawlers); links are fine. |

Working: `tel:+919899579454`, `mailto:perfecthomes1982@gmail.com`, `wa.me/919899579454` (home page only), the `.html` pages, the 33 image/asset files (all 200).

## Content and trust
- Home claims 250+ properties, 12+ locations and 500+ happy buyers, but there is not one listing anywhere on the site. "Current projects" shows four logos with no detail, and its own copy says "detailed listings can be added".
- Home hero float-card claims "24 Premium Residences" with nothing behind it.
- Mojibake on the home page: "looking forâ€”be it" (UTF-8 read as Latin-1) in the Mission card.
- Hero is a 15.6 MB autoplay MP4 (the home page weighs 7.8 MB on mobile).

## Forms, WhatsApp and phone CTAs
- Contact form posts to `send-enquiry.php` (GET returns 405, so the endpoint exists; delivery not tested to avoid sending a real enquiry to the owner). It is email-only and has no confirmation fallback. WhatsApp is not offered as an enquiry route in the form.
- WhatsApp: floating button present on the pages crawled, but the header and every CTA button route to the broken `/contact`.
- Phone: `tel:` link present in header and mobile menu (working).

## SEO / structure
- No LocalBusiness/RealEstateAgent schema, no canonical, no Open Graph tags found on the home page.
- Generic `<title>` per page, no Faridabad keywords in titles of inner pages.
- Lighthouse SEO scores 100 on the current site because it only checks basics; it does not catch that the nav links crawlers follow all 404.

## Mobile
- No horizontal overflow at 390px on any page.
- The hero video area renders as an empty dark block until the 15 MB video loads; on slow data it is the entire first screen.
- Lighthouse accessibility is 78 to 84 on the current site (details not itemised here).

## Lighthouse mobile before (current site)
| Page | Perf | A11y | Best-pr. | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| / | 75 | 84 | 100 | 100 | 4.2 s | 0 | 7,837 KiB |
| /about.html | 70 | 82 | 100 | 100 | 5.5 s | 0 | 790 KiB |
| /services.html | 96 | 79 | 100 | 100 | 2.5 s | 0 | 1,030 KiB |
| /contact.html | 74 | 78 | 100 | 100 | 4.4 s | 0 | 999 KiB |

## Lighthouse mobile after (demo, 6 pages)
| Page | Perf | A11y | Best-pr. | SEO | LCP | CLS | Weight |
|---|---|---|---|---|---|---|---|
| / | 99 | 94 | 100 | 69 | 2.1 s | 0 | 414 KiB |
| /about | 100 | 94 | 100 | 69 | 1.4 s | 0 | 240 KiB |
| /services | 100 | 94 | 100 | 69 | 1.7 s | 0 | 325 KiB |
| /properties | 100 | 94 | 100 | 69 | 1.3 s | 0 | 414 KiB |
| /achievements | 100 | 94 | 100 | 69 | 1.7 s | 0 | 169 KiB |
| /contact | 100 | 95 | 100 | 69 | 1.0 s | 0 | 587 KiB |

SEO 69 on the demo is deliberate: Lighthouse deducts for the `noindex` robots tag we set so the demo never competes with perfecthomes.co.in. Everything else in the SEO category passes.

## What the demo fixes
Working nav and CTAs (clean URLs), real Properties page with type/location/budget/BHK filters (sample data, clearly badged), Achievements page with testimonials (sample, badged), WhatsApp-first enquiry form, LocalBusiness schema, self-hosted fonts, optimised images (7.8 MB home to 414 KB), footer without dead links.
