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