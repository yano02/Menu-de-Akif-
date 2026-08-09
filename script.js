const img={burger:"assets/burger.jpg",wrap:"assets/wrap.jpg",chicken:"assets/chicken.jpg",sandwich:"assets/sandwich.jpg",fries:"assets/fries.jpg",drinks:"assets/drinks.jpg"};
const menu=[
{cat:"Combinaisons",image:img.burger,tag:"Nos formules",items:[
["Shawarma poulet + Frite + Coca","2 500"],["Shawarma viande + Frite + Coca","2 500"],["Sandwich brochette + Frite + Coca","2 500"],["Sandwich Kafta + Frite + Coca","2 500"],["Hamburger + Frite + Coca","2 500"],["Chicken burger + Frite + Coca","2 500"],["Cheese burger + Frite + Coca","3 000"],["Big Burger + Frite + Coca","3 500"],["Double Cheese + Frite + Coca","4 000"],["Plat Brochette + Frite + Coca","4 500"],["Plat Kafta + Frite + Coca","4 500"],["Plat Tawouk Brochette + Frite + Coca","4 500"]]},
{cat:"Poulet",image:img.chicken,tag:"Croustillant",items:[
["Demi poulet + Frites + Salade","4 000"],["Demi poulet simple","3 500"],["Poulet entier + Frites + Salade","8 000"],["Poulet entier simple","7 000"],["Plat frite simple","1 500"],["Demi poulet + Riz + Salade","4 500"],["Poulet entier + Riz + Salade","9 000"]]},
{cat:"Burger",image:img.burger,tag:"Best-sellers",items:[
["Hamburger","1 500"],["Chicken burger","1 500"],["Cheese burger","2 000"],["Chicken Cheese burger","2 000"],["Big Burger","2 500"],["Double Cheese Burger","3 000"],["Burger végétarien","1 500"]]},
{cat:"Chawarma",image:img.wrap,tag:"Bien garni",items:[
["Chawarma Poulet","1 500"],["Chawarma Viande","1 500"],["Chawarma Végétarien","1 500"],["Sandwich brochette","1 500"],["Sandwich Kafta","1 500"],["Kafta Fromage","2 000"]]},
{cat:"Salade",image:img.sandwich,tag:"Fraîcheur",items:[
["Salade au choux","1 500"],["Salade aux herbes","1 500"],["Ceasar Salade","1 500"],["Feta Salade","1 500"]]},
{cat:"Pizza",image:img.burger,tag:"Gourmande",items:[
["Marguerita","3 500","Sauce tomate, fromage, olives"],["Americaine","4 500","Sauce tomate, fromage, olive noire, jambon"],["Forestier","4 500","Sauce tomate, fromage, olives, champignon"],["Reine","5 000","Sauce tomate, fromage, olives, champignon, jambon"],["Royale","5 500","Sauce tomate, fromage, olives, champignon, jambon"],["Sicilienne","5 500","Sauce tomate, fromage, oignon blanc, poivron, viande hachée"],["Polopicinte","5 500","Fromage, poulet barbecue, champignon, tabasco, olives, crème fraîche"],["Végétarienne","5 500","Sauce tomate, fromage, olives, champignon, oignon blanc, mais doux"],["4 saisons","6 000","Sauce tomate, fromage, olives, champignon, poivron, maïs, jambon"],["Ocean","5 500","Sauce tomate, fromage, thon, oignon vert, olive, champignon"],["Santa maria","6 500","Crème fraîche, fromage, poulet grillé, champignon, olive"]]},
{cat:"Plat de viande",image:img.sandwich,tag:"À la carte",items:[
["Beef stroganoff","4 500"],["Plat Philadelphia","4 000"],["Plat Steak","4 000"],["Plat Brochette","4 000"],["Plat Kafta","4 000"],["Plat Chawarma","4 000"],["Plat + Philadelphia + riz","4 500"]]},
{cat:"Morceau de poulet",image:img.chicken,tag:"À la pièce",items:[
["1 morceau (Crispy) (Escalope) (Cordon bleu)","1 000"],["Plat : 3 plats + Frite, Salade + coca","4 000"],["Morceaux brosted","1 500"]]},
{cat:"Sandwich",image:img.sandwich,tag:"Généreux",items:[
["Philadelphia + Frite + Coca","3 000"],["Fajita + Frite + Coca","3 000"],["Crispy + Frite + Coca","3 000"],["Chinois + Frite + Coca","3 000"],["Steak + Frite + Coca","3 000"],["Cordon Bleu + Frite + Coca","3 000"],["Escalope + Frite + Coca","3 000"],["Merguez + frites + coca","3 000"]]},
{cat:"Plat de poulet",image:img.chicken,tag:"Repas complet",items:[
["Broasted + Frites + Salade","4 000"],["Hot Chinese + Frites + Salade","4 000"],["Plat de nuggets + Frites + Salade","4 000"],["Plat Fajita","4 000"],["Plat Crispy","4 000"],["Plat Chinois","4 000"],["Plat Escalope","4 000"],["Plat Cordon bleu","4 000"],["Plat Tawouk","4 000"],["Plat Hamos","2 500"],["Plat Broasted + Riz + Salade","4 500"],["Plat Fajita + Riz + Salade","4 500"],["Plat Chinese + Riz + Salade","4 500"],["Plat Tawouk + Riz + Salade","5 000"],["Plat Crispy + Riz + Salade","4 500"],["Plat Cordon Bleu + Riz + Salade","4 500"]]},
{cat:"Poissons",image:img.chicken,tag:"Poissons",items:[
["Poisson braisé + frite + salade","5 000 - 7 000"],["Poisson braisé + Riz","5 500 - 7 500"],["Sandwich Crevettes","3 000"],["Meal Sandwich crevettes","3 500"],["Plat frites fingers (4 morceaux + frites + salade)","4 000"]]},
{cat:"Tacos",image:img.wrap,tag:"Bien chaud",items:[
["Tacos Sandwich","2 000"],["Tacos Meals + Frites + coca","3 000"]]}
];

const tabs=document.querySelector('#tabs'),grid=document.querySelector('#menu'),search=document.querySelector('#search'),empty=document.querySelector('#empty');
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-')}
function render(filter=''){
 const q=filter.trim().toLowerCase(); grid.innerHTML=''; let shown=0;
 menu.forEach(section=>{
  const items=section.items.filter(x=>!q||(x[0]+' '+(x[2]||'')+' '+section.cat).toLowerCase().includes(q)); if(!items.length)return; shown++;
  const card=document.createElement('article'); card.className='category'; card.id=slug(section.cat);
  card.innerHTML=`<div class="cat-photo"><img loading="lazy" src="${section.image}" alt="${section.cat}"><span class="shine"></span><span class="cat-badge">${section.tag}</span></div><div class="cat-head"><div class="cat-icon"><img src="${section.image}" alt=""></div><div><h3>${section.cat}</h3><p>${items.length} ${items.length>1?'propositions':'proposition'}</p></div></div><div class="items">${items.map(x=>`<div class="item"><div class="item-name">${x[0]}${x[2]?`<span class="desc">${x[2]}</span>`:''}</div><div class="price">${x[1]} FCFA</div></div>`).join('')}</div>`;
  grid.appendChild(card);
 });
 empty.hidden=shown!==0; observeCards();
}
function renderTabs(){
 tabs.innerHTML='<button class="tab active" data-target="all">TOUT</button>'+menu.map(s=>`<button class="tab" data-target="${slug(s.cat)}">${s.cat}</button>`).join('');
 tabs.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));b.classList.add('active');if(b.dataset.target==='all'){render(search.value);window.scrollTo({top:document.querySelector('.welcome').offsetTop-10,behavior:'smooth'});return}search.value='';render('');setTimeout(()=>document.getElementById(b.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'}),30)});
}
let observer;
function observeCards(){
 if(observer)observer.disconnect();
 observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('is-visible')}),{threshold:.12});
 document.querySelectorAll('.category').forEach((el,i)=>{el.style.transitionDelay=`${Math.min(i*55,330)}ms`;observer.observe(el)});
}
search.addEventListener('input',()=>{document.querySelectorAll('.tab').forEach(x=>x.classList.remove('active'));document.querySelector('.tab').classList.add('active');render(search.value)});
renderTabs();render();
