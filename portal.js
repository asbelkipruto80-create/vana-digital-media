import {initializeApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,signOut,sendPasswordResetEmail} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import {getFirestore,collection,doc,setDoc,addDoc,updateDoc,onSnapshot,query,where,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const OWNER="pVYjMDlM1zebVkqDsrtreG4sOWt1";
const app=initializeApp({apiKey:"AIzaSyA8Y60Ns9b1emU59F3FyGlUPG02K-XU6QE",authDomain:"vana-digital-media.firebaseapp.com",projectId:"vana-digital-media",storageBucket:"vana-digital-media.firebasestorage.app",messagingSenderId:"12314313991",appId:"1:12314313991:web:bed12dcdb3181f4d2bf1a2"});
const auth=getAuth(app),db=getFirestore(app);
const $=i=>document.getElementById(i);
const esc=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safe=u=>/^https?:\/\//i.test(u||"")?u:"";
const kes=n=>"KSh "+(+n||0).toLocaleString("en-US");
const SV=["Starter package","Growth plan","Pro plan","Logo and branding kit","Listing video reels","Social media management","Flyers and brochures","Property listing ads"];
const ST=["New","Quoted","In progress","Delivered","Completed"];
let U=null,ov=null,subs=[],D={orders:[],clients:[],payments:[],tests:[]};

// button in header
const tools=document.querySelector(".tools");
if(tools){const b=document.createElement("button");b.className="btn alt";b.style.cssText="padding:.35rem .7rem;font:inherit;cursor:pointer";b.textContent="👤 Account";b.onclick=open;tools.appendChild(b)}

function open(){if(ov)return;ov=document.createElement("div");ov.className="gx-ow";ov.onclick=act;ov.onchange=chg;document.body.appendChild(ov);render()}
function shut(){if(ov){ov.remove();ov=null}}

onAuthStateChanged(auth,u=>{
  U=u;subs.forEach(f=>f());subs=[];D={orders:[],clients:[],payments:[],tests:[]};
  if(u){
    const on=(q,k)=>subs.push(onSnapshot(q,s=>{D[k]=s.docs.map(d=>({id:d.id,...d.data()}));render()},e=>console.log(e)));
    if(u.uid===OWNER){["orders","clients","payments","testimonials"].forEach(n=>on(collection(db,n),n==="testimonials"?"tests":n))}
    else on(query(collection(db,"orders"),where("clientId","==",u.uid)),"orders");
  }
  render();
});

function render(){
  if(!ov)return;
  if(document.activeElement&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&document.activeElement.closest(".gx-ow")&&!ov.dataset.force)return;
  ov.innerHTML='<div class="gx-in">'+(!U?loginV():U.uid===OWNER?ownerV():clientV())+'</div>';
}

function loginV(){return `<div class="gx-r" style="justify-content:space-between"><h2 style="margin:0">👤 Your account</h2><button class="btn alt" data-a="shut">Close</button></div>
<p class="note">Log in to place orders, see progress, approve quotes and download finished work.</p>
<div class="card"><input id="a_n" placeholder="Your name (for a new account)"><input id="a_e" type="email" placeholder="Email"><input id="a_p" type="password" placeholder="Password (6+ characters)">
<div class="gx-r"><button class="btn" data-a="login">Log in</button><button class="btn alt" data-a="signup">Create account</button><button class="btn alt" data-a="reset">Forgot password</button></div></div>`}

function clientV(){
  const os=[...D.orders].sort((a,b)=>((b.createdAt&&b.createdAt.seconds)||9e9)-((a.createdAt&&a.createdAt.seconds)||9e9));
  return `<div class="gx-r" style="justify-content:space-between"><h2 style="margin:0">Hello 👋</h2><div class="gx-r"><button class="btn alt" data-a="out">Log out</button><button class="btn alt" data-a="shut">Close</button></div></div><small>${esc(U.email)}</small>
<div class="card"><h3>New order</h3>
<select id="o_s">${SV.map(s=>"<option>"+s+"</option>").join("")}</select>
<textarea id="o_d" placeholder="Describe the property or what you need"></textarea>
<input id="o_b" placeholder="Your business name, colours, logo notes (optional)">
<input id="o_r" placeholder="Marketing requirements (optional)">
<input id="o_l" placeholder="Link to your photos (Google Drive, Dropbox…)">
<button class="btn" data-a="order">Send order</button></div>
<h3>My orders</h3>${os.map(cc).join("")||'<p class="note">No orders yet.</p>'}`;
}
const cc=o=>`<div class="card"><b>${esc(o.service)}</b><small>Status: ${esc(o.status)}</small>${+o.quote?`<small>Quote: ${kes(o.quote)} ${o.approved?"· Approved ✔":""}</small>`:""}${o.revisionRequest?`<small>Your revision request: ${esc(o.revisionRequest)}</small>`:""}
<div class="gx-r">${+o.quote&&!o.approved?`<button class="btn" data-a="approve" data-i="${o.id}">Approve quote</button>`:""}<button class="btn alt" data-a="revise" data-i="${o.id}">Request revision</button>${safe(o.delivery)?`<a class="btn" href="${esc(safe(o.delivery))}" target="_blank" rel="noopener">Download work</a>`:""}<button class="btn alt" data-a="testi" data-i="${o.id}">Leave testimonial</button></div></div>`;

function ownerV(){
  const o=D.orders,now=new Date();let tot=0,mon=0;
  D.payments.forEach(p=>{const v=+p.amount||0;tot+=v;const d=p.at&&p.at.toDate?p.at.toDate():now;if(d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear())mon+=v});
  const c=s=>o.filter(x=>x.status===s).length;
  const os=[...o].sort((a,b)=>((b.createdAt&&b.createdAt.seconds)||9e9)-((a.createdAt&&a.createdAt.seconds)||9e9));
  const pend=D.tests.filter(t=>!t.approved);
  return `<div class="gx-r" style="justify-content:space-between"><h2 style="margin:0">📊 Owner dashboard</h2><div class="gx-r"><button class="btn alt" data-a="out">Log out</button><button class="btn alt" data-a="shut">Close</button></div></div>
<div class="chips"><span>Orders ${o.length}</span><span>New ${c("New")}</span><span>Active ${c("Quoted")+c("In progress")}</span><span>Delivered ${c("Delivered")}</span><span>Completed ${c("Completed")}</span><span>Clients ${D.clients.length}</span></div>
<div class="chips"><span>Revenue ${kes(tot)}</span><span>This month ${kes(mon)}</span><span>Payments ${D.payments.length}</span></div>
<div class="gx-r"><button class="btn alt" data-a="csv">Export orders (CSV)</button></div>
<h3>Orders</h3>${os.map(oc).join("")||'<p class="note">No orders yet.</p>'}
<h3>Testimonials to approve</h3>${pend.map(t=>`<div class="card"><small>${esc(t.name)}</small><p style="margin:0">${esc(t.text)}</p><button class="btn" data-a="tok" data-i="${t.id}">Approve</button></div>`).join("")||'<p class="note">None waiting.</p>'}
<h3>Clients</h3>${D.clients.map(x=>`<div class="card"><b>${esc(x.name)}</b><small>${esc(x.email)}</small></div>`).join("")||'<p class="note">No clients yet.</p>'}`;
}
const oc=o=>{const paid=D.payments.filter(p=>p.orderId===o.id).reduce((a,p)=>a+(+p.amount||0),0);
return `<div class="card"><b>${esc(o.service)}</b><small>${esc(o.clientName)} · ${esc(o.clientEmail)}</small>
<p class="note" style="margin:0">${esc(o.description)}${o.branding?"<br>Branding: "+esc(o.branding):""}${o.requirements?"<br>Needs: "+esc(o.requirements):""}${safe(o.photoLink)?`<br><a href="${esc(safe(o.photoLink))}" target="_blank" rel="noopener">Photos link</a>`:""}${o.revisionRequest?"<br><b>Revision:</b> "+esc(o.revisionRequest):""}</p>
<small>Quote ${kes(o.quote)} · Paid ${kes(paid)} · ${o.approved?"Approved ✔":"Not approved"}</small>
<div class="gx-r"><select data-a="status" data-i="${o.id}">${ST.map(s=>`<option${s===o.status?" selected":""}>${s}</option>`).join("")}</select><button class="btn alt" data-a="quote" data-i="${o.id}">Set quote</button><button class="btn alt" data-a="deliver" data-i="${o.id}">Deliver</button><button class="btn" data-a="pay" data-i="${o.id}">Record payment</button></div></div>`};

const ts=()=>serverTimestamp();
const upd=(id,d)=>updateDoc(doc(db,"orders",id),{...d,updatedAt:ts()}).catch(e=>alert("Couldn’t save: "+e.message));
function chg(e){const t=e.target;if(t.getAttribute("data-a")==="status")upd(t.getAttribute("data-i"),{status:t.value})}
async function act(e){
  const b=e.target.closest("[data-a]");if(!b||b.tagName==="SELECT")return;
  const a=b.getAttribute("data-a"),i=b.getAttribute("data-i"),v=id=>($(id)||{}).value||"";
  try{
    if(a==="shut")return shut();
    if(a==="out")return signOut(auth);
    if(a==="login")await signInWithEmailAndPassword(auth,v("a_e").trim(),v("a_p"));
    else if(a==="signup"){const n=v("a_n").trim();if(!n)return alert("Add your name first.");
      const c=await createUserWithEmailAndPassword(auth,v("a_e").trim(),v("a_p"));
      await setDoc(doc(db,"clients",c.user.uid),{name:n,email:c.user.email,createdAt:ts()})}
    else if(a==="reset"){await sendPasswordResetEmail(auth,v("a_e").trim());alert("Password reset email sent. Check your inbox.")}
    else if(a==="order"){const d=v("o_d").trim();if(!d)return alert("Please describe what you need.");
      const cs=D.clients[0];
      await addDoc(collection(db,"orders"),{clientId:U.uid,clientEmail:U.email,clientName:U.email,service:v("o_s"),description:d,branding:v("o_b"),requirements:v("o_r"),photoLink:v("o_l"),status:"New",quote:0,approved:false,delivery:"",revisionRequest:"",createdAt:ts(),updatedAt:ts()});
      ov.dataset.force="1";render();delete ov.dataset.force;alert("Order sent. I’ll send you a quote soon.")}
    else if(a==="approve")upd(i,{approved:true});
    else if(a==="revise"){const r=prompt("What would you like changed?");if(r)upd(i,{revisionRequest:r})}
    else if(a==="testi"){const r=prompt("Write your testimonial:");if(r)await addDoc(collection(db,"testimonials"),{clientId:U.uid,name:U.email,text:r,approved:false,createdAt:ts()}).then(()=>alert("Thank you! It will appear after review."))}
    else if(a==="quote"){const q=prompt("Quote amount (KSh):");if(q&&+q>0)upd(i,{quote:+q,status:"Quoted"})}
    else if(a==="deliver"){const l=prompt("Link to the finished work (https://…):");if(safe(l))upd(i,{delivery:l,status:"Delivered"});else if(l)alert("Please paste a link starting with https://")}
    else if(a==="pay"){const q=prompt("Payment received (KSh):");if(q&&+q>0){const o=D.orders.find(x=>x.id===i)||{};await addDoc(collection(db,"payments"),{orderId:i,clientEmail:o.clientEmail||"",amount:+q,at:ts()})}}
    else if(a==="tok")await updateDoc(doc(db,"testimonials",i),{approved:true});
    else if(a==="csv"){const rows=[["Date","Client","Email","Service","Status","Quote","Approved"]].concat(D.orders.map(o=>[o.createdAt&&o.createdAt.toDate?o.createdAt.toDate().toISOString().slice(0,10):"",o.clientName,o.clientEmail,o.service,o.status,o.quote,o.approved]));
      const csv=rows.map(r=>r.map(x=>'"'+String(x==null?"":x).replace(/"/g,'""')+'"').join(",")).join("\n");
      const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));l.download="vana-orders.csv";l.click()}
  }catch(err){alert(String(err.message||err).replace("Firebase: ",""))}
  }
