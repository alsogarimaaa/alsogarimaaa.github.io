const nav=document.querySelector('nav'),box=document.getElementById('s'),home=document.getElementById('home');
const header=document.querySelector('header'),menu=document.querySelector('.menu');
const isVideo=u=>/\.(mp4|m4v|webm|mov|ogg)([?#]|$)/i.test(u);
// With a list of real files, a video that fails to load is in a format the browser can't play.
const missing=window.videoFiles?'Can’t play this video':'Coming soon';

nav.innerHTML='<a href="#home">Home</a>'+Object.entries(sections).map(([k,v])=>'<a href="#'+k+'">'+v[0]+'</a>').join('');

let current=location.hash.slice(1); // so old #makeup links still open

function show(){
  const key=current,c=sections[key],items=c&&withFolderVideos(key,c[1]);
  home.hidden=!!c;
  nav.querySelectorAll('a').forEach(a=>a.toggleAttribute('aria-current',a.hash===(c?'#'+key:'#home')));
  box.innerHTML=c?'<h2>'+c[0]+'</h2><div class="g '+gridType(items)+'">'+items.map(tile).join('')+'</div>':'';
  if(location.hash)history.replaceState(null,'',location.pathname+location.search);
  scrollTo(0,0);
}

// Match a page's list to the videos really in videos/<page>/ (listed in js/videos.js at deploy).
// A file named like a slot ("3.mp4", "3.MOV") takes that slot; other files fill the empty
// slots in order, then go at the end. Slots with no video are left out.
function withFolderVideos(key,items){
  if(!window.videoFiles)return items; // no list (site opened without a deploy): use the paths as written
  const stem=u=>u.replace(/\.\w+$/,'').toLowerCase();
  const isSlot=u=>!u||u.startsWith('videos/');
  const files=videoFiles[key]||[],named=new Map();
  items.filter(u=>u&&isSlot(u)).forEach(u=>{
    const f=files.find(f=>stem(f)===stem(u));
    if(f)named.set(u,f);
  });
  const used=new Set(named.values()),rest=files.filter(f=>!used.has(f));
  const out=items.map(u=>isSlot(u)?named.get(u)||rest.shift():u).filter(Boolean).concat(rest);
  return out.length?out:[''];
}

// Photo-only pages use 3:4 tiles so photos aren't cropped; pages with reels use 9:16.
function gridType(items){
  if(items.every(u=>u&&!isVideo(u)))return 'photos';
  return items.every(isVideo)?'reels':'';
}

function tile(u){
  // Instagram pages can't play inline, so a leftover reel link gets the same card as an empty slot.
  if(!u||/instagram\.com\//.test(u))return '<div class="v">Coming soon</div>';
  if(isVideo(u)){
    // #t makes iOS Safari paint the first frame as the thumbnail.
    const src=u.includes('#')?u:u+'#t=0.001';
    return '<div class="v vid"><video src="'+src+'" playsinline preload="metadata"></video>'+
      '<button type="button" aria-label="Play video"><span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span><span class="soon">'+missing+'</span></button></div>';
  }
  return '<img class="v'+(/#wide$/.test(u)?' wide':'')+'" src="'+u+'" alt="" loading="lazy">';
}

// Video cards: tap anywhere on the card to play or pause.
box.addEventListener('click',e=>{
  const card=e.target.closest('.vid');
  if(!card)return;
  const v=card.querySelector('video');
  if(!v.paused)return v.pause();
  if(v.error)v.load();
  v.play().catch(()=>{}); // failures are handled by the error event below
});

// Media events don't bubble, so listen in the capture phase.
function onMedia(type,fn){
  box.addEventListener(type,e=>{
    const card=e.target.closest('.vid');
    if(card)fn(card,e.target,card.querySelector('button'));
  },true);
}
onMedia('play',(card,v,btn)=>{
  box.querySelectorAll('video').forEach(o=>{if(o!==v)o.pause()});
  card.classList.add('loading');
  btn.setAttribute('aria-label','Pause video');
});
onMedia('waiting',card=>card.classList.add('loading'));
onMedia('playing',card=>{card.classList.remove('loading');card.classList.add('playing')});
onMedia('pause',(card,v,btn)=>{
  card.classList.remove('loading','playing');
  btn.setAttribute('aria-label',card.classList.contains('missing')?missing:'Play video');
});
onMedia('ended',(card,v)=>{v.currentTime=0});
// Square and landscape videos keep their own shape instead of being cropped to 9:16.
onMedia('loadedmetadata',(card,v)=>{
  card.classList.remove('missing');
  if(v.videoWidth>=v.videoHeight){
    card.style.aspectRatio=v.videoWidth+'/'+v.videoHeight;
    card.style.alignSelf='start';
  }
});
onMedia('error',(card,v,btn)=>{
  v.pause();
  card.classList.remove('loading','playing');
  card.classList.add('missing');
  btn.setAttribute('aria-label',missing);
});

// Mobile menu
function setMenu(open){
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
}
menu.addEventListener('click',()=>setMenu(!header.classList.contains('open')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('click',e=>{if(!header.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&header.classList.contains('open')){setMenu(false);menu.focus()}
});

// Open categories without putting #name in the address
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]');
  if(!a)return;
  e.preventDefault();
  current=a.getAttribute('href').slice(1);
  show();
});
show();