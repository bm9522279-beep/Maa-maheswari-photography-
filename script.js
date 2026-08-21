const SUPABASE_URL="https://yohmunklwhaiagezhyju.supabase.co";
const SUPABASE_KEY="sb_publishable_tlcx2L7Z8ur2mDzT532A5g_2YoD2CKT";
const sb=window.supabase.createClient(SUPABASE_URL,SUPABASE_KEY);

document.getElementById("bookingForm")?.addEventListener("submit",function(e){
 e.preventDefault();
 const n=document.getElementById("name").value,p=document.getElementById("phone").value,
 ev=document.getElementById("event").value,d=document.getElementById("date").value,
 m=document.getElementById("message").value;
 window.open("https://wa.me/918144129644?text="+encodeURIComponent(
 `Hello Maa Maheswari Photography, I want to book a ${ev}. Name: ${n}, Phone: ${p}, Date: ${d}, Message: ${m}`),"_blank");
});

async function loadSiteData(){
 try{
  const {data,error}=await sb.from("site_content").select("packages").eq("id",1).single();
  if(error) throw error;
  const pg=document.getElementById("pricingGrid");
  pg.innerHTML="";
  (data.packages||[]).forEach((p,i)=>{
   const c=document.createElement("div"); c.className="price"+(i===1?" featured":"");
   c.innerHTML="<h3></h3><strong></strong><p></p><a class='btn' href='#booking'>Book</a>";
   c.querySelector("h3").textContent=p.name||"Package";
   c.querySelector("strong").textContent=p.price||"";
   c.querySelector("p").textContent=(p.features||[]).join(" • ");
   pg.appendChild(c);
  });

  const {data:photos,error:ge}=await sb.from("gallery").select("file_path,title").order("created_at",{ascending:false});
  if(ge) throw ge;
  const gg=document.getElementById("galleryGrid"); gg.innerHTML="";
  if(!photos.length) gg.innerHTML="<div class='photo'>No photos uploaded yet.</div>";
  photos.forEach(p=>{
   const c=document.createElement("div"); c.className="photo gallery-photo";
   const im=document.createElement("img");
   im.src=sb.storage.from("gallery").getPublicUrl(p.file_path).data.publicUrl;
   im.alt=p.title||"Maa Maheswari Photography"; im.loading="lazy";
   c.appendChild(im);
   if(p.title){const t=document.createElement("div");t.className="gallery-title";t.textContent=p.title;c.appendChild(t);}
   gg.appendChild(c);
  });
  document.getElementById("galleryNote").textContent="Photos and pricing are updated from Admin panel.";
 }catch(e){
  console.error(e);
  document.getElementById("pricingGrid").innerHTML="<div class='price'><h3>Pricing unavailable</h3></div>";
  document.getElementById("galleryGrid").innerHTML="<div class='photo'>Gallery unavailable.</div>";
 }
}
document.addEventListener("DOMContentLoaded",loadSiteData);
