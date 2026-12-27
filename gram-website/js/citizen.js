pages["New complaint"]=function(){
  app.innerHTML=`<h2>New complaint</h2><form id="f"><label>Problem<select name="category">${options(Object.keys(DAYS))}</select></label>${field("Ward number","ward",'type="number" min="1"')}${field("Place or landmark","place")}<label>Details<textarea name="details" required></textarea></label><button>Register complaint</button></form>`;
  onSubmit("#f",d=>{const due=new Date();due.setDate(due.getDate()+DAYS[d.category]);
    db.complaints.push({...d,id:db.complaints.length+1001,phone:user.phone,name:user.name,status:"Submitted",remark:"",filed:today(),due:day(due)});save();show("My complaints")});
};
pages["My complaints"]=function(){
  const mine=db.complaints.filter(c=>c.phone===user.phone).reverse();
  app.innerHTML=`<h2>${esc(user.name)}, your complaints</h2>${mine.map(card).join("")||"<p>No complaints yet. Choose New complaint to file one.</p>"}`;
};
