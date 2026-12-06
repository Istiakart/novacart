(function(){
  "use strict";
  const $=id=>document.getElementById(id), products=window.NOVACART_PRODUCTS, api=window.NovaCart;
  const grid=$("productGrid");
  function renderProducts(){
    grid.innerHTML=products.map((p,i)=>`<article class="product-card">
      <a class="product-visual ${p.tone}" href="product.html?id=${encodeURIComponent(p.id)}" aria-label="View ${p.name}">
        <span class="product-tag">${p.tag}</span><span class="product-symbol">${p.symbol}</span><span class="visual-index">0${i+1} / 03</span>
      </a>
      <div class="product-info"><div><span class="product-category">${p.category}</span><h3><a href="product.html?id=${encodeURIComponent(p.id)}">${p.name}</a></h3></div>
        <div class="price-line"><strong>${api.money(p.price)}</strong><del>${api.money(p.oldPrice)}</del></div>
      </div><div class="card-actions"><a href="product.html?id=${encodeURIComponent(p.id)}" class="text-link">View details ↗</a><button class="add-button" type="button" data-add="${p.id}">Add to cart <span>+</span></button></div>
    </article>`).join("");
  }
  function renderCart(){
    const rows=api.expanded(api.getCart()), box=$("cartItems");
    $("drawerItemCount").textContent="("+api.count()+")"; $("cartSubtotal").textContent=api.money(api.total());
    if(!rows.length){box.innerHTML='<div class="empty-cart"><span>◌</span><h3>Your cart is empty</h3><p>Find something useful in the collection.</p></div>';return;}
    box.innerHTML=rows.map(({product:p,quantity:q})=>`<div class="cart-row"><div class="mini-visual ${p.tone}">${p.symbol}</div><div class="cart-row-info"><strong>${p.name}</strong><span>${api.money(p.price)}</span><div class="qty-control"><button type="button" data-qty="${p.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${q}</span><button type="button" data-qty="${p.id}" data-change="1" aria-label="Increase quantity">+</button></div></div><button class="remove-button" type="button" data-remove="${p.id}" aria-label="Remove ${p.name}">×</button></div>`).join("");
  }
  function openCart(){renderCart();$("drawerBackdrop").classList.add("visible");$("cartDrawer").classList.add("open");$("cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("no-scroll");}
  function closeCart(){$("drawerBackdrop").classList.remove("visible");$("cartDrawer").classList.remove("open");$("cartDrawer").setAttribute("aria-hidden","true");document.body.classList.remove("no-scroll");}
  grid.addEventListener("click",e=>{const btn=e.target.closest("[data-add]");if(!btn)return;api.add(btn.dataset.add);api.toast("Added to your cart.");});
  $("cartOpen").addEventListener("click",openCart);$("cartClose").addEventListener("click",closeCart);$("drawerBackdrop").addEventListener("click",closeCart);
  $("cartItems").addEventListener("click",e=>{
    const qty=e.target.closest("[data-qty]"),del=e.target.closest("[data-remove]");
    if(qty){const row=api.getCart().find(x=>x.id===qty.dataset.qty);if(row)api.setQuantity(row.id,row.quantity+Number(qty.dataset.change));}
    if(del)api.remove(del.dataset.remove);renderCart();
  });
  $("checkoutButton").addEventListener("click",()=>{
    if(!api.beginCheckout())return;
    closeCart();$("checkoutTotal").textContent=api.money(api.total());$("checkoutModal").classList.add("visible");document.body.classList.add("no-scroll");
  });
  function closeCheckout(){$("checkoutModal").classList.remove("visible");document.body.classList.remove("no-scroll");}
  $("checkoutClose").addEventListener("click",closeCheckout);
  $("checkoutModal").addEventListener("click",e=>{if(e.target===$("checkoutModal"))closeCheckout();});
  $("checkoutForm").addEventListener("submit",e=>{
    e.preventDefault();if(!e.currentTarget.reportValidity())return;
    if(!api.purchase())return;
    e.currentTarget.reset();closeCheckout();renderCart();api.toast("Demo order placed successfully. Thank you!");
  });
  document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();closeCheckout();}});
  window.addEventListener("storage",renderCart);
  renderProducts();api.syncCount();
})();
