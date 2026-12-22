const products=[
{id:1,name:'STEM Coding Robot Kit',category:'Educational',age:'5–8 years',price:649,moq:1,label:'TRENDING · STEM',images:["https://www.kreative.kids/cdn/shop/articles/68de9198-6d2a-4da3-abd0-1e16ae9116ae_8b9f5e2c-44bb-47bd-9c31-869ade4a2082.webp?v=1778224825", "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85"]},
{id:2,name:'Magnetic Creative Tiles',category:'Building',age:'3–5 years',price:429,moq:1,label:'BESTSELLER',images:["https://images.prom.ua/6657526510_w640_h640_dityachi-igrashki.jpg", "https://static.wixstatic.com/media/8910c5_af31d5bf05c340ea9e4ae65586bff582~mv2.png/v1/fit/w_1536%2Ch_1024%2Cq_90/file.png"]},
{id:3,name:'RC Stunt Racing Car',category:'Outdoor',age:'8–12 years',price:799,moq:1,label:'HOT PICK',images:["https://www.xtremetime.com/cdn/shop/collections/flat-lay-of-toys-and-games-on-a-light-neutral-background-wooden-blocks-simple-puzzle-pieces-a-toy-car-maybe-a-soft-plush-or-fabric-minimal-lighting-clean-and-consistent-style-with-oth.png?v=1757683208", "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85"]},
{id:4,name:'Collectible Soft Plush',category:'Pretend Play',age:'0–3 years',price:299,moq:1,label:'GIFT FAVOURITE',images:["https://d2j6dbq0eux0bg.cloudfront.net/images/99149765/5496411463.webp", "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85"]},
{id:5,name:'Logic Puzzle Challenge Set',category:'Educational',age:'5–8 years',price:349,moq:1,label:'THINK & PLAY',images:["https://static.wixstatic.com/media/8910c5_af31d5bf05c340ea9e4ae65586bff582~mv2.png/v1/fit/w_1536%2Ch_1024%2Cq_90/file.png", "https://www.kreative.kids/cdn/shop/articles/68de9198-6d2a-4da3-abd0-1e16ae9116ae_8b9f5e2c-44bb-47bd-9c31-869ade4a2082.webp?v=1778224825"]},
{id:6,name:'Build & Create Brick Set',category:'Building',age:'3–5 years',price:379,moq:1,label:'CREATIVE PICK',images:["https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=900&q=85", "https://images.prom.ua/6657526510_w640_h640_dityachi-igrashki.jpg"]},
{id:7,name:'Interactive Mini Robot',category:'Educational',age:'5–8 years',price:899,moq:1,label:'NEW ARRIVAL',images:["https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85", "https://www.kreative.kids/cdn/shop/articles/68de9198-6d2a-4da3-abd0-1e16ae9116ae_8b9f5e2c-44bb-47bd-9c31-869ade4a2082.webp?v=1778224825"]},
{id:8,name:'Pretend Play Discovery Set',category:'Pretend Play',age:'3–5 years',price:459,moq:1,label:'ROLE PLAY',images:["https://snelimportadora.com.br/assets/cat-brinquedos-BBriGliL.png", "https://d2j6dbq0eux0bg.cloudfront.net/images/99149765/5496411463.webp"]}
];
let activeFilter='All',activeAge='All',cart=[],orderMode='single';const grid=document.getElementById('productGrid');
const ageGroups=[
 {age:'0–3 years',title:'Little explorers',desc:'Soft plush, sensory play & first toys',icon:'☁',tone:'age-mint'},
 {age:'3–5 years',title:'Curious creators',desc:'Building blocks, pretend play & puzzles',icon:'✳',tone:'age-peach'},
 {age:'5–8 years',title:'Bright thinkers',desc:'STEM kits, robots & creative challenges',icon:'✦',tone:'age-lilac'},
 {age:'8–12 years',title:'Big adventures',desc:'RC cars, skill games & outdoor action',icon:'↗',tone:'age-yellow'}
];
function renderAgeShowcase(){
 const host=document.getElementById('ageShowcase');if(!host)return;
 host.innerHTML=ageGroups.map(group=>{
  const matches=products.filter(p=>p.age===group.age);const featured=matches[0];
  const image=featured?.images[0]||'';const count=matches.length;
  return `<button type="button" class="age-showcase-card ${group.tone}" data-shop-age="${group.age}" aria-label="Shop toys for ${group.age}">
   <span class="age-showcase-top"><span class="age-range">${group.age}</span><span class="age-icon">${group.icon}</span></span>
   <span class="age-showcase-image"><img src="${image}" alt="${featured?.name||'Toys'} for ${group.age}" loading="lazy" onerror="this.style.opacity='0'"><span class="age-image-count">${count} ${count===1?'toy':'toys'} in demo</span></span>
   <span class="age-showcase-bottom"><span><strong>${group.title}</strong><small>${group.desc}</small></span><span class="age-go">↗</span></span>
  </button>`;
 }).join('');
}
function renderProducts(){
 const input=document.getElementById('searchInput'),q=input.value.trim().toLowerCase();
 let list=products.filter(p=>{
   const categoryMatch=activeFilter==='All'||p.category===activeFilter;
   const ageMatch=activeAge==='All'||p.age===activeAge;
   const searchMatch=!q||[p.name,p.category,p.label,p.age].some(v=>v.toLowerCase().includes(q))||String(p.price).includes(q);
   return categoryMatch&&ageMatch&&searchMatch;
 });
 const sort=document.getElementById('sortProducts')?.value||'featured';
 if(sort==='price-low')list.sort((a,b)=>a.price-b.price);
 if(sort==='price-high')list.sort((a,b)=>b.price-a.price);
 if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 const hint=document.getElementById('searchHint'),clear=document.getElementById('clearSearch');
 if(hint)hint.textContent=q?`${list.length} ${list.length===1?'toy':'toys'} found for “${input.value.trim()}”`:`Showing ${list.length} popular toys`;
 if(clear)clear.hidden=!q;
 const resultCount=document.getElementById('resultCount');
 if(resultCount)resultCount.textContent=`Showing ${list.length} of ${products.length} toys`;
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card reveal"><div class="product-image"><img class="product-photo" src="${p.images[0]}" alt="${p.name}" loading="lazy" onerror="this.onerror=null;this.src='https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85'"><span class="product-label">${p.label}</span><div class="image-dots">${p.images.map((_,i)=>`<button class="image-dot ${i===0?'active':''}" data-image="${i}" data-product="${p.id}" aria-label="Show product image ${i+1}"></button>`).join('')}</div><button class="quick-add" data-add="${p.id}" aria-label="Add ${p.name} to enquiry cart">+</button></div><div class="product-info"><div class="product-meta"><span class="product-category">${p.category}</span><span class="age-chip">${p.age}</span></div><h3>${p.name}</h3><div class="price-line"><div><small>WHOLESALE FROM</small><strong>₹${p.price.toLocaleString('en-IN')}</strong><small class="unit-note"> / unit</small></div><span class="moq">MOQ ${p.moq} pcs</span></div><button class="add-btn" data-add="${p.id}">Add to enquiry <span>↗</span></button></div></article>`).join(''):'<div class="no-results"><strong>No toys found</strong><p>Try another toy name, category, price or age range.</p><button type="button" id="resetCatalogue" class="text-link">Clear all filters ↗</button></div>';
 observeReveals();
}
function updateCart(){
 const count=cart.reduce((n,x)=>n+x.qty,0);
 document.getElementById('cartCount').textContent=count;
 document.getElementById('cartItems').innerHTML=cart.length?cart.map(x=>`<div class="cart-item"><img src="${x.images[0]}" alt="${x.name}"><div><strong>${x.name}</strong><small>₹${x.price.toLocaleString('en-IN')} per piece</small><div class="qty-controls"><button type="button" data-qty="-1" data-id="${x.id}" aria-label="Decrease quantity">−</button><span>${x.qty}</span><button type="button" data-qty="1" data-id="${x.id}" aria-label="Increase quantity">+</button></div><button class="remove-item" data-remove="${x.id}">Remove</button></div></div>`).join(''):'<p class="empty-cart">Your cart is waiting for a little fun.</p>';
 const subtotal=cart.reduce((n,x)=>n+x.qty*x.price,0);
 document.getElementById('cartSubtotal').textContent='₹'+subtotal.toLocaleString('en-IN');
 document.querySelectorAll('[data-mode]').forEach(b=>b.classList.toggle('active',b.dataset.mode===orderMode));
 document.getElementById('cartModeHelp').textContent=orderMode==='single'?'Order from just 1 piece. Perfect for individual buyers and small orders.':'Bulk order selected. Add 6 or more pieces per product for retailer-style orders.';
}
function toast(msg){const t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
grid.addEventListener('click',e=>{
 const dot=e.target.closest('[data-image]');
 if(dot){const p=products.find(x=>x.id===Number(dot.dataset.product)),card=dot.closest('.product-image');card.querySelector('.product-photo').src=p.images[Number(dot.dataset.image)];card.querySelectorAll('.image-dot').forEach(x=>x.classList.toggle('active',x===dot));return}
 const id=Number(e.target.closest('[data-add]')?.dataset.add);if(!id)return;
 const p=products.find(x=>x.id===id),found=cart.find(x=>x.id===id);if(found)found.qty+=orderMode==='bulk'?6:1;else cart.push({...p,qty:orderMode==='bulk'?6:1});updateCart();toast(`${p.name} added to your cart`);
});
document.getElementById('cartItems').addEventListener('click',e=>{
 const removeId=Number(e.target.dataset.remove);
 if(removeId){cart=cart.filter(x=>x.id!==removeId);updateCart();return}
 const qtyBtn=e.target.closest('[data-qty]');
 if(qtyBtn){const item=cart.find(x=>x.id===Number(qtyBtn.dataset.id));if(item){const min=orderMode==='bulk'?6:1;item.qty=Math.max(min,item.qty+Number(qtyBtn.dataset.qty));updateCart()}}
});
document.querySelectorAll('[data-mode]').forEach(btn=>btn.addEventListener('click',()=>{
 orderMode=btn.dataset.mode;
 if(orderMode==='bulk')cart.forEach(item=>item.qty=Math.max(6,item.qty));
 updateCart();
}));
document.getElementById('ageShowcase')?.addEventListener('click',e=>{
 const card=e.target.closest('[data-shop-age]');if(!card)return;
 activeAge=card.dataset.shopAge;activeFilter='All';
 document.querySelectorAll('.age-filter').forEach(x=>x.classList.toggle('active',x.dataset.age===activeAge));
 document.querySelectorAll('.filter[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));
 renderProducts();document.getElementById('products').scrollIntoView({behavior:'smooth',block:'start'});
});
document.querySelectorAll('.filter[data-filter]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filter[data-filter]').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;renderProducts()}));
document.getElementById('searchInput').addEventListener('input',renderProducts);
document.getElementById('sortProducts')?.addEventListener('change',renderProducts);
document.querySelectorAll('.age-filter').forEach(b=>b.addEventListener('click',()=>{
 document.querySelectorAll('.age-filter').forEach(x=>x.classList.toggle('active',x===b));
 activeAge=b.dataset.age;
 renderProducts();
}));
grid.addEventListener('click',e=>{
 if(e.target.id==='resetCatalogue'){
  activeFilter='All';activeAge='All';
  document.getElementById('searchInput').value='';
  document.querySelectorAll('.filter[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter==='All'));
  document.querySelectorAll('.age-filter').forEach(x=>x.classList.toggle('active',x.dataset.age==='All'));
  renderProducts();
 }
});
document.getElementById('clearSearch')?.addEventListener('click',()=>{const input=document.getElementById('searchInput');input.value='';input.focus();renderProducts()});
document.getElementById('searchInput').addEventListener('keydown',e=>{if(e.key==='Escape'){e.currentTarget.value='';renderProducts()}});
document.addEventListener('error',e=>{if(e.target.matches('.category-thumb')&&!e.target.dataset.fallback){e.target.dataset.fallback='1';e.target.src='https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=1200&q=85'}},true);
document.querySelectorAll('.category-card').forEach(c=>c.addEventListener('click',()=>{activeFilter=c.dataset.category;document.querySelectorAll('.filter[data-filter]').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));renderProducts()}));
const drawer=document.getElementById('cartDrawer'),overlay=document.getElementById('cartOverlay');
function openCart(){drawer.classList.add('show');overlay.classList.add('show');document.body.classList.add('drawer-open')}
function closeCart(){drawer.classList.remove('show');overlay.classList.remove('show');document.body.classList.remove('drawer-open')}
document.getElementById('cartOpen').addEventListener('click',openCart);document.getElementById('cartClose').addEventListener('click',closeCart);overlay.addEventListener('click',closeCart);
document.getElementById('cartEnquire').addEventListener('click',()=>{if(!cart.length){toast('Add products to your enquiry cart first.');return}document.querySelector('[name="message"]').value='Order type: '+(orderMode==='single'?'Single purchase':'Bulk purchase')+'\nPlease share a quote for:\n'+cart.map(x=>`${x.name} — Qty ${x.qty} — ₹${x.price} per unit`).join('\n');closeCart();document.getElementById('enquiry').scrollIntoView({behavior:'smooth'});toast('Your product list is ready in the enquiry form')});
document.getElementById('enquiryForm').addEventListener('submit',e=>{e.preventDefault();const d=new FormData(e.target),subject=encodeURIComponent('ToyNook wholesale enquiry'),body=encodeURIComponent(`Name: ${d.get('name')}\nBusiness: ${d.get('business')}\nEmail: ${d.get('email')}\nPhone: ${d.get('phone')}\nInterest: ${d.get('interest')}\nRequirement: ${d.get('message')}`);window.location.href=`mailto:your-email@example.com?subject=${subject}&body=${body}`});
const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
function closeMenu(){
 nav.classList.remove('open');
 menuButton.classList.remove('active');
 menuButton.setAttribute('aria-expanded','false');
 menuButton.setAttribute('aria-label','Open navigation');
}
menuButton.addEventListener('click',e=>{
 e.stopPropagation();
 const open=nav.classList.toggle('open');
 menuButton.classList.toggle('active',open);
 menuButton.setAttribute('aria-expanded',String(open));
 menuButton.setAttribute('aria-label',open?'Close navigation':'Open navigation');
});
// Close the mobile menu immediately when the user interacts anywhere
// outside the navigation panel or the hamburger button. Capture phase makes
// this reliable even when another component stops event bubbling.
function handleMenuOutsideInteraction(e){
 if(!nav.classList.contains('open')) return;
 if(nav.contains(e.target) || menuButton.contains(e.target)) return;
 closeMenu();
}
document.addEventListener('pointerdown',handleMenuOutsideInteraction,true);
document.addEventListener('touchstart',handleMenuOutsideInteraction,{capture:true,passive:true});
// Fallback for browsers/devices that do not dispatch Pointer Events.
document.addEventListener('click',handleMenuOutsideInteraction,true);
// Also allow keyboard users to dismiss the menu with Escape.
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open'))closeMenu()});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
function observeReveals(){const els=document.querySelectorAll('.reveal:not(.is-visible)');if(!('IntersectionObserver'in window)){els.forEach(x=>x.classList.add('is-visible'));return}const io=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.12});els.forEach(el=>io.observe(el))}
document.querySelectorAll('.section,.trend-feature,.benefits,.enquiry').forEach(el=>el.classList.add('reveal'));
renderAgeShowcase();renderProducts();observeReveals();

// Automatically rotate each product card through its gallery images.
const galleryTimers=new Map();
function startProductImageRotation(){
  galleryTimers.forEach(timer=>clearInterval(timer));
  galleryTimers.clear();
  document.querySelectorAll('.product-card').forEach(card=>{
    const dots=[...card.querySelectorAll('.image-dot')];
    if(dots.length<2)return;
    let current=0;
    const timer=setInterval(()=>{
      if(document.hidden)return;
      current=(current+1)%dots.length;
      const dot=dots[current];
      const product=products.find(p=>p.id===Number(dot.dataset.product));
      const photo=card.querySelector('.product-photo');
      if(product&&photo){
        photo.style.opacity='.25';
        window.setTimeout(()=>{photo.src=product.images[current];photo.style.opacity='1'},130);
        dots.forEach((d,i)=>d.classList.toggle('active',i===current));
      }
    },2800);
    galleryTimers.set(card,timer);
  });
}
const productGridObserver=new MutationObserver(()=>startProductImageRotation());
productGridObserver.observe(grid,{childList:true});
startProductImageRotation();

// Robust hero-video playback: use Pexels' download endpoint instead of a stale CDN rendition.
// If the primary clip fails, retry with a second toy-play clip.
document.querySelectorAll('.hero-background-video, .hero-video').forEach((video)=>{
  video.muted=true;
  video.defaultMuted=true;
  video.playsInline=true;
  video.setAttribute('muted','');
  video.setAttribute('playsinline','');
  video.setAttribute('webkit-playsinline','');
  let fallbackUsed=false;
  video.addEventListener('error',()=>{
    const fallback=video.dataset.fallback;
    if(!fallback || fallbackUsed) return;
    fallbackUsed=true;
    video.querySelectorAll('source').forEach(source=>source.remove());
    video.src=fallback;
    video.load();
    const retry=video.play();
    if(retry && typeof retry.catch==='function') retry.catch(()=>{});
  });
  const playPromise=video.play();
  if(playPromise && typeof playPromise.catch==='function'){
    playPromise.catch(()=>{
      // Browsers may pause autoplay until the page is visible; retry when it becomes visible.
      document.addEventListener('visibilitychange',()=>{
        if(!document.hidden){const retry=video.play();if(retry&&typeof retry.catch==='function')retry.catch(()=>{});}
      },{once:true});
    });
  }
});

