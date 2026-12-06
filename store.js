/* Shared cart + ecommerce event layer. No personal checkout details are sent to analytics. */
(function(){
  "use strict";
  const KEY = "novacart_cart_v2";
  const products = window.NOVACART_PRODUCTS || [];
  window.dataLayer = window.dataLayer || [];

  function safeRead(){
    try {
      const value = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (!Array.isArray(value)) return [];
      return value.map(row => {
        const p = products.find(item => item.id === row.id);
        const qty = Number.parseInt(row.quantity, 10);
        return p && Number.isInteger(qty) && qty > 0 ? {id:p.id, quantity:Math.min(qty,99)} : null;
      }).filter(Boolean);
    } catch (_) { return []; }
  }
  function save(items){ localStorage.setItem(KEY, JSON.stringify(items)); }
  function product(id){ return products.find(p => p.id === id) || null; }
  function itemData(p, quantity){
    return {item_id:p.id,item_name:p.name,item_category:p.category,price:p.price,quantity:quantity};
  }
  function emit(name, items, extra){
   
const payload = {
  currency: "BDT",
  value: items.reduce((sum, x) => sum + x.product.price * x.quantity, 0),
  items: items.map(x => itemData(x.product, x.quantity)),
  ...(extra || {})
};

    window.dataLayer.push({ecommerce:null});
    window.dataLayer.push({event:name,ecommerce:payload});
    console.info("[NovaCart Tracking]",name,payload);
  }
  function expanded(items){ return items.map(row => ({product:product(row.id),quantity:row.quantity})).filter(x=>x.product); }
  function getCart(){ return safeRead(); }
  function count(){ return safeRead().reduce((s,x)=>s+x.quantity,0); }
  function total(){ return expanded(safeRead()).reduce((s,x)=>s+x.product.price*x.quantity,0); }
  function add(id, quantity=1){
    const p=product(id); if(!p) return false;
    const cart=safeRead(); const row=cart.find(x=>x.id===id);
    if(row) row.quantity=Math.min(99,row.quantity+quantity); else cart.push({id,quantity:Math.max(1,Math.min(99,quantity))});
    save(cart); emit("add_to_cart",[{product:p,quantity}]); syncCount(); return true;
  }
  function setQuantity(id, quantity){
    const cart=safeRead(); const row=cart.find(x=>x.id===id); if(!row) return;
    if(quantity<=0) save(cart.filter(x=>x.id!==id)); else {row.quantity=Math.min(99,quantity);save(cart);}
    syncCount();
  }
  function remove(id){ save(safeRead().filter(x=>x.id!==id)); syncCount(); }
  function clear(){ save([]); syncCount(); }
  function syncCount(){ document.querySelectorAll("#cartCount").forEach(el=>el.textContent=count()); }
  function money(n){ return "৳"+Number(n||0).toLocaleString("en-BD"); }
  function toast(message){
    const el=document.getElementById("toast"); if(!el) return;
    el.textContent=message; el.classList.add("show");
    window.clearTimeout(toast.timer); toast.timer=window.setTimeout(()=>el.classList.remove("show"),2300);
  }
  function beginCheckout(){
    const rows=expanded(safeRead()); if(!rows.length){toast("Your cart is empty.");return false;}
    emit("begin_checkout",rows); return true;
  }
  function purchase(){
    const rows=expanded(safeRead()); if(!rows.length) return false;
    emit("purchase",rows,{transaction_id:"NC-"+Date.now()}); clear(); return true;
  }
  window.NovaCart={products,getCart,count,total,add,setQuantity,remove,clear,syncCount,money,toast,beginCheckout,purchase,expanded};
  document.addEventListener("DOMContentLoaded",syncCount);
  window.addEventListener("storage",syncCount);
})();
