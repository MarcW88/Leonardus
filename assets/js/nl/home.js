/* Caric’Art — démo validée. Pas de dépendance, pas de popup. */
const menu=document.querySelector('.menu'),nav=document.querySelector('.nav');
menu.addEventListener('click',()=>{let open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
document.addEventListener('click',e=>{const order=e.target.closest('[data-order]');if(order){const s=document.getElementById('subject');if(s)s.value=order.dataset.order;if(order.hasAttribute('data-focus-form')){s?.focus();document.getElementById('contact-form')?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});}}if(e.target.closest('.nav a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}});
document.addEventListener('submit',e=>{if(e.target.id==='contact-form'){e.preventDefault();const f=e.target;const body='Naam : '+f.name.value+'
E-mail : '+f.email.value+'

'+f.message.value;window.location.href='mailto:contact@caricart.be?subject='+encodeURIComponent("[Caric'Art] "+f.subject.value)+'&body='+encodeURIComponent(body);setTimeout(()=>{window.location.href='merci.html';},300);}});
