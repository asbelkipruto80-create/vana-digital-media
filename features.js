(function(){
  var IMAGES=[]; // later add your own design file names here, e.g. ["design1.jpg","design2.jpg"]
  var WA="254718086466";
  var st=document.createElement("style");
  st.textContent=".fo{display:grid;gap:.8rem;margin-top:1rem;max-width:560px}.fo label{font-weight:600;font-size:.95rem;display:grid;gap:.3rem}.fo select,.fo input,.fo textarea{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:.7rem .8rem;width:100%}.fo textarea{min-height:90px}"
  +".shr{position:fixed;right:1rem;bottom:calc(1rem + env(safe-area-inset-bottom,0px));z-index:20;box-shadow:0 6px 18px rgba(0,0,0,.3);cursor:pointer;font:inherit}"
  +".lb{position:fixed;inset:0;background:rgba(0,0,0,.85);display:grid;place-items:center;z-index:30;padding:1.2rem}.lb>*{max-width:min(92vw,520px);width:100%;max-height:86vh}.lb img{object-fit:contain;border-radius:14px;width:auto;margin:auto}.lb .post{min-height:380px;transform:none;animation:none}"
  +"#work .post,#work .gi{cursor:zoom-in}.gi{width:100%;aspect-ratio:1;object-fit:cover;border-radius:18px}";
  document.head.appendChild(st);

  // Gallery: your own images + tap to enlarge
  var grid=document.querySelector("#work .grid");
  if(grid&&IMAGES.length){grid.insertAdjacentHTML("beforeend",IMAGES.map(function(s){return '<img class="gi" src="'+s+'" alt="Design by Vana Digital Media" loading="lazy">'}).join(""))}
  var work=document.getElementById("work");
  if(work)work.addEventListener("click",function(e){
    var t=e.target.closest(".post,.gi");if(!t)return;
    var lb=document.createElement("div");lb.className="lb";
    lb.appendChild(t.cloneNode(true));
    lb.onclick=function(){lb.remove()};document.body.appendChild(lb);
  });

  // Order form (opens WhatsApp with the details filled in)
  var contact=document.getElementById("contact");
  if(contact){
    contact.insertAdjacentHTML("beforebegin",
      '<section id="order"><div class="wrap"><h2>Order or ask for a sample</h2>'
      +'<p>Fill this in and WhatsApp opens with your details ready to send. Nothing is stored on this website.</p>'
      +'<div class="fo">'
      +'<label>Your name<input id="o_n" placeholder="e.g. Mary"></label>'
      +'<label>I am a<select id="o_t"><option>Real estate agent</option><option>Property manager</option><option>Landlord / apartment owner</option><option>Land seller</option><option>Property developer</option></select></label>'
      +'<label>Package<select id="o_p"><option>Free sample first</option><option>Starter package</option><option>Growth plan (monthly)</option><option>Pro plan (monthly)</option></select></label>'
      +'<label>City or area<input id="o_a" placeholder="e.g. Nairobi, Kilimani"></label>'
      +'<label>Anything else? (optional)<textarea id="o_m" placeholder="e.g. 3 new listings this week"></textarea></label>'
      +'<button class="btn" id="o_go" style="cursor:pointer;font:inherit">Send on WhatsApp</button>'
      +'</div></div></section>');
    document.getElementById("o_go").onclick=function(){
      var n=document.getElementById("o_n").value.trim();
      if(!n){document.getElementById("o_n").focus();return}
      var a=document.getElementById("o_a").value.trim(),m=document.getElementById("o_m").value.trim();
      var msg="Hi Vana, I’m "+n+", a "+document.getElementById("o_t").value.toLowerCase()+(a?" in "+a:"")+". I’d like: "+document.getElementById("o_p").value+"."+(m?" "+m:"");
      window.open("https://wa.me/"+WA+"?text="+encodeURIComponent(msg),"_blank","noopener");
    };
  }
  var nav=document.querySelector("nav");
  if(nav)nav.insertAdjacentHTML("beforeend",'<a href="#order">Order</a>');

  // Share button
  var b=document.createElement("button");b.className="btn shr";b.textContent="Share";
  b.onclick=function(){
    var d={title:"Vana Digital Media",text:"Social media designs and promo videos for real estate. Free sample available.",url:location.href.split("#")[0]};
    if(navigator.share){navigator.share(d).catch(function(){})}
    else if(navigator.clipboard){navigator.clipboard.writeText(d.url).then(function(){b.textContent="Link copied";setTimeout(function(){b.textContent="Share"},2000)})}
    else{window.open("https://wa.me/?text="+encodeURIComponent(d.text+" "+d.url),"_blank","noopener")}
  };
  document.body.appendChild(b);
})();
