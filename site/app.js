(function(){
var t=document.getElementById('tog'),n=document.getElementById('nav');
if(t)t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});
if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});document.querySelectorAll('[data-r]').forEach(function(el){io.observe(el)})}else document.querySelectorAll('[data-r]').forEach(function(el){el.classList.add('in')});
// properties
var f=document.getElementById('f');
if(f&&window.LISTINGS){var L=window.LISTINGS,list=document.getElementById('list'),cnt=document.getElementById('count'),emp=document.getElementById('empty');
var q=new URLSearchParams(location.search);if(q.get('type'))f.type.value=q.get('type');
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function render(){var v={type:f.type.value,loc:f.loc.value,bud:+f.bud.value||0,bhk:+f.bhk.value||0,sort:f.sort.value};
var r=L.filter(function(l){return(!v.type||l.type===v.type)&&(!v.loc||l.loc===v.loc)&&(!v.bud||l.min<=v.bud)&&(!v.bhk||(v.bhk===4?l.bhk>=4:l.bhk===v.bhk))});
if(v.sort==='lo')r.sort(function(a,b){return a.min-b.min});if(v.sort==='hi')r.sort(function(a,b){return b.min-a.min});
cnt.textContent=r.length+' sample '+(r.length===1?'listing':'listings');emp.hidden=r.length>0;
list.innerHTML=r.map(function(l){var msg='Hi Perfect Homes, I am interested in the '+l.title+' in '+l.loc+' ('+l.price+'). Please share details.';
return'<article class="card lst"><span class="badge">Sample</span><span class="tag">'+esc(l.type)+'</span><img src="/img/'+l.img+'.webp" alt="'+esc(l.title)+'" loading="lazy" width="900" height="600"><div class="b"><p class="price">'+esc(l.price)+'</p><h3>'+esc(l.title)+'</h3><div class="meta"><span>'+esc(l.loc)+'</span><span>'+esc(l.area)+'</span><span>'+esc(l.status)+'</span>'+(l.bhk?'<span>'+l.bhk+' BHK</span>':'')+'</div><a class="btn btn-wa btn-sm" href="https://wa.me/'+window.WA+'?text='+encodeURIComponent(msg)+'">Enquire on WhatsApp</a></div></article>'}).join('')}
f.addEventListener('change',render);render()}
// enquiry
var e=document.getElementById('enq');
if(e)e.addEventListener('submit',function(ev){ev.preventDefault();if(e.website.value)return;
if(!e.name.value.trim()){e.name.focus();e.name.setCustomValidity('Please add your name');e.name.reportValidity();e.name.setCustomValidity('');return}
var d=new FormData(e),i=d.get('intent'),m=['Hi Perfect Homes, I want to '+i.toLowerCase()+' a property.','Name: '+d.get('name').trim(),d.get('phone')&&'Phone: '+d.get('phone').trim(),'Type: '+d.get('ptype'),d.get('loc')&&'Location: '+d.get('loc').trim(),d.get('budget')&&'Budget: '+d.get('budget').trim(),d.get('msg')&&'Note: '+d.get('msg').trim()].filter(Boolean).join('\n');
location.href='https://wa.me/'+(window.WA||'919899579454')+'?text='+encodeURIComponent(m)});
})();
