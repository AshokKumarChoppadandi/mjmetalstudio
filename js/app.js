(function(){
  var S=window.SITE,P=S.pages,N=P.length,cur=0;
  var $=function(i){return document.getElementById(i)};
  var img=$('page'),rail=$('rail'),qmenu=$('qmenu'),qbtn=$('qbtn');
  var pad=function(n){return (n<10?'0':'')+n};
  var src=function(i,d){return 'images/'+d+'/p'+pad(i+1)+'.webp'};

  P.forEach(function(p,i){
    var b=document.createElement('button');
    b.innerHTML='<img loading="lazy" src="'+src(i,'thumbs')+'" alt="Page '+(i+1)+': '+p.title+'"><span>'+(i+1)+'</span>';
    b.onclick=function(){go(i)};
    rail.appendChild(b);
  });

  function preload(i){if(i>=0&&i<N){var im=new Image();im.src=src(i,'pages')}}

  function quoteLinks(){
    var m=S.quoteMessage.replace('{n}',cur+1).replace('{title}',P[cur].title);
    $('qwa').href='https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(m);
    $('qem').href='mailto:'+S.email+'?subject='+encodeURIComponent('Quote request')+'&body='+encodeURIComponent(m);
  }

  function go(i,noHash){
    if(i<0||i>=N)return;
    cur=i;
    img.src=src(i,'pages');
    img.alt='Brochure page '+(i+1)+': '+P[i].title;
    $('count').innerHTML='Page <b>'+(i+1)+'</b> of '+N+' &middot; '+P[i].title;
    $('bar').style.width=((i+1)/N*100)+'%';
    $('prev').disabled=i===0;$('next').disabled=i===N-1;
    Array.prototype.forEach.call(rail.children,function(b,k){
      if(k===i){b.setAttribute('aria-current','true');b.scrollIntoView({block:'nearest'})}else b.removeAttribute('aria-current');
    });
    quoteLinks();preload(i+1);preload(i-1);
    if(!noHash)history.replaceState(null,'','#p'+(i+1));
  }

  function fromHash(){var m=/^#p(\d+)$/.exec(location.hash);return m?Math.min(Math.max(+m[1]-1,0),N-1):0}
  function fs(){
    if(document.fullscreenElement)document.exitFullscreen();
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();
  }
  function closeQ(){qmenu.classList.remove('open');qbtn.setAttribute('aria-expanded','false')}

  $('prev').onclick=function(){go(cur-1)};
  $('next').onclick=function(){go(cur+1)};
  $('fs').onclick=fs;
  qbtn.onclick=function(e){e.stopPropagation();var o=qmenu.classList.toggle('open');qbtn.setAttribute('aria-expanded',o)};
  document.addEventListener('click',closeQ);

  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    var k=e.key;
    if(k==='ArrowRight'||k==='PageDown'||(k===' '&&document.activeElement.tagName!=='BUTTON')){e.preventDefault();go(cur+1)}
    else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(cur-1)}
    else if(k==='Home')go(0);
    else if(k==='End')go(N-1);
    else if(k==='f'||k==='F')fs();
    else if(k==='Escape')closeQ();
  });

  var x0=null;
  var stage=$('stage');
  stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  stage.addEventListener('touchend',function(e){
    if(x0===null)return;
    var dx=e.changedTouches[0].clientX-x0;x0=null;
    if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));
  });

  window.addEventListener('hashchange',function(){go(fromHash(),true)});
  go(fromHash(),true);
})();
