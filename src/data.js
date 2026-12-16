export const ORIGIN='https://perfecthomes.thevibecoder.co.in';
export const PHONE='98995 79454',TEL='+919899579454',WA='919899579454',MAIL='perfecthomes1982@gmail.com',IG='https://www.instagram.com/perfecthomesfaridabad/';
export const ADDR='SCO No. 163, Omaxe World Street, Sector 79, Faridabad';
export const SINCE=1982;
export const YEARS=new Date().getFullYear()-SINCE;

// Schematic map space 1000 x 680. Old Faridabad north-west, Greater Faridabad south-east.
export const LOCALITIES=[
 {slug:'sector-15',name:'Sector 15',zone:'Old Faridabad',x:300,y:205,tag:'Established, central, everything within ten minutes.',
  psf:'₹ 9,500 – 13,000',ticket:'₹ 85 L – 1.8 Cr',metro:'Old Faridabad / Sector 28 (Violet Line), about 2–3 km',
  schools:['Apeejay School, Sector 15','Manav Rachna International School, Sector 14'],
  vibe:['Mature tree-lined sectors','Markets, hospitals and banks on foot','Resale and builder floors dominate'],
  best:'Families who want an established neighbourhood and a short commute.'},
 {slug:'sector-21c',name:'Sector 21C',zone:'Old Faridabad',x:195,y:315,tag:'Quiet plotted sector with large independent homes.',
  psf:'₹ 11,000 – 15,500',ticket:'₹ 2.4 – 5 Cr',metro:'Neelam Chowk Ajronda (Violet Line), about 3–4 km',
  schools:['DPS Faridabad, Sector 19 (nearby)','Modern Vidya Niketan, Sector 17 (nearby)'],
  vibe:['Independent houses and villas','Wide roads, low density','Low turnover, long-held homes'],
  best:'Buyers who want a villa or a large plot in a settled address.'},
 {slug:'sector-25',name:'Sector 25',zone:'Industrial belt',x:485,y:150,tag:'Faridabad’s working engine: sheds, workshops, warehouses.',
  psf:'₹ 7,000 – 10,500 (industrial)',ticket:'₹ 3 – 6 Cr',metro:'Sector 28 (Violet Line), about 4–5 km',
  schools:['Schools in Sector 14 and 15 are the closest','—'],
  vibe:['Heavy-vehicle access on NH-19','Power and water infrastructure in place','Clusters of established units'],
  best:'Manufacturers and traders who need access, load capacity and a known industrial address.'},
 {slug:'neharpar',name:'Neharpar',zone:'Greater Faridabad',x:565,y:335,tag:'The growth corridor across the Gurugram–Faridabad axis.',
  psf:'₹ 5,200 – 7,500',ticket:'₹ 42 – 75 L',metro:'No metro yet. Closest stations are on the Violet Line, 8–12 km away.',
  schools:['DPS Greater Faridabad, Sector 81 (nearby)','New schools opening along the main spine'],
  vibe:['Newer gated societies','Broad roads, open skyline','Prices still catching up with the infrastructure'],
  best:'First-time buyers and investors who value new stock and entry price.'},
 {slug:'sector-79',name:'Sector 79',zone:'Greater Faridabad',x:705,y:405,tag:'Home of Omaxe World Street, our own address.',
  psf:'₹ 6,000 – 9,500',ticket:'₹ 85 L – 2.2 Cr',metro:'No metro yet. Closest stations are on the Violet Line, 9–12 km away.',
  schools:['DPS Greater Faridabad, Sector 81 (nearby)','Several new schools within the sector belt'],
  vibe:['Retail street and SCO market on site','Builder floors and premium apartments','Walkable high street'],
  best:'Buyers who want a lived-in high street within a new sector, and SCO investors.'},
 {slug:'sector-82',name:'Sector 82',zone:'Greater Faridabad',x:610,y:500,tag:'Gated living with green belts around it.',
  psf:'₹ 5,800 – 8,200',ticket:'₹ 95 L – 1.6 Cr',metro:'No metro yet. Closest stations are on the Violet Line, 10–13 km away.',
  schools:['DPS Greater Faridabad, Sector 81 (nearby)'],
  vibe:['Gated societies with clubhouses','Planned green belts','Quiet by evening'],
  best:'Families who want society amenities and open space.'},
 {slug:'sector-85',name:'Sector 85',zone:'Greater Faridabad',x:805,y:500,tag:'Large floors and independent builder homes, newest stock.',
  psf:'₹ 6,200 – 8,800',ticket:'₹ 85 L – 2.1 Cr',metro:'No metro yet. Closest stations are on the Violet Line, 11–14 km away.',
  schools:['DPS Greater Faridabad, Sector 81 (nearby)'],
  vibe:['Builder floors, 3 and 4 BHK','Ready and under-construction mix','Value for a bigger carpet area'],
  best:'Buyers who want more space for the budget.'},
 {slug:'sector-86',name:'Sector 86',zone:'Greater Faridabad',x:720,y:585,tag:'Commercial and retail frontage on the main road.',
  psf:'₹ 8,000 – 12,000 (retail)',ticket:'₹ 65 L – 1.4 Cr',metro:'No metro yet. Closest stations are on the Violet Line, 12–15 km away.',
  schools:['DPS Greater Faridabad, Sector 81 (nearby)'],
  vibe:['High-street shop and showroom frontage','Residential demand building around it','Rental yield story'],
  best:'Retail buyers and investors who want a rental-led property.'},
 {slug:'sector-89',name:'Sector 89',zone:'Greater Faridabad',x:895,y:585,tag:'Plotted development and investment land at the southern edge.',
  psf:'₹ 4,200 – 6,000 (plots)',ticket:'₹ 38 – 95 L',metro:'No metro yet. Closest stations are on the Violet Line, 14–18 km away.',
  schools:['New schools planned along the sector roads'],
  vibe:['Plots from 150 sq yd','Early stage, long horizon','Build your own home'],
  best:'Plot buyers and patient investors.'},
 {slug:'palwal-road',name:'Palwal Road',zone:'South NCR',x:450,y:630,tag:'Warehousing and logistics along the highway south.',
  psf:'₹ 4,500 – 7,000 (industrial)',ticket:'₹ 5 – 7 Cr',metro:'—',
  schools:['—'],
  vibe:['Highway frontage','Large-format warehouses','Easy truck access'],
  best:'Logistics operators who need scale and highway access.'},
];
const L=Object.fromEntries(LOCALITIES.map(l=>[l.slug,l]));

// [type, title, locality, lowLakh, highLakh, bhk, area, status, baths, floors, facing, imgKey]
const raw=[
 ['Residential','3 BHK builder floor','sector-85',85,110,3,'1,650 sq ft','Ready to move',3,'Stilt + 4','East','front-dusk'],
 ['Residential','4 BHK luxury floor','sector-79',160,210,4,'2,250 sq ft','Under construction',4,'Stilt + 4','North-east','golden-low'],
 ['Residential','2 BHK apartment','neharpar',42,55,2,'1,050 sq ft','Ready to move',2,'Tower, 14 floors','East','aerial-morning'],
 ['Residential','Independent villa with pool','sector-21c',320,400,5,'3,600 sq ft','Ready to move',5,'G + 2','North','night'],
 ['Residential','3 BHK in gated society','sector-82',95,125,3,'1,800 sq ft','Under construction',3,'Tower, 18 floors','West','day'],
 ['Commercial','SCO shop-cum-office','sector-79',140,220,0,'450 sq ft','Ready to move',2,'G + 3','Road facing','commercial'],
 ['Commercial','High-street retail space','sector-86',65,90,0,'320 sq ft','Under construction',1,'Ground','Road facing','opps'],
 ['Commercial','Office floor, business park','sector-15',240,310,0,'2,400 sq ft','Ready to move',3,'Floor 3','North','location'],
 ['Industrial','Industrial shed','sector-25',350,480,0,'5,000 sq ft','Ready to move',2,'Single storey','East','industrial'],
 ['Industrial','Warehouse with shed','palwal-road',520,650,0,'10,000 sq ft','Ready to move',2,'Single storey','Highway','industrial'],
 ['Plots','Residential plot, 200 sq yd','sector-89',78,95,0,'200 sq yd','Plot',0,'Plot','East','plots'],
 ['Plots','Investment plot, 150 sq yd','neharpar',38,48,0,'150 sq yd','Plot',0,'Plot','North','location'],
];
const fmt=(l)=>l>=100?`${+(l/100).toFixed(2)} Cr`:`${l} L`;
export const LISTINGS=raw.map(([type,title,loc,lo,hi,bhk,area,status,baths,floors,facing,img],i)=>{
  const lc=L[loc];
  return {id:i,slug:`${title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}-${loc}`,type,title,loc,locName:lc.name,x:lc.x+((i*37)%41)-20,y:lc.y+((i*53)%33)-16,lo,hi,price:`₹ ${fmt(lo)} – ${fmt(hi)}`,bhk,area,status,baths,floors,facing,img};
});
export const photoOf=(l)=>{
  const r=['front-dusk','golden-low','aerial-morning','night','day'];
  return r.includes(l.img)?`/img/r/r-${l.img}.webp`:`/img/${l.img}.webp`;
};
export const gallery=(l)=>{
  if(l.type==='Residential')return [`/img/r/r-${l.img}.webp`,'/img/r/r-day.webp','/img/r/r-night.webp','/img/home-interior.webp'].filter((v,i,a)=>a.indexOf(v)===i);
  const map={Commercial:['/img/commercial.webp','/img/opps.webp','/img/location.webp','/img/consult.webp'],Industrial:['/img/industrial.webp','/img/plots.webp','/img/r/r-aerial-morning.webp'],Plots:['/img/plots.webp','/img/location.webp','/img/r/r-aerial-morning.webp']};
  return [photoOf(l),...map[l.type].filter(x=>x!==photoOf(l))];
};
export const AMENITIES={Residential:['Covered parking','Power backup','24×7 security','Lift','Park-facing','Water supply'],Commercial:['Main-road frontage','Parking','Power backup','Lift access','Fire safety','Signage rights'],Industrial:['Truck access','Three-phase power','Loading bay','Water','Boundary wall','Security cabin'],Plots:['Clear title (to verify)','Park nearby','Wide road','Sewer and water lines','Corner options','Registry ready']};
export const TESTIMONIALS=[
 ['“Bharat took the time to understand our budget and family needs before showing a single property. No pressure at all.”','Faridabad buyer'],
 ['“Clear on pricing, clear on paperwork. We visited three shortlisted options in one weekend.”','Sector 79 investor'],
 ['“Helped us find the right SCO for our business, and explained the location potential honestly.”','Commercial buyer']];
export const PARTNERS=[['p-dlf','DLF'],['p-bptp','BPTP'],['p-omaxe','Omaxe'],['p-puri','Puri'],['p-adore-arpanam','Adore Arpanam'],['p-sarvome','Sarvome'],['emerald','Emerald'],['p-tarang','Tarang'],['p-vamna','Vamna']];
