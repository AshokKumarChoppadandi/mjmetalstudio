(function(){
  var S=window.SITE,P=S.pages,N=P.length,cur=0,RW=S.ref[0],RH=S.ref[1],ASPECT=1654/2339;
  var $=function(i){return document.getElementById(i)};
  var img=$('page'),frame=$('frame'),hs=$('hs'),stage=$('stage'),rail=$('rail'),
      qmenu=$('qmenu'),qbtn=$('qbtn'),modal=$('modal'),mbody=$('mbody');
  var pad=function(n){return (n<10?'0':'')+n};
  var src=function(i,d){return 'images/'+d+'/p'+pad(i+1)+'.webp'};
  var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};

  /* ---------- links ---------- */
  function waLink(text){return 'https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(text)}
  function mailLink(subject,text){return 'mailto:'+S.email+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(text)}
  function pageMsg(){return S.quoteMessage.replace('{n}',cur+1).replace('{title}',P[cur].title)}
  function resolve(h){return h.replace('{instagram}',S.instagram).replace('{website}',S.website).replace('{customOrder}',S.customOrder)}

  /* ---------- thumbnails ---------- */
  P.forEach(function(p,i){
    var b=document.createElement('button');
    b.innerHTML='<img loading="lazy" src="'+src(i,'thumbs')+'" alt="Page '+(i+1)+': '+esc(p.title)+'"><span>'+(i+1)+'</span>';
    b.onclick=function(){go(i)};
    rail.appendChild(b);
  });
  function preload(i){if(i>=0&&i<N){var im=new Image();im.src=src(i,'pages')}}

  /* ---------- fit the page (and hotspot layer) to the screen ---------- */
  function fit(){
    var w=stage.clientWidth-28,h=stage.clientHeight-28;
    var fw=Math.min(w,h*ASPECT);
    frame.style.width=Math.max(fw,0)+'px';frame.style.height=Math.max(fw/ASPECT,0)+'px';
  }
  window.addEventListener('resize',fit);

  /* ---------- hotspots ---------- */
  function renderHotspots(){
    hs.innerHTML='';
    var list=P[cur].hotspots||[];
    list.forEach(function(h){
      var b=document.createElement('button');
      b.className='hs';b.setAttribute('data-label',h.label);b.setAttribute('aria-label',h.label);
      b.style.left=(h.box[0]/RW*100)+'%';b.style.top=(h.box[1]/RH*100)+'%';
      b.style.width=((h.box[2]-h.box[0])/RW*100)+'%';b.style.height=((h.box[3]-h.box[1])/RH*100)+'%';
      b.onclick=function(e){e.stopPropagation();act(h.act)};
      hs.appendChild(b);
    });
    $('hsbtn').style.display=list.length?'':'none';
    $('hint').textContent=list.length?'Click the gold outlined areas to open them. Press H to hide the outlines.':'Use the arrow keys to turn pages. Press F for full screen.';
  }
  function act(a){
    if(a.t==='whatsapp')window.open(waLink(a.text),'_blank','noopener');
    else if(a.t==='email')location.href=mailLink(a.subject||'Enquiry',a.text);
    else if(a.t==='url')window.open(resolve(a.href),'_blank','noopener');
    else if(a.t==='size')openSize(a.k);
    else if(a.t==='finish')openFinish(50);
  }

  /* ---------- modal ---------- */
  function openModal(html){mbody.innerHTML=html;modal.hidden=false;$('mx').focus()}
  function closeModal(){modal.hidden=true;mbody.innerHTML=''}
  $('mx').onclick=closeModal;
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal()});

  function openSize(k){
    var s=S.sizes[k],msg="Hi M J Metal Studio, I'm interested in a "+s[0]+" inch metal print ("+s[1]+"). I was viewing page "+(cur+1)+" of your brochure.";
    openModal('<h2 id="mtitle">'+s[0]+' inches</h2><p>Recommended for <b>'+esc(s[1])+'</b>.</p><div class="acts">'+
      '<a class="btn pri" target="_blank" rel="noopener" href="'+waLink(msg)+'">Ask about this size on WhatsApp</a>'+
      '<a class="btn" href="'+mailLink('Quote request: '+s[0]+' inches',msg)+'">Send an email</a>'+
      '<button class="btn" id="tofin">Compare Gloss and Matte</button></div>');
    $('tofin').onclick=function(){openFinish(50)};
  }
  function openFinish(start){
    var g=S.finish.gloss,m=S.finish.matte;
    var msg="Hi M J Metal Studio, I'd like a quote for a metal print in Gloss or Matte finish. I was viewing page "+(cur+1)+" of your brochure.";
    openModal('<h2 id="mtitle">Gloss or Matte</h2><div class="cmpwrap">'+
      '<div class="cmp"><img src="images/finish/matte.webp" alt="Print with matte finish">'+
      '<img id="gimg" src="images/finish/gloss.webp" alt="Print with gloss finish">'+
      '<span class="tag" style="left:10px">'+esc(g.name)+'</span><span class="tag" style="right:10px">'+esc(m.name)+'</span>'+
      '<input id="rng" type="range" min="0" max="100" value="'+start+'" aria-label="Drag to compare Gloss and Matte finish">'+
      '<div class="line" id="ln"></div><div class="knob" id="kb">&harr;</div></div>'+
      '<div class="side"><h3>'+esc(g.name)+'</h3><p class="t">'+esc(g.tag)+'</p>'+
      '<h3>'+esc(m.name)+'</h3><p class="t">'+esc(m.tag)+'</p>'+
      '<p>Drag the slider across the print.</p><div class="acts">'+
      '<button class="btn" id="sg">Show Gloss</button><button class="btn" id="sm">Show Matte</button>'+
      '<a class="btn pri" target="_blank" rel="noopener" href="'+waLink(msg)+'">Ask on WhatsApp</a></div></div></div>');
    var r=$('rng');
    function set(v){
      v=+v;r.value=v;
      $('gimg').style.clipPath='inset(0 '+(100-v)+'% 0 0)';
      $('ln').style.left='calc('+v+'% - 1px)';$('kb').style.left=v+'%';
    }
    r.oninput=function(){set(r.value)};
    $('sg').onclick=function(){set(100)};$('sm').onclick=function(){set(0)};
    set(start);r.focus();
  }

  /* ---------- quote button ---------- */
  function quoteLinks(){
    $('qwa').href=waLink(pageMsg());
    $('qem').href=mailLink('Quote request',pageMsg());
  }

  /* ---------- navigation ---------- */
  function go(i,noHash){
    if(i<0||i>=N)return;
    cur=i;
    img.src=src(i,'pages');
    img.alt='Brochure page '+(i+1)+': '+P[i].title;
    $('count').innerHTML='Page <b>'+(i+1)+'</b> of '+N+' &middot; '+esc(P[i].title);
    $('bar').style.width=((i+1)/N*100)+'%';
    $('prev').disabled=i===0;$('next').disabled=i===N-1;
    Array.prototype.forEach.call(rail.children,function(b,k){
      if(k===i){b.setAttribute('aria-current','true');b.scrollIntoView({block:'nearest'})}else b.removeAttribute('aria-current');
    });
    renderHotspots();quoteLinks();preload(i+1);preload(i-1);
    if(!noHash)history.replaceState(null,'','#p'+(i+1));
  }
  function fromHash(){var m=/^#p(\d+)$/.exec(location.hash);return m?Math.min(Math.max(+m[1]-1,0),N-1):0}
  function fs(){
    if(document.fullscreenElement)document.exitFullscreen();
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();
  }
  function closeQ(){qmenu.classList.remove('open');qbtn.setAttribute('aria-expanded','false')}
  function toggleHs(){var on=document.body.classList.toggle('nohs');$('hsbtn').setAttribute('aria-pressed',!on)}

  $('prev').onclick=function(){go(cur-1)};
  $('next').onclick=function(){go(cur+1)};
  $('fs').onclick=function(){fs();setTimeout(fit,150)};
  $('hsbtn').onclick=toggleHs;
  qbtn.onclick=function(e){e.stopPropagation();var o=qmenu.classList.toggle('open');qbtn.setAttribute('aria-expanded',o)};
  document.addEventListener('click',closeQ);
  document.addEventListener('fullscreenchange',function(){setTimeout(fit,100)});

  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    var k=e.key;
    if(!modal.hidden){if(k==='Escape')closeModal();return}
    if(k==='ArrowRight'||k==='PageDown'||(k===' '&&document.activeElement.tagName!=='BUTTON')){e.preventDefault();go(cur+1)}
    else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();go(cur-1)}
    else if(k==='Home')go(0);
    else if(k==='End')go(N-1);
    else if(k==='f'||k==='F')fs();
    else if(k==='h'||k==='H')toggleHs();
    else if(k==='Escape')closeQ();
  });

  var x0=null;
  stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  stage.addEventListener('touchend',function(e){
    if(x0===null)return;
    var dx=e.changedTouches[0].clientX-x0;x0=null;
    if(Math.abs(dx)>50)go(cur+(dx<0?1:-1));
  });

  window.addEventListener('hashchange',function(){go(fromHash(),true)});
  fit();go(fromHash(),true);
  window.addEventListener('load',fit);
})();
