// Static site generator: node build.mjs  ->  site/*.html
import fs from 'node:fs';
const ORIGIN='https://perfecthomes.thevibecoder.co.in';
const PHONE='98995 79454',TEL='+919899579454',WA='919899579454',MAIL='perfecthomes1982@gmail.com',IG='https://www.instagram.com/perfecthomesfaridabad/';
const ADDR='SCO No. 163, Omaxe World Street, Sector 79, Faridabad';
const wa=(t)=>`https://wa.me/${WA}?text=${encodeURIComponent(t)}`;
const ic={wa:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill-rule="evenodd" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Z M8.4 7.2c-.2 0-.6.1-.8.4-.3.4-.6 1.3-.1 2.6.5 1.4 2.3 3.5 4.6 4.5 1.4.6 2.2.5 2.8.3.6-.2 1.1-.8 1.2-1.3.1-.4.1-.8 0-.9l-1.9-.9c-.2-.1-.4 0-.5.1l-.7.9c-.1.1-.2.2-.4.1-.8-.3-1.7-.9-2.4-1.8-.2-.3-.4-.6-.5-.9 0-.1.1-.2.2-.3l.4-.5c.1-.2.1-.3 0-.5l-.7-1.7c-.1-.3-.3-.3-.5-.3Z"/></svg>',ph:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z"/></svg>'};
const NAV=[['index.html','Home','/'],['about.html','About','/about'],['services.html','Services','/services'],['properties.html','Properties','/properties'],['achievements.html','Achievements','/achievements'],['contact.html','Contact','/contact']];
const LISTINGS=[
 ['Residential','3 BHK builder floor','Sector 85, Faridabad','₹ 85 L – 1.1 Cr',3,'1,650 sq ft','Ready to move','residential'],
 ['Residential','4 BHK luxury floor','Sector 79, Faridabad','₹ 1.6 – 2.1 Cr',4,'2,250 sq ft','Under construction','house'],
 ['Residential','2 BHK apartment','Neharpar, Greater Faridabad','₹ 42 – 55 L',2,'1,050 sq ft','Ready to move','home-interior'],
 ['Residential','Independent villa','Sector 21C, Faridabad','₹ 3.2 – 4.0 Cr',5,'3,600 sq ft','Ready to move','vision'],
 ['Residential','3 BHK in gated society','Sector 82, Faridabad','₹ 95 L – 1.25 Cr',3,'1,800 sq ft','Under construction','mission'],
 ['Commercial','SCO shop-cum-office','Sector 79, Faridabad','₹ 1.4 – 2.2 Cr',0,'450 sq ft','Ready to move','commercial'],
 ['Commercial','Retail space, high street','Sector 86, Faridabad','₹ 65 L – 90 L',0,'320 sq ft','Under construction','network'],
 ['Commercial','Office floor, business park','Sector 15, Faridabad','₹ 2.4 – 3.1 Cr',0,'2,400 sq ft','Ready to move','opps'],
 ['Industrial','Industrial shed','Sector 25, Faridabad','₹ 3.5 – 4.8 Cr',0,'5,000 sq ft','Ready to move','industrial'],
 ['Industrial','Warehouse plot with shed','Palwal Road, Delhi-NCR','₹ 5.2 – 6.5 Cr',0,'10,000 sq ft','Ready to move','campaign'],
 ['Plots','Residential plot, 200 sq yd','Sector 89, Faridabad','₹ 78 L – 95 L',0,'200 sq yd','Plot','plots'],
 ['Plots','Investment plot, 150 sq yd','Greater Faridabad','₹ 38 – 48 L',0,'150 sq yd','Plot','location']];
const lstData=LISTINGS.map(([type,title,loc,price,bhk,area,status,img],i)=>({id:i,type,title,loc,price,bhk,area,status,img,min:+(price.match(/[\d.]+/)[0])*(/Cr/.test(price.split('–')[0])&&!/L/.test(price.split('–')[0])?100:1)}));
// numeric lower bound in lakh: handle "85 L – 1.1 Cr" and "1.6 – 2.1 Cr"
for(const l of lstData){const first=l.price.replace('₹','').split('–')[0].trim();const n=parseFloat(first);const unit=/L/.test(first)?'L':/Cr/.test(first)?'Cr':(/Cr/.test(l.price)?'Cr':'L');l.min=unit==='Cr'?n*100:n}
const faq=[];
const wrap=(file,{title,desc,body,path,schema,page})=>{
const canon=ORIGIN+path;
return `<!doctype html><html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}">
<meta name="robots" content="noindex, nofollow"><link rel="canonical" href="${canon}">
<meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:image" content="${ORIGIN}/img/house.webp"><meta name="theme-color" content="#0f1620">
<link rel="icon" type="image/png" href="/img/favicon.png"><link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/playfair-display-latin-600-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/playfair-display-latin-400-italic.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css">
${schema?`<script type="application/ld+json">${JSON.stringify(schema)}</script>`:''}
</head><body>
<div class="concept" role="note"><b>Concept by TVC</b>, not the official Perfect Homes site. A design demo built from their public website.</div>
<header class="hdr"><div class="wrap"><a class="logo" href="/" aria-label="Perfect Homes, home"><img src="/img/logo.png" width="87" height="40" alt="Perfect Homes Real Estate Agency"></a>
<nav class="nav" id="nav" aria-label="Main">${NAV.map(([f,l,p])=>`<a href="${p}"${page===f?' aria-current="page"':''}>${l}</a>`).join('')}</nav>
<div class="hdr-cta"><a class="btn btn-wa btn-sm" href="${wa('Hi Perfect Homes, I would like to talk about a property.')}">WhatsApp us</a><button class="tog" id="tog" aria-label="Menu" aria-expanded="false" aria-controls="nav"><span></span><span></span><span></span></button></div></div></header>
<main>${body}</main>
<footer class="ftr"><div class="wrap"><div class="cols">
<div><img src="/img/logo-light.png" width="87" height="40" alt="Perfect Homes" loading="lazy"><p>Finding the right property. Making the right decision. Residential, commercial, industrial and plots across Faridabad and Delhi-NCR.</p></div>
<div><h4>Explore</h4>${NAV.map(([f,l,p])=>`<a href="${p}">${l}</a>`).join('')}</div>
<div><h4>Contact</h4><a href="tel:${TEL}">${PHONE}</a><a href="mailto:${MAIL}">${MAIL}</a><a href="${IG}" rel="noopener">Instagram @perfecthomesfaridabad</a><p>${ADDR}</p></div></div>
<p class="legal">Concept by TVC, not the official Perfect Homes site. Listings, prices and testimonials marked “Sample” are placeholders for demonstration only. Logo, copy, phone number and photos belong to Perfect Homes.</p></div></footer>
<div class="fab"><a class="c" href="tel:${TEL}" aria-label="Call Perfect Homes">${ic.ph}</a><a class="w" href="${wa('Hi Perfect Homes, I found you online and want to know more.')}" aria-label="Chat on WhatsApp">${ic.wa}</a></div>
<script src="/app.js" defer></script></body></html>`};
const cta=(h='Not sure which property fits?',p='Send your requirement on WhatsApp and we will shortlist the right options.')=>`<section class="cta-band"><div class="wrap"><h2>${h}</h2><p>${p}</p><div class="acts"><a class="btn btn-wa" href="${wa('Hi Perfect Homes, please shortlist properties for me.')}">${ic.wa.replace('<svg','<svg width="20" height="20" fill="currentColor"')}Chat on WhatsApp</a><a class="btn btn-o" href="tel:${TEL}">Call ${PHONE}</a></div></div></section>`;
const biz={'@context':'https://schema.org','@type':'RealEstateAgent','@id':ORIGIN+'/#business',name:'Perfect Homes',description:'Real-estate advisory for residential, commercial, industrial and plot opportunities in Faridabad and Delhi-NCR.',url:ORIGIN+'/',telephone:TEL,email:MAIL,image:ORIGIN+'/img/house.webp',logo:ORIGIN+'/img/logo.png',address:{'@type':'PostalAddress',streetAddress:'SCO No. 163, Omaxe World Street, Sector 79',addressLocality:'Faridabad',addressRegion:'Haryana',addressCountry:'IN'},areaServed:['Faridabad','Greater Faridabad','Delhi-NCR'],sameAs:[IG]};
const pages={};
pages['index.html']={title:'Perfect Homes | Property Advisors in Faridabad & Delhi-NCR',desc:'Perfect Homes is a Faridabad real-estate advisory: residential, commercial, industrial and plots across Faridabad and Delhi-NCR. Honest guidance, curated options.',path:'/',schema:biz,body:`
<section class="hero"><img class="bg" src="/img/house.webp" alt="" width="1400" height="885" fetchpriority="high"><div class="wrap">
<p class="eyebrow" style="color:#ff9aa0">Real estate advisory · Faridabad &amp; Delhi-NCR</p>
<h1>More than a property. <em>A decision for your future.</em></h1>
<p class="lead">Carefully selected residential, commercial and industrial properties across Faridabad and Delhi-NCR, with clear, personal guidance from first enquiry to final decision.</p>
<div class="acts"><a class="btn btn-wa" href="${wa('Hi Perfect Homes, I am looking for a property in Faridabad.')}">Enquire on WhatsApp</a><a class="btn btn-o" href="/properties">Browse properties</a></div>
<div class="stats" aria-label="As stated by Perfect Homes"><div><strong>250+</strong><span>Properties listed*</span></div><div><strong>12+</strong><span>NCR locations*</span></div><div><strong>500+</strong><span>Happy buyers*</span></div></div>
<p class="small" style="color:#9aa3b0;margin-top:.8rem">*Figures as stated on the current Perfect Homes website.</p></div></section>
<section class="sec"><div class="wrap split"><div data-r><p class="eyebrow">About Perfect Homes</p><h2>More than property. <em>The right decision.</em></h2>
<p class="lead">Buying a property is more than a transaction. It is a decision about your lifestyle, your future and your investment.</p>
<p class="lead">We help buyers discover carefully selected residential and commercial properties across Delhi-NCR, with a focus on transparency, market understanding and personalised guidance.</p>
<ul class="ticks"><li><b>Curated properties</b> handpicked across key locations</li><li><b>Market understanding</b> beyond just price and appearance</li><li><b>Personalised guidance</b> based on your requirements</li><li><b>End-to-end assistance</b> through your buying journey</li></ul>
<p style="margin-top:1.5rem"><a class="btn btn-o" href="/about">More about us</a></p></div>
<img data-r src="/img/home-interior.webp" width="900" height="600" loading="lazy" alt="Couple viewing the bright interior of a home"></div></section>
<section class="sec alt"><div class="wrap"><div class="sec-head"><p class="eyebrow">Our services</p><h2>Property guidance for <em>every ambition</em></h2></div><div class="grid g3">
${[['01','Residential','Find a home that fits your lifestyle, plans and budget, with guidance at every step.','residential'],['02','Commercial','Commercial spaces and opportunities, with a clear view of location and purpose.','commercial'],['03','Industrial','Industrial property opportunities tailored to your business requirements.','industrial']].map(([n,t,d,i])=>`<article class="card svc" data-r><img src="/img/${i}.webp" alt="${t} property" loading="lazy" width="900" height="560"><div class="b"><span class="num">${n}</span><h3>${t}</h3><p>${d}</p><a class="link" href="/properties?type=${t}">See ${t.toLowerCase()} listings →</a></div></article>`).join('')}</div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><p class="eyebrow">Current projects</p><h2>Developments our clients are <em>exploring</em></h2></div><div class="grid g4">
${[['rps','RPS 12th Avenue'],['emerald','Emerald'],['adore','Adore Select Premia'],['skynest','Skynest']].map(([i,t])=>`<article class="card proj" data-r><img src="/img/${i}.webp" alt="${t} logo" loading="lazy" width="360" height="110"><div class="b"><small>Featured project</small><h3>${t}</h3></div></article>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="sec-head"><p class="eyebrow">Relationships that matter</p><h2>Our builder <em>partners</em></h2></div><div class="logos">
${[['p-dlf','DLF'],['p-bptp','BPTP'],['p-omaxe','Omaxe'],['p-puri','Puri'],['p-adore-arpanam','Adore Arpanam'],['p-sarvome','Sarvome'],['emerald','Emerald'],['p-tarang','Tarang'],['p-vamna','Vamna']].map(([i,t])=>`<div><img src="/img/${i}.webp" alt="${t}" loading="lazy"></div>`).join('')}</div></div></section>
<section class="sec"><div class="wrap split rev"><div data-r><p class="eyebrow">Why Perfect Homes</p><h2>Advice that starts with <em>listening</em></h2>
<ul class="ticks"><li><b>Curated opportunities.</b> Properties that match real buyer requirements, not an endless list.</li><li><b>Location-led approach.</b> Connectivity, surrounding development and the larger location story.</li><li><b>Transparent guidance.</b> Clear information on specifications, pricing and options.</li><li><b>Buyer-focused consultation.</b> Your requirement comes first: a home, an upgrade or an investment.</li></ul>
<p style="margin-top:1.5rem"><a class="btn btn-p" href="/achievements">See our recognition</a></p></div><img data-r src="/img/awards.webp" width="1100" height="764" loading="lazy" alt="The Perfect Homes team receiving a Star of Excellence award"></div></section>
${cta()}`};
pages['about.html']={title:'About Perfect Homes | Faridabad Real Estate Advisors',desc:'Meet Perfect Homes, led by owner Bharat Arora: a Faridabad real-estate advisory built on honest communication, local insight and personal guidance.',path:'/about',schema:biz,body:`
<section class="page-hero"><div class="wrap"><p class="eyebrow">About us</p><h1>Creating spaces. <em style="color:#ff9aa0">Building better futures.</em></h1></div></section>
<section class="sec"><div class="wrap split"><div data-r><p class="lead" style="margin-top:0">At Perfect Homes, we believe a home is more than just a property. It is a place where aspirations take shape, families grow, and memories are created. Our approach is built around understanding what people truly need.</p>
<p class="lead">We are committed to making the property journey simple, transparent and reliable: from discovering the right property to understanding the details and making an informed decision.</p>
<p class="lead"><b>Perfect Homes: because the right space can make all the difference.</b></p></div><img data-r src="/img/vision.webp" width="1200" height="675" alt="Contemporary home with a pool and landscaped outdoor space" loading="lazy"></div></section>
<section class="sec alt"><div class="wrap split"><img data-r src="/img/owner.webp" width="700" height="995" alt="Bharat Arora, owner of Perfect Homes" loading="lazy" style="max-width:420px"><div data-r><p class="eyebrow">Meet the owner</p><h2>Bharat Arora</h2><p class="small" style="margin-top:.3rem">Owner, Perfect Homes</p><p class="lead">Finding the right property starts with listening. Our owner is committed to offering clear, personal guidance and helping every buyer make a confident decision that feels right for their future.</p><p style="margin-top:1.5rem"><a class="btn btn-wa" href="${wa('Hi Bharat, I would like to speak with you about a property.')}">Message Bharat on WhatsApp</a></p></div></div></section>
<section class="sec"><div class="wrap"><div class="sec-head"><p class="eyebrow">Our foundation</p><h2>Vision, mission &amp; <em>values</em></h2></div><div class="grid g3">
<article class="card pad" data-r><span class="num">01 · VISION</span><h3>Trusted advisory partner</h3><p>To be a trusted real-estate advisory partner across Delhi-NCR, helping people make confident property decisions through local insight, considered options and guidance shaped around each client.</p></article>
<article class="card pad" data-r><span class="num">02 · MISSION</span><h3>Simpler, clearer, personal</h3><p>To make finding and purchasing a property simpler, more transparent and personal. We connect buyers with suitable residential, commercial and investment opportunities, and guide them from first conversation to purchase.</p></article>
<article class="card pad" data-r><span class="num">03 · VALUES</span><h3>Honest, thoughtful, client-first</h3><p>Honest communication, thoughtful advice and putting each client's needs first, grounded in strong relationships with buyers, developers and property owners.</p></article></div></div></section>
${cta('Want to know how we work?','Talk to our property experts about your requirements.')}`};
pages['services.html']={title:'Property Services in Faridabad | Residential, Commercial, Plots | Perfect Homes',desc:'Residential apartments and villas, commercial SCOs, industrial property and plots in Faridabad and Delhi-NCR, with end-to-end buying support from Perfect Homes.',path:'/services',schema:biz,body:`
<section class="page-hero"><div class="wrap"><p class="eyebrow">Services</p><h1>Every kind of property, <em style="color:#ff9aa0">one trusted advisor</em></h1><p class="lead">Apartments, luxury floors, villas, SCOs, industrial space, plots and long-term investments across Faridabad and Delhi-NCR.</p></div></section>
<section class="sec"><div class="wrap"><div class="grid g3">
${[['Residential','Apartments, luxury floors, villas and independent residences across Delhi-NCR.','residential'],['Commercial','SCOs, commercial spaces, retail and investment opportunities.','commercial'],['Industrial','Industrial and business property matched to your operational requirements.','industrial'],['Plots','Residential and investment plots in emerging locations.','plots'],['Investment','Properties selected for buyers looking at long-term value and growth potential.','house']].map(([t,d,i])=>`<article class="card svc" data-r><img src="/img/${i}.webp" alt="${t}" loading="lazy" width="900" height="560"><div class="b"><h3>${t}</h3><p>${d}</p><a class="link" href="/properties?type=${t==='Investment'?'':t}">See listings →</a></div></article>`).join('')}</div></div></section>
<section class="sec alt"><div class="wrap"><div class="sec-head"><p class="eyebrow">Buy with Perfect Homes</p><h2>Your property journey, <em>simplified</em></h2></div><div class="grid g4">
${[['1','Tell us what you need','Share your preferred location, budget and property type.'],['2','Get curated options','Our team shortlists properties for you.'],['3','Visit &amp; evaluate','Schedule site visits and explore properties.'],['4','Complete your purchase','Get assistance through booking and transaction.']].map(([n,t,d])=>`<article class="card pad" data-r><span class="num">STEP ${n}</span><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
${cta()}`};
pages['properties.html']={title:'Properties in Faridabad & Delhi-NCR | Flats, SCOs, Plots | Perfect Homes',desc:'Browse sample residential, commercial, industrial and plot listings in Faridabad and Delhi-NCR. Filter by type, location, budget and BHK, then enquire on WhatsApp.',path:'/properties',schema:biz,body:`
<section class="page-hero"><div class="wrap"><p class="eyebrow">Properties</p><h1>Find your next <em style="color:#ff9aa0">address</em></h1><p class="lead">Filter by type, location, budget and bedrooms. Tap enquire and your shortlist request opens in WhatsApp.</p></div></section>
<div class="filters"><div class="wrap"><form id="f" aria-label="Filter properties">
<label>Type<select name="type"><option value="">All types</option>${['Residential','Commercial','Industrial','Plots'].map(x=>`<option>${x}</option>`).join('')}</select></label>
<label>Location<select name="loc"><option value="">All locations</option>${[...new Set(lstData.map(l=>l.loc))].sort().map(x=>`<option>${x}</option>`).join('')}</select></label>
<label>Max budget<select name="bud"><option value="">Any budget</option><option value="50">Up to ₹50 L</option><option value="100">Up to ₹1 Cr</option><option value="200">Up to ₹2 Cr</option><option value="400">Up to ₹4 Cr</option></select></label>
<label>Bedrooms<select name="bhk"><option value="">Any</option><option value="2">2 BHK</option><option value="3">3 BHK</option><option value="4">4+ BHK</option></select></label>
<label>Sort<select name="sort"><option value="">Featured</option><option value="lo">Price: low to high</option><option value="hi">Price: high to low</option></select></label></form></div></div>
<section class="sec" style="padding-top:1.5rem"><div class="wrap"><p class="note"><b>Sample data.</b> These listings, prices and photos are placeholders to show how the page will work. Real inventory replaces them at launch.</p>
<p class="count" id="count" aria-live="polite"></p><div class="grid g3" id="list"></div><div class="empty" id="empty" hidden><p>No sample listing matches these filters.</p><p style="margin-top:1rem"><a class="btn btn-wa" href="${wa('Hi Perfect Homes, I could not find what I need on the site. Here is my requirement:')}">Tell us your requirement</a></p></div></div></section>
<script>window.LISTINGS=${JSON.stringify(lstData)};window.WA=${JSON.stringify(WA)};</script>
${cta()}`};
const tests=[['Sample','“Bharat took the time to understand our budget and family needs before showing a single property. No pressure at all.”','Sample testimonial · Faridabad buyer'],['Sample','“Clear on pricing, clear on paperwork. We visited three shortlisted options in one weekend.”','Sample testimonial · Sector 79 investor'],['Sample','“Helped us find the right SCO for our business, and explained the location potential honestly.”','Sample testimonial · Commercial buyer']];
pages['achievements.html']={title:'Achievements & Client Reviews | Perfect Homes Faridabad',desc:'Perfect Homes has been recognised with the Star of Excellence. See our team recognition, builder partners and what buyers say about working with us.',path:'/achievements',schema:biz,body:`
<section class="page-hero"><div class="wrap"><p class="eyebrow">Achievements</p><h1>Built on trust. <em style="color:#ff9aa0">Recognised for excellence.</em></h1></div></section>
<section class="sec"><div class="wrap split"><img data-r src="/img/awards.webp" width="1100" height="764" alt="The Perfect Homes team receiving the Star of Excellence award" loading="lazy"><div data-r><p class="eyebrow">Recognition</p><h2>Honouring the <em>Star of Excellence</em></h2><p class="lead">A proud moment for our team: recognition for transparent guidance and for the trust our buyers place in us.</p>
<div class="stats" style="border-color:var(--line);color:var(--ink)"><div><strong>250+</strong><span style="color:var(--mute)">Properties listed*</span></div><div><strong>12+</strong><span style="color:var(--mute)">NCR locations*</span></div><div><strong>500+</strong><span style="color:var(--mute)">Happy buyers*</span></div></div><p class="small" style="margin-top:.8rem">*As stated by Perfect Homes.</p></div></div></section>
<section class="sec alt"><div class="wrap"><div class="sec-head"><p class="eyebrow">Client reviews</p><h2>What buyers <em>say</em></h2><p class="note" style="margin-top:1rem">Sample testimonials, written as placeholders. Replace with real client reviews (with permission) before launch.</p></div><div class="grid g3">
${tests.map(([b,q,s])=>`<figure class="card quote" data-r><span class="badge">${b}</span><p>${q}</p><small>${s}</small></figure>`).join('')}</div></div></section>
${cta('Ready to be our next happy buyer?','Tell us what you are looking for and we will take it from there.')}`};
pages['contact.html']={title:'Contact Perfect Homes | Omaxe World Street, Sector 79, Faridabad',desc:'Contact Perfect Homes at SCO 163, Omaxe World Street, Sector 79, Faridabad. Call 98995 79454 or send your requirement on WhatsApp.',path:'/contact',schema:biz,body:`
<section class="page-hero"><div class="wrap"><p class="eyebrow">Contact</p><h1>Tell us what <em style="color:#ff9aa0">you are looking for</em></h1><p class="lead">Share your requirement and our property experts will come back with curated options across Delhi-NCR.</p></div></section>
<section class="sec"><div class="wrap split" style="align-items:start"><div data-r><form class="cform" id="enq" novalidate><p class="hp"><label>Leave empty<input name="website" tabindex="-1" autocomplete="off"></label></p>
<div><span class="small" id="iam">I am looking to</span><div class="seg" role="radiogroup" aria-labelledby="iam"><label><input type="radio" name="intent" value="Buy" checked><span>Buy</span></label><label><input type="radio" name="intent" value="Invest"><span>Invest</span></label><label><input type="radio" name="intent" value="Sell"><span>Sell</span></label></div></div>
<div class="two"><label>Name<input name="name" autocomplete="name" required></label><label>Phone<input name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="Optional, helps us call back"></label></div>
<div class="two"><label>Property type<select name="ptype"><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Plot</option></select></label><label>Preferred location<input name="loc" placeholder="e.g. Sector 79, Neharpar"></label></div>
<label>Budget<input name="budget" placeholder="e.g. ₹80 L – 1 Cr"></label>
<label>Message<textarea name="msg" rows="3"></textarea></label>
<button class="btn btn-wa" type="submit">${ic.wa.replace('<svg','<svg width="20" height="20" fill="currentColor"')}Send on WhatsApp</button>
<p class="small">This opens WhatsApp with your details filled in, so you can review and send. Nothing is stored on this site.</p></form></div>
<div data-r><dl class="info"><dt>Call</dt><dd><a href="tel:${TEL}">${PHONE}</a></dd><dt>WhatsApp</dt><dd><a href="${wa('Hi Perfect Homes')}">${PHONE}</a></dd><dt>Email</dt><dd><a href="mailto:${MAIL}">${MAIL}</a></dd><dt>Visit</dt><dd>${ADDR}</dd><dt>Instagram</dt><dd><a href="${IG}" rel="noopener">@perfecthomesfaridabad</a></dd></dl>
<iframe class="map" title="Map to Perfect Homes, Omaxe World Street, Sector 79, Faridabad" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent('Perfect Homes, '+ADDR)}&output=embed"></iframe></div></div></section>`};
fs.mkdirSync('site',{recursive:true});
for(const [f,p] of Object.entries(pages)) fs.writeFileSync('site/'+f,wrap(f,{...p,page:f}));
fs.copyFileSync('src/style.css','site/style.css');fs.copyFileSync('src/app.js','site/app.js');
fs.writeFileSync('site/robots.txt','User-agent: *\nDisallow: /\n');
fs.writeFileSync('site/404.html',wrap('404.html',{title:'Page not found | Perfect Homes concept',desc:'Page not found.',path:'/404',page:'',body:`<section class="sec"><div class="wrap empty"><h1>Page not found</h1><p class="lead" style="margin:1rem auto">That page does not exist. Try one of these instead.</p><p><a class="btn btn-p" href="/">Home</a> <a class="btn btn-o" href="/properties">Properties</a></p></div></section>`}));
console.log('built',Object.keys(pages).length+1,'pages');
