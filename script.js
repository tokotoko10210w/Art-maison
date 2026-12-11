const products = [
 {id:1,name:"მოდერნული კუთხის დივანი",category:"რბილი ავეჯი",desc:"კომფორტული დიზაინი ყოველდღიური დასვენებისთვის.",image:"https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85"},
 {id:2,name:"ელეგანტური ორადგილიანი საწოლი",category:"საძინებელი",desc:"საძინებლისთვის დახვეწილი და მყუდრო არჩევანი.",image:"https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85"},
 {id:3,name:"სასადილო მაგიდა",category:"მაგიდები და სკამები",desc:"სივრცის გამაერთიანებელი მინიმალისტური დიზაინი.",image:"https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85"},
 {id:4,name:"დიზაინერული სავარძელი",category:"რბილი ავეჯი",desc:"გამორჩეული აქცენტი მისაღები ოთახისთვის.",image:"https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=900&q=85"},
 {id:5,name:"საძინებლის კომპლექტი",category:"საძინებელი",desc:"ერთიან სტილში გადაწყვეტილი საძინებლის ავეჯი.",image:"https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"},
 {id:6,name:"თანამედროვე სასადილო სკამი",category:"მაგიდები და სკამები",desc:"კომფორტი და ესთეტიკა ერთ დიზაინში.",image:"https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=900&q=85"},
 {id:7,name:"ორთოპედიული მატრასი",category:"მატრასები",desc:"მნიშვნელოვანი დეტალი ხარისხიანი ძილისთვის.",image:"https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=85"},
 {id:8,name:"მისაღები ოთახის კონსოლი",category:"მისაღები ოთახი",desc:"პრაქტიკული და ელეგანტური შესანახი სივრცე.",image:"https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"},
 {id:9,name:"რბილი თავსაფრიანი საწოლი",category:"საძინებელი",desc:"საძინებლისთვის მშვიდი და დახვეწილი იერი.",image:"https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=85"}
];
let wishlist = JSON.parse(localStorage.getItem("am-wishlist")||"[]");
let cart = JSON.parse(localStorage.getItem("am-cart")||"[]");
const grid=document.getElementById("productGrid");
const search=document.getElementById("searchInput");
const category=document.getElementById("categoryFilter");
const sort=document.getElementById("sortFilter");
function save(){localStorage.setItem("am-wishlist",JSON.stringify(wishlist));localStorage.setItem("am-cart",JSON.stringify(cart));updateCounts()}
function updateCounts(){document.getElementById("wishCount").textContent=wishlist.length;document.getElementById("cartCount").textContent=cart.length}
function render(){
 let list=products.filter(p=>(category.value==="ყველა"||p.category===category.value)&&(`${p.name} ${p.category} ${p.desc}`).toLowerCase().includes(search.value.toLowerCase()));
 if(sort.value==="name")list.sort((a,b)=>a.name.localeCompare(b.name,"ka"));
 document.getElementById("resultCount").textContent=`ნაჩვენებია ${list.length} პროდუქტი`;
 grid.innerHTML=list.length?list.map(p=>`<article class="product-card"><div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><button class="heart ${wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="რჩეულებში დამატება">${wishlist.includes(p.id)?"♥":"♡"}</button></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p class="product-description">${p.desc}</p><div class="product-bottom"><span class="price">ფასი დაზუსტდება</span><button class="details-btn" data-cart="${p.id}">კალათაში +</button><button class="details-btn" data-detail="${p.id}">დეტალები ↗</button></div></div></article>`).join(""):`<p class="empty">ამ კრიტერიუმებით პროდუქტი ვერ მოიძებნა.</p>`;
}
function openDrawer(type){document.getElementById("drawerTitle").textContent=type==="cart"?"კალათა":"რჩეული პროდუქტები";const ids=type==="cart"?cart:wishlist;const items=products.filter(p=>ids.includes(p.id));document.getElementById("drawerContent").innerHTML=items.length?items.map(p=>`<div class="drawer-item"><img src="${p.image}" alt=""><div><b>${p.name}</b><small>${p.category} · ფასი დაზუსტდება</small></div></div>`).join(""):`<p class="empty">აქ ჯერ არაფერი დამატებულა.</p>`;document.getElementById("drawer").classList.add("open");document.getElementById("drawerBackdrop").classList.add("show")}
function closeDrawer(){document.getElementById("drawer").classList.remove("open");document.getElementById("drawerBackdrop").classList.remove("show")}
grid.addEventListener("click",e=>{const c=e.target.closest("[data-cart]");if(c){const id=Number(c.dataset.cart);if(!cart.includes(id))cart.push(id);save();openDrawer("cart")}const w=e.target.closest("[data-wish]");if(w){const id=Number(w.dataset.wish);wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];save();render()}const d=e.target.closest("[data-detail]");if(d){const p=products.find(x=>x.id===Number(d.dataset.detail));const modal=document.createElement("div");modal.className="detail-modal";modal.innerHTML=`<div class="detail-box"><button class="detail-close" aria-label="დახურვა">×</button><img src="${p.image}" alt="${p.name}"><div class="detail-copy"><span class="product-category">${p.category}</span><h3>${p.name}</h3><p>${p.desc}</p><p><b>ფასი:</b> დასაზუსტებელია შოურუმთან.</p><p>ზომის, ფერისა და ხელმისაწვდომობის შესახებ ინფორმაციისთვის დაგვიკავშირდით.</p><a class="btn btn-light" href="tel:+995555883886">დარეკვა ↗</a></div></div>`;document.body.appendChild(modal);modal.addEventListener("click",ev=>{if(ev.target===modal||ev.target.closest(".detail-close"))modal.remove()})}});
search.addEventListener("input",render);category.addEventListener("change",render);sort.addEventListener("change",render);
document.getElementById("wishlistTop").onclick=()=>openDrawer("wish");document.getElementById("cartTop").onclick=()=>openDrawer("cart");document.getElementById("closeDrawer").onclick=closeDrawer;document.getElementById("drawerBackdrop").onclick=closeDrawer;
document.querySelectorAll(".category-tile").forEach(b=>b.addEventListener("click",()=>{category.value=b.dataset.category;render();document.getElementById("catalog").scrollIntoView({behavior:"smooth"})}));
document.getElementById("menuToggle").onclick=()=>document.getElementById("nav").classList.toggle("open");
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();updateCounts();render();
