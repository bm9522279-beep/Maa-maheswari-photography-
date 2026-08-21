document.getElementById('bookingForm').addEventListener('submit',function(e){
 e.preventDefault();
 const n=document.getElementById('name').value;
 const p=document.getElementById('phone').value;
 const ev=document.getElementById('event').value;
 const d=document.getElementById('date').value;
 const m=document.getElementById('message').value;
 const text=`Hello Maa Maheswari Photography, I want to book a ${ev}. Name: ${n}, Phone: ${p}, Date: ${d}, Message: ${m}`;
 window.open('https://wa.me/918144129644?text='+encodeURIComponent(text),'_blank');
});
async function loadSiteData(){
  const galleryGrid=document.getElementById('galleryGrid');
  const galleryNote=document.getElementById('galleryNote');
  const pricingGrid=document.getElementById('pricingGrid');
  try{
    const res=await fetch('site-data.json?ts='+Date.now(),{cache:'no-store'});
    if(!res.ok) throw new Error('data unavailable');
    const data=await res.json();

    if(galleryGrid){
      const photos=Array.isArray(data.gallery)?data.gallery:[];
      galleryGrid.innerHTML='';
      if(!photos.length){
        galleryGrid.innerHTML='<div class="photo">No photos uploaded yet.</div>';
      }else{
        photos.slice().reverse().forEach(item=>{
          const card=document.createElement('div');
          card.className='photo gallery-photo';
          const img=document.createElement('img');
          img.src=item.file;
          img.alt=item.title||'Maa Maheswari Photography';
          img.loading='lazy';
          card.appendChild(img);
          if(item.title){
            const cap=document.createElement('div');
            cap.className='gallery-title';
            cap.textContent=item.title;
            card.appendChild(cap);
          }
          galleryGrid.appendChild(card);
        });
      }
      if(galleryNote) galleryNote.textContent='Photos updated from Admin panel.';
    }

    if(pricingGrid){
      const packages=Array.isArray(data.packages)?data.packages:[];
      pricingGrid.innerHTML='';
      packages.forEach((pkg,i)=>{
        const card=document.createElement('div');
        card.className='price'+(i===1?' featured':'');
        const features=Array.isArray(pkg.features)?pkg.features:[];
        card.innerHTML='<h3></h3><strong></strong><p></p><a class="btn" href="#booking">Book</a>';
        card.querySelector('h3').textContent=pkg.name||'Package';
        card.querySelector('strong').textContent=pkg.price||'';
        card.querySelector('p').innerHTML=features.map(x=>escapeHtml(x)).join('<br>');
        pricingGrid.appendChild(card);
      });
    }
  }catch(e){
    if(pricingGrid) pricingGrid.innerHTML='<div class="price"><h3>Pricing unavailable</h3></div>';
    if(galleryGrid) galleryGrid.innerHTML='<div class="photo">Gallery unavailable.</div>';
  }
}
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}
document.addEventListener('DOMContentLoaded',loadSiteData);
