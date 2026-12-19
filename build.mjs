// Static site generator: node build.mjs -> site/*.html, site/property/*.html, bundled JS and CSS.
import fs from 'node:fs';
import { build } from 'esbuild';
import { ORIGIN, PHONE, TEL, WA, MAIL, IG, ADDR, SINCE, YEARS, LOCALITIES, LISTINGS, photoOf, gallery, AMENITIES, TESTIMONIALS, PARTNERS } from './src/data.js';

const wa = (t) => `https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const IC = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm-3.6 5.2c-.2 0-.6.1-.8.4-.3.4-.6 1.3-.1 2.6.5 1.4 2.3 3.5 4.6 4.5 1.4.6 2.2.5 2.8.3.6-.2 1.1-.8 1.2-1.3.1-.4.1-.8 0-.9l-1.9-.9c-.2-.1-.4 0-.5.1l-.7.9c-.1.1-.2.2-.4.1-.8-.3-1.7-.9-2.4-1.8-.2-.3-.4-.6-.5-.9 0-.1.1-.2.2-.3l.4-.5c.1-.2.1-.3 0-.5l-.7-1.7c-.1-.3-.3-.3-.5-.3Z"/></svg>',
  ph: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>',
  arr: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  mark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 3 10.5V21h6v-6h6v6h6V10.5L12 3Z"/></svg>',
};
const NAV = [['/properties', 'Properties'], ['/localities', 'Localities'], ['/services', 'Services'], ['/about', 'About'], ['/contact', 'Contact']];
const BUDGETS = [['50', 'Up to ₹50 L'], ['100', 'Up to ₹1 Cr'], ['200', 'Up to ₹2 Cr'], ['400', 'Up to ₹4 Cr'], ['700', 'Up to ₹7 Cr']];
const TYPES = ['Residential', 'Commercial', 'Industrial', 'Plots'];
const LOCIMG = { 'sector-15': ['r/r-front-dusk', 'Modern home on a quiet street at dusk'], 'sector-21c': ['r/r-golden-low', 'Villa in golden light'], 'sector-25': ['industrial', 'Industrial sheds'], 'neharpar': ['r/r-aerial-morning', 'Aerial view of a new sector in morning light'], 'sector-79': ['commercial', 'Retail street frontage'], 'sector-82': ['r/r-day', 'Gated home in daylight'], 'sector-85': ['r/r-night', 'Builder home lit at night'], 'sector-86': ['opps', 'Commercial opportunities'], 'sector-89': ['plots', 'Plotted land'], 'palwal-road': ['location', 'Highway-side location'] };
const typesOf = (l) => [...new Set(LISTINGS.filter((x) => x.loc === l.slug).map((x) => x.type))];
const TYPEFALL = { 'sector-25': ['Industrial'], 'palwal-road': ['Industrial'], 'sector-89': ['Plots'], 'sector-86': ['Commercial'] };
const locTypes = (l) => { const t = typesOf(l); return t.length ? t : TYPEFALL[l.slug] || ['Residential']; };
const pad = (n) => String(n).padStart(2, '0');
const locCard = (l, i, n) => { const [img, alt] = LOCIMG[l.slug]; return `<a class="lc" href="/properties?loc=${l.slug}" aria-label="${l.name}: see sample listings"><span class="lc-no">${pad(i + 1)}</span><img src="/img/${img}.webp" alt="${alt}" width="900" height="600" loading="lazy" draggable="false"><span class="lc-b"><span class="lc-z">${l.zone}</span><b>${l.name}</b><span class="lc-p">${l.psf} / sq ft <i>Sample</i></span><span class="lc-t">${locTypes(l).join(' · ')}</span></span></a>`; };

const biz = {
  '@context': 'https://schema.org', '@type': 'RealEstateAgent', '@id': ORIGIN + '/#business', name: 'Perfect Homes',
  description: 'Real-estate advisory for residential, commercial, industrial and plot opportunities in Faridabad and Delhi-NCR.',
  url: ORIGIN + '/', telephone: TEL, email: MAIL, foundingDate: String(SINCE), image: ORIGIN + '/img/r/hero-poster.webp',
  address: { '@type': 'PostalAddress', streetAddress: 'SCO No. 163, Omaxe World Street, Sector 79', addressLocality: 'Faridabad', addressRegion: 'Haryana', addressCountry: 'IN' },
  areaServed: ['Faridabad', 'Greater Faridabad', 'Delhi-NCR'], sameAs: [IG],
};

const wrap = ({ title, desc, body, path, schema, home = false, cur = '', preload = '' }) => `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow"><link rel="canonical" href="${ORIGIN + path}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${ORIGIN}/img/r/r-front-dusk.webp"><meta name="theme-color" content="#0d120f">
<link rel="icon" type="image/png" href="/img/favicon.png"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/instrument-serif-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/geist-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>${preload}
<link rel="stylesheet" href="/site.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema)}</script>` : ''}
</head><body class="${home ? 'home' : ''}">
<div class="concept" role="note"><b>Concept by TVC</b>, not the official Perfect Homes site. A design demo built from their public website.</div>
<header class="hdr"><div class="wrap"><a class="logo" href="/"><i>${IC.mark}</i><span>Perfect Homes<small>Faridabad · since ${SINCE}</small></span></a>
<nav class="nav" id="nav" aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}"${cur === h ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
<div class="hdr-r"><a class="btn btn-sun btn-sm" href="${wa('Hi Perfect Homes, I would like to talk about a property.')}">${IC.wa}Talk to us</a></div>
<button class="tog" id="tog" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div></header>
<main id="main">${body}</main>
<footer class="ftr"><div class="wrap"><div class="cols">
<div><div class="big">Perfect Homes</div><p>Residential, commercial, industrial and plots across Faridabad and Delhi-NCR. Honest advice since ${SINCE}.</p></div>
<div><p class="h4">Explore</p>${NAV.map(([h, l]) => `<a href="${h}">${l}</a>`).join('')}</div>
<div><p class="h4">Localities</p>${LOCALITIES.slice(0, 6).map((l) => `<a href="/localities#${l.slug}">${l.name}</a>`).join('')}</div>
<div><p class="h4">Contact</p><a href="tel:${TEL}">${PHONE}</a><a href="mailto:${MAIL}">${MAIL}</a><a href="${IG}" rel="noopener">Instagram @perfecthomesfaridabad</a><p style="font-size:1rem;margin-top:8px">${ADDR}</p></div></div>
<p class="legal">Concept by TVC, not the official Perfect Homes site. Listings, prices, renders, locality figures and testimonials marked “Sample” or “Indicative” are placeholders for demonstration only. Logo mark, copy, phone number, photos and partner logos belong to Perfect Homes and their partners.</p></div></footer>
<div class="dock"><a class="c" href="tel:${TEL}" aria-label="Call Perfect Homes">${IC.ph}<span class="sr">Call</span></a><a class="w" href="${wa('Hi Perfect Homes, I found you online and want to know more.')}">${IC.wa}WhatsApp us</a></div>
<script src="/site.js" defer></script></body></html>`;

// ---------- pieces
const cta = (h = 'Tell us what you need. <em>We’ll do the looking.</em>', p = 'Send your requirement on WhatsApp. A real person replies with a shortlist, usually the same day.') => `<section class="sec" style="padding-top:0"><div class="wrap"><div class="cta" data-r><h2>${h}</h2><p class="lead">${p}</p><div class="acts"><a class="btn btn-wa" href="${wa('Hi Perfect Homes, please shortlist properties for me.')}">${IC.wa}Chat on WhatsApp</a><a class="btn btn-line" style="color:#f5f2eb;border-color:rgba(255,255,255,.3)" href="tel:${TEL}">Call ${PHONE}</a></div></div></div></section>`;
const card = (l) => `<a class="pc" href="/property/${l.slug}" data-id="${l.id}" data-type="${l.type}" data-loc="${l.loc}" data-lo="${l.lo}" data-bhk="${l.bhk}"><div class="ph"><span class="badge"><span class="chip dk">${l.type}</span><span class="chip">${l.status}</span></span><span class="sample-tag chip s">Sample</span><img src="${photoOf(l)}" alt="${l.title}, ${l.locName}" width="1200" height="800" loading="lazy" style="object-position:${(l.id * 17) % 60 + 20}% 50%"></div><div class="b"><span class="loc">${l.locName}, Faridabad</span><h3>${l.title}</h3><div class="price">${l.price}</div><div class="specs">${l.bhk ? `<span>${l.bhk} BHK</span>` : ''}<span>${l.area}</span>${l.baths ? `<span>${l.baths} baths</span>` : ''}</div></div><span class="go">${IC.arr}</span></a>`;

// schematic map: Old Faridabad NW, Greater Faridabad SE
const mapSvg = (pins = true) => `<svg viewBox="0 0 1000 680" role="img" aria-label="Schematic map of Faridabad localities with listing prices" preserveAspectRatio="xMidYMid meet">
<rect width="1000" height="680" fill="#e3e7d8"/>
<path d="M0 0H330C300 60 250 100 190 120S60 150 0 200Z" fill="#d3dcc0"/><path d="M0 430C60 470 130 540 180 680H0Z" fill="#d3dcc0"/>
<path d="M760 0H1000V230C930 190 870 130 840 80S790 20 760 0Z" fill="#cfdceb" opacity=".7"/>
<g fill="none" stroke="#f9f7f1" stroke-width="14" stroke-linecap="round"><path d="M60 80C260 180 400 300 560 400S820 520 960 560"/><path d="M450 0C470 160 470 300 560 400"/><path d="M560 400C520 520 470 600 450 680"/><path d="M560 400C640 330 720 280 1000 250"/></g>
<g fill="none" stroke="#f9f7f1" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M0 300C100 310 200 330 330 300S520 230 700 260"/><path d="M300 120C330 250 400 330 520 460S640 640 700 680"/><path d="M600 540C700 520 800 520 1000 520"/></g>
<path d="M90 60C230 160 360 270 480 360" fill="none" stroke="#7b4ea3" stroke-width="3.5" stroke-dasharray="1 9" stroke-linecap="round"/>
${[[90, 60], [180, 128], [265, 196], [340, 258], [420, 320], [480, 360]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5.5" fill="#fff" stroke="#7b4ea3" stroke-width="3"/>`).join('')}
<text x="104" y="46" font-size="12" fill="#6b3f94" font-weight="600" font-family="Geist,sans-serif">Violet Line (metro)</text>
<text x="470" y="26" font-size="11" fill="#6a7467" font-family="Geist,sans-serif" letter-spacing="1.5">NH-19 · TO DELHI</text><text x="40" y="640" font-size="11" fill="#6a7467" font-family="Geist,sans-serif" letter-spacing="1.5">ARAVALLI</text><text x="880" y="40" font-size="11" fill="#5a7690" font-family="Geist,sans-serif" letter-spacing="1.5">YAMUNA</text><text x="460" y="664" font-size="11" fill="#6a7467" font-family="Geist,sans-serif" letter-spacing="1.5">TO PALWAL</text>
${LOCALITIES.map((l) => `<text x="${l.x}" y="${l.y + 38}" text-anchor="middle" font-size="11" fill="#4d574f" font-family="Geist,sans-serif" letter-spacing="1" opacity=".75">${l.name.toUpperCase()}</text>`).join('')}
${pins ? LISTINGS.map((l) => { const t = `₹${l.lo >= 100 ? +(l.lo / 100).toFixed(1) + ' Cr' : l.lo + ' L'}`; const w = t.length * 8 + 22; return `<g class="pin" data-id="${l.id}" tabindex="0" role="button" aria-label="${l.title}, ${l.locName}, from ${t}"><rect x="${l.x - w / 2}" y="${l.y - 15}" width="${w}" height="30" rx="15"/><text x="${l.x}" y="${l.y + 5}" text-anchor="middle">${t}</text></g>`; }).join('') : ''}
</svg>`;

// illustrative floor plans (not to scale)
const ROOMS = {
  2: [['Living', 0, 0, 200, 140], ['Kitchen', 200, 0, 200, 100], ['Utility', 200, 100, 80, 40], ['Bath', 280, 100, 120, 40], ['Bedroom 1', 0, 140, 200, 140], ['Bath', 200, 140, 70, 140], ['Bedroom 2', 270, 140, 130, 140]],
  3: [['Living', 0, 0, 180, 130], ['Dining', 180, 0, 110, 130], ['Kitchen', 290, 0, 110, 90], ['Utility', 290, 90, 110, 40], ['Master bedroom', 0, 130, 150, 150], ['Bath', 150, 130, 60, 70], ['Dress', 150, 200, 60, 80], ['Bedroom 2', 210, 130, 100, 150], ['Bedroom 3', 310, 130, 90, 150]],
  4: [['Lounge', 0, 0, 200, 140], ['Dining', 200, 0, 120, 140], ['Kitchen', 320, 0, 80, 100], ['Pantry', 320, 100, 80, 40], ['Master suite', 0, 140, 130, 140], ['Bedroom 2', 130, 140, 90, 140], ['Bedroom 3', 220, 140, 90, 140], ['Bedroom 4', 310, 140, 90, 140]],
  5: [['Double-height lounge', 0, 0, 200, 150], ['Dining', 200, 0, 110, 150], ['Kitchen', 310, 0, 90, 100], ['Staff', 310, 100, 90, 50], ['Master suite', 0, 150, 120, 130], ['Bedroom 2', 120, 150, 70, 130], ['Bedroom 3', 190, 150, 70, 130], ['Bedroom 4', 260, 150, 70, 130], ['Study', 330, 150, 70, 130]],
  Commercial: [['Reception', 0, 0, 140, 100], ['Open office', 140, 0, 260, 200], ['Cabin', 0, 100, 140, 100], ['Meeting', 0, 200, 140, 80], ['Pantry', 140, 200, 110, 80], ['Washrooms', 250, 200, 150, 80]],
  Industrial: [['Production floor', 0, 0, 400, 190], ['Office', 0, 190, 120, 90], ['Store', 120, 190, 110, 90], ['Loading bay', 230, 190, 170, 90]],
  Plots: [],
};
const plan = (l) => {
  if (l.type === 'Plots') { const y = parseInt(l.area); return `<svg viewBox="0 0 400 300" role="img" aria-label="Plot outline"><rect class="rm" x="40" y="30" width="320" height="220" fill="#faf8f3"/><rect x="70" y="60" width="260" height="130" fill="none" stroke="#111713" stroke-dasharray="6 5" stroke-width="1.5"/><text x="200" y="130" text-anchor="middle">Buildable area (setbacks)</text><text class="dim" x="200" y="272" text-anchor="middle">≈ ${y} sq yd · frontage ${y === 200 ? '30 ft' : '25 ft'}</text><text class="dim" x="20" y="145" transform="rotate(-90 20 145)" text-anchor="middle">DEPTH</text><text x="200" y="20" text-anchor="middle" class="dim">ROAD · ${l.facing.toUpperCase()}-FACING</text></svg>`; }
  const rooms = ROOMS[l.bhk || l.type];
  return `<svg viewBox="-6 -6 412 292" role="img" aria-label="Illustrative floor plan">${rooms.map(([n, x, y, w, h]) => `<rect class="rm" x="${x}" y="${y}" width="${w}" height="${h}"/><text x="${x + w / 2}" y="${y + h / 2 + 4}" text-anchor="middle">${n}</text>`).join('')}</svg>`;
};

const out = {};
const page = (file, o) => { out[file] = wrap(o); };

// ---------- HOME
const featured = [1, 3, 0, 5, 2, 8].map((i) => LISTINGS[i]);
page('index.html', {
  home: true, path: '/', schema: biz,
  title: `Perfect Homes | Property Advisors in Faridabad & Delhi-NCR since ${SINCE}`,
  desc: `Perfect Homes has advised Faridabad buyers since ${SINCE}: residential, commercial, industrial and plots across Faridabad and Delhi-NCR. Search by locality, type and budget.`,
  preload: '\n<link rel="preload" as="image" href="/img/r/hero-poster.webp" media="(min-width:701px)" fetchpriority="high">\n<link rel="preload" as="image" href="/img/r/hero-poster-m.webp" media="(max-width:700px)" fetchpriority="high">',
  body: `
<section class="hero" id="hero3d" data-delay="4500"><picture><source media="(max-width:700px)" srcset="/img/r/hero-poster-m.webp"><img src="/img/r/hero-poster.webp" alt="A modern two-storey home with a pool at golden hour" width="1600" height="1000" fetchpriority="high"></picture><canvas aria-hidden="true"></canvas>
<div class="wrap hero-in"><div><p class="eyebrow">Faridabad · Delhi-NCR · since ${SINCE}</p><h1>Find the address that <em>fits your life.</em></h1><p class="sub">Homes, shops, sheds and plots across Faridabad, chosen by advisors who have watched this city grow for ${YEARS} years.</p></div>
<form class="search" action="/properties" role="search" aria-label="Search properties">
<label><span>Locality</span><select name="loc"><option value="">Anywhere in Faridabad</option>${LOCALITIES.map((l) => `<option value="${l.slug}">${l.name}</option>`).join('')}</select></label>
<label><span>Property type</span><select name="type"><option value="">Any type</option>${TYPES.map((t) => `<option>${t}</option>`).join('')}</select></label>
<label><span>Budget</span><select name="bud"><option value="">Any budget</option>${BUDGETS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
<button class="btn btn-sun" type="submit">Search</button></form>
<div class="sunbar"><div class="t"><label for="sun" class="sr">Time of day</label><span aria-hidden="true">☀</span><output id="sunout" for="sun">5:36 PM · Golden hour</output><input id="sun" type="range" min="5.5" max="21" step="0.05" value="17.6"><button type="button" data-h="8">Morning</button><button type="button" data-h="12.5">Noon</button><button type="button" data-h="17.8">Golden</button><button type="button" data-h="20.4">Night</button><button type="button" data-h="now">Now</button></div><span class="cue">Move the sun. The light on this home follows the hour.</span></div></div></section>

<section class="sec"><div class="wrap split"><div data-r><p class="eyebrow">Our story</p><div class="big-num" aria-label="${YEARS} years">${YEARS}<em style="font-size:1rem;letter-spacing:0"> years in Faridabad</em></div></div>
<div data-r><h2>Advice that starts with <em>listening.</em></h2><p class="lead" style="margin:20px 0 28px">Perfect Homes has helped Faridabad families and businesses find the right property since ${SINCE}. We tell you what a location is really like, what the price is really for, and when to wait.</p>
<div class="stats" style="grid-template-columns:repeat(3,1fr)"><div><strong>250+</strong><span>Properties*</span></div><div><strong>12+</strong><span>NCR locations*</span></div><div><strong>500+</strong><span>Happy buyers*</span></div></div><p class="small" style="margin-top:12px">*As stated by Perfect Homes.</p></div></div></section>

<section class="sec alt"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">Featured · sample listings</p><h2>Seen from the map, <em>chosen for the street.</em></h2></div><a class="btn btn-ink" href="/properties">All properties ${IC.arr}</a></div>
<div class="grid g3">${featured.map((l) => `<div data-r>${card(l)}</div>`).join('')}</div></div></section>

<section class="sec lrow" id="localities-row" aria-labelledby="lr-h"><div class="wrap"><div class="sec-head"><div><p class="eyebrow">Locality guides</p><h2 id="lr-h">Know the sector <em>before you visit.</em></h2></div><div class="lr-meta"><span class="lr-count" aria-hidden="true"><b id="lr-n">01</b> / ${pad(LOCALITIES.length)}</span><a class="btn btn-line" href="/localities">All guides ${IC.arr}</a></div></div></div>
<div class="lr-vp" tabindex="0" role="region" aria-label="Faridabad localities, scroll sideways"><div class="lr-track" id="lr-track">${LOCALITIES.map((l, i) => locCard(l, i, LOCALITIES.length)).join('')}</div></div><p class="wrap small lr-note">Price per sq ft is indicative and marked Sample. Tap a locality to see its sample listings.</p></section>

<section class="sec alt" id="plot-home" aria-labelledby="ph-h"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">Plot to home · sample render</p><h2 id="ph-h">From an empty plot <em>to the keys.</em></h2></div></div>
<div class="cmp" id="cmp" data-r><img class="cmp-a" src="/img/r/plot-after.webp" alt="The finished two-storey home with a pool, sample render" width="1400" height="840" loading="lazy"><img class="cmp-b" src="/img/r/plot-before.webp" alt="The same plot before building: bare land with a boundary line, sample render" width="1400" height="840" loading="lazy"><span class="cmp-l cmp-lb">Empty plot</span><span class="cmp-l cmp-la">Finished home</span><span class="chip cmp-s">Sample render</span><span class="cmp-bar" aria-hidden="true"><i></i></span><input class="cmp-r" id="cmp-r" type="range" min="0" max="100" step="1" value="50" aria-label="Reveal the finished home. Drag left for the empty plot, right for the finished home" aria-valuetext="Half plot, half home"></div>
<p class="small cmp-note">Drag the handle, or use the arrow keys. Illustrative 3D renders; not a specific property.</p></div></section>

<section class="sec dark"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">How we work</p><h2>Four steps. <em>No pressure.</em></h2></div></div>
<div class="steps">${[['Tell us what you need', 'Budget, sector, purpose. Five minutes on WhatsApp or the phone.'], ['A short, honest list', 'Three to five options we would put our own name on, with the downsides said out loud.'], ['Visit and compare', 'Site visits in one weekend. We bring the numbers: price per sq ft, society health, commute.'], ['Close with confidence', 'Booking, paperwork and handover support until the keys are in your hand.']].map(([t, d]) => `<div class="step" data-r><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>

<section class="sec" id="trust"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">Trust</p><h2>Recognised, <em>and reachable.</em></h2></div></div>
<div class="split" style="margin-bottom:56px"><div class="frame w" data-r><img src="/img/awards.webp" alt="The Perfect Homes team receiving the Star of Excellence award" width="1100" height="764" loading="lazy"></div><div data-r><h3 style="font-size:2.4rem">Star of Excellence</h3><p class="lead" style="margin-top:12px">Our team was honoured for transparent guidance. We are still the same few people you can call directly on <a href="tel:${TEL}">${PHONE}</a>.</p></div></div>
<div class="quotes">${TESTIMONIALS.map(([q, w]) => `<figure class="q" data-r><span class="chip">Sample testimonial</span><p>${q}</p><small>${w}</small></figure>`).join('')}</div>
<p class="small" style="margin:14px 0 48px">Testimonials are placeholders. Real client reviews replace them at launch, with permission.</p>
<p class="eyebrow" style="margin-bottom:16px">Builder partners</p><div class="logos">${PARTNERS.map(([i, t]) => `<div><img src="/img/${i}.webp" alt="${t}" loading="lazy"></div>`).join('')}</div></div></section>
${cta()}`,
});

// ---------- PROPERTIES
page('properties.html', {
  path: '/properties', cur: '/properties',
  title: 'Properties in Faridabad | Map and List | Perfect Homes', desc: 'Browse sample homes, SCOs, industrial sheds and plots in Faridabad on a map or list. Filter by locality, type, budget and BHK, then enquire on WhatsApp.',
  body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">Properties</p><h1>Every listing, <em>on the map.</em></h1><p class="lead">Pick a sector, a type and a budget. Tap a price on the map or a card in the list.</p></div></section>
<div class="fbar"><div class="wrap"><form id="f" aria-label="Filter properties">
<label><span>Locality</span><select name="loc"><option value="">All localities</option>${LOCALITIES.map((l) => `<option value="${l.slug}">${l.name}</option>`).join('')}</select></label>
<label><span>Type</span><select name="type"><option value="">All types</option>${TYPES.map((t) => `<option>${t}</option>`).join('')}</select></label>
<label><span>Max budget</span><select name="bud"><option value="">Any</option>${BUDGETS.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>
<label><span>Bedrooms</span><select name="bhk"><option value="">Any</option><option value="2">2 BHK</option><option value="3">3 BHK</option><option value="4">4+ BHK</option></select></label>
<div class="seg" role="group" aria-label="View"><button type="button" data-v="list" aria-pressed="false">List</button><button type="button" data-v="split" aria-pressed="true">Split</button><button type="button" data-v="map" aria-pressed="false">Map</button></div></form></div></div>
<div class="wrap"><p class="note" style="margin-top:20px"><b>Sample data.</b> Listings, prices, renders and map positions are placeholders showing how the page works. Real inventory replaces them at launch.</p><p class="count" id="count" aria-live="polite"></p>
<div class="lp" id="lp" data-view="split"><div class="list">${LISTINGS.map(card).join('')}<div class="empty" id="empty" hidden><p>No sample listing matches these filters.</p><p style="margin-top:16px"><a class="btn btn-wa" href="${wa('Hi Perfect Homes, I could not find what I need on the site. Here is my requirement:')}">${IC.wa}Tell us your requirement</a></p></div></div>
<div class="mapbox">${mapSvg()}<span class="map-note">Schematic map, not to scale</span><a class="mp-card" id="mpcard" href="#" hidden><img src="" alt="" width="96" height="80"><span><b></b><small></small></span></a></div></div></div>
${cta()}`,
});

// ---------- PROPERTY DETAIL
const mlLabel = (l) => l.type === 'Plots' ? 'Plot' : l.bhk ? `${l.bhk} BHK` : l.type;
for (const l of LISTINGS) {
  const g = gallery(l), lc = LOCALITIES.find((x) => x.slug === l.loc), msg = `Hi Perfect Homes, I am interested in the ${l.title} in ${l.locName} (sample listing on the website). Please share details and a visit slot.`;
  const sch = { '@context': 'https://schema.org', '@type': 'RealEstateListing', name: l.title, url: `${ORIGIN}/property/${l.slug}`, offers: { '@type': 'Offer', priceCurrency: 'INR', price: l.lo * 1e5 }, about: { '@type': 'Residence', address: { '@type': 'PostalAddress', addressLocality: l.locName + ', Faridabad', addressCountry: 'IN' } }, provider: { '@id': ORIGIN + '/#business' } };
  out[`property/${l.slug}.html`] = wrap({
    path: `/property/${l.slug}`, cur: '/properties', schema: [biz, sch],
    title: `${l.title}, ${l.locName} Faridabad | Perfect Homes`, desc: `${l.title} in ${l.locName}, Faridabad: ${l.price}, ${l.area}. Sample listing with floor plan, EMI calculator and WhatsApp enquiry.`,
    body: `<div class="wrap"><p class="crumb"><a href="/properties">Properties</a> / <a href="/localities#${l.loc}">${l.locName}</a> / ${l.title}</p>
<div class="gal">${g.slice(0, 3).map((s, i) => `<button type="button" data-full="${s}" aria-label="Open photo ${i + 1}"><img src="${s}" alt="${l.title}, view ${i + 1}" width="1200" height="800" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></button>`).join('')}</div>
<p class="small" style="margin-top:10px">Sample listing. Images are illustrative renders and photos from Perfect Homes, not this exact property.</p>
<div class="det"><div><div style="display:flex;gap:8px;margin-bottom:14px"><span class="chip dk">${l.type}</span><span class="chip" style="background:#fff">${l.status}</span><span class="chip s">Sample</span></div>
<h1>${l.title}</h1><p class="lead" style="margin-top:12px">${l.locName}, Faridabad · ${lc.zone}</p><div class="price">${l.price}</div>
<div class="facts"><div><b>${mlLabel(l)}</b><span>Configuration</span></div><div><b>${l.area}</b><span>Area</span></div><div><b>${l.baths || '-'}</b><span>Bathrooms</span></div><div><b>${l.facing}</b><span>Facing</span></div></div>
<h2>About this property</h2><p class="lead">${l.title} in ${l.locName}. ${lc.tag} ${l.status === 'Ready to move' ? 'Ready for possession.' : l.status === 'Plot' ? 'Registry-ready plot, title to be verified by our team.' : 'Under construction, possession timeline to be confirmed with the developer.'} ${l.floors !== 'Plot' ? `Building: ${l.floors}.` : ''}</p>
<h2>Floor plan</h2><div class="plan">${plan(l)}</div><p class="small" style="margin-top:10px">Illustrative layout, not to scale. The real plan is shared on enquiry.</p>
<h2>Amenities</h2><ul class="tags" style="padding:0">${AMENITIES[l.type].map((a) => `<li>${a}</li>`).join('')}</ul>
<h2>The neighbourhood</h2><p class="lead">${lc.best}</p><p style="margin-top:14px"><a class="link" href="/localities#${l.loc}">Read the ${l.locName} guide</a></p></div>
<aside class="side"><div class="card"><div class="eyebrow">Interested?</div><h3 style="margin:10px 0 18px">Talk to Bharat’s team</h3><div style="display:grid;gap:10px"><a class="btn btn-wa" href="${wa(msg)}">${IC.wa}Enquire on WhatsApp</a><a class="btn btn-ink" href="tel:${TEL}">Call ${PHONE}</a></div></div>
<form class="card emi" id="emi" data-price="${l.lo}" aria-label="EMI calculator"><div class="eyebrow">EMI calculator</div><output class="big" id="emiv" aria-live="polite"></output><span class="small">per month on ₹ ${l.lo >= 100 ? +(l.lo / 100).toFixed(2) + ' Cr' : l.lo + ' L'}</span>
<label>Down payment <b id="dpv"></b><input type="range" name="dp" min="10" max="60" step="5" value="20"></label><label>Interest rate <b id="ratev"></b><input type="range" name="rate" min="7" max="12" step="0.05" value="8.75"></label><label>Tenure <b id="yrsv"></b><input type="range" name="yrs" min="5" max="30" step="1" value="20"></label>
<div class="bar" aria-hidden="true"><i id="bp"></i><u id="bi"></u></div><div class="lg"><span id="lp1"></span><span id="li1"></span></div><p class="small" style="margin-top:12px">Indicative. Actual rate depends on your lender.</p></form></div></aside></div></div>
<div class="lb" id="lb" role="dialog" aria-modal="true" aria-label="Photo"><button type="button" aria-label="Close">✕</button><img src="" alt=""></div>
${cta('Want a visit this weekend?', 'Tell us a day and we will line up this property and two alternatives.')}`,
  });
}

// ---------- LOCALITIES
page('localities.html', {
  path: '/localities', cur: '/localities', schema: biz,
  title: 'Faridabad Locality Guides | Prices, Schools, Metro | Perfect Homes', desc: 'Sector-by-sector guides to Faridabad: indicative prices, schools, metro access and who each locality suits. From Sector 15 to Greater Faridabad.',
  body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">Locality guides</p><h1>Know the sector <em>before you visit.</em></h1><p class="lead">Prices per sq ft, schools, metro and who each sector suits. Figures are indicative and verified with you before you decide.</p></div></section>
<div class="wrap"><p class="note" style="margin-bottom:28px"><b>Indicative figures.</b> Price ranges, distances and school names are a starting guide from public knowledge, not a quote. Our team confirms current numbers on request.</p>
<div class="lg-layout"><nav class="lg-nav" aria-label="Localities">${LOCALITIES.map((l) => `<a href="#${l.slug}">${l.name}<small>${l.zone.replace('Greater Faridabad', 'Greater')}</small></a>`).join('')}</nav>
<div>${LOCALITIES.map((l) => `<article class="lg-card" id="${l.slug}" data-r><div class="eyebrow z">${l.zone}</div><h2>${l.name}</h2><p>${l.tag}</p>
<div class="kv"><div><span>Price per sq ft</span><b>${l.psf}</b></div><div><span>Typical ticket</span><b>${l.ticket}</b></div><div><span>Suits</span><b>${l.best.replace(/\.$/, '')}</b></div><div class="w2"><span>Metro</span><b>${l.metro}</b></div><div><span>Schools</span><b>${l.schools.filter((s) => s !== '—').join('; ') || 'To confirm'}</b></div></div>
<ul>${l.vibe.map((v) => `<li>${v}</li>`).join('')}</ul><p style="margin:26px 0 0"><a class="btn btn-ink btn-sm" href="/properties?loc=${l.slug}">See ${l.name} listings ${IC.arr}</a></p></article>`).join('')}</div></div></div>
${cta()}`,
});

// ---------- SERVICES
const SERV = [['Residential', 'Apartments, builder floors and villas. We shortlist by commute, society health and resale, not just price.', 'Residential'], ['Commercial', 'SCOs, shops and office floors, with a straight view of footfall, rental yield and location.', 'Commercial'], ['Industrial', 'Sheds, warehouses and units matched to power, access and load needs.', 'Industrial'], ['Plots', 'Residential and investment plots in growing sectors, with title and registry checked.', 'Plots']];
page('services.html', {
  path: '/services', cur: '/services', schema: biz,
  title: 'Property Services in Faridabad | Residential, Commercial, Plots | Perfect Homes', desc: 'Residential, commercial, industrial and plot advisory in Faridabad and Delhi-NCR, with end-to-end buying support from Perfect Homes.',
  body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">Services</p><h1>Every kind of property, <em>one honest advisor.</em></h1></div></section>
<section class="sec" style="padding-top:0"><div class="wrap">${SERV.map(([t, d, ty], i) => `<div class="svc-row" data-r><span class="n">0${i + 1}</span><h3>${t}</h3><p>${d}</p><a class="btn btn-line btn-sm" href="/properties?type=${ty}">Browse ${t.toLowerCase()}</a></div>`).join('')}</div></section>
<section class="sec dark"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">What’s included</p><h2>From the first call <em>to the keys.</em></h2></div></div><div class="steps">${[['Requirement mapping', 'Budget, purpose and timeline, written down so we both stay honest.'], ['Shortlist and site visits', 'Curated options, visits scheduled in one go.'], ['Price and paperwork check', 'We compare against the sector’s real range and review documents with you.'], ['Booking to handover', 'Loan help, registry and possession support.']].map(([t, d]) => `<div class="step" data-r><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${cta()}`,
});

// ---------- ABOUT
page('about.html', {
  path: '/about', cur: '/about', schema: biz,
  title: `About Perfect Homes | Faridabad real estate advisors since ${SINCE}`, desc: `Perfect Homes, led by owner Bharat Arora, has advised Faridabad buyers since ${SINCE}. Honest communication, local insight and personal guidance.`,
  body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">About</p><h1>A property is not <em>a transaction.</em></h1><p class="lead">It is a decision about your lifestyle, your future and your investment. That is how we have worked since ${SINCE}.</p></div></section>
<section class="sec" style="padding-top:20px"><div class="wrap split"><div class="frame w" data-r><img src="/img/vision.webp" alt="A contemporary home with a pool and landscaped outdoor space" width="1200" height="675" loading="lazy"></div><div class="prose" data-r><p class="lead" style="margin-bottom:20px">We believe a home is a place where aspirations take shape and families grow. Our approach is built around understanding what people truly need.</p><p>We help buyers discover carefully selected residential and commercial properties across Delhi-NCR, with a focus on transparency, market understanding and personalised guidance.</p><p><b style="color:var(--ink)">Perfect Homes: because the right space can make all the difference.</b></p></div></div></section>
<section class="sec alt"><div class="wrap"><div class="team-card" data-r><img src="/img/owner.webp" alt="Bharat Arora, owner of Perfect Homes" width="700" height="995" loading="lazy"><div><p class="eyebrow">Meet the owner</p><h2 style="font-size:2.8rem;margin:10px 0">Bharat Arora</h2><p class="lead">Finding the right property starts with listening. Clear, personal guidance, so every buyer makes a confident decision that feels right for their future.</p><p style="margin-top:20px"><a class="btn btn-wa" href="${wa('Hi Bharat, I would like to speak with you about a property.')}">${IC.wa}Message Bharat</a></p></div></div></div></section>
<section class="sec dark"><div class="wrap"><div class="sec-head" data-r><div><p class="eyebrow">Our foundation</p><h2>Vision, mission <em>and values.</em></h2></div></div><div class="steps" style="grid-template-columns:repeat(3,1fr)">${[['Vision', 'A trusted real-estate advisory partner across Delhi-NCR, helping people make confident property decisions through local insight and considered options.'], ['Mission', 'To make finding and buying a property simpler, more transparent and personal, from first conversation to purchase.'], ['Values', 'Honest communication, thoughtful advice and each client’s needs first, grounded in strong relationships with buyers, developers and owners.']].map(([t, d]) => `<div class="step" data-r><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>
${cta()}`,
});

// ---------- CONTACT
page('contact.html', {
  path: '/contact', cur: '/contact', schema: biz,
  title: 'Contact Perfect Homes | Omaxe World Street, Sector 79, Faridabad', desc: 'Contact Perfect Homes at SCO 163, Omaxe World Street, Sector 79, Faridabad. Call 98995 79454 or send your requirement on WhatsApp.',
  body: `<section class="ph-hero"><div class="wrap"><p class="eyebrow">Contact</p><h1>Tell us what <em>you are looking for.</em></h1><p class="lead">Fill this in and it opens in WhatsApp, ready to send. A real person replies.</p></div></section>
<section class="sec" style="padding-top:20px"><div class="wrap split vp-split" style="align-items:start"><form class="form" id="enq" data-wa="${WA}" novalidate data-r><p class="hp"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></p>
<div><span class="small" id="iam">I want to</span><div class="opts" role="radiogroup" aria-labelledby="iam" style="margin-top:8px">${['Buy', 'Invest', 'Sell', 'Rent'].map((v, i) => `<label><input type="radio" name="intent" value="${v}"${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></div>
<div class="two"><label>Name<input name="name" autocomplete="name"></label><label>Phone<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Optional"></label></div>
<div><span class="small" id="q-loc">Locality</span><div class="opts" role="radiogroup" aria-labelledby="q-loc" style="margin-top:8px">${['Not sure yet', ...LOCALITIES.map((l) => l.name)].map((v, i) => `<label><input type="radio" name="loc" value="${i ? v : ''}"${i ? '' : ' checked'}><span>${v}</span></label>`).join('')}</div></div>
<div><span class="small" id="q-type">Property type</span><div class="opts" role="radiogroup" aria-labelledby="q-type" style="margin-top:8px">${TYPES.map((t, i) => `<label><input type="radio" name="ptype" value="${t}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></div>
<div><span class="small" id="q-bud">Budget</span><div class="opts" role="radiogroup" aria-labelledby="q-bud" style="margin-top:8px">${[['', 'Open'], ...BUDGETS.map(([v, t]) => [t, t])].map(([v, t], i) => `<label><input type="radio" name="budget" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></div>
<div><span class="small" id="q-day">Visit day</span><div class="opts days" id="days" role="radiogroup" aria-labelledby="q-day" style="margin-top:8px"><label><input type="radio" name="day" value="" checked><span>Decide later</span></label></div></div>
<div><span class="small" id="q-time">Visit time</span><div class="opts" role="radiogroup" aria-labelledby="q-time" style="margin-top:8px">${[['', 'Any time'], ['10:00 AM', '10 AM'], ['12:00 PM', '12 PM'], ['3:00 PM', '3 PM'], ['5:00 PM', '5 PM']].map(([v, t], i) => `<label><input type="radio" name="time" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></div>
<label>Anything else<textarea name="msg" rows="3"></textarea></label>
<button class="btn btn-wa" type="submit">${IC.wa}Send on WhatsApp</button><p class="small">This opens WhatsApp with your details filled in. Nothing is stored on this site.</p></form>
<div class="vp-col" data-r><aside class="pass" id="pass" aria-label="Your visit pass preview"><div class="pass-top"><span class="pass-k">Visit pass</span><span class="chip">Sample</span></div><p class="pass-n" id="p-name">Your name</p><dl class="pass-g"><div><dt>Locality</dt><dd id="p-loc">Not sure yet</dd></div><div><dt>Type</dt><dd id="p-type">Residential</dd></div><div><dt>Budget</dt><dd id="p-bud">Open</dd></div><div><dt>When</dt><dd id="p-when">To be agreed</dd></div></dl><div class="pass-stub"><span>Ref <b id="p-ref">PH-0000</b></span><span class="pass-bar" aria-hidden="true"></span></div></aside></div></div></section>
<section class="sec" style="padding-top:0"><div class="wrap"><div data-r style="max-width:640px"><dl class="info"><div><dt>Call</dt><dd><a href="tel:${TEL}">${PHONE}</a></dd></div><div><dt>WhatsApp</dt><dd><a href="${wa('Hi Perfect Homes')}">${PHONE}</a></dd></div><div><dt>Email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd></div><div><dt>Visit</dt><dd>${ADDR}</dd></div><div><dt>Instagram</dt><dd><a href="${IG}" rel="noopener">@perfecthomesfaridabad</a></dd></div></dl>
<p style="margin-top:24px"><a class="btn btn-line" href="https://www.google.com/maps?q=${encodeURIComponent('Perfect Homes, ' + ADDR)}" rel="noopener">Open in Google Maps ${IC.arr}</a></p></div></div></section>`,
});

page('404.html', { path: '/404', title: 'Page not found | Perfect Homes concept', desc: 'Page not found.', body: `<section class="sec"><div class="wrap" style="text-align:center"><h1>Lost the <em>address?</em></h1><p class="lead" style="margin:20px auto 28px">That page does not exist. Try one of these.</p><a class="btn btn-ink" href="/">Home</a> <a class="btn btn-line" href="/properties">Properties</a></div></section>` });

// ---------- write
fs.rmSync('site/property', { recursive: true, force: true });
fs.mkdirSync('site/property', { recursive: true });
for (const [f, h] of Object.entries(out)) fs.writeFileSync('site/' + f, h);
for (const f of ['achievements.html']) fs.rmSync('site/' + f, { force: true });
fs.copyFileSync('src/site.css', 'site/site.css');
fs.rmSync('site/style.css', { force: true }); fs.rmSync('site/app.js', { force: true });
await build({ entryPoints: { 'site': 'src/site.js' }, bundle: true, minify: true, format: 'iife', outdir: 'site', target: 'es2020', logLevel: 'error' });
await build({ entryPoints: { 'motion': 'src/motion.js' }, bundle: true, minify: true, format: 'esm', outdir: 'site', target: 'es2020', logLevel: 'error' });
await build({ entryPoints: { 'hero': 'src/hero/main.js' }, bundle: true, minify: true, format: 'esm', outdir: 'site', target: 'es2020', logLevel: 'error' });
fs.writeFileSync('site/robots.txt', 'User-agent: *\nDisallow: /\n');
console.log('built', Object.keys(out).length, 'pages');
