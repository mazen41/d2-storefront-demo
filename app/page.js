"use client";
import {useEffect,useMemo,useState} from "react";
const BR=[{id:"nasr",ar:"مدينة نصر",en:"Nasr City"},{id:"alex",ar:"الإسكندرية",en:"Alexandria"}];
const GOV=[["القاهرة","Cairo",45],["الجيزة","Giza",50],["الإسكندرية","Alexandria",65],["القليوبية","Qalyubia",55],["المنصورة","Mansoura",75],["طنطا","Tanta",70],["الإسماعيلية","Ismailia",80],["بورسعيد","Port Said",85],["أسيوط","Assiut",110],["الأقصر","Luxor",120]];
const CATS=[["shirts","قمصان","Shirts"],["pants","بناطيل","Trousers"],["shoes","أحذية","Shoes"],["acc","إكسسوارات","Accessories"],["silver","فضة","Silver"]];
const P=[
["shirts","قميص كتان صيفي","Summer Linen Shirt",1150,0],["shirts","قميص أكسفورد كلاسيك","Classic Oxford Shirt",1290,990],["shirts","قميص مخطط أزرق","Blue Striped Shirt",1050,0],["shirts","قميص سهرة أسود","Black Evening Shirt",1450,0],["shirts","قميص كاروهات","Checked Shirt",980,790],["shirts","قميص أبيض رسمي","Formal White Shirt",1350,0],
["pants","بنطلون تشينو بيج","Beige Chino Trousers",1250,0],["pants","بنطلون جينز سليم","Slim Jeans",1390,1090],["pants","بنطلون قماش رمادي","Grey Tailored Trousers",1490,0],["pants","شورت كتان","Linen Shorts",750,0],["pants","بنطلون كارجو","Cargo Trousers",1320,0],["pants","بنطلون أسود رسمي","Formal Black Trousers",1550,0],
["shoes","حذاء جلد بني","Brown Leather Shoes",2450,0],["shoes","سنيكرز أبيض","White Sneakers",1890,1490],["shoes","حذاء سويدي","Suede Shoes",2150,0],["shoes","لوفر كلاسيك","Classic Loafers",2250,0],["shoes","حذاء رياضي خفيف","Light Running Shoes",1750,0],
["acc","حزام جلد طبيعي","Leather Belt",550,0],["acc","محفظة جلد","Leather Wallet",690,540],["acc","نظارة شمسية","Sunglasses",890,0],["acc","ساعة كلاسيك","Classic Watch",3900,0],["acc","شنطة كتف","Shoulder Bag",1650,0],
["silver","خاتم فضة منقوش","Engraved Silver Ring",950,0],["silver","خاتم فضة عقيق","Agate Silver Ring",1250,0],["silver","سلسلة فضة","Silver Chain",1850,0],["silver","إسورة فضة","Silver Bracelet",1450,1150],["silver","دلاية فضة فرعوني","Pharaonic Silver Pendant",1100,0],["silver","خاتم فضة سادة","Plain Silver Ring",750,0]];
const COL=[["أبيض","White","#e8e2d4"],["أسود","Black","#222"],["كحلي","Navy","#24365e"],["بيج","Beige","#cbb590"],["بني","Brown","#7a4a2b"],["فضي","Silver","#b9c0c7"]];
function sizesFor(cat){return cat==="shoes"?["40","41","42","43","44","45"]:cat==="silver"?["18","19","20","21","22"]:cat==="acc"?["One Size"]:["S","M","L","XL","XXL"]}
function seed(){
 const products=P.map((p,i)=>{const sizes=sizesFor(p[0]);const cols=p[0]==="silver"?[COL[5]]:p[0]==="acc"?[COL[1],COL[4]]:[COL[i%4],COL[(i+2)%4]];
  const variants=[];sizes.forEach((s,si)=>cols.forEach((c,ci)=>{let nasr=(i*7+si*3+ci*5)%9;let alex=(i*5+si*4+ci*2)%8;if(i===0&&s==="M")nasr=0;if(i===0&&s==="L")alex=2;if(i===22&&s==="20"){nasr=0;alex=1}if(i===13&&s==="42")alex=0;variants.push({id:`v${i}-${si}-${ci}`,size:s,color:c[0],colorEn:c[1],hex:c[2],stock:{nasr,alex}})}));
  return{id:i,sku:"DA-"+(1000+i),cat:p[0],ar:p[1],en:p[2],price:p[3],sale:p[4],hue:(i*47)%360,custom:i===20,variants}});
 const statuses=["pending","confirmed","preparing","shipped","ready","delivered","delivered","cancelled"];
 const orders=Array.from({length:18},(_,i)=>{const pr=products[i%28];const v=pr.variants[i%pr.variants.length];const total=(pr.sale||pr.price)+ (i%3===0?0:65);
  return{id:"WEB-"+(2064+i),name:["أحمد سامي","محمود علي","كريم حسن","عمر خالد","يوسف إبراهيم","حسن محمود"][i%6],phone:"010"+String(10000000+i*137913).slice(0,8),email:"demo"+i+"@example.com",gov:GOV[i%10][0],address:"عنوان تجريبي "+(i+1),fulfil:i%3===0?"pickup":"delivery",branch:i%2?"alex":"nasr",pay:i%4===0?"deposit":"cod",payStatus:i%4===0?"deposit-paid":"unpaid",status:statuses[i%8],items:[{name:pr.ar,nameEn:pr.en,size:v.size,color:v.color,qty:1,price:pr.sale||pr.price,pid:pr.id,vid:v.id}],subtotal:pr.sale||pr.price,discount:0,fee:i%3===0?0:65,total,date:"2026-12-"+String(12+i).padStart(2,"0"),stockTaken:["confirmed","preparing","shipped","ready","delivered"].includes(statuses[i%8])}});
 const notify=Array.from({length:9},(_,i)=>({id:i+1,pid:i*3%28,size:sizesFor(products[i*3%28].cat)[1]||"M",phone:"011"+String(20000000+i*7919).slice(0,8),date:"2026-12-2"+(i%9),done:false}));
 return{products,orders,notify,cart:[],promos:[{code:"WELCOME10",type:"pct",value:10,min:500,expiry:"2027-12-31",cap:100,used:12},{code:"ANAQA100",type:"fixed",value:100,min:1500,expiry:"2027-06-30",cap:50,used:4},{code:"OLD2025",type:"pct",value:25,min:0,expiry:"2025-12-31",cap:100,used:88}],
 shipping:GOV.map(g=>({ar:g[0],en:g[1],fee:g[2]})),settings:{usd:50,free:2500},activity:[{t:"Seed loaded — fictional demo data",d:"2026-12-30"}],notifications:[{t:"9 notify-me requests waiting",d:"2026-12-30"}]};
}
const PAL=[[152,28],[348,30],[36,36],[212,22],[16,38],[282,18],[84,22],[26,32]];
const artBg=(p,dark)=>{const c=PAL[Math.abs(p.id??p.hue)%8];return{background:`linear-gradient(165deg,hsl(${c[0]} ${c[1]}% ${dark?19:25}%),hsl(${(c[0]+36)%360} ${c[1]+4}% ${dark?36:47}%) 80%)`}};
const T={ar:{home:"الرئيسية",shop:"المتجر",track:"تتبع طلبك",admin:"الإدارة",cart:"السلة",demo:"بيانات تجريبية — متجر خيالي للعرض فقط",hero:"أناقة تُطلب في دقيقة، بدون رسائل",herop:"أسعار واضحة، مقاسات وألوان، ومخزون كل فرع ظاهر قبل ما تطلب. الدفع عند الاستلام أو عربون، واستلام من الفرع أو توصيل للمحافظات.",shopnow:"تصفح المتجر",best:"الأكثر مبيعاً",sale:"تخفيضات",search:"ابحث بالاسم أو الكود",all:"الكل",add:"أضف للسلة",notify:"بلغني عند التوفر",soldout:"نفدت",last:"آخر قطعة",available:"متوفر",checkout:"إتمام الطلب",total:"الإجمالي",egp:"ج.م",size:"المقاس",color:"اللون",branch:"الفرع",related:"منتجات مشابهة",guide:"دليل المقاسات"},
en:{home:"Home",shop:"Shop",track:"Track order",admin:"Admin",cart:"Cart",demo:"Demo data — fictional store for presentation only",hero:"Elegance ordered in a minute, no DMs",herop:"Clear prices, sizes and colours, and per-branch stock shown before you order. Cash on delivery or deposit, pickup or governorate delivery.",shopnow:"Shop now",best:"Best sellers",sale:"Sale",search:"Search name or SKU",all:"All",add:"Add to cart",notify:"Notify me",soldout:"Sold out",last:"Last piece",available:"Available",checkout:"Checkout",total:"Total",egp:"EGP",size:"Size",color:"Colour",branch:"Branch",related:"Related products",guide:"Size guide"}};
export default function Page(){
 const[lang,setLang]=useState("ar");const[usd,setUsd]=useState(false);const[view,setView]=useState("home");const[db,setDb]=useState(null);
 const[cat,setCat]=useState("all");const[q,setQ]=useState("");const[fSize,setFSize]=useState("");const[fStock,setFStock]=useState(false);const[sort,setSort]=useState("new");
 const[pid,setPid]=useState(0);const[sel,setSel]=useState(null);const[msg,setMsg]=useState("");const[lastOrder,setLastOrder]=useState(null);
 const[role,setRole]=useState(null);const[adminTab,setAdminTab]=useState("dash");
 useEffect(()=>{try{const s=localStorage.getItem("d2-v1");setDb(s?JSON.parse(s):seed())}catch{setDb(seed())}},[]);
 useEffect(()=>{if(db)localStorage.setItem("d2-v1",JSON.stringify(db))},[db]);
 useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=lang==="ar"?"rtl":"ltr"},[lang]);
 const t=T[lang];const L=(a,e)=>lang==="ar"?a:e;
 const money=n=>usd?"$"+Math.round(n/(db?.settings.usd||50))+" ≈":n.toLocaleString("en-US")+" "+t.egp;
 const upd=(fn)=>setDb(d=>{const n=JSON.parse(JSON.stringify(d));fn(n);return n});
 const log=(n,text)=>{n.activity.unshift({t:text,d:new Date().toISOString().slice(0,10)});n.notifications.unshift({t:text,d:new Date().toISOString().slice(0,10)})};
 if(!db)return <div className="wrap"><p>…</p></div>;
 const prod=db.products[pid];
 const cartCount=db.cart.reduce((a,c)=>a+c.qty,0);
 const cartSub=db.cart.reduce((a,c)=>a+c.price*c.qty,0);
 function openProduct(id){setPid(id);const p=db.products[id];setSel(p.variants.find(v=>v.stock.nasr+v.stock.alex>0)||p.variants[0]);setView("product");window.scrollTo(0,0)}
 function addCart(p,v,qty=1,custom=""){const price=(p.sale||p.price)+(custom?custom.length*35:0);
   upd(n=>{const ex=n.cart.find(c=>c.vid===v.id&&c.custom===custom);if(ex)ex.qty=Math.min(ex.qty+qty,Math.max(1,v.stock.nasr+v.stock.alex));else n.cart.push({pid:p.id,vid:v.id,name:p.ar,nameEn:p.en,size:v.size,color:v.color,qty,price,custom})});
   setMsg(L("تمت الإضافة للسلة","Added to cart"));}
 function stockLabel(v){const s=v.stock.nasr+v.stock.alex;if(s===0)return <span className="badge">{t.soldout}</span>;if(s===1)return <span className="badge amber">{t.last}</span>;return <span className="badge green">{t.available} ({s})</span>}
 function Card({p}){const tot=p.variants.reduce((a,v)=>a+v.stock.nasr+v.stock.alex,0);return <div className="card">
   <div className="visual" style={artBg(p)}><span className="v-cat">{p.cat}</span><i>{p.en.charAt(0)}</i><span>{L("صورة تجريبية","Demo imagery")}</span></div>
   <div className="pad"><div className="row between"><b>{L(p.ar,p.en)}</b>{p.sale?<span className="badge">{t.sale}</span>:null}</div>
   <div className="muted">{p.sku} · {tot>0?t.available+" ("+tot+")":t.soldout}</div>
   <div className="price">{money(p.sale||p.price)}{p.sale?<span className="old">{money(p.price)}</span>:null}</div>
   <button className="btn dark" style={{width:"100%",marginTop:10}} onClick={()=>openProduct(p.id)}>{L("عرض واختيار المقاس","View & choose size")}</button></div></div>}
 let filtered=db.products.filter(p=>(cat==="all"||p.cat===cat)&&(!q||(p.ar+p.en+p.sku).toLowerCase().includes(q.toLowerCase()))&&(!fSize||p.variants.some(v=>v.size===fSize&&v.stock.nasr+v.stock.alex>0))&&(!fStock||p.variants.some(v=>v.stock.nasr+v.stock.alex>0)));
 if(sort==="low")filtered=[...filtered].sort((a,b)=>(a.sale||a.price)-(b.sale||b.price));if(sort==="high")filtered=[...filtered].sort((a,b)=>(b.sale||b.price)-(a.sale||a.price));
 return <div>
  <div className="ribbon">{t.demo} · D2 Retail Storefront</div>
  <header className="top"><div className="topin"><div className="brand">{L("دار الأناقة","Dar Al-Anaqa")}<small>DAR AL-ANAQA · DEMO</small></div>
   <nav className="nav">
    {[["home",t.home],["shop",t.shop],["track",t.track],["admin",t.admin]].map(x=><button key={x[0]} className={view===x[0]?"on":""} onClick={()=>setView(x[0])}>{x[1]}</button>)}
    <button onClick={()=>setView("cart")}>{t.cart} ({cartCount})</button>
    <button onClick={()=>setUsd(!usd)}>{usd?"EGP":"USD ≈"}</button>
    <button onClick={()=>setLang(lang==="ar"?"en":"ar")}>{lang==="ar"?"EN":"عربي"}</button>
   </nav></div></header>
  <main className="wrap">
   {msg&&<div className="panel ok" role="status">{msg} <button className="chip" onClick={()=>setMsg("")}>×</button></div>}
   {view==="home"&&<Home db={db} t={t} L={L} Card={Card} setView={setView} setCat={setCat}/>}
   {view==="shop"&&<section><h2>{t.shop}</h2>
    <div className="row">{[["all",t.all],...CATS.map(c=>[c[0],L(c[1],c[2])])].map(c=><button key={c[0]} className={"chip "+(cat===c[0]?"on":"")} onClick={()=>setCat(c[0])}>{c[1]}</button>)}</div>
    <div className="filters"><input aria-label={t.search} placeholder={t.search} value={q} onChange={e=>setQ(e.target.value)}/>
     <select aria-label={t.size} value={fSize} onChange={e=>setFSize(e.target.value)}><option value="">{t.size}: {t.all}</option>{["S","M","L","XL","XXL","40","41","42","43","44","45","18","19","20","21","22"].map(s=><option key={s}>{s}</option>)}</select>
     <select aria-label="sort" value={sort} onChange={e=>setSort(e.target.value)}><option value="new">{L("الأحدث","Newest")}</option><option value="low">{L("السعر: من الأقل","Price low")}</option><option value="high">{L("السعر: من الأعلى","Price high")}</option></select>
     <label className="row"><input type="checkbox" style={{width:22}} checked={fStock} onChange={e=>setFStock(e.target.checked)}/>{L("المتوفر فقط","In stock only")}</label></div>
    <p className="muted">{filtered.length} {L("منتج","products")}</p>
    <div className="grid">{filtered.map(p=><Card key={p.id} p={p}/>)}</div></section>}
   {view==="product"&&prod&&<Product p={prod} db={db} t={t} L={L} money={money} sel={sel} setSel={setSel} addCart={addCart} upd={upd} setMsg={setMsg} stockLabel={stockLabel} Card={Card}/>}
   {view==="cart"&&<Cart db={db} t={t} L={L} money={money} upd={upd} setView={setView} sub={cartSub}/>}
   {view==="checkout"&&<Checkout db={db} t={t} L={L} money={money} upd={upd} sub={cartSub} setView={setView} setLastOrder={setLastOrder} log={log}/>}
   {view==="confirm"&&lastOrder&&<Confirm o={lastOrder} t={t} L={L} money={money} setView={setView}/>}
   {view==="track"&&<Track db={db} t={t} L={L} money={money}/>}
   {view==="admin"&&<Admin db={db} t={t} L={L} money={money} upd={upd} role={role} setRole={setRole} tab={adminTab} setTab={setAdminTab} log={log} setMsg={setMsg} seed={seed} setDb={setDb}/>}
   <footer className="footer muted">{t.demo}<br/>{L("فرع مدينة نصر · فرع الإسكندرية — عناوين وساعات تجريبية","Nasr City · Alexandria branches — fictional addresses/hours")}<br/>
   {L("الشحن والاستبدال: سياسة تجريبية للعرض","Shipping/returns: demo policy")} · {L("الأسعار بالجنيه، والدولار تقريبي للعرض","Prices in EGP; USD approximate display")}</footer>
  </main>
  {cartCount>0&&view!=="checkout"&&view!=="cart"&&<div className="stickybar"><span>{t.cart}: {cartCount} · {money(cartSub)}</span><button onClick={()=>setView("cart")}>{t.checkout}</button></div>}
 </div>
}
function Home({db,t,L,Card,setView,setCat}){
 const art=(p,dark)=>artBg(p,dark);
 const mq=[L("تشكيلة الموسم","New season edit"),L("شحن مجاني فوق ٢٥٠٠ ج.م","Free shipping over 2,500 EGP"),L("الدفع عند الاستلام","Cash on delivery"),L("استبدال خلال ١٤ يوم","14-day exchange"),L("مخزون كل فرع ظاهر","Per-branch stock, live")];
 const looks=db.products.slice(8,16);
 return <section>
 <div className="hero">
  <div className="hero-copy">
   <div className="hero-eyebrow">{L("دار الأناقة — تشكيلة تجريبية","Dar Al-Anaqa — Demo Collection")}</div>
   <h1>{t.hero}</h1><p>{t.herop}</p>
   <div className="hero-cta"><button className="btn" onClick={()=>setView("shop")}>{t.shopnow}</button>
   <button className="btn ghost" style={{borderColor:"#d9c08a",color:"#f3ecdb"}} onClick={()=>setView("track")}>{t.track}</button></div>
   <div className="hero-stats">
    <div><b>{db.products.length}</b><span>{L("قطعة في الكتالوج","pieces in catalogue")}</span></div>
    <div><b>2</b><span>{L("فرع — نصر والإسكندرية","branches, live stock")}</span></div>
    <div><b>10</b><span>{L("محافظات توصيل","governorates served")}</span></div>
   </div>
  </div>
  <div className="hero-art" aria-hidden="true">
   <div className="arch arch-a" style={art(db.products[0])}><i style={{fontSize:120}}>{db.products[0].en.charAt(0)}</i><small>{L("صورة تجريبية","Demo imagery")}</small></div>
   <div className="arch arch-b" style={art(db.products[22],true)}><i style={{fontSize:84}}>{db.products[22].en.charAt(0)}</i><small>{L("فضة","Silver")}</small></div>
   <div className="arch arch-c" style={art(db.products[13])}><i style={{fontSize:56}}>{db.products[13].en.charAt(0)}</i></div>
  </div>
 </div>
 <div className="marquee"><div className="marquee-track">{[0,1].map(k=><span key={k}>{mq.map((m,i)=><span key={i}>{m}<em>✦</em></span>)}</span>)}</div></div>

 <div className="sec-head"><div><div className="sec-kicker">{L("المجموعات","Collections")}</div><h2>{L("تسوق حسب المجموعة","Shop the collections")}</h2></div>
 <button className="sec-link" onClick={()=>{setCat("all");setView("shop")}}>{L("كل القطع ←","All pieces →")}</button></div>
 <div className="collections">{CATS.map((c,i)=>{const p=db.products.find(x=>x.cat===c[0])||db.products[i];
  return <button key={c[0]} className="collection" onClick={()=>{setCat(c[0]);setView("shop")}}>
   <span className="c-art" style={art(p,i%2===0)}/><span className="c-label"><span>{L("مجموعة","Collection")} 0{i+1}</span><b>{L(c[1],c[2])}</b></span></button>})}</div>

 <div className="sec-head"><div><div className="sec-kicker">{L("الأكثر طلباً","Most wanted")}</div><h2>{t.best}</h2></div>
 <button className="sec-link" onClick={()=>setView("shop")}>{L("تصفح الكل ←","View all →")}</button></div>
 <div className="grid">{db.products.slice(0,8).map(p=><Card key={p.id} p={p}/>)}</div>

 <div className="banner">
  <div><div className="sec-kicker" style={{color:"#d9c08a"}}>{L("تخفيضات الموسم","Season sale")}</div>
  <h2>{L("قطع مختارة بأسعار أقل — والمخزون ظاهر قبل ما تطلب","Selected pieces, lower prices — stock shown before you order")}</h2>
  <p>{L("كل قطعة في التخفيضات بسعرها قبل وبعد، ومقاساتها المتوفرة في كل فرع. بيانات تجريبية للعرض.","Every sale piece shows before/after price and live sizes per branch. Demo data.")}</p>
  <button className="btn" onClick={()=>setView("shop")}>{L("شوف التخفيضات","Shop the sale")}</button></div>
  <div className="b-side"><div className="b-pct">−30%</div><span>{L("حتى — تجريبي","up to · demo")}</span></div>
 </div>

 <div className="sec-head"><div><div className="sec-kicker">{L("إطلالات","Lookbook")}</div><h2>{L("من الكتالوج","From the catalogue")}</h2></div></div>
 <div className="lookbook">{looks.map(p=><button key={p.id} className="look" onClick={()=>setView("shop")}>
  <span className="c-art" style={art(p)}/><span className="c-label"><b>{L(p.ar,p.en)}</b><span>{p.sku} · {L("صورة تجريبية","Demo imagery")}</span></span></button>)}</div>

 <div className="sec-head"><div><div className="sec-kicker">{L("عروض","Offers")}</div><h2>{t.sale}</h2></div></div>
 <div className="grid">{db.products.filter(p=>p.sale).map(p=><Card key={p.id} p={p}/>)}</div>

 <div className="trust">
  <div><span className="t-ico">I.</span><b>{L("مخزون حقيقي لكل فرع","Live branch stock")}</b><p>{L("المقاس واللون المتوفر في مدينة نصر والإسكندرية ظاهر قبل الطلب — بدون رسائل تأكيد.","Size and colour availability per branch, shown before you order — no confirmation DMs.")}</p></div>
  <div><span className="t-ico">II.</span><b>{L("دفع مرن","Flexible payment")}</b><p>{L("كاش عند الاستلام، عربون، أو كارت — واستلام من الفرع أو توصيل لعشر محافظات.","Cash on delivery, deposit, or card — pickup in store or delivery to 10 governorates.")}</p></div>
  <div><span className="t-ico">III.</span><b>{L("تتبع برقم الطلب","Track by order number")}</b><p>{L("حالة طلبك من التأكيد للتسليم برقم الطلب ورقم موبايلك في أي وقت.","From confirmation to delivery, tracked with your order number and phone.")}</p></div>
  <div><span className="t-ico">IV.</span><b>{L("استبدال ١٤ يوم","14-day exchange")}</b><p>{L("سياسة تجريبية للعرض — في النسخة الحقيقية تتظبط على سياسة متجرك.","Demo policy — in the real build it matches your store policy.")}</p></div>
 </div>

 <div className="panel" style={{marginTop:26}}><h3>{L("فروعنا التجريبية","Demo branches")}</h3><p className="muted">{L("مدينة نصر — يومياً 11ص–11م · الإسكندرية — يومياً 11ص–11م (بيانات خيالية)","Nasr City & Alexandria, daily 11am–11pm (fictional)")}</p>
 <p className="muted">{L("توصيل 10 محافظات من 45 ج.م · شحن مجاني فوق 2,500 ج.م · استبدال خلال 14 يوم (سياسة تجريبية)","Delivery to 10 governorates from 45 EGP · free over 2,500 EGP · 14-day exchange (demo policy)")}</p></div>
</section>}
function Product({p,db,t,L,money,sel,setSel,addCart,upd,setMsg,stockLabel,Card}){
 const[qty,setQty]=useState(1);const[phone,setPhone]=useState("");const[custom,setCustom]=useState("");
 const v=sel||p.variants[0];const total=v.stock.nasr+v.stock.alex;
 const sizes=[...new Set(p.variants.map(x=>x.size))];const colors=[...new Map(p.variants.map(x=>[x.color,x])).values()];
 return <section><div className="two"><div className="visual" style={artBg(p)}><span className="v-cat">{p.cat} · {p.sku}</span><i style={{fontSize:150}}>{p.en.charAt(0)}</i><span>{L("صورة تجريبية — ليست منتجاً حقيقياً","Demo imagery — not a real product")}</span></div>
 <div><h2>{L(p.ar,p.en)}</h2><p className="muted">{p.sku}</p>
 <div className="price" style={{fontSize:28}}>{money((p.sale||p.price)+(custom?custom.length*35:0))}{p.sale?<span className="old">{money(p.price)}</span>:null}</div>
 {p.custom&&<div className="panel"><b>{L("تخصيص بالاسم — موديول تجريبي","Name customizer — demo module")}</b>
  <label>{L("الاسم على الساعة (35 ج.م لكل حرف)","Name engraving (35 EGP/letter)")}</label>
  <input value={custom} maxLength={12} onChange={e=>setCustom(e.target.value)} placeholder={L("مثال: مازن","e.g. Mazen")}/>
  <p className="muted">{L("مدة التنفيذ التجريبية 15–20 يوم · عربون مطلوب","Demo lead time 15–20 days · deposit required")}</p></div>}
 <label>{t.size}</label><div className="row">{sizes.map(s=>{const vv=p.variants.find(x=>x.size===s&&x.color===v.color)||p.variants.find(x=>x.size===s);const st=p.variants.filter(x=>x.size===s).reduce((a,x)=>a+x.stock.nasr+x.stock.alex,0);
  return <button key={s} className={"opt "+(v.size===s?"on":"")} onClick={()=>setSel(vv)}>{s}{st===0?" ✕":""}</button>})}</div>
 <label>{t.color}</label><div className="row">{colors.map(c=>{const vv=p.variants.find(x=>x.color===c.color&&x.size===v.size)||p.variants.find(x=>x.color===c.color);
  return <button key={c.color} className={"opt "+(v.color===c.color?"on":"")} onClick={()=>setSel(vv)}><span style={{display:"inline-block",width:14,height:14,borderRadius:99,background:c.hex,border:"1px solid #999",verticalAlign:"middle"}}/> {L(c.color,c.colorEn)}</button>})}</div>
 <div className="panel"><div className="row between"><b>{L("مخزون الفروع","Branch stock")}</b>{stockLabel(v)}</div>
  {BR.map(b=><p key={b.id} className="muted">{L(b.ar,b.en)}: {v.stock[b.id]>0?L("متوفر","Available")+" ("+v.stock[b.id]+")":t.soldout}</p>)}
  <p className="muted">{L("التوصيل يبدأ من 45 ج.م حسب المحافظة","Delivery from 45 EGP by governorate")}</p></div>
 {total>0?<div className="row"><input aria-label="qty" type="number" min="1" max={total} value={qty} style={{width:90}} onChange={e=>setQty(Math.max(1,Math.min(total,+e.target.value||1)))}/>
  <button className="btn dark" onClick={()=>addCart(p,v,qty,custom)}>{t.add}</button></div>
 :<div className="panel"><b>{t.soldout} — {t.notify}</b><label>{L("رقم الموبايل","Mobile number")}</label>
  <input inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="01xxxxxxxxx"/>
  <button className="btn" style={{marginTop:10}} onClick={()=>{if(!/^01[0125]\d{8}$/.test(phone)){setMsg(L("رقم موبايل مصري غير صحيح","Invalid Egyptian mobile"));return}
   upd(n=>n.notify.unshift({id:Date.now(),pid:p.id,size:v.size,phone,date:new Date().toISOString().slice(0,10),done:false}));
   setMsg(L("تم تسجيل طلب التنبيه — هنبلغك عند التوفر (تجريبي)","Notify request saved (demo)"));setPhone("")}}>{t.notify}</button></div>}
 <details className="panel"><summary>{t.guide}</summary><div className="tablewrap"><table><tbody>
  {p.cat==="shoes"?[["40","25 سم"],["41","25.7 سم"],["42","26.4 سم"],["43","27.1 سم"],["44","27.8 سم"],["45","28.5 سم"]].map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)
  :p.cat==="silver"?[["18","18 مم"],["19","19 مم"],["20","20 مم"],["21","21 مم"],["22","22 مم"]].map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)
  :[["S","صدر 96"],["M","صدر 102"],["L","صدر 108"],["XL","صدر 114"],["XXL","صدر 120"]].map(r=><tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td></tr>)}
 </tbody></table></div></details>
 </div></div>
 <h2>{t.related}</h2><div className="grid">{db.products.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4).map(x=><Card key={x.id} p={x}/>)}</div></section>}
function Cart({db,t,L,money,upd,setView,sub}){
 const[code,setCode]=useState("");const[promo,setPromo]=useState(null);const[err,setErr]=useState("");
 function apply(){const pr=db.promos.find(x=>x.code===code.trim().toUpperCase());
  if(!pr){setErr(L("كود غير صحيح","Invalid code"));setPromo(null);return}
  if(new Date(pr.expiry)<new Date()){setErr(L("الكود منتهي الصلاحية","Code expired"));setPromo(null);return}
  if(sub<pr.min){setErr(L("الحد الأدنى للسلة","Minimum basket")+" "+money(pr.min));setPromo(null);return}
  setErr("");setPromo(pr)}
 const disc=promo?(promo.type==="pct"?Math.round(sub*promo.value/100):promo.value):0;
 return <section><h2>{t.cart}</h2>{db.cart.length===0?<p className="muted">{L("السلة فارغة","Cart is empty")}</p>:<>
 <div className="tablewrap panel"><table><thead><tr><th>{L("المنتج","Product")}</th><th>{t.size}</th><th>{L("الكمية","Qty")}</th><th>{t.total}</th><th></th></tr></thead>
 <tbody>{db.cart.map((c,i)=><tr key={i}><td>{L(c.name,c.nameEn)}{c.custom?" — «"+c.custom+"»":""}</td><td>{c.size} · {c.color}</td>
 <td><input type="number" min="1" value={c.qty} style={{width:76}} onChange={e=>upd(n=>{n.cart[i].qty=Math.max(1,+e.target.value||1)})}/></td>
 <td>{money(c.price*c.qty)}</td><td><button className="chip" onClick={()=>upd(n=>n.cart.splice(i,1))}>{L("حذف","Remove")}</button></td></tr>)}</tbody></table></div>
 <div className="panel"><label>{L("كود الخصم (جرّب WELCOME10 أو OLD2025 المنتهي)","Promo code (try WELCOME10 or expired OLD2025)")}</label>
 <div className="row"><input value={code} onChange={e=>setCode(e.target.value)} style={{maxWidth:260}}/><button className="btn ghost" onClick={apply}>{L("تطبيق","Apply")}</button></div>
 {err&&<p className="err" role="alert">{err}</p>}{promo&&<p className="ok">{promo.code}: −{money(disc)}</p>}
 <p className="muted">{sub>=db.settings.free?L("شحن مجاني متاح","Free shipping unlocked"):L("أضف","Add")+" "+money(db.settings.free-sub)+" "+L("للشحن المجاني","for free shipping")}</p>
 <p><b>{t.total}: {money(sub-disc)}</b> <span className="muted">({L("قبل رسوم التوصيل","before delivery fee")})</span></p>
 <button className="btn dark" onClick={()=>{sessionStorage.setItem("d2-promo",promo?promo.code:"");setView("checkout")}}>{t.checkout}</button></div></>}</section>}
function Checkout({db,t,L,money,upd,sub,setView,setLastOrder,log}){
 const[f,setF]=useState({name:"",phone:"",email:"",gov:db.shipping[0].ar,address:"",fulfil:"delivery",branch:"nasr",pay:"cod",notes:""});
 const[err,setErr]=useState("");const promoCode=typeof window!=="undefined"?sessionStorage.getItem("d2-promo")||"":"";
 const promo=db.promos.find(x=>x.code===promoCode&&new Date(x.expiry)>=new Date()&&sub>=x.min);
 const disc=promo?(promo.type==="pct"?Math.round(sub*promo.value/100):promo.value):0;
 const zone=db.shipping.find(s=>s.ar===f.gov);const fee=f.fulfil==="pickup"||sub-disc>=db.settings.free?0:(zone?zone.fee:0);
 const total=sub-disc+fee;const set=(k,v)=>setF({...f,[k]:v});
 function submit(){if(db.cart.length===0){setErr(L("السلة فارغة","Cart empty"));return}
  if(f.name.trim().length<3){setErr(L("اكتب الاسم بالكامل","Enter full name"));return}
  if(!/^01[0125]\d{8}$/.test(f.phone)){setErr(L("رقم موبايل مصري غير صحيح — يبدأ بـ 010/011/012/015","Invalid Egyptian mobile"));return}
  if(f.email&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.email)){setErr(L("بريد إلكتروني غير صحيح","Invalid email"));return}
  if(f.fulfil==="delivery"&&f.address.trim().length<8){setErr(L("اكتب العنوان بالتفصيل","Enter detailed address"));return}
  const num="WEB-"+(2082+db.orders.length);
  const order={id:num,name:f.name,phone:f.phone,email:f.email,gov:f.gov,address:f.address,fulfil:f.fulfil,branch:f.branch,pay:f.pay,payStatus:f.pay==="deposit"?"deposit-pending":"unpaid",status:"pending",items:db.cart,subtotal:sub,discount:disc,fee,total,date:new Date().toISOString().slice(0,10),stockTaken:false,notes:f.notes,promo:promoCode};
  upd(n=>{n.orders.unshift(order);n.cart=[];if(promo){const pr=n.promos.find(x=>x.code===promo.code);if(pr)pr.used++}log(n,"New order "+num+" — "+total+" EGP")});
  setLastOrder(order);setView("confirm")}
 return <section><h2>{t.checkout}</h2><div className="two"><div className="panel">
 <label>{L("الاسم بالكامل","Full name")}</label><input value={f.name} onChange={e=>set("name",e.target.value)}/>
 <label>{L("رقم الموبايل (واتساب)","Mobile (WhatsApp)")}</label><input inputMode="tel" value={f.phone} onChange={e=>set("phone",e.target.value)} placeholder="01xxxxxxxxx"/>
 <label>Email</label><input inputMode="email" value={f.email} onChange={e=>set("email",e.target.value)}/>
 <label>{L("طريقة الاستلام","Fulfilment")}</label><div className="row">
  <button className={"opt "+(f.fulfil==="delivery"?"on":"")} onClick={()=>set("fulfil","delivery")}>{L("توصيل","Delivery")}</button>
  <button className={"opt "+(f.fulfil==="pickup"?"on":"")} onClick={()=>set("fulfil","pickup")}>{L("استلام من الفرع","Pickup")}</button></div>
 {f.fulfil==="delivery"?<><label>{L("المحافظة","Governorate")}</label>
  <select value={f.gov} onChange={e=>set("gov",e.target.value)}>{db.shipping.map(s=><option key={s.ar} value={s.ar}>{L(s.ar,s.en)} — {money(s.fee)}</option>)}</select>
  <label>{L("العنوان بالتفصيل","Detailed address")}</label><textarea value={f.address} onChange={e=>set("address",e.target.value)}/></>
 :<><label>{t.branch}</label><select value={f.branch} onChange={e=>set("branch",e.target.value)}>{BR.map(b=><option key={b.id} value={b.id}>{L(b.ar,b.en)}</option>)}</select></>}
 <label>{L("الدفع (تجريبي)","Payment (demo)")}</label><div className="row">
  {[["cod",L("عند الاستلام","Cash on delivery")],["deposit",L("عربون — رابط دفع تجريبي","Deposit — demo payment link")],["card",L("بطاقة — تجريبي","Card — demo")]].map(x=>
  <button key={x[0]} className={"opt "+(f.pay===x[0]?"on":"")} onClick={()=>set("pay",x[0])}>{x[1]}</button>)}</div>
 <label>{L("ملاحظات","Notes")}</label><textarea value={f.notes} onChange={e=>set("notes",e.target.value)}/>
 {err&&<p className="err" role="alert">{err}</p>}
 <button className="btn dark" style={{width:"100%",marginTop:14}} onClick={submit}>{L("تأكيد الطلب","Place order")} · {money(total)}</button></div>
 <div className="panel"><h3>{L("ملخص الطلب","Order summary")}</h3>
 {db.cart.map((c,i)=><p key={i} className="muted">{L(c.name,c.nameEn)} · {c.size} · ×{c.qty} — {money(c.price*c.qty)}</p>)}
 <p>{L("المجموع الفرعي","Subtotal")}: {money(sub)}</p>{disc>0&&<p className="ok">{L("خصم","Discount")} {promoCode}: −{money(disc)}</p>}
 <p>{L("التوصيل","Delivery")}: {fee===0?L("مجاني","Free"):money(fee)}</p><p><b>{t.total}: {money(total)}</b></p>
 <p className="muted">{L("المخزون لا يُحجز من السلة — يُخصم عند تأكيد الإدارة للطلب.","Stock is not reserved in cart — deducted when admin confirms.")}</p></div></div></section>}
function Confirm({o,t,L,money,setView}){return <section className="panel" style={{textAlign:"center"}}>
 <h2>{L("تم استلام طلبك","Order received")} ✓</h2><p className="price" style={{fontSize:30}}>{o.id}</p>
 <p className="muted">{o.name} · {o.phone} · {money(o.total)} · {o.fulfil==="pickup"?L("استلام من الفرع","Pickup"):L("توصيل","Delivery")+" — "+o.gov}</p>
 <p className="muted">{L("احتفظ برقم الطلب ورقم موبايلك للتتبع.","Keep your order number and phone for tracking.")}</p>
 <div className="row" style={{justifyContent:"center"}}><button className="btn dark" onClick={()=>setView("track")}>{t.track}</button>
 <a className="btn ghost" style={{textDecoration:"none",display:"inline-flex",alignItems:"center",minHeight:44,padding:"0 18px",borderRadius:12}} href={"https://wa.me/?text="+encodeURIComponent("طلب تجريبي "+o.id)} target="_blank" rel="noreferrer">{L("تأكيد واتساب (رابط تجريبي بدون رقم حقيقي)","WhatsApp confirmation (demo link, no real number)")}</a></div></section>}
function Track({db,t,L,money}){const[num,setNum]=useState("");const[phone,setPhone]=useState("");const[res,setRes]=useState(null);const[err,setErr]=useState("");
 const stages=["pending","confirmed","preparing","shipped","ready","delivered"];
 const label=s=>({pending:L("قيد المراجعة","Pending"),confirmed:L("تم التأكيد","Confirmed"),preparing:L("قيد التجهيز","Preparing"),shipped:L("تم الشحن","Shipped"),ready:L("جاهز للاستلام","Ready for pickup"),delivered:L("تم التسليم","Delivered"),cancelled:L("ملغي","Cancelled")}[s]||s);
 return <section><h2>{t.track}</h2><div className="panel">
 <label>{L("رقم الطلب","Order number")}</label><input value={num} onChange={e=>setNum(e.target.value)} placeholder="WEB-2082"/>
 <label>{L("رقم الموبايل","Mobile number")}</label><input inputMode="tel" value={phone} onChange={e=>setPhone(e.target.value)}/>
 <button className="btn dark" style={{marginTop:12}} onClick={()=>{const o=db.orders.find(x=>x.id.toLowerCase()===num.trim().toLowerCase()&&x.phone===phone.trim());
  if(!o){setRes(null);setErr(L("لم نجد طلباً بهذه البيانات","No order found with these details"))}else{setErr("");setRes(o)}}}>{t.track}</button>
 {err&&<p className="err" role="alert">{err}</p>}
 {res&&<div><h3>{res.id} — {label(res.status)}</h3><p className="muted">{money(res.total)} · {res.date} · {res.fulfil}</p>
 <div className="timeline">{stages.map(s=><div key={s}>{stages.indexOf(s)<=stages.indexOf(res.status)&&res.status!=="cancelled"?"●":"○"} {label(s)}</div>)}</div>
 {res.items.map((c,i)=><p key={i} className="muted">{L(c.name,c.nameEn)} · {c.size} ×{c.qty}</p>)}</div>}
 </div></section>}
function Admin({db,t,L,money,upd,role,setRole,tab,setTab,log,setMsg,seed,setDb}){
 const[email,setEmail]=useState("owner@demo.local");const[pass,setPass]=useState("");
 if(!role)return <section><h2>{t.admin} — {L("دخول تجريبي","Demo login")}</h2><div className="panel" style={{maxWidth:520}}>
  <label>Email</label><input value={email} onChange={e=>setEmail(e.target.value)}/>
  <label>Password</label><input type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="demo1234"/>
  <p className="muted">Owner: owner@demo.local · Branch: branch@demo.local · Password: demo1234 {L("(بيانات عرض فقط)","(demo only)")}</p>
  <button className="btn dark" onClick={()=>{if(pass!=="demo1234"){setMsg(L("كلمة مرور تجريبية خاطئة","Wrong demo password"));return}
   setRole(email.startsWith("branch")?"branch":"owner");setMsg("")}}>{L("دخول","Login")}</button></div></section>;
 const tabs=[["dash",L("نظرة عامة","Dashboard")],["orders",L("الطلبات","Orders")],["products",L("المنتجات","Products")],["stock",L("مخزون الفروع","Branch stock")],["customers",L("العملاء","Customers")],["notify",L("طلبات التنبيه","Notify-me")],["promos",L("أكواد الخصم","Promos")],["settings",L("الإعدادات والشحن","Settings & shipping")],["reports",L("تقارير","Reports")],["activity",L("النشاط والإشعارات","Activity")]];
 const visibleTabs=role==="branch"?tabs.filter(x=>["dash","orders","stock","notify"].includes(x[0])):tabs;
 const today=db.orders.filter(o=>o.status!=="cancelled");const revenue=today.reduce((a,o)=>a+o.total,0);
 const low=[];db.products.forEach(p=>p.variants.forEach(v=>{if(v.stock.nasr+v.stock.alex<=1)low.push({p,v})}));
 function setStatus(o,status){upd(n=>{const x=n.orders.find(y=>y.id===o.id);if(!x)return;
   const take=["confirmed","preparing","shipped","ready","delivered"].includes(status);
   if(take&&!x.stockTaken){x.items.forEach(it=>{const p=n.products[it.pid];const v=p&&p.variants.find(z=>z.id===it.vid);if(v)v.stock[x.branch]=Math.max(0,v.stock[x.branch]-it.qty)});x.stockTaken=true}
   if(status==="cancelled"&&x.stockTaken){x.items.forEach(it=>{const p=n.products[it.pid];const v=p&&p.variants.find(z=>z.id===it.vid);if(v)v.stock[x.branch]+=it.qty});x.stockTaken=false}
   x.status=status;if(status==="delivered")x.payStatus="paid";log(n,"Order "+x.id+" → "+status)});
  setMsg(L("تم تحديث حالة الطلب","Order status updated")+" "+o.id+" → "+status)}
 return <section><div className="row between"><h2>{t.admin} — {role==="owner"?L("المالك","Owner"):L("موظف فرع مدينة نصر","Nasr City branch staff")}</h2>
 <div className="row"><button className="chip" onClick={()=>setRole(role==="owner"?"branch":"owner")}>{L("تبديل الدور","Switch role")}</button>
 <button className="chip" onClick={()=>setRole(null)}>{L("خروج","Logout")}</button>
 {role==="owner"&&<button className="chip" onClick={()=>{setDb(seed());setMsg(L("تمت إعادة البيانات التجريبية","Demo seed reset"))}}>{L("إعادة تعيين البيانات","Reset demo data")}</button>}</div></div>
 <div className="tabs">{visibleTabs.map(x=><button key={x[0]} className={"chip "+(tab===x[0]?"on":"")} onClick={()=>setTab(x[0])}>{x[1]}</button>)}</div>
 {tab==="dash"&&<><div className="kpis">
  <div className="kpi"><b>{db.orders.length}</b>{L("طلب","orders")}</div>
  <div className="kpi"><b>{money(revenue)}</b>{L("قيمة الطلبات","order value")}</div>
  <div className="kpi"><b>{db.orders.filter(o=>o.status==="pending").length}</b>{L("قيد المراجعة","pending")}</div>
  <div className="kpi"><b>{low.length}</b>{L("مقاس منخفض/نافد","low/sold-out variants")}</div>
  <div className="kpi"><b>{db.notify.filter(n=>!n.done).length}</b>{L("طلب تنبيه","notify requests")}</div></div>
  <div className="panel"><h3>{L("مخزون منخفض حسب المقاس","Low stock by size")}</h3>
  {low.slice(0,12).map((x,i)=><p key={i} className="muted">{L(x.p.ar,x.p.en)} · {x.v.size} · {x.v.color} — {L("مدينة نصر","Nasr")} {x.v.stock.nasr} / {L("الإسكندرية","Alex")} {x.v.stock.alex}</p>)}</div></>}
 {tab==="orders"&&<div className="tablewrap panel"><table><thead><tr><th>#</th><th>{L("العميل","Customer")}</th><th>{t.total}</th><th>{L("الدفع","Payment")}</th><th>{L("الحالة","Status")}</th><th></th></tr></thead>
  <tbody>{db.orders.filter(o=>role==="owner"||o.branch==="nasr").map(o=><tr key={o.id}><td>{o.id}<br/><span className="muted">{o.date} · {o.fulfil}</span></td>
  <td>{o.name}<br/><span className="muted">{o.phone}</span><br/><span className="muted">{o.items.map(c=>L(c.name,c.nameEn)+" "+c.size).join(", ")}</span></td>
  <td>{money(o.total)}</td><td>{o.pay}<br/><span className="muted">{o.payStatus}</span></td><td>{o.status}</td>
  <td><select aria-label={"status "+o.id} value={o.status} onChange={e=>setStatus(o,e.target.value)}>
   {["pending","confirmed","preparing","shipped","ready","delivered","cancelled"].map(s=><option key={s} value={s}>{s}</option>)}</select></td></tr>)}</tbody></table></div>}
 {tab==="products"&&role==="owner"&&<div className="tablewrap panel"><table><thead><tr><th>SKU</th><th>{L("المنتج","Product")}</th><th>{L("السعر","Price")}</th><th>{L("سعر التخفيض","Sale")}</th><th>{L("متغيرات","Variants")}</th></tr></thead>
  <tbody>{db.products.map(p=><tr key={p.id}><td>{p.sku}</td><td>{L(p.ar,p.en)}</td>
  <td><input type="number" value={p.price} style={{width:110}} onChange={e=>upd(n=>{n.products[p.id].price=+e.target.value||0;log(n,"Price "+p.sku+" → "+e.target.value)})}/></td>
  <td><input type="number" value={p.sale||0} style={{width:110}} onChange={e=>upd(n=>{n.products[p.id].sale=+e.target.value||0})}/></td>
  <td>{p.variants.length}</td></tr>)}</tbody></table>
  <button className="btn dark" onClick={()=>upd(n=>{const id=n.products.length;const base=JSON.parse(JSON.stringify(n.products[0]));base.id=id;base.sku="DA-"+(1000+id);base.ar="منتج تجريبي جديد";base.en="New Demo Product";base.variants.forEach((v,i)=>v.id="v"+id+"-"+i);n.products.push(base);log(n,"Product added "+base.sku)})}>{L("إضافة منتج تجريبي","Add demo product")}</button></div>}
 {tab==="stock"&&<Stock db={db} L={L} upd={upd} log={log} role={role} setMsg={setMsg}/>}
 {tab==="customers"&&role==="owner"&&<div className="tablewrap panel"><table><thead><tr><th>{L("العميل","Customer")}</th><th>{L("الموبايل","Phone")}</th><th>{L("طلبات","Orders")}</th><th>{t.total}</th></tr></thead>
  <tbody>{Object.values(db.orders.reduce((a,o)=>{a[o.phone]=a[o.phone]||{name:o.name,phone:o.phone,count:0,total:0};a[o.phone].count++;a[o.phone].total+=o.total;return a},{})).map(c=>
  <tr key={c.phone}><td>{c.name}</td><td>{c.phone}</td><td>{c.count}</td><td>{money(c.total)}</td></tr>)}</tbody></table></div>}
 {tab==="notify"&&<div className="tablewrap panel"><table><thead><tr><th>{L("المنتج","Product")}</th><th>{t.size}</th><th>{L("الموبايل","Phone")}</th><th>{L("التاريخ","Date")}</th><th></th></tr></thead>
  <tbody>{db.notify.map(n=><tr key={n.id}><td>{db.products[n.pid]?L(db.products[n.pid].ar,db.products[n.pid].en):n.pid}</td><td>{n.size}</td><td>{n.phone}</td><td>{n.date}</td>
  <td>{n.done?L("تم الإرسال (تجريبي)","Sent (demo)"):<button className="chip" onClick={()=>upd(x=>{const y=x.notify.find(z=>z.id===n.id);if(y)y.done=true;log(x,"Notify sent (demo log) "+n.phone)})}>{L("إرسال تنبيه تجريبي","Send demo notify")}</button>}</td></tr>)}</tbody></table></div>}
 {tab==="promos"&&role==="owner"&&<Promos db={db} L={L} upd={upd}/>}
 {tab==="settings"&&role==="owner"&&<div className="panel">
  <label>{L("سعر الدولار للعرض التقريبي","USD display rate")}</label>
  <input type="number" value={db.settings.usd} style={{maxWidth:200}} onChange={e=>upd(n=>n.settings.usd=+e.target.value||50)}/>
  <label>{L("حد الشحن المجاني (ج.م)","Free-shipping threshold (EGP)")}</label>
  <input type="number" value={db.settings.free} style={{maxWidth:200}} onChange={e=>upd(n=>n.settings.free=+e.target.value||0)}/>
  <h3>{L("رسوم التوصيل بالمحافظة","Governorate delivery fees")}</h3>
  <div className="tablewrap"><table><tbody>{db.shipping.map((s,i)=><tr key={s.ar}><td>{L(s.ar,s.en)}</td>
  <td><input type="number" value={s.fee} style={{width:110}} onChange={e=>upd(n=>n.shipping[i].fee=+e.target.value||0)}/></td></tr>)}</tbody></table></div></div>}
 {tab==="reports"&&role==="owner"&&<Reports db={db} L={L} money={money}/>}
 {tab==="activity"&&role==="owner"&&<div className="two"><div className="panel"><h3>{L("سجل النشاط","Activity log")}</h3>
  {db.activity.slice(0,20).map((a,i)=><p key={i} className="muted">{a.d} — {a.t}</p>)}</div>
  <div className="panel"><h3>{L("الإشعارات (مسجلة تجريبياً)","Notifications (demo log)")}</h3>
  {db.notifications.slice(0,20).map((a,i)=><p key={i} className="muted">{a.d} — {a.t}</p>)}</div></div>}
 </section>}
function Stock({db,L,upd,log,role,setMsg}){const[pid,setPid]=useState(0);const p=db.products[pid]||db.products[0];
 return <div className="panel"><label>{L("اختر منتجاً","Choose product")}</label>
 <select value={pid} onChange={e=>setPid(+e.target.value)}>{db.products.map(x=><option key={x.id} value={x.id}>{L(x.ar,x.en)} ({x.sku})</option>)}</select>
 <div className="tablewrap"><table><thead><tr><th>{L("المقاس","Size")}</th><th>{L("اللون","Colour")}</th><th>{L("مدينة نصر","Nasr City")}</th><th>{L("الإسكندرية","Alexandria")}</th></tr></thead>
 <tbody>{p.variants.map(v=><tr key={v.id}><td>{v.size}</td><td>{v.color}</td>
 {BR.map(b=><td key={b.id}><input type="number" min="0" value={v.stock[b.id]} style={{width:90}} disabled={role==="branch"&&b.id!=="nasr"}
  onChange={e=>{upd(n=>{const vv=n.products[p.id].variants.find(z=>z.id===v.id);if(vv)vv.stock[b.id]=Math.max(0,+e.target.value||0);log(n,"Stock "+p.sku+" "+v.size+" "+b.id+" → "+e.target.value)});setMsg(L("تم تحديث المخزون وسيظهر في المتجر","Stock updated — reflected in storefront"))}}/></td>)}
 </tr>)}</tbody></table></div></div>}
function Promos({db,L,upd}){const[code,setCode]=useState("");const[val,setVal]=useState(15);
 return <div className="panel"><div className="tablewrap"><table><thead><tr><th>Code</th><th>{L("القيمة","Value")}</th><th>{L("حد أدنى","Min")}</th><th>{L("انتهاء","Expiry")}</th><th>{L("استخدام","Used")}</th></tr></thead>
 <tbody>{db.promos.map(p=><tr key={p.code}><td>{p.code}</td><td>{p.type==="pct"?p.value+"%":p.value+" EGP"}</td><td>{p.min}</td><td>{p.expiry}</td><td>{p.used}/{p.cap}</td></tr>)}</tbody></table></div>
 <div className="row" style={{marginTop:12}}><input placeholder="NEWCODE" value={code} onChange={e=>setCode(e.target.value)} style={{maxWidth:200}}/>
 <input type="number" value={val} onChange={e=>setVal(+e.target.value||0)} style={{width:100}} aria-label="value"/>
 <button className="btn dark" onClick={()=>{if(code.trim())upd(n=>n.promos.push({code:code.trim().toUpperCase(),type:"pct",value:val,min:0,expiry:"2027-12-31",cap:100,used:0}))}}>{L("إضافة كود %","Add % code")}</button></div></div>}
function Reports({db,L,money}){const byCat={};db.orders.forEach(o=>o.items.forEach(it=>{const p=db.products[it.pid];const c=p?p.cat:"?";byCat[c]=(byCat[c]||0)+it.price*it.qty}));
 const byGov={};db.orders.forEach(o=>byGov[o.gov]=(byGov[o.gov]||0)+1);
 return <div className="two"><div className="panel"><h3>{L("مبيعات حسب التصنيف","Sales by category")}</h3>
 {Object.entries(byCat).map(([k,v])=><p key={k} className="muted">{k}: {money(v)}</p>)}</div>
 <div className="panel"><h3>{L("طلبات حسب المحافظة","Orders by governorate")}</h3>
 {Object.entries(byGov).map(([k,v])=><p key={k} className="muted">{k}: {v}</p>)}
 <p className="muted">COD: {db.orders.filter(o=>o.pay==="cod").length} · Deposit: {db.orders.filter(o=>o.pay==="deposit").length} · {L("ملغي","Cancelled")}: {db.orders.filter(o=>o.status==="cancelled").length}</p></div></div>}
