const DAYS={"Water supply":3,"Street light":5,"Drainage":7,"Garbage":2,"Road":15};
const STEPS=["Submitted","In progress","Resolved"];
let db={users:[],complaints:[]};
let user=null;
try{user=JSON.parse(localStorage.getItem("gp2user"))}catch(e){}
const pages={};
try{db=JSON.parse(localStorage.getItem("gp2"))||db}catch(e){}
const save=()=>{try{localStorage.setItem("gp2",JSON.stringify(db))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const day=d=>d.toLocaleDateString("en-CA"),today=()=>day(new Date());
const late=c=>c.status!=="Resolved"&&c.due<today();
const app=document.querySelector("#app");
const $=s=>app.querySelector(s);
const field=(label,name,extra="")=>`<label>${label}<input name="${name}" required ${extra}></label>`;
const options=(list,sel)=>list.map(v=>`<option${v===sel?" selected":""}>${v}</option>`).join("");
const stats=l=>`<div class="grid">${[["Total",l.length],["Pending",l.filter(c=>c.status!=="Resolved").length],["Resolved",l.filter(c=>c.status==="Resolved").length],["Overdue",l.filter(late).length]].map(([k,v])=>`<div class="box"><strong>${v}</strong>${k}</div>`).join("")}</div>`;
const card=c=>`<article class="${late(c)?"late":""}"><h3>#${c.id} ${c.category}, ward ${esc(c.ward)}</h3><p>${esc(c.details)}<br>Place: ${esc(c.place)}<br>Filed ${c.filed}, due ${c.due}${late(c)?" (overdue)":""}</p><ol class="steps">${STEPS.map((s,i)=>`<li class="${i<=STEPS.indexOf(c.status)?"done":""}">${s}</li>`).join("")}</ol>${c.remark?`<p>Officer remark: ${esc(c.remark)}</p>`:""}</article>`;
function onSubmit(id,fn){$(id).onsubmit=e=>{e.preventDefault();fn(Object.fromEntries(new FormData(e.target)))}}
