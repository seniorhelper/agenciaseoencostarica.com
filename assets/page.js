window.toggleMenu=function(e){if(e){e.preventDefault();e.stopPropagation();}var mm=document.getElementById('mobile-menu'),hd=document.querySelector('header');if(hd)mm.style.top=Math.max(0,hd.getBoundingClientRect().bottom)+'px';mm.classList.toggle('open');};
document.addEventListener('click',function(e){var mm=document.getElementById('mobile-menu'),hb=document.getElementById('hamburger');if(mm&&hb&&mm.classList.contains('open')&&!mm.contains(e.target)&&!hb.contains(e.target))mm.classList.remove('open');});
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function count(el){
    var raw=el.getAttribute('data-count'),end=parseFloat(raw),dec=(raw.split('.')[1]||'').length,pre=el.getAttribute('data-pre')||'',suf=el.getAttribute('data-suf')||'';
    function fmt(v){return pre+v.toLocaleString('es-CR',{minimumFractionDigits:dec,maximumFractionDigits:dec})+suf;}
    if(reduce){el.textContent=fmt(end);return;}
    var t0=null,dur=1400;
    function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);p=1-Math.pow(1-p,3);el.textContent=fmt(end*p);if(p<1)requestAnimationFrame(step);}
    requestAnimationFrame(step);
  }
  var els=document.querySelectorAll('.chart,[data-count]');
  if(!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))count(e);});return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');if(en.target.hasAttribute('data-count'))count(en.target);io.unobserve(en.target);}});},{threshold:.25});
  els.forEach(function(e){io.observe(e);});
})();
