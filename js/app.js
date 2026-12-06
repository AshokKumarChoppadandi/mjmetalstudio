(function(){
  var S=window.SITE,P=S.pages,N=P.length,cur=0,RW=S.ref[0],RH=S.ref[1],ASPECT=1654/2339;
  var Q=new URLSearchParams(location.search);
  var client=(Q.get('client')||'').trim().slice(0,60);
  var mode=S.modes[Q.get('mode')]?Q.get('mode'):'all';
  var vis=[],tt;
  var $=function(i){return document.getElementById(i)};
  var img=$('page'),frame=$('frame'),hs=$('hs'),stage=$('stage'),rail=$('rail'),
      qmenu=$('qmenu'),qbtn=$('qbtn'),modal=$('modal'),mbody=$('mbody'),seg=$('seg');
  var pad=function(n){return (n<10?'0':'')+n};
  var src=function(i,d){return 'images/'+d+'/p'+pad(i+1)+'.webp'};
  var esc=function(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')};

  /* ---------- links (a client reference is added to every message) ---------- */
  function withRef(t){return client?t+'\n\nReference: '+client:t}
  function waLink(t){return 'https://wa.me/'+S.whatsapp+'?text='+encodeURIComponent(withRef(t))}
  function mailLink(sub,t){return 'mailto:'+S.email+'?subject='+encodeURIComponent(sub)+'&body='+encodeURIComponent(withRef(t))}
  function pageMsg(){return (S.modes[mode].quote||S.quoteMessage).replace('{n}',cur+1).replace('{title}',P[cur].title)}
  function resolve(h){return h.replace('{instagram}',S.instagram).replace('{website}',S.website).replace('{customOrder}',S.customOrder)}

  /* ---------- modes ---------- */
  function computeVis(){
    var hide=S.modes[mode].hide||[];vis=[];
    for(var i=0;i<N;i++)if(hide.indexOf(i+1)<0)vis.push(i);
  }
  function buildRail(){
    rail.innerHTML='';
    vis.forEach(function(i){
      var b=document.createElement('button');b.setAttribute('data-i',i);
      b.innerHTML='<img loading="lazy" src="'+src(i,'thumbs')+'" alt="Page '+(i+1)+': '+esc(P[i].title)+'"><span>'+(i+1)+'</span>';
      b.onclick=function(){go(i)};
      rail.appendChild(b);
    });
  }
  function buildSeg(){
    Object.keys(S.modes).forEach(function(k){
      var b=document.createElement('button');b.textContent=S.modes[k].label;b.setAttribute('data-m',k);
      b.onclick=function(){setMode(k)};seg.appendChild(b);
    });
  }
  function updateModeUI(){
    Array.prototype.forEach.call(seg.children,function(b){b.setAttribute('aria-pressed',b.getAttribute('data-m')===mode)});
    qbtn.textContent=S.modes[mode].cta;
  }
  function setMode(m,quiet){
    mode=m;computeVis();buildRail();updateModeUI();
    var t=cur;
    if(vis.indexOf(t)<0){t=vis.filter(function(i){return i>cur})[0];if(t===undefined)t=vis[vis.length-1]}
    go(t);
    if(!quiet)toast(S.modes[m].label+' view: '+vis.length+' pages');
  }
  function toast(msg){var t=$('toast');t.textContent=msg;t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},1700)}
  function cycleMode(){var k=Object.keys(S.modes);setMode(k[(k.indexOf(mode)+1)%k.length])}

  function preload(i){if(i>=0&&i<N){var im=new Image();im.src=src(i,'pages')}}

  /* ---------- fit page + hotspot layer ---------- */
  function fit(){
    var w=stage.clientWidth-28,h=stage.clientHeight-28,fw=Math.min(w,h*ASPECT);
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
    $('hint').textContent=list.length?'Click the gold outlined areas to open them. Press H to hide the outlines.':'Use the arrow keys to turn pages. Press F for full screen, M to switch Home / Business.';
  }
  function act(a){
    if(a.t==='whatsapp')window.open(waLink(a.text),'_blank','noopener');
    else if(a.t==='email')location.href=mailLink(a.subject||'Enquiry',a.text);
    else if(a.t==='url')window.open(resolve(a.href),'_blank','noopener');
    else if(a.t==='size')openSize(a.k);
    else if(a.t==='finish')openFinish(50);
    else if(a.t==='enquire')openEnquire(a);
    else if(a.t==='compare')openCompare(a.k);
    else if(a.t==='step')openStep(a.k);
    else if(a.t==='photo')openPhoto(a);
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
    function set(v){v=+v;r.value=v;$('gimg').style.clipPath='inset(0 '+(100-v)+'% 0 0)';$('ln').style.left='calc('+v+'% - 1px)';$('kb').style.left=v+'%'}
    r.oninput=function(){set(r.value)};
    $('sg').onclick=function(){set(100)};$('sm').onclick=function(){set(0)};
    set(start);r.focus();
  }

  function pageNote(){return ' I was viewing page '+(cur+1)+' of your brochure.'}
  function waBtn(label,msg,pri){return '<a class="btn'+(pri===false?'':' pri')+'" target="_blank" rel="noopener" href="'+waLink(msg)+'">'+esc(label)+'</a>'}
  function openEnquire(a){
    var msg="Hi M J Metal Studio, I'm interested in "+a.what+"."+pageNote();
    openModal('<h2 id="mtitle">'+esc(a.title)+'</h2>'+(a.sub?'<p>'+esc(a.sub)+'</p>':'')+'<div class="acts">'+
      waBtn('Ask on WhatsApp',msg)+
      '<a class="btn" href="'+mailLink('Enquiry: '+a.title,msg)+'">Send an email</a>'+
      (a.url?'<a class="btn" target="_blank" rel="noopener" href="'+esc(resolve(a.url))+'">'+esc(a.urlLabel||'Learn more')+'</a>':'')+'</div>');
  }
  function openPhoto(a){
    var msg="Hi M J Metal Studio, I'm interested in "+a.what+"."+pageNote();
    openModal('<img class="zoom" src="'+esc(a.src)+'" alt="'+esc(a.title)+'"><h2 id="mtitle">'+esc(a.title)+'</h2><div class="acts">'+
      waBtn('Ask about a print for my space',msg)+'</div>');
  }
  function openCompare(k){
    var C=S.compare;
    var head='<tr><th></th>'+C.cols.map(function(c,i){return '<th'+(i===3?' class="cx"':'')+'>'+esc(c)+'</th>'}).join('')+'</tr>';
    var rows=C.rows.map(function(r,i){
      return '<tr'+(i===k?' class="sel"':'')+'><th scope="row"><button class="rowbtn" data-k="'+i+'">'+esc(r[0])+'</button></th>'+
        r.slice(1).map(function(c,j){return '<td'+(j===3?' class="cx"':'')+'>'+esc(c)+'</td>'}).join('')+'</tr>';
    }).join('');
    var msg="Hi M J Metal Studio, I'd like to know more about ChromaLuxe metal prints."+pageNote();
    openModal('<div class="wide2"><h2 id="mtitle">How ChromaLuxe compares</h2><div class="tbl"><table><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>'+
      '<p class="q">'+esc(C.quote)+'</p><div class="acts">'+waBtn('Ask on WhatsApp',msg)+'</div></div>');
    Array.prototype.forEach.call(mbody.querySelectorAll('.rowbtn'),function(b){b.onclick=function(){openCompare(+b.getAttribute('data-k'))}});
  }
  function openStep(k){
    var st=S.steps,n=st.length,msg="Hi M J Metal Studio, I'd like to know more about how my print is made."+pageNote();
    var dots=st.map(function(_,i){return '<span class="dot'+(i===k?' on':'')+'"></span>'}).join('');
    openModal('<div class="wide"><p class="stepno">Step '+(k+1)+' of '+n+'</p><h2 id="mtitle">'+esc(st[k][0])+'</h2><p>'+esc(st[k][1])+'</p>'+
      '<div class="dots">'+dots+'</div><div class="acts">'+
      (k>0?'<button class="btn" id="sp">Previous step</button>':'')+(k<n-1?'<button class="btn pri" id="sn">Next step</button>':'')+
      waBtn('Ask on WhatsApp',msg,false)+'</div></div>');
    if($('sp'))$('sp').onclick=function(){openStep(k-1)};
    if($('sn'))$('sn').onclick=function(){openStep(k+1)};
  }

  /* ---------- client greeting + link builder ---------- */
  function openWelcome(){
    openModal('<div class="wide"><h2 id="mtitle">Prepared for '+esc(client)+'</h2>'+
      '<p>Welcome to the M J Metal Studio brochure. Use the arrow keys or the buttons to turn the pages.</p>'+
      '<div class="acts"><button class="btn pri" id="wgo">View the brochure</button></div></div>');
    $('wgo').onclick=closeModal;$('wgo').focus();
  }
  function openClientLink(){
    var radios=Object.keys(S.modes).map(function(k){
      return '<label><input type="radio" name="lm" value="'+k+'"'+(k===mode?' checked':'')+'>'+esc(S.modes[k].label)+'</label>';
    }).join('');
    var note=location.protocol==='file:'?'You opened the site from your computer, so this link only works on this computer. Open your deployed site (GitHub Pages or S3) to create a link you can send.':'The client name appears as a greeting and is added to their WhatsApp and email messages.';
    openModal('<div class="wide"><h2 id="mtitle">Create a client link</h2>'+
      '<label class="fld">Client name<input id="cn" type="text" maxlength="60" placeholder="e.g. Acme Hotel" value="'+esc(client)+'"></label>'+
      '<div class="fld">Pages to show<div class="radios">'+radios+'</div></div>'+
      '<label class="fld">Link<input id="cu" type="text" readonly></label>'+
      '<div class="acts"><button class="btn pri" id="cc">Copy link</button></div><p class="note">'+esc(note)+'</p></div>');
    function gen(){
      var q=new URLSearchParams(),n=$('cn').value.trim(),m=mbody.querySelector('input[name=lm]:checked').value;
      if(n)q.set('client',n);if(m!=='all')q.set('mode',m);
      var qs=q.toString();$('cu').value=location.href.split('#')[0].split('?')[0]+(qs?'?'+qs:'');
    }
    $('cn').oninput=gen;
    Array.prototype.forEach.call(mbody.querySelectorAll('input[name=lm]'),function(r){r.onchange=gen});
    $('cc').onclick=function(){
      var u=$('cu'),b=$('cc');u.select();
      function ok(){b.textContent='Copied'}
      if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(u.value).then(ok,function(){document.execCommand('copy');ok()});
      else{document.execCommand('copy');ok()}
    };
    gen();$('cn').focus();
  }

  /* ---------- quote button ---------- */
  function quoteLinks(){
    $('qwa').href=waLink(pageMsg());
    $('qem').href=mailLink(S.modes[mode].subject,pageMsg());
  }

  /* ---------- navigation ---------- */
  function syncUrl(){
    var q=new URLSearchParams();if(client)q.set('client',client);if(mode!=='all')q.set('mode',mode);
    var qs=q.toString();
    try{history.replaceState(null,'',location.pathname+(qs?'?'+qs:'')+'#p'+(cur+1))}catch(e){}
  }
  function go(i,noHash){
    var pos=vis.indexOf(i);if(pos<0)return;
    cur=i;
    img.src=src(i,'pages');
    img.alt='Brochure page '+(i+1)+': '+P[i].title;
    $('count').innerHTML=mode==='all'?'Page <b>'+(i+1)+'</b> of '+N+' &middot; '+esc(P[i].title)
      :'Page <b>'+(i+1)+'</b> &middot; '+esc(P[i].title)+' &middot; '+(pos+1)+' of '+vis.length;
    $('bar').style.width=((pos+1)/vis.length*100)+'%';
    $('prev').disabled=pos===0;$('next').disabled=pos===vis.length-1;
    Array.prototype.forEach.call(rail.children,function(b){
      if(+b.getAttribute('data-i')===i){b.setAttribute('aria-current','true');b.scrollIntoView({block:'nearest'})}else b.removeAttribute('aria-current');
    });
    renderHotspots();quoteLinks();preload(vis[pos+1]);preload(vis[pos-1]);
    if(!noHash)syncUrl();
  }
  function step(d){var p=vis.indexOf(cur)+d;if(p>=0&&p<vis.length)go(vis[p])}
  function fromHash(){var m=/^#p(\d+)$/.exec(location.hash);return m?Math.min(Math.max(+m[1]-1,0),N-1):null}
  function fs(){
    if(document.fullscreenElement)document.exitFullscreen();
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen();
  }
  function closeQ(){qmenu.classList.remove('open');qbtn.setAttribute('aria-expanded','false')}
  function toggleHs(){var on=document.body.classList.toggle('nohs');$('hsbtn').setAttribute('aria-pressed',!on)}

  $('prev').onclick=function(){step(-1)};
  $('next').onclick=function(){step(1)};
  $('fs').onclick=fs;
  $('hsbtn').onclick=toggleHs;
  $('clientbtn').onclick=openClientLink;
  qbtn.onclick=function(e){e.stopPropagation();var o=qmenu.classList.toggle('open');qbtn.setAttribute('aria-expanded',o)};
  document.addEventListener('click',closeQ);
  document.addEventListener('fullscreenchange',function(){setTimeout(fit,100)});

  document.addEventListener('keydown',function(e){
    if(e.metaKey||e.ctrlKey||e.altKey)return;
    var k=e.key;
    if(!modal.hidden){if(k==='Escape')closeModal();return}
    if(k==='ArrowRight'||k==='PageDown'||(k===' '&&document.activeElement.tagName!=='BUTTON')){e.preventDefault();step(1)}
    else if(k==='ArrowLeft'||k==='PageUp'){e.preventDefault();step(-1)}
    else if(k==='Home')go(vis[0]);
    else if(k==='End')go(vis[vis.length-1]);
    else if(k==='f'||k==='F')fs();
    else if(k==='h'||k==='H')toggleHs();
    else if(k==='m'||k==='M')cycleMode();
    else if(k==='Escape')closeQ();
  });

  var x0=null;
  stage.addEventListener('touchstart',function(e){x0=e.touches[0].clientX},{passive:true});
  stage.addEventListener('touchend',function(e){
    if(x0===null)return;
    var dx=e.changedTouches[0].clientX-x0;x0=null;
    if(Math.abs(dx)>50)step(dx<0?1:-1);
  });

  window.addEventListener('hashchange',function(){
    var i=fromHash();if(i===null)return;
    if(vis.indexOf(i)<0){mode='all';computeVis();buildRail();updateModeUI()}
    go(i,true);
  });

  /* ---------- start ---------- */
  var h=fromHash();
  computeVis();
  if(h!==null&&vis.indexOf(h)<0){mode='all';computeVis()}
  buildSeg();buildRail();updateModeUI();
  if(client){
    document.title='Prepared for '+client+' | M J Metal Studio';
    $('prep').textContent='Prepared for '+client;$('prep').hidden=false;
  }
  fit();go(h!==null?h:vis[0],true);
  window.addEventListener('load',fit);
  if(client)openWelcome();
})();
