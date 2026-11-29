(function(){
  var WA="254718086466",$=function(i){return document.getElementById(i)};
  function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function ld(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
  function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
  var st=document.createElement("style");
  st.textContent=".gx-g{display:grid;gap:1rem;grid-template-columns:1fr;margin-top:1.2rem}@media(min-width:720px){.gx-g{grid-template-columns:repeat(3,1fr)}}.gx-card{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:1.2rem;display:flex;flex-direction:column;gap:.5rem}.gx-card p{color:var(--muted);margin:0;flex:1}.gx-card .btn{text-align:center}"
  +".gx-ow{position:fixed;inset:0;overflow:auto;background:var(--bg);z-index:40;padding:1rem 1.25rem calc(2rem + env(safe-area-inset-bottom,0px))}.gx-in{max-width:640px;margin:0 auto;display:grid;gap:1rem}.gx-in .card{display:grid;gap:.6rem}.gx-in input,.gx-in select,.gx-in textarea{font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:.6rem .7rem;width:100%}.gx-in textarea{min-height:110px}.gx-r{display:flex;gap:.5rem;flex-wrap:wrap;align-items:center}.gx-in button{font:inherit;cursor:pointer}.gx-due{color:#F59E0B;font-weight:600}.gx-it{border-top:1px solid var(--line);padding-top:.5rem;display:grid;gap:.3rem}";
  document.head.appendChild(st);

  // ---- Services (edit prices here: [name, price in KSh, unit, description]) ----
  var P=[
    ["Starter package",5000,"one-time","5 designs, 3 short videos and captions."],
    ["Growth plan",20000,"per month","12 designs, 4 videos, captions and 1 revision round."],
    ["Pro plan",35000,"per month","20 designs, 8 videos, content calendar and 24-hour turnaround."],
    ["Logo and branding kit",8000,"from","Logo, colours, fonts and a social media profile kit."],
    ["Listing video reels",1500,"per reel","Short vertical videos with music and captions."],
    ["Social media management",25000,"per month","We plan, design, post and reply to comments for you."],
    ["Flyers and brochures",1500,"per flyer","Print-ready flyers. Brochures quoted on request."]
  ];
  var R={KES:1,USD:1/129,EUR:1/140,GBP:1/165},SY={KES:"KSh ",USD:"$",EUR:"€",GBP:"£"};
  function px(k,c){var v=k*R[c];if(c!=="KES")v=Math.round(v/5)*5;return SY[c]+Math.round(v).toLocaleString("en-US")}
  function upd(){var c=($("cur")||{}).value||"KES";document.querySelectorAll("[data-k]").forEach(function(e){e.textContent=px(+e.getAttribute("data-k"),c)})}
  var pk=$("packages");
  if(pk){
    pk.insertAdjacentHTML("beforebegin",'<section id="services"><div class="wrap"><h2>All services</h2><p>Pick one service or combine them. Prices are starting prices. Tap a button to ask on WhatsApp.</p><div class="gx-g">'
    +P.map(function(p){return '<div class="gx-card"><h3>'+p[0]+'</h3><div class="price">'+(p[2]==="from"?"From ":"")+'<b data-k="'+p[1]+'"></b> <span>'+(p[2]==="from"?"":p[2])+'</span></div><p>'+p[3]+'</p><a class="btn" target="_blank" rel="noopener" href="https://wa.me/'+WA+'?text='+encodeURIComponent("Hi Vana, I’d like to ask about: "+p[0]+".")+'">Ask about this</a></div>'}).join("")
    +'</div></div></section>');
    var cs=$("cur");if(cs)cs.addEventListener("change",upd);upd();
  }

  // ---- Owner tools ----
  var TY={"Real estate agents":"real estate agents","Property managers":"property management companies","Apartment rentals":"apartment rental businesses","Land sellers":"land selling companies","Property developers":"property developers"};
  var CT=[["Prospects found",10],["Messages sent",10],["Follow-ups",5],["Sample designs",1]];
  function today(){return new Date().toISOString().slice(0,10)}
  function owner(){
    if($("gxo"))return;
    var o=document.createElement("div");o.id="gxo";o.className="gx-ow";
    var opts=Object.keys(TY).map(function(k){return"<option>"+k+"</option>"}).join("");
    o.innerHTML='<div class="gx-in"><div class="gx-r" style="justify-content:space-between"><h2 style="margin:0">Owner tools</h2><button class="btn alt" id="gx_x">Close</button></div>'
    +'<p class="note">Private to your phone. Send every message yourself, only to public business contacts, and never the same text in bulk.</p>'
    +'<div class="card"><h3>Today’s targets</h3><div id="gx_c"></div></div>'
    +'<div class="card"><h3>Find prospects</h3><select id="gx_t">'+opts+'</select><input id="gx_city" placeholder="City, e.g. Nairobi"><button class="btn" id="gx_s">Make search links</button><div id="gx_l"></div></div>'
    +'<div class="card"><h3>Write a message</h3><input id="gx_n" placeholder="Their name or business"><input id="gx_li" placeholder="A listing you saw (optional)"><input id="gx_no" inputmode="tel" placeholder="Their public WhatsApp number (optional)"><textarea id="gx_m" readonly></textarea><div class="gx-r"><button class="btn alt" id="gx_cp">Copy</button><button class="btn" id="gx_wa">Open WhatsApp</button></div></div>'
    +'<div class="card"><h3>Prospect tracker</h3><input id="gx_pn" placeholder="Name or business"><select id="gx_ps"><option>Contacted</option><option>Replied</option><option>Sample sent</option><option>Client</option><option>Lost</option></select><label class="note">Follow up on<input type="date" id="gx_pd"></label><button class="btn" id="gx_pa">Add</button><div id="gx_pl"></div></div></div>';
    document.body.appendChild(o);

    function ctr(){var c=ld("gx_c",{});if(c.d!==today())c={d:today(),v:[0,0,0,0]};return c}
    function rc(){var c=ctr();$("gx_c").innerHTML=CT.map(function(t,i){return'<div class="gx-r" style="justify-content:space-between"><span>'+t[0]+': <b>'+c.v[i]+'</b> / '+t[1]+'</span><button class="btn alt" data-i="'+i+'">+1</button></div>'}).join("")}
    $("gx_c").onclick=function(e){var i=e.target.getAttribute("data-i");if(i==null)return;var c=ctr();c.v[+i]++;sv("gx_c",c);rc()};

    $("gx_s").onclick=function(){
      var q=TY[$("gx_t").value]+" "+$("gx_city").value.trim(),e=encodeURIComponent(q),g="https://www.google.com/search?q=";
      $("gx_l").innerHTML=[["Google",g+e],["Google Maps","https://www.google.com/maps/search/"+e],["Instagram pages",g+encodeURIComponent("site:instagram.com "+q)],["LinkedIn",g+encodeURIComponent("site:linkedin.com "+q)],["Facebook pages",g+encodeURIComponent("site:facebook.com "+q)]]
      .map(function(l){return'<p style="margin:.3rem 0"><a href="'+l[1]+'" target="_blank" rel="noopener">'+l[0]+' →</a></p>'}).join("");
    };

    function msg(){var n=$("gx_n").value.trim(),l=$("gx_li").value.trim();
      $("gx_m").value="Hi"+(n?" "+n:"")+", I saw "+(l||"your listings")+" and I can make a free sample post for it. I’m Vana from Vana Digital Media: I design listing ads and short promo videos for "+TY[$("gx_t").value]+". Would you like me to send the sample?"}
    ["gx_t","gx_n","gx_li"].forEach(function(i){$(i).oninput=msg;$(i).onchange=msg});msg();
    $("gx_cp").onclick=function(){if(navigator.clipboard)navigator.clipboard.writeText($("gx_m").value);$("gx_cp").textContent="Copied";setTimeout(function(){$("gx_cp").textContent="Copy"},1500)};
    $("gx_wa").onclick=function(){var n=$("gx_no").value.replace(/\D/g,"");if(n.charAt(0)==="0")n="254"+n.slice(1);if(!n){alert("Add their WhatsApp number first.");return}window.open("https://wa.me/"+n+"?text="+encodeURIComponent($("gx_m").value),"_blank","noopener")};

    var STS=["Contacted","Replied","Sample sent","Client","Lost"];
    function rp(){var a=ld("gx_p",[]),t=today();
      $("gx_pl").innerHTML=a.map(function(p,i){var due=p.fu&&p.fu<=t&&p.st!=="Client"&&p.st!=="Lost";
        return'<div class="gx-it"><b>'+esc(p.n)+'</b><div class="gx-r"><select data-s="'+i+'">'+STS.map(function(s){return"<option"+(s===p.st?" selected":"")+">"+s+"</option>"}).join("")+'</select><button class="btn alt" data-d="'+i+'">Delete</button></div>'+(p.fu?'<small class="'+(due?"gx-due":"")+'">Follow up: '+p.fu+(due?" (due)":"")+'</small>':"")+'</div>'}).join("")||'<p class="note">No prospects yet.</p>'}
    $("gx_pa").onclick=function(){var n=$("gx_pn").value.trim();if(!n)return;var a=ld("gx_p",[]);a.unshift({n:n,st:$("gx_ps").value,fu:$("gx_pd").value});sv("gx_p",a);$("gx_pn").value="";rp()};
    $("gx_pl").onchange=function(e){var i=e.target.getAttribute("data-s");if(i==null)return;var a=ld("gx_p",[]);a[+i].st=e.target.value;sv("gx_p",a);rp()};
    $("gx_pl").onclick=function(e){var i=e.target.getAttribute("data-d");if(i==null)return;var a=ld("gx_p",[]);a.splice(+i,1);sv("gx_p",a);rp()};
    $("gx_x").onclick=function(){o.remove();if(location.hash==="#owner")history.replaceState(null,"",location.pathname)};
    rc();rp();
  }
  function chk(){if(location.hash==="#owner")owner()}
  addEventListener("hashchange",chk);chk();
  var f=document.querySelector("footer span"),tc=0,tt;
  if(f)f.addEventListener("click",function(){tc++;clearTimeout(tt);tt=setTimeout(function(){tc=0},3000);if(tc>=5){tc=0;owner()}});
})();
