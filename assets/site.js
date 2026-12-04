(function(){
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveals: content fades up as it enters the view. Without JS or with reduced motion, everything is simply shown. */
  if(!reduce&&'IntersectionObserver' in window){
    document.documentElement.classList.add('js');
    var sel='main .head, main .intro>div, main .fig, main .cmp-fig, main .gallery figure, main .card, main .char>div:first-child, main .masks, main .jobs>li, main .index a, main .pn';
    var els=[].slice.call(document.querySelectorAll(sel));
    var io=new IntersectionObserver(function(entries){entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}})},{rootMargin:'0px 0px -6% 0px',threshold:.08});
    els.forEach(function(el){
      var sib=el.parentElement?[].slice.call(el.parentElement.children).indexOf(el):0;
      el.style.transitionDelay=Math.min(sib,5)*70+'ms';el.classList.add('rv');io.observe(el);
    });
  }

  /* Sketch-to-stage sliders, with one gentle sweep the first time each comes into view. */
  [].slice.call(document.querySelectorAll('.cmp')).forEach(function(c){
    var r=c.querySelector('input'),moved=false;
    function set(v){c.style.setProperty('--pos',v+'%');r.value=v;}
    r.addEventListener('input',function(){moved=true;set(r.value);});
    if(reduce||!('IntersectionObserver' in window))return;
    var o=new IntersectionObserver(function(en){if(!en[0].isIntersecting)return;o.disconnect();
      var t0=null;function step(t){if(moved)return;t0=t0||t;var p=Math.min((t-t0)/1600,1);
        var v=50+28*Math.sin(p*Math.PI*2)*(1-p);set(v.toFixed(1));if(p<1)requestAnimationFrame(step);else set(50);}
      setTimeout(function(){requestAnimationFrame(step)},400);},{threshold:.5});
    o.observe(c);
  });

  /* Image viewer: every enlargeable photo; zooms out from the photo you clicked. */
  var lb=document.getElementById('lb');if(!lb)return;
  var li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
  var items=[],idx=0,from=null,group='';
  function show(){var im=items[idx].querySelector('img');li.src=im.currentSrc||im.src;li.alt=im.alt;
    lc.textContent='';lc.appendChild(document.createTextNode(im.alt));var sm=document.createElement('small');
    sm.textContent=group+' · '+(idx+1)+' of '+items.length;lc.appendChild(sm);}
  function zoomFrom(thumb){if(reduce||!li.animate)return;var a=thumb.getBoundingClientRect();
    var go=function(){var b=li.getBoundingClientRect();if(!b.width)return;
      li.animate([{transform:'translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+(a.width/b.width)+','+(a.height/b.height)+')',transformOrigin:'0 0',opacity:.6},
                  {transform:'none',transformOrigin:'0 0',opacity:1}],{duration:380,easing:'cubic-bezier(.2,.7,.2,1)'});};
    if(li.complete&&li.naturalWidth)go();else li.addEventListener('load',go,{once:true});}
  function open(b){group=b.getAttribute('data-g');items=[].slice.call(document.querySelectorAll('[data-g]')).filter(function(x){return x.getAttribute('data-g')===group&&!lb.contains(x)});
    idx=items.indexOf(b);from=b;show();lb.classList.add('on');zoomFrom(b.querySelector('img'));document.getElementById('lbclose').focus();}
  function close(){lb.classList.remove('on');setTimeout(function(){if(!lb.classList.contains('on'))li.removeAttribute('src')},260);if(from)from.focus();}
  function step(d){idx=(idx+d+items.length)%items.length;show();}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-g]');if(b&&!lb.contains(b))open(b);});
  document.getElementById('lbprev').onclick=function(){step(-1)};
  document.getElementById('lbnext').onclick=function(){step(1)};
  document.getElementById('lbclose').onclick=close;
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
})();
