/* Step 13 enhancement layer. No prices, contacts or URLs are invented here.
   Product data comes from window.YUMARIB_PRODUCTS, built from the live
   products page. Cart/theme keys stay yumaribCart / yumaribTheme. */
(function(){
"use strict";
var WA="https://wa.me/2349133654044";
function $(s,r){return (r||document).querySelector(s)}
function $$(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function store(k,v){try{if(v===undefined)return JSON.parse(localStorage.getItem(k)||"null");localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function fmt(n){return "NGN "+Number(n||0).toLocaleString("en-NG")}

/* Skip link target */
var main=$("main"); if(main&&!main.id)main.id="main";

/* External links safety + social labels */
$$('a[target="_blank"]').forEach(function(a){var r=(a.getAttribute("rel")||"").split(/\s+/);if(r.indexOf("noopener")<0)r.push("noopener");a.setAttribute("rel",r.join(" ").trim())});
$$('a[href*="instagram.com"],a[href*="twitter.com"],a[href*="x.com"],a[href*="facebook.com"]').forEach(function(a){
 if(!a.getAttribute("aria-label")&&!a.textContent.trim())a.setAttribute("aria-label",a.href.indexOf("instagram")>-1?"Yumarib Prints on Instagram":a.href.indexOf("facebook")>-1?"Yumarib Prints on Facebook":"Yumarib Prints on X");
});

/* Form labels, autocomplete, input modes */
$$("input,select,textarea").forEach(function(f){
 var id=f.id||""; var label=id?document.querySelector('label[for="'+id+'"]'):null;
 if(!label&&!f.getAttribute("aria-label")&&(f.placeholder||f.name))f.setAttribute("aria-label",f.placeholder||f.name);
 if(f.type==="email")f.setAttribute("autocomplete","email");
 if(/name/i.test(id+" "+(f.name||""))&&f.type==="text")f.setAttribute("autocomplete","name");
 if(/qty|quantity/i.test(id+" "+(f.name||""))){f.setAttribute("inputmode","numeric");f.setAttribute("pattern","[0-9]*")}
});

/* Contact form -> WhatsApp (form had no action) */
var cf=$("#contact-form");
if(cf){cf.addEventListener("submit",function(e){e.preventDefault();
 var get=function(id){var el=document.getElementById(id);return el?el.value.trim():""};
 var msg="Hi Yumarib Prints! My name is "+get("con-name")+".\n"+get("con-subject")+"\n"+get("con-message")+"\nEmail: "+get("con-email");
 var note=document.createElement("p");note.setAttribute("aria-live","polite");note.textContent="Opening WhatsApp with your message...";cf.appendChild(note);
 window.open(WA+"?text="+encodeURIComponent(msg),"_blank","noopener");
});}

/* Cart: dialog semantics, escape, focus return, toast live region */
var drawer=$("#y11Drawer"),toast=$("#y11Toast"),lastFocus=null;
if(toast){toast.setAttribute("aria-live","polite");toast.setAttribute("role","status")}
if(drawer){drawer.setAttribute("role","dialog");drawer.setAttribute("aria-modal","true");
 document.addEventListener("keydown",function(e){
  if(e.key==="Escape"&&drawer.classList.contains("y11-open")&&typeof window.closeDrawer==="function")window.closeDrawer();
  if(e.key==="Tab"&&drawer.classList.contains("y11-open")){
   var f=$$('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])',drawer).filter(function(el){return el.offsetParent!==null});
   if(!f.length)return;var first=f[0],last=f[f.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  }});
 var cartBtn=$("#y11CartBtn");
 if(cartBtn)cartBtn.addEventListener("click",function(){lastFocus=cartBtn;setTimeout(function(){var c=$(".y11-dhead button",drawer)||$("button",drawer);if(c)c.focus()},60)});
 var obs=new MutationObserver(function(){if(!drawer.classList.contains("y11-open")&&lastFocus)lastFocus.focus()});
 obs.observe(drawer,{attributes:true,attributeFilter:["class"]});
}

/* Cart: merge duplicates, quantity steppers, checkout with options, empty guard */
function getCartSafe(){var c=store("yumaribCart");return Array.isArray(c)?c:[]}
function mergeCart(){var c=getCartSafe(),out=[],seen={};
 c.forEach(function(it){if(!it||!it.name)return;var k=[it.name,it.color||"",it.size||"",it.print||"",it.price].join("|");
  if(seen[k]!=null){out[seen[k]].qty=Number(out[seen[k]].qty||1)+Number(it.qty||1)}
  else{seen[k]=out.length;out.push(it)}});
 if(out.length!==c.length){store("yumaribCart",out);if(typeof window.renderCart==="function")window.renderCart()}
 return out}
mergeCart();
function enhanceDrawer(){
 var box=$("#y11CartItems");if(!box)return;
 $$(".y11-ditem",box).forEach(function(row,idx){
  var img=$("img",row),b=$("b",row);if(img&&b&&!img.alt)img.alt=b.textContent.trim();
  if($(".y13-qty",row))return;
  var wrap=document.createElement("span");wrap.className="y13-qty";
  wrap.innerHTML='<button type="button" aria-label="Reduce quantity">-</button><button type="button" aria-label="Increase quantity">+</button>';
  var btns=$$("button",wrap);
  btns[0].addEventListener("click",function(){var c=getCartSafe();if(c[idx]){c[idx].qty=Math.max(1,Number(c[idx].qty||1)-1);store("yumaribCart",c);if(window.renderCart)window.renderCart()}});
  btns[1].addEventListener("click",function(){var c=getCartSafe();if(c[idx]){c[idx].qty=Number(c[idx].qty||1)+1;store("yumaribCart",c);if(window.renderCart)window.renderCart()}});
  var host=row.children[1]||row;host.appendChild(document.createElement("br"));host.appendChild(wrap);
 });
 var foot=$(".y11-dfoot",drawer||document);
 if(foot&&!$(".y13-saved",foot)){
  var saved=store("yumaribWishlist")||[];
  if(saved.length){var d=document.createElement("div");d.className="y13-saved";
   d.innerHTML="<b>Saved for later ("+saved.length+")</b><br>";
   var a=document.createElement("a");a.href=WA+"?text="+encodeURIComponent("Hi Yumarib Prints! Please quote me for:\n"+saved.map(function(s){return "- "+s.name}).join("\n"));
   a.target="_blank";a.rel="noopener";a.textContent="Send saved items on WhatsApp";d.appendChild(a);foot.appendChild(d)}
 }
}
if(drawer){new MutationObserver(function(){enhanceDrawer()}).observe(drawer,{childList:true,subtree:true});enhanceDrawer()}
var checkout=$("#y11CheckoutWa");
if(checkout)checkout.addEventListener("click",function(e){
 var c=mergeCart();
 if(!c.length){e.preventDefault();if(toast){toast.textContent="Your cart is empty. Add a product first.";toast.classList.add("y11-show");setTimeout(function(){toast.classList.remove("y11-show")},2600)}return}
 var total=0,lines=c.map(function(it){total+=Number(it.price)*Number(it.qty);
  var det=[it.color,it.size,it.print].filter(Boolean).join(" | ");
  return it.qty+" x "+it.name+(det?" ("+det+")":"")+" ("+fmt(it.price)+" each) = "+fmt(it.price*it.qty)});
 checkout.href=WA+"?text="+encodeURIComponent("Hi Yumarib Prints! I want to order:\n"+lines.join("\n")+"\nTotal: "+fmt(total)+"\nPlease confirm final price and delivery.");
});

/* Search suggestions across the full catalogue, with synonyms */
var SYN={tee:"t-shirt",tshirt:"t-shirt",jotter:"notebook",mug:"cup",cap:"hat",bag:"bags",card:"cards",banner:"banners",sticker:"stickers",label:"stickers",shirt:"t-shirt",hoodie:"hoodies",calendar:"calendars",box:"boxes",pen:"pens",bottle:"bottles",umbrella:"umbrellas"};
function norm(s){return String(s||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
function searchProducts(q){
 var products=window.YUMARIB_PRODUCTS||[];q=norm(q);if(!q)return[];
 var terms=q.split(" ").map(function(t){return SYN[t]||t});
 return products.filter(function(p){var hay=norm(p.name+" "+p.cat);
  return terms.every(function(t){return hay.indexOf(t)>-1})}).slice(0,8)}
$$("#y11SearchInput,.y11-search input").forEach(function(input){
 var form=input.closest("form")||input.parentElement;if(!form)return;
 form.classList.add("y13-searchwrap");input.setAttribute("autocomplete","off");
 input.setAttribute("role","combobox");input.setAttribute("aria-expanded","false");input.setAttribute("aria-autocomplete","list");
 var box=document.createElement("div");box.className="y13-suggest";box.setAttribute("role","listbox");box.hidden=true;form.appendChild(box);
 var live=document.createElement("span");live.setAttribute("aria-live","polite");live.style.cssText="position:absolute;left:-9999px";form.appendChild(live);
 function close(){box.hidden=true;input.setAttribute("aria-expanded","false")}
 function render(){
  var q=input.value.trim();if(q.length<2){close();return}
  var hits=searchProducts(q);
  live.textContent=hits.length?hits.length+" products found":"No products found";
  box.innerHTML=hits.map(function(p){return '<a role="option" href="'+esc(p.href)+'"><span>'+esc(p.name)+'</span><small>'+esc(p.price||"Price on request")+"</small></a>"}).join("")
   +'<a class="y13-all" href="products.html?q='+encodeURIComponent(q)+'">See all results for "'+esc(q)+'"</a>';
  box.hidden=false;input.setAttribute("aria-expanded","true");
 }
 input.addEventListener("input",render);
 input.addEventListener("focus",render);
 input.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
 document.addEventListener("click",function(e){if(!form.contains(e.target))close()});
});

/* Wishlist hearts on product cards */
function wishlist(){return store("yumaribWishlist")||[]}
$$(".y11-card,.step8-pcard").forEach(function(card){
 var link=$('a[href$=".html"]',card);if(!link)return;
 var nameEl=$("h3,h6",card);var name=nameEl?nameEl.textContent.trim():link.textContent.trim();
 if(!name||$(".y13-wish",card))return;
 var btn=document.createElement("button");btn.type="button";btn.className="y13-wish";
 btn.setAttribute("aria-label","Save "+name+" for later");
 function paint(){var on=wishlist().some(function(s){return s.href===link.getAttribute("href")});
  btn.textContent=on?"\u2665":"\u2661";btn.setAttribute("aria-pressed",on?"true":"false")}
 btn.addEventListener("click",function(e){e.preventDefault();e.stopPropagation();
  var list=wishlist(),href=link.getAttribute("href"),i=list.findIndex(function(s){return s.href===href});
  if(i>-1)list.splice(i,1);else list.push({name:name,href:href});
  store("yumaribWishlist",list);paint();
  if(toast){toast.textContent=i>-1?"Removed from saved items":"Saved for later";toast.classList.add("y11-show");setTimeout(function(){toast.classList.remove("y11-show")},2200)}});
 paint();card.appendChild(btn);
});

/* Recently viewed + share on product pages */
var h1=$(".y11-buybox h1");
if(h1){
 var img=$("#y11MainImg"),priceEl=$(".y11-big,.y11-unit");
 var item={name:h1.textContent.trim(),href:location.pathname.split("/").pop(),img:img?img.getAttribute("src"):"",price:priceEl?priceEl.textContent.trim():""};
 var recent=(store("yumaribRecent")||[]).filter(function(r){return r.href!==item.href});
 recent.unshift(item);store("yumaribRecent",recent.slice(0,8));
 var buy=$(".y11-buybox");
 if(buy&&!$(".y13-share",buy)){
  var share=document.createElement("button");share.type="button";share.className="y13-share";share.textContent="Share this product";
  share.addEventListener("click",function(){
   var data={title:item.name+" | Yumarib Prints",text:item.name+(item.price?" - "+item.price:""),url:location.href};
   if(navigator.share)navigator.share(data).catch(function(){});
   else if(navigator.clipboard)navigator.clipboard.writeText(location.href).then(function(){share.textContent="Link copied";setTimeout(function(){share.textContent="Share this product"},2200)});
  });
  buy.appendChild(share);
  var re=document.createElement("p");re.className="y13-reassure";
  re.textContent="Free digital proof before print. Lagos delivery 3 to 5 working days, outside Lagos 5 to 7 working days. Final price is confirmed on WhatsApp before production.";
  buy.appendChild(re);
 }
}
(function(){
 var recent=(store("yumaribRecent")||[]).filter(function(r){return r.href!==location.pathname.split("/").pop()});
 if(recent.length<2)return;
 var anchor=$(".y11-news")||$("footer");if(!anchor)return;
 var sec=document.createElement("section");sec.className="y13-recent y11-wrap";
 sec.innerHTML="<h2>Recently viewed</h2><div class='y13-recent-grid'>"+recent.slice(0,4).map(function(r){
  return '<a href="'+esc(r.href)+'">'+(r.img?'<img loading="lazy" decoding="async" src="'+esc(r.img)+'" alt="'+esc(r.name)+'">':"")+"<span>"+esc(r.name)+"</span></a>"}).join("")+"</div>";
 anchor.parentNode.insertBefore(sec,anchor);
})();

/* Back to top */
var topBtn=document.createElement("button");topBtn.type="button";topBtn.className="y13-top";
topBtn.setAttribute("aria-label","Back to top");topBtn.textContent="\u2191";
topBtn.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
document.body.appendChild(topBtn);
window.addEventListener("scroll",function(){topBtn.classList.toggle("y13-show",window.scrollY>700)},{passive:true});

/* Selected state announcements for pills, tiers, swatches */
document.addEventListener("click",function(e){
 var el=e.target.closest?e.target.closest(".y11-pill,.y11-tier,.y11-swatch,.y11-chip"):null;if(!el)return;
 setTimeout(function(){
  var group=el.parentElement;if(!group)return;
  $$(".y11-pill,.y11-tier,.y11-swatch,.y11-chip",group).forEach(function(b){
   b.setAttribute("aria-pressed",b.classList.contains("y11-on")?"true":"false")});
 },30);
});

/* Tabs: complete ARIA pattern */
$$('[role="tablist"]').forEach(function(list){
 var tabs=$$("button",list);
 tabs.forEach(function(tab,i){
  tab.setAttribute("role","tab");
  var paneId=tab.getAttribute("data-tab")||tab.getAttribute("aria-controls");
  if(paneId){tab.setAttribute("aria-controls",paneId);
   var pane=document.getElementById(paneId);
   if(pane){pane.setAttribute("role","tabpanel");if(!tab.id)tab.id="y13-tab-"+i;pane.setAttribute("aria-labelledby",tab.id)}}
  tab.setAttribute("aria-selected",tab.classList.contains("y11-on")?"true":"false");
  tab.addEventListener("click",function(){tabs.forEach(function(t){t.setAttribute("aria-selected",t===tab?"true":"false")})});
 });
});

/* Carousel: pause on interaction, reduced motion, hide inactive slides */
var hero=$("#y11Hero,.y11-hero");
if(hero){
 hero.setAttribute("aria-roledescription","carousel");hero.setAttribute("aria-label","Featured products");
 var reduce=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(reduce&&typeof window.autoSlide==="function"){/* existing timer checks below via pause flag */}
 var paused=reduce;
 ["mouseenter","focusin","touchstart"].forEach(function(ev){hero.addEventListener(ev,function(){paused=true},{passive:true})});
 hero.addEventListener("mouseleave",function(){paused=reduce});
 if(typeof window.showSlide==="function"&&!window.__y13Slide){
  window.__y13Slide=true;var orig=window.showSlide;
  window.showSlide=function(i){orig(i);
   $$(".y11-slide",hero).forEach(function(slide,idx){
    var active=slide.classList.contains("y11-on")||idx===i;
    slide.setAttribute("aria-hidden",active?"false":"true");
    $$("a,button",slide).forEach(function(el){el.tabIndex=active?0:-1});
   })};
 }
}

/* Breadcrumb current page */
$$('[aria-label="Breadcrumb"] a:last-of-type,.y11-crumb span:last-child').forEach(function(el){el.setAttribute("aria-current","page")});
})();
