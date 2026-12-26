document.addEventListener("DOMContentLoaded",()=>{
 let order;try{order=JSON.parse(sessionStorage.getItem("bb_last_order")||"null")}catch{}
 const box=document.getElementById("order-summary");
 if(!order){box.innerHTML="<p>Заказ уже завершён или данные сессии недоступны.</p>";return;}
 box.innerHTML=`<div><span>Номер заказа</span><strong>${order.id}</strong></div><div><span>${order.method==="pickup"?"Самовывоз":"Доставка"}</span><strong>${order.place}</strong></div><div><span>Сумма заказа</span><strong>${BB.money(order.total)}</strong></div>`;
 const items=Object.entries(order.items).map(([id,q])=>{const p=PRODUCTS.find(x=>x.id===id);return {item_id:id,item_name:p.name,item_category:p.category,price:p.price,quantity:q};});
 if(!sessionStorage.getItem("bb_purchase_sent_"+order.id)){trackEvent("purchase",{transaction_id:order.id,value:order.total,currency:"RUB",delivery_method:order.method,items});sessionStorage.setItem("bb_purchase_sent_"+order.id,"1");}
 BB.saveCart({});
});