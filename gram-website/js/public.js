pages["Home"]=function(){
  app.innerHTML=`<h1>Report a village problem and follow it until it is fixed</h1><p><button id="go">Register a complaint</button></p>${stats(db.complaints)}
  <h2>How it works</h2><ol><li>Create an account with your phone number.</li><li>Describe the problem and where it is.</li><li>The officer updates the status.</li><li>You track it from My complaints.</li></ol>
  <h2>Target time to solve</h2><div class="grid">${Object.entries(DAYS).map(([k,v])=>`<div class="box">${k}<strong>${v} days</strong></div>`).join("")}</div>`;
  $("#go").onclick=()=>show(user&&user.role==="citizen"?"New complaint":"Login");
};
pages["Ward progress"]=function(){
  const wards=[...new Set(db.complaints.map(c=>+c.ward))].sort((a,b)=>a-b);
  app.innerHTML=`<h2>Ward-wise progress</h2><div class="wide"><table><tr><th>Ward<th>Total<th>Resolved<th>Overdue</tr>${wards.map(w=>{const m=db.complaints.filter(c=>+c.ward===w);return`<tr><td>${w}<td>${m.length}<td>${m.filter(c=>c.status==="Resolved").length}<td>${m.filter(late).length}</tr>`}).join("")}</table></div>${wards.length?"":"<p>No complaints yet.</p>"}`;
};
pages["About"]=function(){
  app.innerHTML=`<h2>About this portal</h2><p>A student project that lets villagers report problems to a gram panchayat and follow them until they are solved.</p><h2>Aims</h2><ul><li>A written record of every complaint.</li><li>A target date for each problem.</li><li>Open, ward-wise progress.</li></ul>`;
};
pages["Help"]=function(){
  app.innerHTML=`<h2>Help and questions</h2><div class="box"><h3>How do I file a complaint?</h3><p>Create an account, then choose New complaint.</p></div><div class="box"><h3>How do I check the status?</h3><p>Log in and open My complaints.</p></div><div class="box"><h3>What does overdue mean?</h3><p>The target date has passed and the problem is not resolved.</p></div>`;
};
