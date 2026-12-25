const titles={overview:"Visão geral",products:"Produtos",inventory:"Estoque",orders:"Pedidos",customers:"Clientes",finance:"Financeiro",suppliers:"Fornecedores"};
function showPage(name){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id==="page-"+name));document.querySelectorAll(".side-link").forEach(b=>b.classList.toggle("active",b.dataset.page===name));document.getElementById("pageTitle").textContent=titles[name]||"Visão geral";document.querySelector(".sidebar").classList.remove("open")}
document.querySelectorAll(".side-link").forEach(b=>b.onclick=()=>showPage(b.dataset.page));
document.querySelectorAll("[data-goto]").forEach(b=>b.onclick=()=>showPage(b.dataset.goto));
document.getElementById("mobileSide").onclick=()=>document.querySelector(".sidebar").classList.toggle("open");
function notify(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2300)}
const demoProducts=[["📱","Smartphone Pro Max 256GB","Smartphones","R$ 5.899,00",12,"Ativo"],["🎧","Fone Bluetooth Premium","Áudio","R$ 349,00",3,"Estoque baixo"],["💻","Notebook Performance","Informática","R$ 4.299,00",8,"Ativo"],["🔌","Carregador Turbo USB-C","Acessórios","R$ 129,00",0,"Esgotado"],["⌚","Smartwatch Series","Acessórios","R$ 899,00",15,"Ativo"]];
function renderAdminProducts(term=""){const body=document.getElementById("adminProducts");if(!body)return;body.innerHTML=demoProducts.filter(p=>p[1].toLowerCase().includes(term)).map(p=>`<tr><td>${p[0]} &nbsp; ${p[1]}</td><td>${p[2]}</td><td>${p[3]}</td><td>${p[4]} un.</td><td><span class="status ${p[5]==="Ativo"?"delivered":p[5]==="Esgotado"?"cancelled":"pending"}">${p[5]}</span></td><td>•••</td></tr>`).join("")}
renderAdminProducts();document.getElementById("productSearch")?.addEventListener("input",e=>renderAdminProducts(e.target.value.toLowerCase()));
document.getElementById("newProduct")?.addEventListener("click",()=>notify("Cadastro de produtos será ativado na versão funcional."));
document.getElementById("stockAction")?.addEventListener("click",()=>notify("Movimentações serão ativadas na versão funcional."));
