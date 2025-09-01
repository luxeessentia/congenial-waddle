// assets/js/site.js - handles promo slider, hero, featured carousels, mobile drawer, cart badge, product loading
document.addEventListener("DOMContentLoaded", ()=>{

  /* PROMO slider (one at a time) */
  (function(){
    const promo = document.querySelector(".top-slider");
    if(!promo) return;
    const slides = promo.querySelectorAll(".slide");
    let idx = 0;
    function show(i){ slides.forEach((s,si)=> s.style.display = si===i ? "flex" : "none"); }
    show(0);
    const nextBtn = promo.querySelector(".slider-controls .next");
    const prevBtn = promo.querySelector(".slider-controls .prev");
    let t = setInterval(()=>{ idx = (idx+1) % slides.length; show(idx); }, 6000);
    nextBtn?.addEventListener("click", ()=>{ idx = (idx+1) % slides.length; show(idx); reset(); });
    prevBtn?.addEventListener("click", ()=>{ idx = (idx-1+slides.length) % slides.length; show(idx); reset(); });
    function reset(){ clearInterval(t); t = setInterval(()=>{ idx=(idx+1)%slides.length; show(idx); }, 6000); }
  })();

  /* HERO slider */
  (function(){
    const wrap = document.querySelector(".hero .wrap");
    if(!wrap) return;
    const slidesWrap = wrap.querySelector(".slides");
    const slides = slidesWrap ? slidesWrap.children : [];
    let i = 0;
    function show(n){ slidesWrap.style.transform = `translateX(-${n*100}%)`; }
    show(0);
    let ti = setInterval(()=>{ i=(i+1)%slides.length; show(i); }, 5000);
    wrap.querySelector(".prev")?.addEventListener("click", ()=>{ i=(i-1+slides.length)%slides.length; show(i); clearInterval(ti); ti=setInterval(()=>{ i=(i+1)%slides.length; show(i); },5000); });
    wrap.querySelector(".next")?.addEventListener("click", ()=>{ i=(i+1)%slides.length; show(i); clearInterval(ti); ti=setInterval(()=>{ i=(i+1)%slides.length; show(i); },5000); });
  })();

  /* FEATURED carousels (one item at a time) */
  (function(){
    document.querySelectorAll(".featured").forEach(feature=>{
      const track = feature.querySelector(".track");
      const items = feature.querySelectorAll(".item");
      if(items.length===0) return;
      let pos = 0;
      function show(){ track.style.transform = `translateX(-${pos*100}%)`; }
      show();
      let timer = setInterval(()=>{ pos=(pos+1)%items.length; show(); }, 5000);
      const prev = feature.querySelector(".prev"), next = feature.querySelector(".next");
      next?.addEventListener("click", ()=>{ pos=(pos+1)%items.length; show(); reset(); });
      prev?.addEventListener("click", ()=>{ pos=(pos-1+items.length)%items.length; show(); reset(); });
      function reset(){ clearInterval(timer); timer=setInterval(()=>{ pos=(pos+1)%items.length; show(); },5000); }
    });
  })();

  /* REVIEWS auto-scroll */
  (function(){ const t = document.querySelector(".review-track"); if(!t) return; let tm=setInterval(()=> t.scrollBy({left:320,behavior:"smooth"}),4200); t.addEventListener("pointerdown", ()=>{ clearInterval(tm); tm=setInterval(()=> t.scrollBy({left:320,behavior:"smooth"}),4200); }); })();

  /* Mobile drawer toggle */
  const drawer = document.querySelector(".mobile-drawer");
  const hamb = document.querySelector(".hamburger");
  const closeBtn = document.querySelector(".mobile-drawer .close");
  hamb?.addEventListener("click", ()=> drawer && drawer.classList.add("open"));
  closeBtn?.addEventListener("click", ()=> drawer && drawer.classList.remove("open"));
  drawer?.addEventListener("click", (e)=>{ if(e.target===drawer) drawer.classList.remove("open"); });

  /* CART badge (reads localStorage) */
  function updateCartBadge(){
    const el = document.querySelector(".cart-badge");
    if(!el) return;
    try{ const cart = JSON.parse(localStorage.getItem("luxe_cart_v3")||"[]"); const total = cart.reduce((s,i)=> s + (i.qty||1), 0); el.textContent = total; el.style.display = total>0 ? "inline-block" : "none"; } catch { el.textContent = "0"; el.style.display="none"; }
  }
  updateCartBadge();

  /* Add to cart button handling (delegation) */
  document.body.addEventListener("click", (e)=>{
    const btn = e.target.closest("[data-add]");
    if(!btn) return;
    const id = btn.getAttribute("data-add");
    const cart = JSON.parse(localStorage.getItem("luxe_cart_v3")||"[]");
    const found = cart.find(x=>x.id===id);
    if(found) found.qty = (found.qty||1) + 1; else cart.push({id:id,qty:1});
    localStorage.setItem("luxe_cart_v3", JSON.stringify(cart));
    updateCartBadge();
    alert("Added to cart (demo).");
  });

  /* Load demo products into Shop grid if present */
  (function(){
    const grid = document.getElementById("shop-grid");
    if(!grid) return;
    fetch("/data/products.json").then(r=>r.json()).then(products=>{
      grid.innerHTML="";
      products.forEach(p=>{
        const card = document.createElement("div");
        card.className="card";
        card.innerHTML = `<img src="${p.images[0]}" style="height:200px;object-fit:cover"><div class="info"><h4>${p.title}</h4><div class="price">$${(p.price_cents/100).toFixed(2)}</div><div style="margin-top:8px"><a class="btn" href="/product.html?id=${p.id}">View</a> <button data-add="${p.id}" class="btn" style="background:var(--gold);color:var(--purple)">Add</button></div></div>`;
        grid.appendChild(card);
      });
    });
  })();

});
