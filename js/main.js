/* Hidden Places: pages, theme toggle, weather outlook, slideshow and routing. */
/* ---------------- helpers ---------------- */
// full address of the site folder: icon masks are set through a CSS variable, which the browser would otherwise resolve from the css/ folder
const BASE=new URL('.',document.baseURI).href;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement, app=$('#app');
const P=(x,y,w,h)=>`left:calc(${x}*var(--u));top:calc(${y}*var(--u));`+(w!=null?`width:calc(${w}*var(--u));`:'')+(h!=null?`height:calc(${h}*var(--u));`:'');
const S=(n,x,y,w,cls='')=>`<span class="a ${cls}" style="${P(x,y,w)}"><img class="l" src="assets/svg/light/${n}.svg" alt=""><img class="d" src="assets/svg/dark/${n}.svg" alt="" loading="lazy"></span>`;
const M=(n,x,y,w,h,cls='',st='')=>`<span class="mask ${cls}" style="${P(x,y,w,h)}--m:url(${BASE}assets/svg/light/${n}.svg);${st}"></span>`;
// text: left-anchored or centred on cx
const T=(txt,x,y,fs,cls='',st='')=>`<p class="a t ${cls}" style="${P(x,y)}--fs:${fs};${st}">${txt}</p>`;
const TC=(txt,cx,y,fs,w,cls='',st='')=>`<p class="a t c ${cls}" style="${P(cx-w/2,y,w)}--fs:${fs};${st}">${txt}</p>`;
const C=(x,y,cw,ch,inner,cls='',st='')=>`<div class="cmp ${cls}" style="--x:${x};--y:${y};--cw:${cw};--ch:${ch};${st}">${inner}</div>`;
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const mapsLink=(q)=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);

/* ---------------- weather (sample data) ---------------- */
const DAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const now=new Date(), TODAY=(now.getDay()+6)%7, NOWH=now.getHours();
const hlabel=h=>h===0?'12am':h===12?'12pm':h>12?(h-12)+'pm':h+'am';
const COMPASS=['North','North East','East','South East','South','South West','West','North West'];
function buildWeek(pl){
  return DAYS.map((name,i)=>{
    const [lo,hi,rain,hum,cloud,wind,dir]=pl.week[(i-TODAY+7)%7];
    const hours=[...Array(24)].map((_,h)=>{
      const k=Math.max(0,Math.sin(Math.PI*(h-5)/14));
      const t=Math.round(lo+(hi-lo)*(h>=5&&h<=19?k:0)-(h<5||h>21?1:0));
      const r=Math.max(0,Math.min(100,Math.round(rain+14*Math.sin(h*1.3+i*2+pl.id.length))));
      const c=Math.max(0,Math.min(100,Math.round(cloud+12*Math.sin(h*.9+i))));
      const icon=(t<=1&&r>=35)?'ic_snow':r>=75?'ic_rain3':r>=58?'ic_rain2':r>=40?'ic_rain1':c>=60?'ic_cloud':'ic_part';
      return {h,t,r,c,icon};
    });
    const score=rain*.8+cloud*.25+wind*2.2+Math.abs(hi-15)*2;
    return {name,i,lo,hi,rain,hum,cloud,wind,dir,hours,score};
  });
}
PLACES.forEach(p=>{p.days=buildWeek(p); p.best=p.days.reduce((a,b)=>b.score<a.score?b:a).i;});
function moonPhase(dayIndex){const d=new Date(now); d.setDate(d.getDate()+(dayIndex-TODAY)); d.setHours(22,0,0,0);
  const x=(d-Date.UTC(2000,0,6,18,14))/864e5/29.530588853; return x-Math.floor(x);}
const moonName=p=>p<.03||p>.97?'New Moon':p<.22?'Waxing Crescent':p<.28?'First Quarter':p<.47?'Waxing Gibbous':p<.53?'Full Moon':p<.72?'Waning Gibbous':p<.78?'Last Quarter':'Waning Crescent';
const humName=h=>h>=85?'Very High':h>=70?'High':h>=50?'Moderate':'Low';
const cloudName=c=>c>=70?'Cloudy':c>=40?'Partly Cloudy':c>=15?'Mostly Clear':'Clear';
function moonSVG(p){ // filled = dark side, ring outline, in the style of the Figma moon
  const r=40,k=Math.cos(2*Math.PI*p),rx=Math.abs(k)*r,wax=p<.5;
  const lit=wax?`M0 ${-r}A${r} ${r} 0 0 1 0 ${r}A${rx} ${r} 0 0 ${k>0?0:1} 0 ${-r}Z`:`M0 ${-r}A${r} ${r} 0 0 0 0 ${r}A${rx} ${r} 0 0 ${k>0?1:0} 0 ${-r}Z`;
  return `<svg viewBox="-47 -47 94 94" width="100%" height="100%"><circle r="${r}" fill="currentColor"/><path d="${lit}" fill="var(--card)" stroke="currentColor" stroke-width="5" stroke-linejoin="round"/><circle r="${r}" fill="none" stroke="currentColor" stroke-width="5"/></svg>`;
}

/* ---------------- shared chrome ---------------- */
function navHTML(cur){
  return C(0,0,700,150,
    `<a href="#" aria-label="Home" class="a" style="${P(58,35,107)}" ${cur==='home'?'aria-current="page"':''}><span class="th"><img class="l" src="assets/svg/light/home_icon.svg" alt=""><img class="d" src="assets/svg/dark/home_icon.svg" alt="" loading="lazy"></span></a>
     <a href="#resources" class="a" style="${P(212,39,219)}" ${cur==='resources'?'aria-current="page"':''}><span class="th"><img class="l" src="assets/svg/light/nav_res.svg" alt=""><img class="d" src="assets/svg/dark/nav_res.svg" alt="" loading="lazy"></span>${T('Resources',31,35,32,'cs')}</a>
     <a href="#about" class="a" style="${P(477,39,219)}" ${cur==='about'?'aria-current="page"':''}><span class="th"><img class="l" src="assets/svg/light/nav_about.svg" alt=""><img class="d" src="assets/svg/dark/nav_about.svg" alt="" loading="lazy"></span>${TC('About',103.7,34,32,140,'cs')}</a>`,'nav')
   +`<button class="themebtn" id="themeBtn" aria-label="Switch to night mode" aria-pressed="false">
      <span class="orb sun"><img src="assets/img/sun_full.webp" alt=""></span>
      <span class="orb moon"><img src="assets/img/moon.webp" alt=""></span></button>`;
}
function skyLayers(kind){
  const top=kind==='sub'?170:177;
  return `<div class="sky l" style="top:calc(${top}*var(--u));bottom:0;background-image:url(assets/svg/light/clouds_sub.svg);background-size:calc(1920*var(--u)) auto"></div>
          <div class="sky d" style="top:calc(${top}*var(--u));bottom:0;background-image:url(assets/svg/dark/clouds_sub.svg);background-size:calc(1920*var(--u)) auto"></div>
          <div class="sky d" style="top:0;bottom:${kind==='sub'?'calc(620*var(--u))':'0'};background-image:url(assets/svg/dark/stars.svg);background-size:calc(1920*var(--u)) auto;${kind==='sub'?'-webkit-mask-image:linear-gradient(to bottom,#000 calc(100% - 260*var(--u)),transparent);mask-image:linear-gradient(to bottom,#000 calc(100% - 260*var(--u)),transparent)':''}"></div>`;
}
function topBtn(y){
  return C(827.5,y,265,144,`<button class="totopbtn" onclick="window.scrollTo({top:0,behavior:'smooth'})" aria-label="Back to the top of the page">
      ${S('camp_chip',0,0,265)}${S('tri',38,57,14,'up')}${TC('back to top',160,50,32,190,'cs')}</button>`,'totop','--pad:calc(var(--vw)*.4)');
}
function shell(kind,cur,sh,inner,topY){
  return `<div class="bg bg-l"></div><div class="bg bg-d"></div>${skyLayers(kind)}
    <main class="stage ${kind}" style="--sh:${sh}">${navHTML(cur)}${inner}${topY?topBtn(topY):''}</main>`;
}

/* ---------------- HOME ---------------- */
function photoInner(pl,i,nfs){
  const m=pl.media[i]; if(!m) return `<div class="nophoto" style="--nfs:${nfs}"><span>photo coming soon</span></div>`;
  const src=typeof m==='string'?m:m.poster;
  return `<img src="${src}" alt="${esc(pl.name)}" style="object-position:center">`;
}
function slideHTML(pl,m,i){
  if(typeof m==='string') return `<figure class="slide"><img src="${m}" alt="${esc(pl.name)}, photo ${i+1}" loading="${i?'lazy':'eager'}"></figure>`;
  return `<figure class="slide"><video src="${m.video}" poster="${m.poster}" muted loop playsinline preload="none" aria-label="${esc(pl.name)}, video"></video></figure>`;
}
function homeBlock(pl,i){
  const y=i*720, d=pl.days[TODAY], hh=d.hours[Math.min(23,NOWH)];
  const card=C(270,297+y,737,570,
    `<a class="card" href="#${pl.id}" aria-label="${esc(pl.name)}: open page">
      <div class="lift">
       <div class="a rot" style="${P(0.6,6,554)}"><span class="th"><img class="l" src="assets/svg/light/title_home.svg" alt=""><img class="d" src="assets/svg/dark/title_home.svg" alt="" loading="lazy"></span>
         ${TC(esc(pl.name),270,45,50,540,'cs')}</div>
       <div class="frame homeframe" style="${P(-0.6,130.7,736,429)}">${photoInner(pl,0,40)}</div>
      </div></a>`,'homeblock');
  const bunch=C(1031,439+y,613,360,
    `<div class="a bunchwrap bw-w" style="${P(0,0)}">
      ${S('bunch',0.35,6.7,353)}
      ${S('thermo_sm',56,51.6,26)}${TC(hh.t+'°C',124.5,48.9,40,140,'cs')}
      ${S('drop_sm',143.7,164.5,26)}${TC(d.hum+'%',220,155.3,40,120,'cs')}${S('tri',314,167,14)}
      ${S('cloud_sm',72,267.5,76)}${TC(d.cloud+'%',192.1,261.7,40,120,'cs')}
     </div>
     <div class="a bunchwrap bw-c" style="${P(0,0)}">
      ${S('camp_chip',348.2,0,265)}
      ${S('tent',367,55,56)}${TC('Camps',493.5,46.4,40,150,'cs')}${S('tri',580,62,14)}
     </div>
     <a class="hit hw" href="#${pl.id}-weather" style="${P(40,30,200,90)}" aria-label="${esc(pl.name)} temperature ${hh.t} degrees: see weather"></a>
     <a class="hit hw" href="#${pl.id}-weather" style="${P(130,140,210,90)}" aria-label="Humidity ${d.hum} percent: see weather"></a>
     <a class="hit hw" href="#${pl.id}-weather" style="${P(55,245,200,90)}" aria-label="Cloud cover ${d.cloud} percent: see weather"></a>
     <a class="hit hc" href="#${pl.id}-camping" style="${P(360,20,240,105)}" aria-label="${esc(pl.name)} camps"></a>`,'bunch homeblock','--mt:0px');
  return card+bunch;
}
function renderHome(){
  return shell('home','home',297+720*2+780,PLACES.map(homeBlock).join(''),297+720*2+600);
}

/* ---------------- ABOUT / RESOURCES ---------------- */
function renderAbout(){
  const inner=C(817,188,287,157,`${S('about_title',0,0,287)}${TC('About',143,47,45,240,'cs')}`,'','--pad:calc(var(--vw)*.45)')
   +C(450,381,1000,546,`${S('about_cloud',0,0,1000)}<p class="a t c ph wrap" style="${P(194,89,607)}--fs:40">${esc(ABOUT_TEXT)}</p>`);
  return shell('home','about',1200,inner);
}
function renderResources(){
  const links=RESOURCES.map(([t,u],i)=>`<a class="a t c ph" style="${P(15,100+i*48,580)}--fs:30" href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join('');
  const inner=C(817,160,287,157,`${S('res_title',0,0,287)}${TC('Resources',143,42,45,260,'cs')}`,'','--pad:calc(var(--vw)*.45)')
   +C(335,407,614,337,`${S('res_cloud1',0,0,614)}<p class="a t c ph wrap" style="${P(81,103,456)}--fs:30">Here are some useful websites I found along the way to help with finding the best locations and days to pick and go outside!</p>`)
   +C(1007,407,614,337,`${S('res_cloud2',0,0,614)}<div class="res">${links}</div>`);
  return shell('home','resources',1080,inner);
}

/* ---------------- PLACE PAGE ---------------- */
function renderPlace(pl){
  const nCamps=Math.max(1,pl.camps.length);
  const H=7903-(3-nCamps)*471;
  const title=C(514.8,262.5,847,262,`<div class="a rot" style="${P(0,0,847)}">${S('title_big',0,0,847)}${TC(esc(pl.name),440,90,75,800,'cs')}</div>`,'','--pad:20px');
  const many=pl.media.length>1;
  const photo=C(107,476.3,1679,960,
    `<div class="frame bigframe gallery" style="${P(0,0,1679,960)}">
       <div class="slides" id="slides" tabindex="0" aria-label="${esc(pl.name)} photos and videos">${pl.media.length?pl.media.map((m,i)=>slideHTML(pl,m,i)).join(''):photoInner(pl,0,70)}</div>
       ${many?`<div class="dots" aria-hidden="true">${pl.media.map(()=>'<i></i>').join('')}</div>`:''}
     </div>
     ${many?`<button class="round navarrow flip" style="${P(44,412,144)}" id="galPrev" aria-label="Previous photo or video"><span class="th"><img class="l" src="assets/svg/light/arrow_big.svg" alt=""><img class="d" src="assets/svg/dark/arrow_big.svg" alt="" loading="lazy"></span></button>`:''}
     ${many?`<button class="round navarrow" style="${P(1491,412,144)}" id="galNext" aria-label="Next photo or video"><span class="th"><img class="l" src="assets/svg/light/arrow_big.svg" alt=""><img class="d" src="assets/svg/dark/arrow_big.svg" alt="" loading="lazy"></span></button>`:''}`,'','--pad:16px');
  const dirUrl='https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(pl.maps||pl.name);
  const directions=C(1440,1450,300,163,`<a class="dirbtn" href="${dirUrl}" target="_blank" rel="noopener" aria-label="Get directions to ${esc(pl.name)} in Google Maps">
      <span class="a" style="${P(0,0,300)}"><span class="th"><img class="l" src="assets/svg/light/camp_chip.svg" alt=""><img class="d" src="assets/svg/dark/camp_chip.svg" alt="" loading="lazy"></span></span>
      ${M('pin',52,57,28,40)}${T('Directions',94,52,36,'cs')}</a>`,'dircmp','--pad:calc(var(--vw)*.3)');
  const wTitle=C(750.5,1570,373,181,`${S('weather_cloud',0,0,373)}${T('Weather',47.5,40,65,'cs rot','--sw:2')}`,'','--pad:calc(var(--vw)*.4)',);
  const temp=C(385,1760,573,329,
    `${S('temp_cloud',0,0,573)}
     ${M('thermo_big',65.9,97.6,39.4,81.7)}
     <p class="a t c cs" id="tTemp" style="${P(120,78.6,134)}--fs:85"></p>
     <p class="a t ph" id="tFeels" style="${P(116,171.6)}--fs:40"></p>
     <p class="a t ph" id="tRain" style="${P(116,222.7)}--fs:40"></p>
     <span class="mask" id="tIcon" style="${P(428.2,97.2,79.5,88.8)}"></span>`,'','--pad:28px');
  const outlook=`<div class="hs">`+C(397,2150,1125,567,
    `${S('dates_bar',26.5,0,1071,'datesbar')}
     <span class="pill daypill" id="dayPill"></span>
     <div role="tablist" aria-label="Day">${DAYS.map((d,i)=>`<button class="day" role="tab" data-i="${i}" style="left:calc(${[108.9,258.4,409.9,562.4,713.9,863.9,1015.4][i]}*var(--u))">${d}${i===pl.best?'<span class="best" title="Best day to go">★</span>':''}</button>`).join('')}</div>
     <div class="panel" style="${P(0,31,1125,536)}"></div>
     <span class="pill nowpill" id="nowPill"></span>
     <div class="chart" id="chart"></div>
     <div id="hours"></div>
     <button class="round navarrow flip" id="hPrev" style="${P(23.3,271.7,94)}" aria-label="Earlier hours"><span class="th"><img class="l" src="assets/svg/light/out_arrow.svg" alt=""><img class="d" src="assets/svg/dark/out_arrow.svg" alt="" loading="lazy"></span></button>
     <button class="round navarrow" id="hNext" style="${P(1006.8,271.7,94)}" aria-label="Later hours"><span class="th"><img class="l" src="assets/svg/light/out_arrow.svg" alt=""><img class="d" src="assets/svg/dark/out_arrow.svg" alt="" loading="lazy"></span></button>`,'outlook')+`</div>`;
  const card=(x,y,inner)=>C(x,y,547,266,`<div class="statcard"></div>${inner}`,'stat');
  const stats=card(397,2799,
      `${S('st_drop_a',33.3,22.9,24)}${S('st_drop_b',26,19.5,35)}${TC('Humidity',118.3,15.8,32,160,'ph')}
       <span class="a" id="gauge" style="${P(150,62,247,140)}"></span>
       <p class="a t c ph" id="sHum" style="${P(203.8,128,140)}--fs:32;line-height:.95"></p>`)
    +card(975,2799,
      `${S('st_cloud_sm',26,15,64)}${TC('Cloud Coverage',182.4,14.6,32,220,'ph')}
       ${S('st_clouds',146,70,271)}
       <p class="a t c ph" id="sCloud" style="${P(130,190,300)}--fs:40"></p>`)
    +card(397,3115,
      `<span class="a" style="${P(20,13,48,36)}" aria-hidden="true"><svg viewBox="0 0 48 36" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h27a6 6 0 1 0-6-6"/><path d="M3 20h36a6 6 0 1 1-6 6"/><path d="M3 28h16"/></svg></span>${TC('Wind',99.9,8.9,32,120,'ph')}
       ${S('st_compass',229,88.5,89)}
       ${TC('N',273.8,50.2,30,40,'ph')}${TC('W',205.4,121,30,40,'ph')}${TC('E',340.3,121,30,40,'ph')}${TC('S',273.8,189.9,30,40,'ph')}
       <span class="a needle" id="needle" style="${P(251,108,45)}"><span class="th"><img class="l" src="assets/svg/light/st_needle.svg" alt=""><img class="d" src="assets/svg/dark/st_needle.svg" alt="" loading="lazy"></span></span>
       ${S('st_dot',270.3,127.3,7)}
       <span class="a needle" id="needleSm" style="${P(32,224,23)}"><span class="th"><img class="l" src="assets/svg/light/st_arrow_sm.svg" alt=""><img class="d" src="assets/svg/dark/st_arrow_sm.svg" alt="" loading="lazy"></span></span>
       <p class="a t ph" id="sWind" style="${P(62,220)}--fs:22"></p>`)
    +card(975,3115,
      `${S('st_moon_sm',30.6,14,50)}${TC('Moon Phase',160.9,15.8,32,180,'ph')}
       <span class="a" id="moonIc" style="${P(234,85.9,94,94)}"></span>
       <p class="a t c ph" id="sMoon" style="${P(100,173.5,360)}--fs:40"></p>`);
  const cTitle=C(810,3574,372,181,`${S('camping_cloud',0,0,372)}${T('Camping',47.6,40,65,'cs rot','--sw:2')}`,'','--pad:calc(var(--vw)*.4)');
  const note=C(477.8,3836,964.4,298.5,`<div class="notebox"></div>
     ${TC(esc(pl.note[0]),482,30,52,960,'ph red')}${TC(esc(pl.note[1]),482,114,52,960,'ph')}${TC(esc(pl.note[2]),482,198,52,960,'ph')}`,'','--pad:20px');
  let camps='';
  if(pl.camps.length){
    camps=pl.camps.map((c,i)=>{const link=c.link||mapsLink(c.name+' '+pl.area+' shelter');
      const ph=c.photos||[], multi=ph.length>1;
      const pic=ph.length?`<img id="cp${i}" src="${ph[0]}" alt="${esc(c.name)}" data-i="0">`
        :`<div class="nophoto campph"><span class="mask tentph" style="--m:url(${BASE}assets/svg/light/tent.svg)"></span><span>photo coming soon</span></div>`;
      const arrowInner=`<span class="th"><img class="l" src="assets/svg/light/camp_arrow.svg" alt=""><img class="d" src="assets/svg/dark/camp_arrow.svg" alt="" loading="lazy"></span>`;
      return C(396,4218.5+i*471,1077,430,
      `<div class="a grpA" style="${P(0,0)}">
         <a class="frame" href="${link}" target="_blank" rel="noopener" style="${P(0,18.7,532.6,409.4)}" aria-label="${esc(c.name)}: open the booking page">${pic}</a>
         ${multi?`<button class="round campnext" data-i="${i}" style="${P(438.4,195.9,63)}" aria-label="Next photo of ${esc(c.name)}">${arrowInner}</button>`
                :`<a class="round" href="${link}" target="_blank" rel="noopener" style="${P(438.4,195.9,63)}" aria-label="Open ${esc(c.name)}">${arrowInner}</a>`}
         ${multi?`<span class="campdots" style="${P(0,370,532.6)}">${ph.map((_,k)=>`<i class="${k?'':'on'}"></i>`).join('')}</span>`:''}
       </div>
       <div class="a grpB" style="${P(582.3,0)}">
         ${S('camp_bubble',2.6,103.6,497)}
         <div class="a rot" style="${P(0,0,333)}">${S('camp_title',0,0,333)}${TC(esc(c.name),163.6,58.4,c.fs,300,'cs')}</div>
         ${T('Note',94.3,158.3,40,'ph red')}
         <p class="a t ph wrap" style="${P(94.3,209.5,353)}--fs:26">${esc(c.text)}${c.busy?`<span class="red">${esc(c.busy)}</span>`:''}</p>
         <a class="a learn" href="${link}" target="_blank" rel="noopener" style="${P(115,322.7,180,48)}">${S('camp_arrow_sm',0,0,43)}${T('learn more',53,0.5,26,'ph')}</a>
       </div>`,'camp');}).join('');
  }
  const sceneryH=3011;
  const scenery=`<div class="scenery" style="height:calc(${sceneryH}*var(--u))">
      <img class="grass" src="assets/img/grass.webp" alt="" style="left:calc(-1265*var(--u));bottom:calc(-37*var(--u));width:calc(4096*var(--u))">
      <img class="cat" id="cat" src="assets/img/cat.webp" alt="A cat peeking out" style="left:0;bottom:calc(446*var(--u));width:calc(328*var(--u))">
      <img class="tree" src="assets/img/tree69_hd.webp" alt="" style="left:0;top:0;width:calc(1018*var(--u))">
      <img class="tree" src="assets/img/tree68_hd.webp" alt="" style="right:0;top:calc(141*var(--u));width:calc(362*var(--u))">
      <img class="tree" src="assets/img/tree71_hd.webp" alt="" style="left:calc(1367*var(--u));top:calc(1404*var(--u));width:calc(553*var(--u))">
    </div>`;
  return shell('sub',pl.id,H,
    scenery+title+photo+directions+`<div id="${pl.id}-weather" class="anchor"></div>`+wTitle+temp+outlook+stats+`<div id="${pl.id}-camping" class="anchor"></div>`+cTitle+note+camps,H-800);
}

/* ---------- place page interactivity ---------- */
let cur=null;
function setupPlace(pl){
  cur={pl,day:TODAY,start:Math.max(0,Math.min(12,NOWH-5)),hour:Math.min(23,NOWH)};
  $$('.day').forEach(b=>b.onclick=()=>{const i=+b.dataset.i; cur.day=i; if(i===TODAY){cur.start=Math.max(0,Math.min(12,NOWH-5));cur.hour=NOWH}else{cur.start=6;cur.hour=12} drawPlace();});
  $('#hPrev').onclick=()=>{cur.start=Math.max(0,cur.start-3);drawPlace(true)};
  $('#hNext').onclick=()=>{cur.start=Math.min(12,cur.start+3);drawPlace(true)};
  setupGallery();
  $$('.campnext').forEach(b=>b.onclick=()=>{const c=pl.camps[+b.dataset.i], img=$('#cp'+b.dataset.i); let k=(+img.dataset.i+1)%c.photos.length;
    img.style.opacity=0; setTimeout(()=>{img.src=c.photos[k]; img.dataset.i=k; img.style.opacity=1},180);
    $$('i',b.parentElement.querySelector('.campdots')).forEach((d,j)=>d.classList.toggle('on',j===k));});
  const cat=$('#cat'); if(cat) cat.onclick=()=>window.open('https://www.youtube.com/watch?v=dQw4w9WgXcQ','_blank','noopener');
  drawPlace();
}
const colX=i=>69.8+i*89.6;
function drawPlace(){
  const {pl,day,start}=cur, d=pl.days[day];
  if(cur.hour<start||cur.hour>start+11) cur.hour=Math.max(start,Math.min(start+11,cur.hour));
  const hrs=d.hours.slice(start,start+12);
  $$('.day').forEach((b,i)=>b.setAttribute('aria-selected',i===day));
  $('#dayPill').style.left=`calc(${[108.9,258.4,409.9,562.4,713.9,863.9,1015.4][day]-76}*var(--u))`;
  const ts=hrs.map(h=>h.t), mn=Math.min(...ts), mx=Math.max(...ts), rg=Math.max(1,mx-mn);
  const ty=t=>386-(t-mn)/rg*75;        // label top inside the outlook, from the Figma spacing
  const nowIdx=day===TODAY?NOWH-start:-1;
  $('#hours').innerHTML=hrs.map((h,i)=>{
    const lab=(day===TODAY&&h.h===NOWH)?'Now':hlabel(h.h);
    return `<button class="hr" data-h="${h.h}" aria-pressed="${h.h===cur.hour}" style="left:calc(${colX(i)}*var(--u))" aria-label="${lab}, ${h.t} degrees, ${h.r}% chance of rain">
      <span class="tm">${lab}</span>${M(h.icon,30,82,30,33,'ic')}
      <span class="dg" style="top:calc(${ty(h.t)-79}*var(--u))">${h.t}°C</span></button>`}).join('');
  $$('.hr').forEach(b=>b.onclick=()=>{cur.hour=+b.dataset.h; drawPlace(true)});
  $('#nowPill').style.left=`calc(${colX(cur.hour-start)-45.7}*var(--u))`;
  // line chart: dashed before "now", solid after
  const pts=hrs.map((h,i)=>[colX(i),ty(h.t)+55-62]);
  const ext=(a,b,x)=>[x,a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])];
  const full=[ext(pts[0],pts[1],0),...pts,ext(pts[10],pts[11],1125)];
  const split=nowIdx>=0&&nowIdx<12?nowIdx+1:(nowIdx>=12?full.length-1:0);
  const path=a=>a.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');
  $('#chart').innerHTML=`<svg viewBox="0 0 1125 505" preserveAspectRatio="none">
    ${split>0?`<path d="${path(full.slice(0,split+1))}" fill="none" stroke="var(--accent2)" stroke-width="8" stroke-dasharray="17.5 17.5" stroke-linejoin="round"/>`:''}
    ${split<full.length-1?`<path d="${path(full.slice(split))}" fill="none" stroke="var(--accent)" stroke-width="8" stroke-linejoin="round"/>`:''}
    ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="11.6" fill="var(--ring)"/><circle cx="${p[0]}" cy="${p[1]}" r="7.6" fill="var(--accent)"/>`).join('')}</svg>`;
  $('#hPrev').disabled=start<=0; $('#hNext').disabled=start>=12;
  // temperature cloud
  const sel=d.hours[cur.hour];
  $('#tTemp').textContent=sel.t+'°C';
  $('#tFeels').textContent='Feels like '+(sel.t-Math.round(d.wind/6))+'°C';
  $('#tRain').textContent='Chance of rain '+sel.r+'%';
  const big=sel.icon.startsWith('ic_rain')?'rain_big':sel.icon;
  $('#tIcon').style.setProperty('--m',`url(${BASE}assets/svg/light/${big}.svg)`);
  // stat cards
  $('#sHum').innerHTML=d.hum+'%<br>'+humName(d.hum);
  $('#gauge').innerHTML=gaugeSVG(d.hum);
  $('#sCloud').textContent=cloudName(d.cloud);
  $('#sWind').textContent=d.wind+' mph '+COMPASS[Math.round(d.dir/45)%8];
  const rot=`rotate(${d.dir-315}deg)`; $('#needle').style.transform=rot; $('#needleSm').style.transform=rot;
  const mp=moonPhase(day); $('#moonIc').innerHTML=moonSVG(mp); $('#sMoon').textContent=moonName(mp);
}
function gaugeSVG(v){ // outlined track + filled arc, like the Figma humidity gauge
  const r=100,cx=123.5,cy=120, a=Math.PI*(1-v/100);
  const x=cx+r*Math.cos(a), y=cy-r*Math.sin(a);
  return `<svg viewBox="0 0 247 140" width="100%" height="100%">
    <path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="currentColor" stroke-width="30" stroke-linecap="round"/>
    <path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${cx+r} ${cy}" fill="none" stroke="var(--card)" stroke-width="22" stroke-linecap="round"/>
    <path d="M${cx-r} ${cy}A${r} ${r} 0 0 1 ${x.toFixed(1)} ${y.toFixed(1)}" fill="none" stroke="currentColor" stroke-width="30" stroke-linecap="round"/></svg>`;
}

/* ---------- slideshow: swipe, arrow, keys; a video plays only while it is the visible slide ---------- */
let galObs=null;
function setupGallery(){
  const sl=$('#slides'); if(!sl) return;
  const dots=$$('.dots i'), vids=$$('video',sl), next=$('#galNext'), prev=$('#galPrev');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let onScreen=false, idx=0;
  const sync=()=>{
    idx=Math.round(sl.scrollLeft/Math.max(1,sl.clientWidth));
    dots.forEach((d,i)=>d.classList.toggle('on',i===idx));
    $$('.slide',sl).forEach((f,i)=>{const v=$('video',f); if(!v) return;
      if(i===idx&&onScreen&&!reduce&&!v.dataset.paused){ v.play().catch(()=>{}); } else v.pause(); });
  };
  const go=d=>{const n=sl.children.length; let i=Math.round(sl.scrollLeft/Math.max(1,sl.clientWidth))+d; if(i>=n) i=0; if(i<0) i=n-1; sl.scrollTo({left:i*sl.clientWidth,behavior:'smooth'})};
  if(next) next.onclick=()=>go(1);
  if(prev) prev.onclick=()=>go(-1);
  sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(1)} if(e.key==='ArrowLeft'){e.preventDefault();go(-1)}});
  let t; sl.addEventListener('scroll',()=>{clearTimeout(t); t=setTimeout(sync,90)},{passive:true});
  vids.forEach(v=>v.addEventListener('click',()=>{ if(v.paused){delete v.dataset.paused; v.play().catch(()=>{})} else {v.dataset.paused='1'; v.pause()} }));
  if(galObs) galObs.disconnect();
  galObs=new IntersectionObserver(es=>{onScreen=es[0].isIntersecting; sync()},{threshold:.35});
  galObs.observe(sl); sync();
}

/* ---------------- router + scale ---------------- */
function scale(){
  const w=document.documentElement.clientWidth;
  root.style.setProperty('--vw',w+'px');
  root.classList.toggle('m',w<1000);
  root.style.setProperty('--u',(Math.min(w,1920)/1920)+'px');
}
let firstRoute=true, routeTimer=0;
function route(){
  if(firstRoute||matchMedia('(prefers-reduced-motion: reduce)').matches){firstRoute=false; renderRoute(); return;}
  app.classList.add('fade'); clearTimeout(routeTimer);
  routeTimer=setTimeout(()=>{renderRoute(); requestAnimationFrame(()=>requestAnimationFrame(()=>app.classList.remove('fade')))},220);
}
function renderRoute(){
  const h=(location.hash||'#').slice(1);
  const [page,...rest]=h.split('-'); const sec=rest.join('-');
  const pl=PLACES.find(p=>p.id===page);
  app.innerHTML=pl?renderPlace(pl):page==='about'?renderAbout():page==='resources'?renderResources():renderHome();
  document.title=pl?pl.name+' – Hidden Places':page==='about'?'About – Hidden Places':page==='resources'?'Resources – Hidden Places':'Hidden Places';
  const tb=$('#themeBtn'); const dark=root.dataset.theme==='dark';
  tb.setAttribute('aria-pressed',dark); tb.setAttribute('aria-label',dark?'Switch to day mode':'Switch to night mode');
  tb.onclick=()=>{const dk=root.dataset.theme!=='dark'; root.dataset.theme=dk?'dark':'light'; tb.setAttribute('aria-pressed',dk); tb.setAttribute('aria-label',dk?'Switch to day mode':'Switch to night mode')};
  if(pl) setupPlace(pl);
  const target=sec&&document.getElementById(h);
  if(target){ requestAnimationFrame(()=>{ const next=target.nextElementSibling||target; window.scrollTo({top:next.getBoundingClientRect().top+scrollY-20,behavior:'instant'}) }); }
  else window.scrollTo({top:0,behavior:'instant'});
}
scale(); addEventListener('resize',scale); addEventListener('hashchange',route); route();
