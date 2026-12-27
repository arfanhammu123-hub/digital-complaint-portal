pages["Dashboard"]=function(filter="All"){
  const list=db.complaints.filter(c=>filter==="All"||c.status===filter).sort((a,b)=>a.due.localeCompare(b.due));
  app.innerHTML=`<h2>Officer dashboard</h2>${stats(db.complaints)}<label>Show<select id="filter">${options(["All",...STEPS],filter)}</select></label>${list.map(c=>`<div>${card(c)}<form data-id="${c.id}"><p>${esc(c.name)}, ${esc(c.phone)}</p><label>Status<select name="status">${options(STEPS,c.status)}</select></label><label>Remark<input name="remark" value="${esc(c.remark)}"></label><button>Save update</button></form></div>`).join("")||"<p>No complaints to show.</p>"}`;
  $("#filter").onchange=e=>pages.Dashboard(e.target.value);
  app.querySelectorAll("form").forEach(f=>f.onsubmit=e=>{e.preventDefault();Object.assign(db.complaints.find(c=>c.id==f.dataset.id),Object.fromEntries(new FormData(f)));save();pages.Dashboard(filter)});
};
