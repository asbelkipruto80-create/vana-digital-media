(function(){
function go(){
  var $=function(s){return document.querySelector(s)};
  var st=document.createElement("style");
  st.textContent="body{background:radial-gradient(900px 500px at 85% -10%,rgba(233,180,76,.18),transparent),radial-gradient(700px 500px at -10% 8%,rgba(45,212,191,.12),transparent),var(--bg)}header.top nav{display:none}main{padding-bottom:5.5rem}section{padding:1.6rem 0}"
  +".tb{position:fixed;left:0;right:0;bottom:0;display:flex;gap:.2rem;padding:.4rem .5rem calc(.4rem + env(safe-area-inset-bottom,0px));background:var(--surface);border-top:1px solid var(--line);z-index:25}"
  +".tb button{flex:1;background:none;border:0;color:var(--muted);font:600 .72rem var(--body);padding:.35rem 0;border-radius:12px;display:grid;gap:2px;cursor:pointer}.tb button b{font-size:1.25rem;font-weight:400}.tb button.on{color:var(--ink);background:var(--sage)}"
  +".shr{bottom:calc(5rem + env(safe-area-inset-bottom,0px))!important}main>*{animation:gxf .35s ease both}@keyframes gxf{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}"
  +".rd .card{margin-bottom:.8rem;display:grid;gap:.5rem}.rd input,.rd select{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:.6rem .7rem;width:100%}.rd button{font:inherit;cursor:pointer}.rd .r{display:flex;gap:.5rem;flex-wrap:wrap}.chips{display:flex;gap:.5rem;flex-wrap:wrap}.chips span{background:var(--sage);border-radius:99px;padding:.2rem .8rem;font-size:.85rem;font-weight:600}";
  document.head.appendChild(st);

  var main=$("main"),hero=main&&main.querySelector(".wrap");
  if(!main||!hero)return;hero.id="home";
  var G={home:["#home","#process"],services:["#services","#packages","#pay"],work:["#work"],order:["#order","#contact","#faq"]},E={},O={top:"home"};
  Object.keys(G).forEach(function(k){E[k]=G[k].map(function(x){return $(x)}).filter(Boolean);E[k].forEach(function(e){O[e.id]=k})});

  var tb=document.createElement("nav");tb.className="tb";
  tb.innerHTML=[["home","🏠","Home"],["services","✨","Services"],["work","🖼️","Work"],["order","📝","Order"],["radar","📡","Radar"]].map(function(t){return'<button data-t="'+t[0]+'"'+(t[0]==="radar"?' id="tbr" style="display:none"':"")+'><b>'+t[1]+'</b>'+t[2]+'</button>'}).join("");
  document.body.appendChild(tb);

  var rd=document.createElement("section");rd.id="rdr";rd.className="rd";rd.style.display="none";main.appendChild(rd);
  function show(t){
    Object.keys(E).forEach(function(k){E[k].forEach(function(e){e.style.display=k===t?"":"none"})});
    [].forEach.call(tb.querySelectorAll("button"),function(b){b.className=b.getAttribute("data-t")===t?"on":""});
    rd.style.display=t==="radar"?"":"none";if(t==="radar")rr();scrollTo(0,0);
  }
  tb.onclick=function(e){var b=e.target.closest("button");if(b)show(b.getAttribute("data-t"))};
  document.addEventListener("click",function(e){
    var a=e.target.closest('a[href^="#"]');if(!a)return;var id=a.getAttribute("href").slice(1);
    if(O[id]){e.preventDefault();show(O[id]);var el=document.getElementById(id);if(el&&id!=="home"&&id!=="top")setTimeout(function(){el.scrollIntoView()},60)}
  });

  // ---- Lead Radar ----
  var TY=["Real estate agents","Property managers","Apartment rentals","Land sellers","Property developers"];
  function ld(){try{return JSON.parse(localStorage.getItem("gx_rd"))||[]}catch(e){return[]}}
  function sv(a){try{localStorage.setItem("gx_rd",JSON.stringify(a))}catch(e){}}
  function td(d){var x=new Date();x.setDate(x.getDate()+(d||0));return x.toISOString().slice(0,10)}
  function num(n){n=n.replace(/\D/g,"");return n.charAt(0)==="0"?"254"+n.slice(1):n}
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function wa(l,f){
    var w=l.l||"your listings",m=f?"Hi "+l.n+", just checking in on my earlier message. I’d be glad to send you a free sample post for "+w+". Would that help?":"Hi "+l.n+", I saw "+w+" and I can make a free sample post for it. I’m Vana from Vana Digital Media: I design listing ads and short promo videos. Would you like me to send the sample?";
    window.open("https://wa.me/"+num(l.no)+"?text="+encodeURIComponent(m),"_blank","noopener");
  }
  function rr(){
    var a=ld(),t=td(),nw=[],due=[],rp=0,cl=0;
    a.forEach(function(l,i){l.i=i;if(l.st==="new")nw.push(l);else if(l.st==="sent"&&l.fu<=t)due.push(l);if(l.st==="replied")rp++;if(l.st==="client")cl++});
    function card(l,f){return'<div class="card"><b>'+esc(l.n)+'</b><small>'+esc(l.ty)+(l.l?" · "+esc(l.l):"")+'</small><div class="r"><button class="btn" data-a="'+(f?"fu":"send")+'" data-i="'+l.i+'">'+(f?"Follow up":"Send now")+'</button><button class="btn alt" data-a="replied" data-i="'+l.i+'">Replied</button><button class="btn alt" data-a="client" data-i="'+l.i+'">Client</button><button class="btn alt" data-a="skip" data-i="'+l.i+'">Skip</button></div></div>'}
    rd.innerHTML='<div class="wrap"><h2>📡 Lead Radar</h2><p class="note">The app prepares each message and schedules follow-ups. You tap Send, so every message comes from you, to public business contacts only.</p>'
    +'<div class="chips"><span>New '+nw.length+'</span><span>Follow-ups due '+due.length+'</span><span>Replied '+rp+'</span><span>Clients '+cl+'</span></div><br>'
    +'<div class="card"><h3>1. Find leads</h3><select id="rt">'+TY.map(function(x){return"<option>"+x+"</option>"}).join("")+'</select><input id="rc" placeholder="City, e.g. Nairobi"><button class="btn" data-a="find">Open searches</button><div id="rl"></div></div>'
    +'<div class="card"><h3>2. Add a lead</h3><input id="ln" placeholder="Name or business"><input id="lo" inputmode="tel" placeholder="Public WhatsApp number"><input id="ll" placeholder="A listing you saw (optional)"><select id="ly">'+TY.map(function(x){return"<option>"+x+"</option>"}).join("")+'</select><button class="btn" data-a="add">Add to queue</button></div>'
    +'<h3>3. Follow-ups due</h3>'+(due.map(function(l){return card(l,1)}).join("")||'<p class="note">None right now.</p>')
    +'<h3>4. Ready to send</h3>'+(nw.map(function(l){return card(l,0)}).join("")||'<p class="note">Add leads above and they appear here.</p>')+'</div>';
  }
  rd.onclick=function(e){
    var b=e.target.closest("button[data-a]");if(!b)return;var k=b.getAttribute("data-a"),a=ld(),l=a[+b.getAttribute("data-i")];
    if(k==="find"){
      var q=$("#rt").value.toLowerCase()+" "+$("#rc").value.trim(),g="https://www.google.com/search?q=",m=encodeURIComponent(q);
      $("#rl").innerHTML=[["Google",g+m],["Google Maps","https://www.google.com/maps/search/"+m],["Instagram",g+encodeURIComponent("site:instagram.com "+q)],["LinkedIn",g+encodeURIComponent("site:linkedin.com "+q)]].map(function(x){return'<p style="margin:.3rem 0"><a href="'+x[1]+'" target="_blank" rel="noopener">'+x[0]+' →</a></p>'}).join("");return;
    }
    if(k==="add"){var n=$("#ln").value.trim();if(!n)return;a.unshift({n:n,no:$("#lo").value,l:$("#ll").value.trim(),ty:$("#ly").value,st:"new",fu:"",fc:0});sv(a);rr();return}
    if(!l)return;
    if(k==="send"||k==="fu"){
      if(!num(l.no)){alert("Add their WhatsApp number first.");return}
      wa(l,k==="fu");
      if(k==="send"){l.st="sent";l.fu=td(2)}else{l.fc=(l.fc||0)+1;if(l.fc>=2)l.st="stalled";else l.fu=td(3)}
    }else if(k==="replied")l.st="replied";else if(k==="client")l.st="client";else if(k==="skip")l.st="skipped";
    sv(a);rr();
  };

  // unlock Radar: tap the logo 5 times
  var lg=$(".logo"),c=0,tm;
  function unlock(){$("#tbr").style.display=""}
  try{if(localStorage.getItem("gx_radar")==="1")unlock()}catch(e){}
  if(lg)lg.addEventListener("click",function(){
    c++;clearTimeout(tm);tm=setTimeout(function(){c=0},2500);
    if(c>=5){c=0;try{localStorage.setItem("gx_radar","1")}catch(e){}unlock();show("radar")}
  });
  show("home");
}
if(document.readyState==="complete")go();else addEventListener("DOMContentLoaded",go);
})();
