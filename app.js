const products = [
 {id:1,name:"Soft Wrap Dress",category:"Dresses",price:1499,occasion:["Party","Date","Casual"],style:["Western","Elegant"],colour:"Pink",shapes:["Hourglass","Pear","Rectangle"],tag:"FLATTERING WRAP",reason:"A wrap silhouette can visually define the waist.",image:"https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=85"},
 {id:2,name:"Classic A-Line Skirt",category:"Bottoms",price:999,occasion:["Casual","Office","Date"],style:["Western","Minimal"],colour:"Black",shapes:["Pear","Hourglass","Rectangle"],tag:"EASY TO STYLE",reason:"An A-line shape creates a gently flared silhouette.",image:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=800&q=85"},
 {id:3,name:"Structured V-Neck Top",category:"Tops",price:799,occasion:["Office","Casual","Party"],style:["Western","Minimal","Elegant"],colour:"White",shapes:["Pear","Hourglass","Rectangle"],tag:"WARDROBE BASIC",reason:"A V-neck creates a clean vertical line.",image:"https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=800&q=85"},
 {id:4,name:"Flowy Wide-Leg Pants",category:"Bottoms",price:1299,occasion:["Office","Casual"],style:["Western","Minimal"],colour:"Blue",shapes:["Apple","Inverted triangle","Rectangle"],tag:"COMFORT FIRST",reason:"A relaxed leg gives a balanced, comfortable look.",image:"https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85"},
 {id:5,name:"Anarkali Suit Set",category:"Ethnic",price:2199,occasion:["Festive","Party"],style:["Ethnic","Elegant"],colour:"Green",shapes:["Pear","Hourglass","Rectangle","Apple"],tag:"FESTIVE PICK",reason:"A flowing Anarkali is a versatile festive styling choice.",image:"https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=85"},
 {id:6,name:"Straight-Kurta Set",category:"Ethnic",price:1799,occasion:["Festive","Office","Casual"],style:["Ethnic","Minimal"],colour:"Blue",shapes:["Apple","Rectangle","Inverted triangle"],tag:"EFFORTLESS ETHNIC",reason:"A straight-cut kurta offers a clean, relaxed silhouette.",image:"https://images.unsplash.com/photo-1583391733956-6c78276477e7?auto=format&fit=crop&w=800&q=85"},
 {id:7,name:"Peplum Party Top",category:"Tops",price:1199,occasion:["Party","Date"],style:["Western","Elegant"],colour:"Black",shapes:["Inverted triangle","Rectangle"],tag:"PARTY READY",reason:"A peplum hem adds visual volume around the hip area.",image:"https://images.unsplash.com/photo-1564257577-7a5c7b6b7b3b?auto=format&fit=crop&w=800&q=85"},
 {id:8,name:"Midi Shirt Dress",category:"Dresses",price:1599,occasion:["Office","Casual"],style:["Western","Minimal"],colour:"White",shapes:["Apple","Rectangle","Inverted triangle","Hourglass"],tag:"SMART & SIMPLE",reason:"A shirt dress is easy to style for several occasions.",image:"https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=85"},
 {id:9,name:"Pleated Midi Skirt",category:"Bottoms",price:1099,occasion:["Party","Casual","Festive"],style:["Western","Elegant"],colour:"Pink",shapes:["Pear","Rectangle","Inverted triangle"],tag:"SOFT MOVEMENT",reason:"Pleats add movement and visual interest to an outfit.",image:"https://images.unsplash.com/photo-1582142306909-195724d33ffc?auto=format&fit=crop&w=800&q=85"},
 {id:10,name:"Relaxed Co-ord Set",category:"Dresses",price:1999,occasion:["Casual","Travel"],style:["Western","Streetwear"],colour:"Green",shapes:["Apple","Rectangle","Hourglass","Pear"],tag:"EVERYDAY COMFORT",reason:"A coordinated set creates a simple, balanced outfit.",image:"https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85"}
];

const $ = id => document.getElementById(id);
let profile = null;
let activeCategory = "All";
let cart = JSON.parse(localStorage.getItem("sg-cart") || "[]");
let wishlist = JSON.parse(localStorage.getItem("sg-wishlist") || "[]");
let selectedProduct = null;
let toastTimer;

function money(value){return "₹" + Number(value).toLocaleString("en-IN");}
function identifyShape(bust,waist,hips){
  const near=(a,b)=>Math.abs(a-b)<=Math.max(2,Math.min(a,b)*.05);
  if(near(bust,hips)&&waist<=Math.min(bust,hips)*.75)return "Hourglass";
  if(hips>bust*1.05)return "Pear";
  if(bust>hips*1.05)return "Inverted triangle";
  if(waist>=bust*.9&&waist>=hips*.9)return "Apple";
  return "Rectangle";
}
function score(item){
  if(!profile)return 65;
  let n=50;
  if(item.shapes.includes(profile.shape))n+=25;
  if(item.occasion.includes(profile.occasion))n+=10;
  if(item.style.includes(profile.style))n+=10;
  if(profile.colour==="Any"||item.colour===profile.colour)n+=5;
  return Math.min(n,99);
}
function renderProducts(){
  const q=$("searchInput").value.trim().toLowerCase();
  const max=Number($("priceFilter").value||5000), colour=$("colourFilter").value;
  let list=products.filter(p=>(p.name+" "+p.category+" "+p.colour+" "+p.style.join(" ")).toLowerCase().includes(q))
    .filter(p=>activeCategory==="All"||p.category===activeCategory)
    .filter(p=>p.price<=max)
    .filter(p=>colour==="Any"||p.colour===colour)
    .filter(p=>!profile||p.price<=profile.budget);
  const sort=$("sortSelect").value;
  if(sort==="price-low")list.sort((a,b)=>a.price-b.price);
  else if(sort==="price-high")list.sort((a,b)=>b.price-a.price);
  else if(sort==="name")list.sort((a,b)=>a.name.localeCompare(b.name));
  else list.sort((a,b)=>score(b)-score(a));
  $("productGrid").innerHTML="";
  $("resultCount").textContent=`${list.length} ${list.length===1?"piece":"pieces"}`;
  $("emptyState").classList.toggle("hidden",list.length!==0);
  list.forEach(p=>{
    const card=document.createElement("article");card.className="product-card";
    card.innerHTML=`<div class="product-image-wrap"><img class="product-image" src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span><button class="heart-button ${wishlist.includes(p.id)?"saved":""}" data-wish="${p.id}" aria-label="Add ${p.name} to wishlist">${wishlist.includes(p.id)?"♥":"♡"}</button><button class="quick-view" data-view="${p.id}">Quick view</button></div><div class="product-info"><div class="product-title-row"><h3>${p.name}</h3><span>${money(p.price)}</span></div><p>${p.category} · ${p.colour}</p><div class="product-card-bottom"><span class="match-score">${profile?score(p)+"% style match":"STYLE PICK"}</span><button class="add-button" data-add="${p.id}" aria-label="Add ${p.name} to bag">＋</button></div></div>`;
    $("productGrid").append(card);
    const img=card.querySelector("img");img.addEventListener("error",()=>{img.src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80";},{once:true});
  });
}
function saveState(){localStorage.setItem("sg-cart",JSON.stringify(cart));localStorage.setItem("sg-wishlist",JSON.stringify(wishlist));}
function updateCounts(){
  $("cartCount").textContent=cart.reduce((s,x)=>s+x.qty,0);
  $("wishlistCount").textContent=wishlist.length;
  $("drawerCount").textContent=`(${cart.reduce((s,x)=>s+x.qty,0)})`;
}
function toast(message){
  $("toast").textContent=message;$("toast").classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2400);
}
function addToCart(id){
  const item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({id,qty:1});
  saveState();renderCart();updateCounts();toast("Added to your bag ✳");
}
function toggleWishlist(id){
  wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];
  saveState();renderProducts();updateCounts();toast(wishlist.includes(id)?"Saved to your wishlist ♡":"Removed from wishlist");
}
function renderCart(){
  $("cartItems").innerHTML="";
  $("cartEmpty").classList.toggle("hidden",cart.length!==0);
  $("cartFooter").classList.toggle("hidden",cart.length===0);
  cart.forEach(row=>{
    const p=products.find(x=>x.id===row.id);if(!p)return;
    const el=document.createElement("div");el.className="cart-row";
    el.innerHTML=`<img src="${p.image}" alt="${p.name}"><div class="cart-row-info"><b>${p.name}</b><span>${money(p.price)}</span><div class="qty-control"><button data-qty="${p.id}" data-delta="-1">−</button><span>${row.qty}</span><button data-qty="${p.id}" data-delta="1">＋</button><button class="remove-item" data-remove="${p.id}">Remove</button></div></div>`;
    $("cartItems").append(el);
  });
  $("cartSubtotal").textContent=money(cart.reduce((s,x)=>s+x.qty*(products.find(p=>p.id===x.id)?.price||0),0));
  updateCounts();
}
function openCart(){ $("overlay").classList.remove("hidden");$("cartDrawer").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("no-scroll");}
function closePanels(){ $("overlay").classList.add("hidden");$("cartDrawer").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");$("productModal").classList.add("hidden");$("checkoutModal").classList.add("hidden");document.body.classList.remove("no-scroll");}
function openProduct(id){
  const p=products.find(x=>x.id===id);if(!p)return;selectedProduct=p;
  $("modalContent").innerHTML=`<div class="product-modal-grid"><img src="${p.image}" alt="${p.name}"><div class="product-modal-info"><p class="eyebrow">${p.tag}</p><h2>${p.name}</h2><h3>${money(p.price)}</h3><p>${p.reason}</p><p class="modal-meta">${p.category} · ${p.colour} · ${p.style.join(", ")}</p><label>Size<select id="modalSize"><option value="S">S</option><option value="M" selected>M</option><option value="L">L</option><option value="XL">XL</option></select></label><p class="size-note">Demo catalogue: size availability is illustrative and not connected to live inventory.</p><button class="button button-dark full-button" id="modalAdd">Add to bag ↗</button><button class="text-link" id="modalWish">${wishlist.includes(id)?"♥ Saved to wishlist":"♡ Save to wishlist"}</button></div></div>`;
  $("productModal").classList.remove("hidden");$("overlay").classList.remove("hidden");document.body.classList.add("no-scroll");
  $("modalAdd").addEventListener("click",()=>{addToCart(id);closePanels();openCart();});
  $("modalWish").addEventListener("click",()=>{toggleWishlist(id);$("modalWish").textContent=wishlist.includes(id)?"♥ Saved to wishlist":"♡ Save to wishlist";});
}
function openCheckout(){
  if(!cart.length){toast("Your bag is empty");return;}
  $("checkoutContent").innerHTML=`<p class="eyebrow">DEMO CHECKOUT</p><h2>Almost <em>yours.</em></h2><p class="section-sub">This is a student-project checkout preview. No payment will be collected and no real order will be placed.</p><form id="checkoutForm" class="checkout-form"><label>Full name<input required placeholder="Your name"></label><label>Email address<input required type="email" placeholder="you@example.com"></label><label>Delivery address<textarea required rows="3" placeholder="House number, street, city, PIN code"></textarea></label><div class="checkout-total"><span>Demo order total</span><b>${$("cartSubtotal").textContent}</b></div><button class="button button-dark full-button" type="submit">Place demo order ↗</button></form>`;
  $("cartDrawer").classList.remove("open");$("checkoutModal").classList.remove("hidden");$("overlay").classList.remove("hidden");
  $("checkoutForm").addEventListener("submit",e=>{e.preventDefault();cart=[];saveState();renderCart();$("checkoutContent").innerHTML=`<div class="order-success"><span>✳</span><p class="eyebrow">DEMO ORDER CONFIRMED</p><h2>Thank you!</h2><p>Your sample order has been completed for demonstration. No payment was taken.</p><button class="button button-dark" id="finishOrder">Back to Style Genie</button></div>`;$("finishOrder").addEventListener("click",closePanels);});
}
function applyProfile(e){
  e.preventDefault();
  const bust=Number($("bust").value),waist=Number($("waist").value),hips=Number($("hips").value);
  const hasMeasurements=bust>0&&waist>0&&hips>0;
  if([bust,waist,hips].some(Boolean)&&!hasMeasurements){$("profileMessage").textContent="Enter all three measurements, or leave all three blank.";return;}
  if(hasMeasurements&&(waist>Math.max(bust,hips)*1.2||bust>150||waist>150||hips>150)){$("profileMessage").textContent="Please check your measurements.";return;}
  profile={bust,waist,hips,height:Number($("height").value),occasion:$("occasion").value,style:$("style").value,colour:$("colour").value,budget:Number($("budget").value)||5000};
  profile.shape=hasMeasurements?identifyShape(bust,waist,hips):null;
  $("shapeResult").classList.remove("hidden");
  $("shapeResult").textContent=(profile.shape?`Your approximate styling category is ${profile.shape}. `:"You can still get style suggestions without measurements. ")+`We'll rank pieces using your ${profile.occasion.toLowerCase()} occasion, ${profile.style.toLowerCase()} mood, colour and budget preferences. These are simplified styling suggestions, not a definitive assessment.`;
  $("profileMessage").textContent="Your style edit is ready ✳";
  renderProducts();document.getElementById("shop").scrollIntoView({behavior:"smooth"});
}

$("profileForm").addEventListener("submit",applyProfile);
$("searchInput").addEventListener("input",renderProducts);
$("sortSelect").addEventListener("change",renderProducts);
$("priceFilter").addEventListener("change",renderProducts);
$("colourFilter").addEventListener("change",renderProducts);
$("categoryRow").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;activeCategory=b.dataset.category;document.querySelectorAll(".category-pill").forEach(x=>x.classList.toggle("active",x===b));renderProducts();});
$("productGrid").addEventListener("click",e=>{
  const add=e.target.closest("[data-add]"),wish=e.target.closest("[data-wish]"),view=e.target.closest("[data-view]");
  if(add)addToCart(Number(add.dataset.add));if(wish)toggleWishlist(Number(wish.dataset.wish));if(view)openProduct(Number(view.dataset.view));
});
$("cartItems").addEventListener("click",e=>{
  const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
  if(qty){const row=cart.find(x=>x.id===Number(qty.dataset.qty));row.qty+=Number(qty.dataset.delta);if(row.qty<=0)cart=cart.filter(x=>x!==row);saveState();renderCart();}
  if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));saveState();renderCart();}
});
$("cartBtn").addEventListener("click",openCart);$("closeCart").addEventListener("click",closePanels);$("overlay").addEventListener("click",closePanels);
$("continueShopping").addEventListener("click",closePanels);$("checkoutBtn").addEventListener("click",openCheckout);
$("closeModal").addEventListener("click",closePanels);$("closeCheckout").addEventListener("click",closePanels);
$("headerSearchBtn").addEventListener("click",()=>{$("searchInput").focus();$("shop").scrollIntoView({behavior:"smooth"});});
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";renderProducts();});
$("filterToggle").addEventListener("click",()=>$("filterPanel").classList.toggle("hidden"));
function resetFilters(){activeCategory="All";$("searchInput").value="";$("priceFilter").value="5000";$("colourFilter").value="Any";document.querySelectorAll(".category-pill").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));renderProducts();}
$("resetFilters").addEventListener("click",resetFilters);$("emptyReset").addEventListener("click",resetFilters);
$("wishlistBtn").addEventListener("click",()=>{activeCategory="All";$("searchInput").value="";$("filterPanel").classList.add("hidden");renderProducts();$("shop").scrollIntoView({behavior:"smooth"});toast(wishlist.length?`${wishlist.length} saved favourite${wishlist.length>1?"s":""} — hearts are highlighted`:"Tap the heart on a product to save it");});
$("mobileMenu").addEventListener("click",()=>$("mainNav").classList.toggle("nav-open"));
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("mainNav").classList.remove("nav-open")));
renderProducts();renderCart();
