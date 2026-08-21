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

const DEFAULT_DATA = {
  packages: [
    {name:'Silver', price:'₹19,999', features:['Photography','Traditional Video','Basic Album']},
    {name:'Gold', price:'₹34,999', features:['Photography','Cinematic Video','Premium Album']},
    {name:'Premium', price:'₹49,999', features:['Photo + Cinematic Video','Premium Album','Pre-Wedding Coverage']}
  ],
  gallery: []
};

function renderGallery(data){
  const galleryGrid=document.getElementById('galleryGrid');
  const galleryNote=document.getElementById('galleryNote');
  if(!galleryGrid) return;

  const photos=Array.isArray(data.gallery)?data.gallery:[];
  galleryGrid.innerHTML='';

  if(!photos.length){
    galleryGrid.innerHTML='<div class="photo">No photos uploaded yet.</div>';
    if(galleryNote) galleryNote.textContent='Your uploaded photos will appear here.';
    return;
  }

  photos.slice().reverse().forEach(item=>{
    const card=document.createElement('div');
    card.className='photo gallery-photo';

    const img=document.createElement('img');
    img.src=item.file;
    img.alt=item.title||'Maa Maheswari Photography';
    img.loading='lazy';
    img.onerror=()=>{ card.innerHTML='<div class="photo">Photo unavailable</div>'; };
    card.appendChild(img);

    if(item.title){
      const cap=document.createElement('div');
      cap.className='gallery-title';
      cap.textContent=item.title;
      card.appendChild(cap);
    }
    galleryGrid.appendChild(card);
  });

  if(galleryNote) galleryNote.textContent='Photos updated from Admin panel.';
}

function renderPricing(data){
  const pricingGrid=document.getElementById('pricingGrid');
  if(!pricingGrid) return;

  const packages=Array.isArray(data.packages)?data.packages:[];
  pricingGrid.innerHTML='';

  if(!packages.length){
    pricingGrid.innerHTML='<div class="price"><h3>No packages available</h3></div>';
    return;
  }

  packages.forEach((pkg,i)=>{
    const card=document.createElement('div');
    card.className='price'+(i===1?' featured':'');
    const features=Array.isArray(pkg.features)?pkg.features:[];

    const h3=document.createElement('h3');
    h3.textContent=pkg.name||'Package';

    const strong=document.createElement('strong');
    strong.textContent=pkg.price||'';

    const p=document.createElement('p');
    p.innerHTML=features.map(x=>escapeHtml(x)).join('<br>');

    const a=document.createElement('a');
    a.className='btn';
    a.href='#booking';
    a.textContent='Book';

    card.append(h3,strong,p,a);
    pricingGrid.appendChild(card);
  });
}

async function loadSiteData(){
  // Render immediately so the page never stays on "Loading..."
  renderGallery(DEFAULT_DATA);
  renderPricing(DEFAULT_DATA);

  try{
    const res=await fetch('site-data.json?ts='+Date.now(),{cache:'no-store'});
    if(!res.ok) throw new Error('site-data.json unavailable');
    const data=await res.json();

    // Only replace the defaults when valid data is returned.
    if(data && typeof data==='object'){
      renderGallery({
        gallery:Array.isArray(data.gallery)?data.gallery:[],
        packages:Array.isArray(data.packages)?data.packages:DEFAULT_DATA.packages
      });
      renderPricing({
        gallery:Array.isArray(data.gallery)?data.gallery:[],
        packages:Array.isArray(data.packages)?data.packages:DEFAULT_DATA.packages
      });
    }
  }catch(e){
    // Defaults are already visible; do not show a permanent loading/error screen.
    console.log('Using built-in website data:', e);
  }
}

function escapeHtml(s){
  return String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}

document.addEventListener('DOMContentLoaded',loadSiteData);
