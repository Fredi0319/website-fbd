// script.js - lightbox behavior
document.addEventListener('DOMContentLoaded', function(){
  const items = Array.from(document.querySelectorAll('.portfolio-item img'));
  const lightbox = document.getElementById('lightbox');
  const lbImage = document.getElementById('lb-image');
  const lbCaption = document.getElementById('lb-caption');
  const closeBtn = document.querySelector('.lb-close');
  const prevBtn = document.querySelector('.lb-prev');
  const nextBtn = document.querySelector('.lb-next');
  let currentIndex = 0;

  function openLightbox(index){
    const img = items[index];
    lbImage.src = img.src;
    lbImage.alt = img.alt;
    lbCaption.textContent = img.nextElementSibling ? img.nextElementSibling.textContent : '';
    currentIndex = index;
    lightbox.setAttribute('aria-hidden','false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox(){ lightbox.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
  function showPrev(){ currentIndex = (currentIndex - 1 + items.length) % items.length; openLightbox(currentIndex); }
  function showNext(){ currentIndex = (currentIndex + 1) % items.length; openLightbox(currentIndex); }

  items.forEach((img, i)=> img.addEventListener('click', ()=> openLightbox(i)) );
  closeBtn.addEventListener('click', closeLightbox);
  prevBtn.addEventListener('click', showPrev);
  nextBtn.addEventListener('click', showNext);

  // close on overlay click (but not when clicking content)
  lightbox.addEventListener('click', (e)=>{
    if(e.target === lightbox) closeLightbox();
  });
  // keyboard navigation
  document.addEventListener('keydown', (e)=>{
    if(lightbox.getAttribute('aria-hidden') === 'false'){
      if(e.key === 'Escape') closeLightbox();
      if(e.key === 'ArrowLeft') showPrev();
      if(e.key === 'ArrowRight') showNext();
    }
  });
});