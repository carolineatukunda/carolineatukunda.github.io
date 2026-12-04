/* Lightbox for every enlargeable image: buttons with data-g form a group per production. */
(function(){
  var lb=document.getElementById('lb');if(!lb)return;
  var li=document.getElementById('lbimg'),lc=document.getElementById('lbcap');
  var items=[],idx=0,from=null,group='';
  function show(){var b=items[idx],im=b.querySelector('img');li.src=im.currentSrc||im.src;li.alt=im.alt;
    lc.textContent='';lc.appendChild(document.createTextNode(im.alt));var sm=document.createElement('small');
    sm.textContent=group+' · '+(idx+1)+' of '+items.length;lc.appendChild(sm);}
  function open(b){group=b.getAttribute('data-g');items=[].slice.call(document.querySelectorAll('[data-g]')).filter(function(x){return x.getAttribute('data-g')===group&&!lb.contains(x)});
    idx=items.indexOf(b);from=b;show();lb.classList.add('on');document.getElementById('lbclose').focus();}
  function close(){lb.classList.remove('on');li.removeAttribute('src');if(from)from.focus();}
  function step(d){idx=(idx+d+items.length)%items.length;show();}
  document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button[data-g]');if(b&&!lb.contains(b))open(b);});
  document.getElementById('lbprev').onclick=function(){step(-1)};
  document.getElementById('lbnext').onclick=function(){step(1)};
  document.getElementById('lbclose').onclick=close;
  lb.addEventListener('click',function(e){if(e.target===lb)close();});
  document.addEventListener('keydown',function(e){if(!lb.classList.contains('on'))return;
    if(e.key==='Escape')close();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1);});
})();
