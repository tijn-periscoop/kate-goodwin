// Kate Goodwin — small interactions
(function(){
  // split headline words for the rise animation
  document.querySelectorAll('.split').forEach(function(el){
    var delay = parseFloat(el.dataset.delay || 0);
    var words = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    words.forEach(function(w,i){
      var o=document.createElement('span'); o.className='w';
      var s=document.createElement('span'); s.textContent=w; s.style.animationDelay=(delay+i*0.09)+'s';
      o.appendChild(s); el.appendChild(o); el.appendChild(document.createTextNode(' '));
    });
  });
  // reveal on scroll
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{threshold:0.15, rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal,.reveal-img,.stagger').forEach(function(el){ io.observe(el); });
  // header shadow
  var header=document.querySelector('.site-header');
  window.addEventListener('scroll',function(){ if(header) header.classList.toggle('scrolled', window.scrollY>10); },{passive:true});
  // mobile menu
  var mb=document.querySelector('.menu-btn'), nav=document.querySelector('.nav-links');
  if(mb&&nav){ mb.addEventListener('click',function(){ var o=nav.classList.toggle('open'); mb.setAttribute('aria-expanded',o); }); }
  // demo bag + toast
  var toast=document.createElement('div'); toast.className='toast'; toast.setAttribute('role','status'); document.body.appendChild(toast);
  function say(msg){ toast.textContent=msg; toast.classList.add('show'); clearTimeout(say.t); say.t=setTimeout(function(){toast.classList.remove('show');},2600); }
  var count=0, badge=document.querySelector('.bag-count');
  document.querySelectorAll('[data-add]').forEach(function(b){
    b.addEventListener('click',function(){ count++; if(badge){badge.textContent=count; badge.classList.add('show');} say(b.dataset.add+' added to your bag'); });
  });
  document.querySelectorAll('form[data-demo]').forEach(function(f){
    f.addEventListener('submit',function(ev){ ev.preventDefault(); say(f.dataset.demo); f.reset(); });
  });
  // size selector
  document.querySelectorAll('.sizes').forEach(function(g){
    g.addEventListener('click',function(ev){ var b=ev.target.closest('.size'); if(!b) return;
      g.querySelectorAll('.size').forEach(function(x){x.setAttribute('aria-pressed','false');}); b.setAttribute('aria-pressed','true'); });
  });
})();
