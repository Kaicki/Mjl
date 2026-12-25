const products=[
{id:1,name:"Smartphone Pro Max 256GB",category:"Smartphones",price:5899,emoji:"📱",tag:"DESTAQUE"},
{id:2,name:"Smartphone Galaxy Ultra",category:"Smartphones",price:4799,emoji:"📲",tag:"NOVO"},
{id:3,name:"Fone Bluetooth Premium",category:"Áudio",price:349,emoji:"🎧",tag:"MAIS VENDIDO"},
{id:4,name:"Smartwatch Series",category:"Acessórios",price:899,emoji:"⌚",tag:"DESTAQUE"},
{id:5,name:"Notebook Performance",category:"Informática",price:4299,emoji:"💻",tag:"NOVO"},
{id:6,name:"Caixa de Som Bluetooth",category:"Áudio",price:229,emoji:"🔊",tag:"OFERTA"},
{id:7,name:"Carregador Turbo USB-C",category:"Acessórios",price:129,emoji:"🔌",tag:"OFERTA"},
{id:8,name:"Tablet 11 polegadas",category:"Informática",price:1899,emoji:"▯",tag:"DESTAQUE"}
];
let cart=JSON.parse(localStorage.getItem("pc_demo_cart")||"[]"),activeFilter="Todos",searchTerm="";
const money=v=>v.toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
function renderProducts(){const grid=document.getElementById("productGrid");const list=products.filter(p=>(activeFilter==="Todos"||p.category===activeFilter)&&(`${p.name} ${p.category}`.toLowerCase().includes(searchTerm)));grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual"><span class="product-tag">${p.tag}</span><button class="heart" aria-label="Favoritar">♡</button><span class="emoji">${p.emoji}</span></div><div class="product-info"><span class="product-category">${p.category}</span><h3>${p.name}</h3><div class="product-price">${money(p.price)}</div><div class="product-installment">ou em até 10x no cartão*</div><button class="add-cart" data-add="${p.id}">ADICIONAR À SACOLA +</button></div></article>`).join("")||'<div class="empty">Nenhum produto encontrado.</div>';grid.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addCart(+b.dataset.add));grid.querySelectorAll(".heart").forEach(b=>b.onclick=()=>toast("Favorito demonstrativo."))}
function addCart(id){const p=products.find(x=>x.id===id),item=cart.find(x=>x.id===id);if(item)item.qty++;else cart.push({...p,qty:1});saveCart();toast("Produto adicionado à sacola!")}
function saveCart(){localStorage.setItem("pc_demo_cart",JSON.stringify(cart));document.getElementById("cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);renderCart()}
function renderCart(){const el=document.getElementById("cartItems");el.innerHTML=cart.length?cart.map(p=>`<div class="cart-line"><div class="mini-emoji">${p.emoji}</div><div><b>${p.name}</b><small>${p.qty} × ${money(p.price)}</small></div><button data-remove="${p.id}">Remover</button></div>`).join(""):'<div class="empty">Sua sacola está vazia.</div>';el.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(p=>p.id!==+b.dataset.remove);saveCart()});document.getElementById("cartTotal").textContent=money(cart.reduce((a,p)=>a+p.price*p.qty,0))}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
function openCart(){document.getElementById("cartDrawer").classList.add("open");document.getElementById("drawerBackdrop").classList.add("open")}
function closeCart(){document.getElementById("cartDrawer").classList.remove("open");document.getElementById("drawerBackdrop").classList.remove("open")}
document.querySelectorAll(".filter").forEach(b=>b.onclick=()=>{activeFilter=b.dataset.filter;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x===b));renderProducts()});
document.querySelectorAll(".category-card").forEach(b=>b.onclick=()=>{activeFilter=b.dataset.category;document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter===activeFilter));document.getElementById("produtos").scrollIntoView();renderProducts()});
document.getElementById("cartOpen").onclick=openCart;document.getElementById("cartClose").onclick=closeCart;document.getElementById("drawerBackdrop").onclick=closeCart;
document.getElementById("checkoutBtn").onclick=()=>toast("Checkout será implementado na versão funcional.");
document.getElementById("accountBtn").onclick=()=>toast("Área do cliente demonstrativa.");
document.getElementById("searchToggle").onclick=()=>document.getElementById("searchBar").classList.toggle("hidden");
document.getElementById("searchGo").onclick=()=>{searchTerm=document.getElementById("searchInput").value.toLowerCase();activeFilter="Todos";document.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",x.dataset.filter==="Todos"));renderProducts();document.getElementById("produtos").scrollIntoView()};
document.getElementById("searchInput").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("searchGo").click()});
document.getElementById("mobileMenu").onclick=()=>document.querySelector(".main-nav").classList.toggle("show");
renderProducts();saveCart();
