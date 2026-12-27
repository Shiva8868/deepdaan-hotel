{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const inr=n=>'₹'+n.toLocaleString('en-IN');

/* ---------- Rooms: change names, rates, photos and text here ---------- */
const ROOMS=[
{id:'ganga',name:'Ganga suite',img:'ganga',rate:10500,size:'46 sq m',bed:'King bed',sleeps:3,view:'River',c:'#0b4a4d',text:'The corner suite on the top floor. Two sides face the river, so you hear the evening aarti before you see it. A sheesham bed, a writing desk and a separate sitting room.',more:['lounge','fourposter']},
{id:'shivalik',name:'Shivalik suite',img:'shivalik',rate:8600,size:'42 sq m',bed:'King bed',sleeps:3,view:'Hills',c:'#451540',text:'A pitched timber ceiling and tall doors that open towards the Shivalik hills. The old linen cupboard came with the house and still holds the quilts.',more:['linen','morning']},
{id:'jharokha',name:'Jharokha room',img:'jharokha',rate:6800,size:'34 sq m',bed:'King bed',sleeps:2,view:'River',c:'#1c3557',text:'Named for the carved window seat that looks out over the steps. Dark wooden floors, block-printed throws and a long balcony.',more:['kettle','cushions']},
{id:'haveli',name:'Haveli room',img:'haveli',rate:5400,size:'28 sq m',bed:'King bed',sleeps:2,view:'Lane',c:'#7d1238',text:'Deep red walls, a wide bed and thick curtains. It is the quietest room in the house, and the one to choose if you skip the dawn bath.',more:['linen','kettle']},
{id:'aangan',name:'Aangan room',img:'aangan',rate:4200,size:'24 sq m',bed:'Queen bed',sleeps:2,view:'Courtyard',c:'#6b3d1c',text:'Louvred doors lead straight to the courtyard and its tulsi plant. Ground floor, step-free, and closest to breakfast.',more:['morning','linen']},
{id:'yatri',name:'Yatri twin',img:'yatri',rate:3200,size:'22 sq m',bed:'Two single beds',sleeps:2,view:'Lane',c:'#2f4f45',text:'Two proper beds for friends, siblings or parents on pilgrimage. Hooks for wet clothes, a kettle, and a shelf for the brass pot you will carry home.',more:['kettle','cushions']}];
const HAS=['Attached bath with hot water from 4 am','Air conditioning and room heater','Kettle, tea and filtered water','Cotton bathing towels for the ghat','Free Wi-Fi','Breakfast for everyone in the room'];
const arch=(img,alt,c,x='')=>`<figure class="arch ${x}" data-p style="--sh:${c||'var(--genda)'}"><img src="img/${img}.jpg" alt="${alt}" loading="lazy"></figure>`;
$('#roomlist').innerHTML=ROOMS.map(r=>`<a href="#room-${r.id}">${arch(r.img,r.name,r.c)}<h3>${r.name}</h3><p>${r.bed}, ${r.view.toLowerCase()} side, sleeps ${r.sleeps}</p><p class="rate">${inr(r.rate)} <small>a night</small></p></a>`).join('');
$('#panels').innerHTML=ROOMS.slice(0,4).map(r=>`<article class="panel" style="background:${r.c}"><div class="in-w two">${arch(r.img,r.name,'var(--genda)')}<div><h2>${r.name}</h2><p class="lead">${r.text}</p><p class="rate">${inr(r.rate)} <small>a night</small></p><div class="acts"><a class="btn" href="#room-${r.id}">See the ${r.name}</a></div></div></div></article>`).join('');
const showRoom=id=>{const r=ROOMS.find(x=>x.id===id)||ROOMS[0],i=ROOMS.indexOf(r),n=ROOMS[(i+1)%ROOMS.length];
$('#roomview').innerHTML=`<section class="band top" style="background:${r.c};color:#fff"><div class="in-w two"><div><h1 tabindex="-1">${r.name}</h1><p class="lead">${r.text}</p><p class="rate">${inr(r.rate)} <small>a night, breakfast included, before tax</small></p><div class="acts"><a class="btn" href="#book" data-room="${r.id}">Book the ${r.name}</a><a class="btn line" href="#rooms">All rooms</a></div></div>${arch(r.img,r.name)}</div></section>
<section class="band"><div class="in-w two"><div><h2>What you get</h2><ul class="facts">${[['Size',r.size],['Bed',r.bed],['Sleeps',r.sleeps],['Faces',r.view]].map(f=>`<li>${f[0]}<b>${f[1]}</b></li>`).join('')}</ul><ul class="has">${HAS.map(h=>`<li>${h}</li>`).join('')}</ul></div><div class="duo">${arch(r.more[0],'Detail of the '+r.name,r.c)}${arch(r.more[1],'Another corner of the '+r.name,'var(--genda)')}</div></div></section>
<a class="next" href="#room-${n.id}" style="background:${n.c}"><span>Next room</span><b>${n.name}</b></a>`;return r.name};

/* ---------- Kumbh dates, as announced by the Uttarakhand government ---------- */
const KUMBH=[['2027-01-14','Makar Sankranti'],['2027-02-06','Mauni Amavasya'],['2027-02-11','Basant Panchami'],['2027-02-20','Magh Purnima'],['2027-03-06','Maha Shivratri',1],['2027-03-08','Phalgun Amavasya',1],['2027-04-14','Mesh Sankranti',1],['2027-04-20','Chaitra Purnima, last day']];
const day=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d)},iso=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
const today=day(iso(new Date())),nextK=KUMBH.find(k=>day(k[0])>=today);
$('#dates').innerHTML=KUMBH.map(k=>{const d=day(k[0]);return`<li class="${k[2]?'amrit':''} rv"><b>${d.getDate()}</b><span>${d.toLocaleDateString('en-IN',{weekday:'long'})}, ${d.toLocaleDateString('en-IN',{month:'long'})}</span><strong>${k[1]}</strong>${k[2]?'<em>Amrit snan</em>':''}${k===nextK?'<em class="nx">Next bathing day</em>':''}</li>`}).join('');

/* ---------- Lamps on the evening river ---------- */
const water=$('#water');
const drift=()=>{const s=document.createElement('div');s.className='glow';s.style.cssText=`left:${46+Math.random()*30}%;top:84%;--w:${150+Math.random()*50}px;--t:13s;--dx:${Math.random()*220-60}px`;s.onanimationend=()=>s.remove();water.append(s)};
let floated=0;$('#float').onclick=()=>{drift();floated++;$('#said').textContent=floated===1?'Your lamp is on the water.':`${floated} lamps on the water.`};

/* ---------- Trails: one brass line through every stop ---------- */
const NS='http://www.w3.org/2000/svg';
const trails=$$('.trail').map(t=>{const s=document.createElementNS(NS,'svg');s.setAttribute('aria-hidden','true');s.innerHTML=`<defs><radialGradient id="lg"><stop stop-color="#fff8dc"/><stop offset=".1" stop-color="#ffdc8a"/><stop offset=".25" stop-color="#ffab3d" stop-opacity=".55"/><stop offset="1" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs><path class="a" fill="none" stroke="#dcaa48" stroke-width="1.5" opacity=".4"/><path class="d" fill="none" stroke="#dcaa48" stroke-width="3" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/><circle class="lamp" r="38" fill="url(#lg)"/>`;t.prepend(s);return{t,s,a:$('.a',s),d:$('.d',s),lamp:$('.lamp',s),li:$$('li',t)}});
const layTrail=o=>{const W=o.t.clientWidth,H=o.t.clientHeight;if(!W)return;const m=W<640,pts=[[m?14:W/2,-30]];o.li.forEach((l,i)=>pts.push([m?(i%2?20:8):W*(i%2?.525:.475),l.offsetTop+(m?44:l.offsetHeight/2)]));pts.push([m?14:W/2,H+20]);let d=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[x,y]=pts[i],c=(y-b)/2;d+=`C${a},${b+c} ${x},${y-c} ${x},${y}`}$$('path',o.s).forEach(p=>p.setAttribute('d',d));o.L=o.a.getTotalLength();o.H=H};

/* ---------- Scroll ---------- */
const hero=$('#hero'),win=$('#win'),pic=$('img',win),t2=$('.t2',hero);
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),ease=t=>t*t*(3-2*t),mid=(a,b,t)=>a+(b-a)*t;
/* The carved window grows until the river fills the screen */
const openWindow=t=>{const W=hero.clientWidth,H=win.parentNode.clientHeight,m=W<680,gut=Math.max(W*.05,18,(W-1240)/2),k=ease(cl(t/.72));
const h0=m?H*.48:H*.76,w0=m?W-2*gut:Math.min(W*.42,h0*.82),x0=m?gut:W-gut-w0,y0=m?H-h0:(H+58-h0)/2;
const w=mid(w0,W*2.3,k),h=mid(h0,H*3.1,k),x=mid(x0,-W*.65,k),y=mid(y0,-H*1.15,k),z=mid(m?1.12:1.1,1,k),fx=.45,fy=m?.6:.56;
const ox=mid(x0+w0/2-W*fx,0,k),oy=mid(y0+h0/2-H*fy,0,k);
win.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px;right:auto`;
pic.style.cssText=`width:${W}px;height:${H}px;left:${ox-x}px;top:${oy-y}px;transform-origin:${fx*100}% ${fy*100}%;transform:scale(${z})`;
t2.classList.toggle('on',t>.66)};
const tick=()=>{const vh=innerHeight,y=scrollY,max=document.documentElement.scrollHeight-vh;document.documentElement.style.setProperty('--sc',max>0?cl(y/max):0);
if(hero.offsetHeight){const r=hero.getBoundingClientRect();if(r.bottom>0)openWindow(calm?0:cl(-r.top/Math.max(1,r.height-vh)))}
$$('main:not([hidden]) .arch:not(.on),main:not([hidden]) .rv:not(.on)').forEach(e=>{if(e.getBoundingClientRect().top<vh*.88||y>=max-4)e.classList.add('on')});
if(!calm)$$('main:not([hidden]) [data-p]').forEach(e=>{const r=e.getBoundingClientRect();if(r.bottom>-50&&r.top<vh+50)e.style.setProperty('--p',cl((vh-r.top)/(vh+r.height)).toFixed(3))});
for(const o of trails){if(!o.t.offsetHeight||!o.L)continue;const r=o.t.getBoundingClientRect();if(r.bottom<-200||r.top>vh+200)continue;const Y=calm?o.H:cl(vh*.56-r.top,0,o.H);let a=0,b=o.L;for(let i=0;i<14;i++){const m=(a+b)/2;o.a.getPointAtLength(m).y<Y?a=m:b=m}const p=o.a.getPointAtLength(a);o.lamp.setAttribute('transform',`translate(${p.x} ${p.y})`);o.d.setAttribute('stroke-dashoffset',1-a/o.L)}};
let q=0;const ask=()=>{if(!q)q=requestAnimationFrame(()=>{q=0;tick()})};
addEventListener('scroll',ask,{passive:true});
const watch=()=>{trails.forEach(layTrail);tick()};
const ro=new ResizeObserver(()=>{trails.forEach(layTrail);ask()});ro.observe(document.body);

/* ---------- Pages ---------- */
const mains=$$('main'),doors=$('.doors');
const TITLES={home:'Deepdaan Haveli, Haridwar',rooms:'Rooms',dining:'Dining',haridwar:'Around Haridwar',kumbh:'Kumbh 2027',book:'Book a stay'};
let cur='';
const put=(h,first)=>{let id=h||'home',name;if(id.startsWith('room-')){name=showRoom(id.slice(5));id='room'}if(!mains.some(m=>m.dataset.page===id))id='home';mains.forEach(m=>m.hidden=m.dataset.page!==id);document.title=id==='home'?TITLES.home:(name||TITLES[id])+' | Deepdaan Haveli';
$$('nav a').forEach(a=>{const on=a.hash==='#'+(id==='room'?'rooms':id);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});$('nav').classList.remove('open');$('#menu').setAttribute('aria-expanded','false');if(!first){scrollTo(0,0);$('main:not([hidden]) h1')?.focus({preventScroll:true})}watch()};
const go=()=>{const h=location.hash.slice(1);if(h===cur)return;cur=h;if(calm)return put(h);doors.classList.add('go');requestAnimationFrame(()=>requestAnimationFrame(()=>doors.classList.add('shut')));setTimeout(()=>{put(cur);doors.classList.remove('shut');setTimeout(()=>doors.classList.remove('go'),400)},420)};
addEventListener('hashchange',go);
document.addEventListener('click',e=>{const a=e.target.closest('[data-room]');if(a){$('#f-room').value=a.dataset.room;quote()}if(e.target.closest('a[href^="#"]')?.hash===location.hash)scrollTo({top:0,behavior:calm?'auto':'smooth'})});
$('#menu').onclick=()=>{const o=$('nav').classList.toggle('open');$('#menu').setAttribute('aria-expanded',o)};

/* ---------- Booking ---------- */
const F={in:$('#f-in'),out:$('#f-out'),room:$('#f-room'),g:$('#f-guests'),n:$('#f-name'),ph:$('#f-phone')};
F.room.innerHTML=ROOMS.map(r=>`<option value="${r.id}">${r.name}, ${inr(r.rate)}</option>`).join('');
const plus=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()+n),nice=s=>day(s).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
F.in.min=iso(today);F.in.value=iso(plus(today,7));F.out.value=iso(plus(today,9));
const quote=()=>{const r=ROOMS.find(x=>x.id===F.room.value),n=F.in.value&&F.out.value?Math.round((day(F.out.value)-day(F.in.value))/864e5):0,g=+F.g.value;F.out.min=F.in.value?iso(plus(day(F.in.value),1)):'';const bad=n<1?'Choose a check-out date after your check-in date.':F.in.value<iso(today)?'Choose a check-in date from today onwards.':g>r.sleeps?`The ${r.name} sleeps ${r.sleeps}. Choose fewer guests or a larger room.`:'';$('#total').textContent=bad?'':inr(n*r.rate);$('#sum').textContent=bad||`${r.name}, ${n} night${n>1?'s':''} at ${inr(r.rate)}, before tax`;$('#qimg').src=`img/${r.img}.jpg`;$('#qimg').alt=r.name;return bad?null:{r,n,g}};
$('#form').addEventListener('input',()=>{quote();$('#done').hidden=true});
$('#form').addEventListener('submit',e=>{e.preventDefault();const k=quote();if(!k)return;$('#msg').textContent=`Namaste, I would like to book the ${k.r.name} at Deepdaan Haveli from ${nice(F.in.value)} to ${nice(F.out.value)} (${k.n} night${k.n>1?'s':''}) for ${k.g} guest${k.g>1?'s':''}. Name: ${F.n.value.trim()}. Phone: ${F.ph.value.trim()}.`;$('#done').hidden=false;$('#copy').textContent='Copy message';$('#done').scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'})});
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('#msg').textContent);$('#copy').textContent='Copied'}catch{const s=getSelection(),r=document.createRange();r.selectNodeContents($('#msg'));s.removeAllRanges();s.addRange(r);$('#copy').textContent='Text selected, press copy'}};

quote();cur=location.hash.slice(1);put(cur,true);document.fonts?.ready.then(()=>{trails.forEach(layTrail);tick()});
}
