const FILES={"Home":"home.html","About":"about.html","Login":"index.html","Register":"register.html","Officer login":"officer-login.html","New complaint":"new-complaint.html","My complaints":"my-complaints.html","Dashboard":"dashboard.html","Ward progress":"progress.html","Help":"help.html"};
function show(name){location.href=FILES[name]}
const page=document.body.dataset.page;
const need={"New complaint":"citizen","My complaints":"citizen","Dashboard":"officer"}[page];
const links=["Home","About",...(!user?["Login","Register","Officer login"]:user.role==="officer"?["Dashboard"]:["New complaint","My complaints"]),"Ward progress","Help"];
const menu=document.querySelector("#nav");
menu.innerHTML=links.map(l=>`<a href="${FILES[l]}"${l===page?' aria-current="page"':""}>${l}</a>`).join("")+(user?"<button>Logout</button>":"");
if(user)menu.querySelector("button").onclick=()=>{try{localStorage.removeItem("gp2user")}catch(e){}show("Login")};
if(need&&user?.role!==need)show(need==="officer"?"Officer login":"Login");
else pages[page]();
