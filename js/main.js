const IMG={"drung": "assets/drung.webp", "sonamarg": "assets/sonamarg.webp", "tangmarg": "assets/tangmarg.webp", "hero": "assets/hero.webp", "gulmarg": "assets/gulmarg.webp", "dal": "assets/dal.webp", "snowroad": "assets/snowroad.webp", "meadow": "assets/meadow.webp", "gondola": "assets/gondola.webp", "cabin": "assets/cabin.webp", "tent2": "assets/tent2.webp", "binoc": "assets/binoc.webp", "camera": "assets/camera.webp", "flake": "assets/flake.webp", "hiker": "assets/hiker.webp", "banner": "assets/banner.webp"};
const D=[
["Gulmarg","Gulmarg, Baramulla district","A high-altitude meadow resort town in the Pir Panjal range, known for winter snow and its gondola."],
["Tangmarg","Gulmarg Road","The town at the foot of the climb to Gulmarg and the usual stop on the way up."],
["Drung Waterfall","Near Tangmarg","A waterfall in the forested area near Tangmarg, reached on a short trip from town."],
["Khilanmarg","Above Gulmarg","An alpine meadow above Gulmarg, popular for snow and mountain views."],
["Srinagar &amp; Dal Lake","Srinagar","Kashmir’s summer capital, set around Dal Lake with its houseboats and shikara rides."],
["Pahalgam","Anantnag district","A valley town on the Lidder river, known as a base for mountain scenery."],
["Sonamarg","Ganderbal district","A high valley on the Srinagar–Ladakh road, surrounded by glaciated peaks."]];
const A=[["Snow experiences","Winter days in the snow around Gulmarg."],["Sightseeing","Scenic stops and viewpoints."],["Nature walks","Gentle walks through meadows and forest."],["Photography trips","Time at scenic spots for photographers."],["Family outings","Relaxed plans for groups with children."],["Local day trips","Day journeys from Tangmarg."]];
const mt='<svg viewBox="0 0 300 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 120V70l50-40 40 30 60-50 70 60 40-30 40 40v40z" fill="#eef4fa" opacity=".85"/><path d="M0 120V90l70-30 60 30 70-40 100 50v20z" fill="#0f1c33"/></svg>';
const $=s=>document.querySelector(s);
$('#home').style.backgroundImage="url("+IMG.hero+")";$('#bn').src=IMG.banner;$('#cb').src=IMG.cabin;
const K={0:'gondola',1:'tangmarg',2:'drung',3:'gulmarg',4:'dal',5:'meadow',6:'sonamarg'};
const CR={tangmarg:'Photo: Tristan Yau'};
const AL={drung:'Frozen waterfall with blue ice formations above a green pool',sonamarg:'Horses carrying loads along a trail through a green mountain valley',tangmarg:'Snowy street in Tangmarg with vehicles, shops and people walking',gondola:'Illustration of a red gondola cabin beside a lift tower over snowy mountains',snowroad:'Illustration of a snowy road with a wooden fence and cabins among pines',gulmarg:'Illustration of snow-covered peaks above a pine forest',dal:'Illustration of a shikara boat and houseboats on a lake with mountains behind',meadow:'Illustration of a green meadow and stream below snowy peaks'};
const IC=['flake','binoc','hiker','camera','tent2','cabin'];
$('#dest').innerHTML=D.map((x,i)=>`<article class="card rv"><div class="ph" ${K[i]?'':'role="img" aria-label="Illustrated mountain placeholder"'}>${K[i]?`<img loading="lazy" src="${IMG[K[i]]}" alt="${AL[K[i]]}">`:mt}</div><div class="b"><h3>${x[0]}</h3><p class="area">${x[1]}</p><p>${x[2]}</p>${K[i]&&CR[K[i]]?`<p class="cr">${CR[K[i]]}</p>`:''}</div></article>`).join('');
$('#acts').innerHTML=A.map((x,i)=>`<article class="card act rv"><img src="${IMG[IC[i]]}" alt=""><h3 style="margin:0 0 6px">${x[0]}</h3><p style="margin:0;color:var(--mute);font-size:.92rem">${x[1]}</p><span class="tag">Ask us about availability</span></article>`).join('');
const sel=$('#d');D.forEach(x=>sel.add(new Option(x[0].replace('&amp;','&'))));
const G=['drung','sonamarg','tangmarg','gulmarg','dal','meadow','gondola'];let gi=0;
$('#gal').innerHTML=G.map((k,i)=>`<button data-i="${i}" aria-label="Open image ${i+1} of ${G.length}"><img loading="lazy" src="${IMG[k]}" alt="${AL[k]}"></button>`).join('');
const lb=$('#lb'),lbi=$('#lbi');let last;
function show(i){gi=(i+G.length)%G.length;lbi.src=IMG[G[gi]];lbi.alt=AL[G[gi]];$('#lbc').textContent=AL[G[gi]]+(CR[G[gi]]?' · '+CR[G[gi]]:'')+' ('+(gi+1)+'/'+G.length+')'}
function openLb(i){last=document.activeElement;show(i);lb.classList.add('on');$('#lbx').focus()}
function closeLb(){lb.classList.remove('on');last&&last.focus()}
$('#gal').onclick=e=>{const b=e.target.closest('button');b&&openLb(+b.dataset.i)};
$('#lbx').onclick=closeLb;$('#lbp').onclick=()=>show(gi-1);$('#lbn').onclick=()=>show(gi+1);
lb.onclick=e=>{if(e.target===lb)closeLb()};
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key==='Escape')closeLb();if(e.key==='ArrowLeft')show(gi-1);if(e.key==='ArrowRight')show(gi+1)});
let tx=0;lb.addEventListener('touchstart',e=>tx=e.touches[0].clientX,{passive:true});
lb.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)show(gi+(d<0?1:-1))});
$('#yr').textContent=new Date().getFullYear();
// preloader
const pre=$('#pre'),hide=()=>pre.classList.add('off');
addEventListener('load',()=>setTimeout(hide,700));setTimeout(hide,2500);
// header, back-to-top, active nav
const hd=$('#hd'),topBtn=$('#top');
addEventListener('scroll',()=>{hd.classList.toggle('s',scrollY>40);topBtn.classList.toggle('v',scrollY>600)},{passive:true});
topBtn.onclick=()=>scrollTo({top:0});
// mobile menu
const nav=$('#nav'),bg=$('#burger');
function tog(o){nav.classList.toggle('open',o);bg.setAttribute('aria-expanded',o);bg.textContent=o?'✕':'☰';bg.setAttribute('aria-label',o?'Close menu':'Open menu')}
bg.onclick=()=>tog(!nav.classList.contains('open'));
nav.querySelectorAll('a').forEach(a=>a.onclick=()=>tog(false));
addEventListener('keydown',e=>{if(e.key==='Escape')tog(false)});
// reveal + active link
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
const links=[...nav.querySelectorAll('a[href^="#"]')];
const so=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>so.observe(s));
// copy buttons
document.querySelectorAll('.cp').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.copy);b.textContent='Copied'}catch(e){b.textContent='Copy failed'}setTimeout(()=>b.textContent='Copy',1600)});
// form -> WhatsApp (nothing is sent to any server)
const f=$('#f');
f.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>$('#'+id).value.trim(),set=(k,t)=>{$('#e-'+k).textContent=t;return !t};
  let ok=true;
  ok&=set('n',v('n').length<2?'Please enter your name.':'');
  ok&=set('p',/^[+\d][\d\s-]{6,15}$/.test(v('p'))?'':'Enter a valid phone number.');
  ok&=set('m',v('m')&&!/^\S+@\S+\.\S+$/.test(v('m'))?'Enter a valid email or leave blank.':'');
  ok&=set('t',(+v('t')>=1&&+v('t')<=99)?'':'Enter 1 to 99 travellers.');
  ok&=set('c',$('#c').checked?'':'Please tick to continue.');
  const m=$('#msg');
  if(!ok){m.className='';m.textContent='';const first=f.querySelector('.err:not(:empty)');first&&first.previousElementSibling.focus();return}
  const text=['Hello Kashmir Snowfort Adventures, I would like to plan a trip.',
    'Name: '+v('n'),'Phone: '+v('p'),v('m')&&'Email: '+v('m'),'Destination: '+v('d'),
    v('dt')&&'Travel date: '+v('dt'),'Travellers: '+v('t'),v('q')&&'Details: '+v('q')].filter(Boolean).join('\n');
  const b=$('#go');b.disabled=true;
  m.className='ok';m.textContent='Opening WhatsApp. Press send there to deliver your message.';
  setTimeout(()=>{window.open('https://wa.me/917006337494?text='+encodeURIComponent(text),'_blank','noopener');b.disabled=false},600);
});
// light snow (hero only, off for reduced motion)
(function(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  const c=$('#snow'),x=c.getContext('2d');let w,h,p=[],run=true;
  const rs=()=>{w=c.width=c.offsetWidth;h=c.height=c.offsetHeight};rs();addEventListener('resize',rs);
  const n=innerWidth<600?35:70;
  for(let i=0;i<n;i++)p.push({x:Math.random()*w,y:Math.random()*h,r:Math.random()*2+.6,s:Math.random()*.6+.3,d:Math.random()*Math.PI*2});
  new IntersectionObserver(e=>{run=e[0].isIntersecting;if(run)fr()}).observe(c);
  function fr(){if(!run)return;x.clearRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.8)';
    p.forEach(s=>{s.y+=s.s;s.d+=.01;s.x+=Math.sin(s.d)*.4;if(s.y>h){s.y=-5;s.x=Math.random()*w}x.beginPath();x.arc(s.x,s.y,s.r,0,6.3);x.fill()});
    requestAnimationFrame(fr)}
  fr();
})();

// PWA: offline support (only on https or localhost)
if('serviceWorker' in navigator&&(location.protocol==='https:'||location.hostname==='localhost')){addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
