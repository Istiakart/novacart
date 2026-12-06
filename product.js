(function(){
  "use strict";
  const api=window.NovaCart, params=new URLSearchParams(window.location.search), id=params.get("id");
  const p=window.NOVACART_PRODUCTS.find(x=>x.id===id), root=document.getElementById("productDetail");
  if(!p){
    root.innerHTML='<div class="not-found"><span class="eyebrow">PRODUCT NOT FOUND</span><h1>That item is not here.</h1><p>Choose a product from the NovaCart collection.</p><a class="primary-button" href="index.html#products">Back to collection →</a></div>';
    document.title="Product not found — NovaCart";return;
  }
  document.title=p.name+" — NovaCart";
  window.dataLayer=window.dataLayer||[];
  window.dataLayer.push({ecommerce:null});
  window.dataLayer.push({event:"view_item",ecommerce:{currency:"BDT",value:p.price,items:[{item_id:p.id,item_name:p.name,item_category:p.category,price:p.price,quantity:1}]}});
  root.innerHTML=`<div class="detail-visual ${p.tone}"><span class="product-tag">${p.tag}</span><span class="detail-symbol">${p.symbol}</span><span class="visual-index">${p.id} / NOVACART SELECT</span></div>
    <div class="detail-copy"><span class="eyebrow">${p.category.toUpperCase()} · ${p.id}</span><h1>${p.name}</h1><div class="detail-price"><strong>${api.money(p.price)}</strong><del>${api.money(p.oldPrice)}</del><span class="save-label">SAVE ${Math.round((1-p.price/p.oldPrice)*100)}%</span></div><p class="detail-description">${p.description}</p><div class="detail-points"><span>✓ Everyday essential</span><span>✓ Demo product listing</span><span>✓ Easy cart experience</span></div><div class="detail-actions"><button class="primary-button" id="detailAdd" type="button">Add to cart <span>+</span></button><a class="secondary-button" href="index.html#products">Continue shopping</a></div><p class="small-note">This is a demonstration store. No real product will be shipped.</p></div>`;
  document.getElementById("detailAdd").addEventListener("click",()=>{api.add(p.id);api.toast("Added to your cart.");});
  api.syncCount();
})();
