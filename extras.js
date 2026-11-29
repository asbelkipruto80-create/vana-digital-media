(function(){
  function go(){
    // 1) More services in the order form
    var sel=document.getElementById("o_p");
    if(sel){["Logo and branding kit","Listing video reels","Social media management (monthly)","Flyers and brochures"].forEach(function(t){var o=document.createElement("option");o.textContent=t;sel.appendChild(o)})}
    // 2) Your own designs in the gallery. Put image file names or links inside the brackets, e.g. ["design1.jpg","design2.jpg"]
    var IMAGES=[];
    var grid=document.querySelector("#work .grid");
    if(grid)IMAGES.forEach(function(s){var i=document.createElement("img");i.className="gi";i.src=s;i.alt="Design by Vana Digital Media";i.loading="lazy";grid.appendChild(i)});
  }
  if(document.readyState==="complete")go();else addEventListener("DOMContentLoaded",go);
})();
