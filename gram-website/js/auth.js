const fail=t=>{$("#msg").textContent=t};
const signIn=(u,next)=>{user=u;try{localStorage.setItem("gp2user",JSON.stringify(u))}catch(e){}show(next)};
pages["Login"]=function(){
  app.innerHTML=`<h2>Citizen login</h2><p>Demo only. Do not use a real password.</p><form id="f">${field("Phone","phone",'pattern="[0-9]{10}"')}${field("Password","pass",'type="password"')}<button>Log in</button></form><p id="msg" role="alert"></p><p>New here? <a href="register.html">Create an account</a></p><p>Panchayat staff? <a href="officer-login.html">Officer login</a></p>`;
  onSubmit("#f",d=>{const u=db.users.find(u=>u.phone===d.phone&&u.pass===d.pass);if(!u)return fail("Wrong phone or password.");signIn({name:u.name,phone:u.phone,role:"citizen"},"My complaints")});
};
pages["Register"]=function(){
  app.innerHTML=`<h2>Create account</h2><p>Demo only. Do not use a real password.</p><form id="f">${field("Full name","name")}${field("Phone (10 digits)","phone",'pattern="[0-9]{10}"')}${field("Password","pass",'type="password" minlength="4"')}<button>Create account</button></form><p id="msg" role="alert"></p>`;
  onSubmit("#f",d=>{if(db.users.some(u=>u.phone===d.phone))return fail("That phone already has an account. Log in instead.");db.users.push(d);save();signIn({name:d.name,phone:d.phone,role:"citizen"},"New complaint")});
};
pages["Officer login"]=function(){
  app.innerHTML=`<h2>Officer login</h2><p>Demo ID: officer, password: panchayat123</p><form id="f">${field("Officer ID","id")}${field("Password","pass",'type="password"')}<button>Log in as officer</button></form><p id="msg" role="alert"></p>`;
  onSubmit("#f",d=>{if(d.id!=="officer"||d.pass!=="panchayat123")return fail("Wrong officer ID or password.");signIn({role:"officer"},"Dashboard")});
};
