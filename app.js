const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],H=SHOP.hours,D=["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],PAGE=document.body.dataset.p;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const fmt=t=>{const h=Math.floor(t),m=Math.round((t-h)*60);return((h+11)%12+1)+(m?":"+String(m).padStart(2,"0"):"")+(h<12?"am":"pm")};
const OD=`<a class="btn sign small" data-order target="_blank" rel="noopener">Order on Uber Eats</a>`;
const lk=[["index.html","Home"],["menu.html","Menu"],["index.html#visit","Visit"]].map(([h,n])=>`<a href="${h}"${(h==="menu.html"&&PAGE==="menu")||(h==="index.html"&&PAGE==="home")?' aria-current="page"':""}>${n}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin",`<header class="nav"><a class="logo" href="index.html">Fish n Chip <span>Delights</span></a><nav id="links" aria-label="Main">${lk}</nav>${OD}<button id="burger" aria-label="Menu" aria-expanded="false">☰</button></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div class="wrap"><b>Fish n Chip Delights</b><p>Shop 4, 127 Eyre Street, North Ward, Townsville QLD 4810 · <a href="tel:+61747404949">(07) 4740 4949</a></p><p>© ${new Date().getFullYear()} Fish n Chip Delights</p><p class="credit">Made by <b>iscoob</b></p></div></footer><div class="bar"><a class="btn ghost" href="tel:+61747404949">Call</a><a class="btn sign" data-order target="_blank" rel="noopener">Order on Uber Eats</a></div>`);
$$("[data-order]").forEach(a=>a.href=SHOP.order);
$("#burger").onclick=()=>$("#burger").setAttribute("aria-expanded",$("#links").classList.toggle("open"));$("#links").onclick=()=>{$("#links").classList.remove("open");$("#burger").setAttribute("aria-expanded","false")};
/* hero headline: word by word */
$$("[data-w]").forEach(h=>{let i=0;h.innerHTML=h.textContent.split(" ").map(w=>`<span style="--i:${i++}">${esc(w)}</span>`).join(" ")});
/* menu page */
if($("#mgrid")){const gf=(n,c)=>/mackerel|barra|fish bites|seafood stick|kabana|chips|gravy|^sauce|^tub|fritters/i.test(n)&&!["salad","kids"].includes(c);
$("#deals").innerHTML=DEALS.map(([n,p,d])=>`<article class="deal"><h3>${esc(n)}</h3><span class="pr">${p}</span><p>${esc(d)}</p></article>`).join("");
$("#mgrid").innerHTML=MENU.map(c=>`<section class="mcat" id="m-${c.id}"><h3>${esc(c.name)}</h3>${c.note?`<p class="note">${esc(c.note)}</p>`:""}<ul>${c.items.map(([n,p,d])=>`<li><span class="n">${esc(n)}${gf(n,c.id)?"<u>GF</u>":""}${d?`<small>${esc(d)}</small>`:""}</span><b>${p}</b></li>`).join("")}</ul></section>`).join("");
$("#cats").innerHTML=[["deals","Packs & deals"],...MENU.map(c=>["m-"+c.id,c.name])].map(([i,n])=>`<a href="#${i}">${esc(n)}</a>`).join("");
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$("#cats a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-30% 0px -60% 0px"});$$("#deals,.mcat").forEach(e=>spy.observe(e))}
/* open now (Brisbane) */
const nowB=()=>{const p=Object.fromEntries(new Intl.DateTimeFormat("en-AU",{timeZone:"Australia/Brisbane",weekday:"long",hour:"numeric",minute:"numeric",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));return{d:D.indexOf(p.weekday),t:(+p.hour%24)+ +p.minute/60}};
function status(){const el=$("#status");if(!el)return;const{d,t}=nowB(),cur=(H[d]||[]).find(([a,b])=>t>=a&&t<b);
 if(cur){el.className="status open";el.textContent="Open now, closes "+fmt(cur[1]);return}el.className="status";
 const nx=(H[d]||[]).find(([a])=>t<a);if(nx){el.textContent="Closed, opens "+fmt(nx[0]);return}
 for(let i=1;i<=7;i++){const dd=(d+i)%7;if(H[dd]){el.textContent="Closed, opens "+(i===1?"tomorrow":D[dd])+" at "+fmt(H[dd][0][0]);return}}}
status();setInterval(status,60000);
if($("#hours")){const td=nowB().d;$("#hours").innerHTML=[["Monday to Friday",[1,2,3,4,5],"9am to 2pm, 4:30pm to 8pm"],["Saturday",[6],"11am to 8pm"],["Sunday",[0],"11am to 8pm"]].map(([n,ds,t])=>`<tr class="${ds.includes(td)?"today":""}"><td>${n}</td><td>${t}</td></tr>`).join("")}
/* wipe-in images + hero parallax */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.25});$$(".rv").forEach(e=>io.observe(e));
const pi=$(".pol img");if(pi)addEventListener("scroll",()=>pi.style.setProperty("--py",Math.min(40,scrollY*.06)+"px"),{passive:true});
