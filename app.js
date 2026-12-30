// iPhones, iPads and Macs use their own built-in San Francisco font. Everyone else sees Inter (style.css)
if(/Mac|iPhone|iPad|iPod/.test(navigator.platform))document.documentElement.classList.add('apple');
// Samay Thakur portfolio: builds the pages from content.js. You should not need to edit this file.
{
const $=i=>document.getElementById(i), S=SITE;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
for(const n of document.querySelectorAll('[data-t]')) n.textContent=S[n.dataset.t];
for(const n of document.querySelectorAll('[data-h]')) n.href=S[n.dataset.h];
document.querySelector('h1').textContent=S.hello.replace(S.name,S.name.replace(/ /g,'\u00a0')); // keeps the name on one line
$('mail').textContent=S.email; $('mail').href='mailto:'+S.email;
$('foot').innerHTML=`<span>© ${new Date().getFullYear()} ${e(S.name)}, ${e(S.location)}</span><button id="up">Back to top</button>`;
$('up').onclick=()=>{scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});document.querySelector('.top a').focus({preventScroll:true})};

const P=S.projects.filter(p=>!p.hidden), find=id=>P.find(p=>p.id===id);
const isVid=m=>/\.(mp4|webm)$/i.test(m[0]), pics=p=>p.media.filter(m=>!isVid(m));
const link=p=>`<a href="#${e(p.id)}">${e(p.title)}</a>`;

// Homepage
$('intro').innerHTML=S.intro.map(x=>`<p>${e(x)}</p>`).join('');
$('photo').innerHTML=`<img src="${e(S.photo[0])}" alt="${e(S.photo[1])}" ${S.projects.some(p=>'#'+p.id===location.hash)?'loading="lazy"':'fetchpriority="high"'}>`;
// Pictures load only when they are about to be seen, in the lightest size that still looks sharp
const img=(src,alt,sizes,first)=>{const i=(typeof PICTURES==='object'&&PICTURES[src])||[];return `<img src="${e(i[2]||src)}" alt="${e(alt)}"${i[2]&&sizes&&i[0]>i[3]?` srcset="${e(i[2])} ${i[3]}w, ${e(i[4]||src)} ${i[0]}w" sizes="${sizes}"`:''}${i[0]?` width="${i[0]}" height="${i[1]}"`:''} ${first?'fetchpriority="high"':'loading="lazy" decoding="async"'}>`};
const card=p=>{const m=p.thumb?[p.thumb]:pics(p)[0];return `<article class="card"><div class="pic">${m?img(m[0],''):''}</div><span class="soft kind">${e(p.type)}</span><h3>${link(p)}</h3><p class="sum">${e(p.summary)}</p><b><span class="lab">Result</span>${e(p.result)}</b><span class="more" aria-hidden="true">Learn more</span></article>`};
const facts=p=>`<dl class="facts">${p.facts.map(f=>`<div><dt>${e(f[1])}</dt><dd>${e(f[0])}</dd></div>`).join('')}</dl>`;
// The button a manager needs first: the report if there is one
const lead=p=>p.links.find(l=>/report|proposal/i.test(l[0]))||p.links[0];
// The drag-to-compare picture: used in the SmartQC box on the homepage and at the top of its page
const lens=(p,home)=>`<div class="lens"><img ${home?'loading="lazy"':'fetchpriority="high"'} src="${e(p.compare[0])}" alt="${e(p.compare[3]||'Before')}"><img ${home?'loading="lazy" ':''}class="heat" src="${e(p.compare[1])}" alt="${e(p.compare[4]||'After')}"><i></i><input type="range" min="4" max="96" value="46" aria-label="Compare the two pictures"></div>`;
const tile=p=>{const m=pics(p)[0];return `<article class="tile"><div class="say"><span class="soft">${e(p.type)}</span><h3>${link(p)}</h3><p>${e(p.summary)}</p><p class="res"><span class="lab">Result</span>${e(p.result)}</p><div class="row"><a class="btn main" href="#${e(p.id)}">Learn more</a></div></div>${p.compare?`<figure class="try">${lens(p,1)}<figcaption>${e(p.compare[2])}</figcaption></figure>`:`<a class="pic" href="#${e(p.id)}" tabindex="-1" aria-hidden="true">${img(m[0],'','(min-width:801px) 48vw, 94vw')}</a>`}</article>`};
$('feat').innerHTML=P.filter(p=>p.featured).map(tile).join('');
$('rest').innerHTML=P.filter(p=>!p.featured).map(card).join('');
$('about').innerHTML=S.about.map(t=>`<p>${e(t)}</p>`).join('');
// Compare view: every project in one table, built from the same facts as the pages
const inf=(p,k)=>(p.info.find(x=>x[0]===k)||[])[1]||'';
$('compare').innerHTML=`<summary>Compare all projects</summary><table role="table"><thead role="rowgroup"><tr role="row">${['Project','What it is','Result','Made for'].map(h=>`<th role="columnheader" scope="col">${h}</th>`).join('')}</tr></thead><tbody role="rowgroup">${P.map(p=>`<tr role="row"><td role="cell">${link(p)}<span class="soft">${e(p.type)}</span></td><td role="cell">${e(p.summary)}</td><td role="cell"><b>${e(p.result)}</b></td><td role="cell" class="soft">${e([inf(p,'Made for'),inf(p,'When')].filter(Boolean).join(', '))}</td></tr>`).join('')}</tbody></table>`;
$('dir').innerHTML=`<details class="wide"><summary><h3>Projects</h3></summary><ul>${P.map(p=>`<li>${link(p)}</li>`).join('')}</ul></details><details><summary><h3>This website</h3></summary><ul>${[['Home','#home'],['Projects','#projects'],['About','#education'],['Skills','#skills']].map(x=>`<li><a href="${x[1]}">${x[0]}</a></li>`).join('')}</ul></details>`;
// The link lists at the bottom are open on a computer and closed on a phone until tapped
const wide=matchMedia('(min-width:801px)'),lists=[...$('dir').children],fit=()=>lists.forEach(d=>{d.open=wide.matches;d.firstChild.tabIndex=wide.matches?-1:0});
wide.addEventListener('change',fit);fit();$('dir').addEventListener('click',v=>{if(wide.matches&&v.target.closest('summary'))v.preventDefault()});
const rec=a=>a.map(t=>`<li><span class="soft">${e(t[0])}</span><div><p><b>${e(t[1])}</b>${e(t[2])}</p>${Array.isArray(t[3])?`<ul class="pts">${t[3].map(x=>`<li>${e(x)}</li>`).join('')}</ul>`:t[3]?`<p class="soft">${e(t[3])}</p>`:''}</div></li>`).join('');
$('edu').innerHTML=rec(S.education);$('exp').innerHTML=rec(S.experience);$('act').innerHTML=rec(S.activities);
$('cert').innerHTML=S.certificates.map(c=>{const [by,when]=c[1].split(', ');return `<li><span class="soft">${e(when)}</span><div><p><b>${e(c[0])}</b>${e(by)}</p><p><a href="${e(c[2])}" aria-label="Verify certificate: ${e(c[0])}">Verify certificate</a></p></div></li>`}).join('');
$('skl').innerHTML=S.skills.map(k=>`<li><b>${e(k[0])}</b><div>${e(k[1])}<br><span class="soft">Used in ${k[2].map(find).filter(Boolean).map(link).join(', ')}</span></div></li>`).join('')
 +[['Other Skills',S.alsoFamiliar],['Coursework',S.coursework]].filter(x=>x[1]).map(x=>`<li${x[0]==='Coursework'?' class="full"':''}><b>${x[0]}</b><div>${e(x[1])}</div></li>`).join('');

// Project pages
const sec=(s,i='')=>{const mx=s.bars?Math.max(...s.bars.map(b=>b[1])):0;return `<section class="sec${i}"><h3>${e(s.title)}</h3>
 ${s.bars?`<div class="bars">${s.bars.map(b=>`<span>${e(b[0])}</span><i${b[1]===mx?' class="top1"':''} style="width:${b[1]/mx*100}%"></i><b>${e(b[1])} ${e(s.barUnit)}</b>`).join('')}</div>`:''}
 ${(s.text||[]).map(t=>`<p>${e(t)}</p>`).join('')}
 ${s.flow?`<ol class="flow">${s.flow.map(f=>`<li><b>${e(f[0])}</b><span>${e(f[1])}</span></li>`).join('')}</ol>`:''}${s.qa?`<div class="qa">${s.qa.map(q=>`<details><summary>${e(q[0])}</summary><p>${e(q[1])}</p></details>`).join('')}</div>`:''}${s.files?`<ul class="files">${s.files.map(f=>`<li><a href="${e(f[2])}">${e(f[0])}</a><span>${e(f[1])}</span></li>`).join('')}</ul>`:''}
 ${s.list?`<ul>${s.list.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`:''}
 ${s.table?`<table role="table"${s.even?' class="even"':''}><thead role="rowgroup"><tr role="row">${s.table[0].map(c=>`<th role="columnheader" scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${s.table.slice(1).map(r=>`<tr role="row">${r.map((c,i)=>`<td role="cell"${i&&r.length>2?` data-l="${e(s.table[0][i])}"`:''}>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}</section>`};
let open=null,watch=null;
// Every project page tells the same story: in short, project walkthrough, pictures, then details that open with a click.
const fold=s=>`<details class="fold"><summary>${e(s.title)}</summary>${sec(s)}</details>`;
// A project written as one continuous explanation: contents on the left, text in the middle, project facts beside it
const say=t=>e(t).replace(/\[([^\]]+)\]\((https:[^)\s]+)\)/g,'<a href="$2">$1</a>');
const article=p=>`<div class="article"><nav aria-label="Contents"><ol>${p.essay.map((x,i)=>`<li><button data-k="${i}">${e(x[0])}</button></li>`).join('')}</ol></nav>
 <div class="prose">${p.essay.map((x,i)=>`<section id="part${i}"><h3>${e(x[0])}</h3>${x.slice(1).map(t=>`<p>${say(t)}</p>`).join('')}</section>`).join('')}</div>
 <dl class="about">${p.info.map(x=>`<div><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl></div>`;
const page=p=>{open=p;const im=pics(p),top=p.diagram||p.compare?null:im[0],n=P[(P.indexOf(p)+1)%P.length],b=P[P.indexOf(p)-1],l=lead(p);
 const shot=m=>`<button class="shot" data-i="${im.indexOf(m)}" aria-label="Enlarge: ${e(m[1])}">${img(m[0],m[1],m===top?'(min-width:801px) 60vw, 94vw':'',m===top)}</button>`;
 const media=p.media.filter(m=>m!==top);
 const gallery=media.length?`<div class="pics">${media.map(m=>`<figure>${isVid(m)?`<div class="clip"><video controls playsinline preload="none" poster="${e(m[2])}" aria-label="${e(m[1])}"><source src="${e(m[0])}" type="video/mp4"></video><button class="play" aria-label="Play: ${e(m[1])}"></button></div>`:shot(m)}<figcaption>${e(m[1])}${isVid(m)?`<a class="vid" href="${e(m[0])}" target="_blank" rel="noopener">Open video in a new tab</a>`:''}</figcaption></figure>`).join('')}</div>`:'';
 // The first diagram sits under the story. Everything else is there for people who want to check more.
 const flow=p.sections.find(s=>s.flow);
 const ch=[[p.opening||'Abstract',p.essay?'':`<p class="short">${e(p.short)}</p><dl class="sheet">${p.info.map(x=>`<div><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>`],
  ['Project explanation',(p.essay?article(p):`<ol class="story">${p.story.map(x=>`<li><h3>${e(x[0])}</h3><div><p>${e(x[1])}</p>${x[2]?`<dl class="keys">${x[2].map(y=>`<div><dt>${e(y[0])}</dt><dd>${e(y[1])}</dd></div>`).join('')}</dl>`:''}</div></li>`).join('')}</ol>`)+(flow&&!p.diagram?sec({...flow,title:flow.title},' solo'):'')],
  [media.some(isVid)?'Figures and video':'Figures',gallery],
  ['Supplementary details',p.sections.filter(s=>s!==flow).map(fold).join('')]].filter(c=>c[1]);
 $('case').innerHTML=`<nav class="local" aria-label="On this page"><div class="wrap"><b>${e(p.title.split(':')[0])}</b><div class="tabs">${ch.map((c,i)=>`<button data-s="${i}">${c[0]}</button>`).join('')}</div><a class="btn main" href="${e(l[1])}">${e(l[0].replace(/^(Full|Project) (\w)/,(x,y,z)=>z.toUpperCase()).split(',')[0])}</a></div></nav>
 <div class="wrap"><p class="crumb"><a href="#projects">All projects</a></p>
 <header class="head"><h1 tabindex="-1">${e(p.title)}</h1><p class="lead">${e(p.summary)}</p><div class="row">${[l,...p.links.filter(x=>x!==l)].map((l,i)=>`<a class="btn${i?'':' main'}" href="${e(l[1])}">${e(l[0])}</a>`).join('')}</div></header>
 <div class="show">${p.compare?`<figure class="cover">${lens(p)}<figcaption>${e(p.compare[2])}</figcaption></figure>`:top?`<figure class="cover">${shot(top)}<figcaption>${e(top[1])}</figcaption></figure>`:p.diagram?`<figure class="cover"><div class="shot">${img(p.thumb,'The six-step learning loop: discover, watch, practise, compare, track, ask')}</div><figcaption>The figure shows the learning loop from the proposal.</figcaption></figure>`:''}${facts(p)}</div></div>
 ${ch.map((c,i)=>`<section class="chapter" id="sec${i}" aria-labelledby="ch${i}"><div class="wrap"><div class="top2"><h2 id="ch${i}">${c[0]}</h2></div>${c[1]}</div></section>`).join('')}
 <nav class="wrap" aria-label="More projects">${b?`<div class="turn">${[['Previous',b],['Next',n]].map(([w,x])=>`<div class="next"><div><span class="soft">${w} project</span><p>${e(x.title)}</p></div><a class="btn${w=='Next'?' main':''}" href="#${e(x.id)}" aria-label="View project: ${e(x.title)}">View project</a></div>`).join('')}</div>`:`<div class="next"><div><span class="soft">Next project</span><p>${e(n.title)}</p></div><div class="row"><a class="btn main" href="#${e(n.id)}" aria-label="View project: ${e(n.title)}">View project</a><a class="btn" href="#projects">All projects</a></div></div>`}</nav>`;
 watch?.disconnect();const tabs=[...$('case').querySelectorAll('.tabs button')],bar=$('case').querySelector('.tabs');
 watch=new IntersectionObserver(x=>x.forEach(y=>{if(y.isIntersecting){const t=tabs[+y.target.id.slice(3)];tabs.forEach(b=>b===t?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));bar.scrollTo({left:t.offsetLeft-bar.offsetLeft-16})}}),{rootMargin:'-25% 0px -70%'});
 $('case').querySelectorAll('.chapter').forEach(s=>watch.observe(s));
 const keys=[...$('case').querySelectorAll('[data-k]')],parts=[...$('case').querySelectorAll('.prose section')];
 keys.forEach((b,i)=>b.onclick=()=>parts[i].scrollIntoView());
 if(parts.length){const w=new IntersectionObserver(x=>x.forEach(y=>{if(y.isIntersecting)keys.forEach((b,i)=>parts[i]===y.target?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'))}),{rootMargin:'-20% 0px -75%'});parts.forEach(s=>w.observe(s))}};

const links=[...document.querySelectorAll('.top a[href^="#"]:not(.me)')];
const mark=id=>links.forEach(l=>l.hash==='#'+id?l.setAttribute('aria-current','true'):l.removeAttribute('aria-current'));
// Links to other sites open in a new tab
const outside=()=>{for(const a of document.querySelectorAll('a[href^="http"],a[href^="media/"]')){a.target='_blank';a.rel='noopener'}};
// Remember the scroll position of every page visited, so Back returns to the same spot
history.scrollRestoration='manual';
let first=true,want=history.state?.y??null,homeY=null,timer;
const save=()=>{try{history.replaceState({...history.state,y:Math.round(scrollY)},'')}catch{}};
addEventListener('scroll',()=>{clearTimeout(timer);timer=setTimeout(save,150)},{passive:true});
addEventListener('pagehide',save);
document.addEventListener('click',v=>{const a=v.target.closest('a[href^="#"]');if(!a)return;clearTimeout(timer);save();want=null;if(!open)homeY=scrollY;
 // "All projects" goes back to the place on the homepage where the project was opened
 if(open&&a.closest('.crumb,.next')&&a.hash==='#projects'&&homeY!==null){v.preventDefault();ret=homeY;location.hash='projects'}},true);
let ret=null;
const route=()=>{const id=location.hash.slice(1),p=find(id);
 if(!p&&id==='contact'&&open){$('contact').scrollIntoView();return}
 $('homepage').hidden=!!p;$('case').hidden=!p;document.documentElement.classList.toggle('reading',!!p);
 if(p){page(p);document.title=`${p.title}, ${S.name}`;mark('projects');scrollTo(0,want??0);if(!first)$('case').querySelector('h1').focus({preventScroll:true})}
 else{open=null;watch?.disconnect();$('case').innerHTML='';document.title=`${S.name} portfolio`;mark('');const t=id&&$(id),y=ret??want;if(y!==null)scrollTo(0,y);else if(id==='home'||!t){if(!first)scrollTo(0,0)}else t.scrollIntoView()}
 outside();first=false;want=ret=null;if(history.state?.pop)history.replaceState({y:Math.round(scrollY)},'')};
// Pop-ups count as a step, so the phone's Back button closes them instead of leaving the page
let busy=false,next=null;
const dlgs=[$('peek'),$('box')],pop=d=>{if(busy){next=()=>pop(d);return}clearTimeout(timer);save();history.pushState({pop:1,y:Math.round(scrollY)},'');d.showModal()};
// quiet: closed because the page is already moving, so don't step back again
const quiet=d=>{if(d.open){d.quiet=true;d.close()}};
for(const d of dlgs)d.addEventListener('close',()=>{if(d.quiet){d.quiet=false;return}if(history.state?.pop){busy=true;history.back()}});
addEventListener('popstate',v=>{if(!v.state?.pop)dlgs.forEach(quiet);want=v.state?.y??null;
 if(busy){busy=false;want=null;const f=next;next=null;f?.()}});
addEventListener('hashchange',route);route();

// Project pop-up: a quick look first, then the full page
$('homepage').addEventListener('click',v=>{
 const a=v.target.closest('a[href^="#"]'),p=a&&find(a.hash.slice(1));
 if(!p||v.ctrlKey||v.metaKey||v.shiftKey)return;
 v.preventDefault();const m=pics(p)[0],g=lead(p);
 $('peek').innerHTML=`<div class="pic whole">${p.diagram?img(p.thumb,'The six-step learning loop'):m?img(m[0],m[1],'(min-width:720px) 660px, 94vw'):''}</div><div class="in"><div><h2 id="peekh">${e(p.title)}</h2><p class="soft">${e(p.subtitle)}</p></div><p>${e(p.summary)}</p>
 <dl class="facts">${p.facts.map(f=>`<div><dt>${e(f[1])}</dt><dd>${e(f[0])}</dd></div>`).join('')}</dl>
 <div class="row acts"><a class="btn main" href="#${e(p.id)}">View full project</a><a class="btn" href="${e(g[1])}">${e(g[0])}</a><button data-shut>Close</button></div></div>`;
 outside();homeY=scrollY;pop($('peek'));$('peek').scrollTop=0});
$('peek').onclick=v=>{const a=v.target.closest('a[href^="#"]');if(a){v.preventDefault();quiet($('peek'));location.replace(a.hash);return}
 if(v.target===$('peek')||v.target.closest('[data-shut]'))$('peek').close()};
const io=new IntersectionObserver(n=>n.forEach(x=>{if(!open&&x.isIntersecting)mark(x.target.id)}),{rootMargin:'-30% 0px -60%'});
['home','projects','education','skills','contact'].forEach(i=>io.observe($(i)));

// Image viewer
let cur=[],at=0;
const show=i=>{at=(i+cur.length)%cur.length;$('big').src=cur[at][0];$('big').alt=$('cap').textContent=cur[at][1];$('prev').hidden=$('next').hidden=cur.length<2};
$('case').onclick=v=>{const s=v.target.closest('.shot'),t=v.target.closest('[data-s]');
 const k=v.target.closest('.play');if(k){const f=k.previousElementSibling;k.hidden=true;f.focus({preventScroll:true});f.play().catch(()=>{k.hidden=false})}
 if(s){cur=pics(open);show(+s.dataset.i);pop($('box'))}
 if(t)$('sec'+t.dataset.s).scrollIntoView()};
$('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('shut').onclick=()=>$('box').close();
$('box').onkeydown=v=>{if(v.key==='ArrowLeft')show(at-1);if(v.key==='ArrowRight')show(at+1)};

// Swipe between pictures on a phone (one finger only, so pinch to zoom still works)
let sx=null;$('box').addEventListener('touchstart',v=>{sx=v.touches.length===1?v.touches[0].clientX:null},{passive:true});
$('box').addEventListener('touchend',v=>{if(sx===null||cur.length<2||(window.visualViewport&&visualViewport.scale>1.05))return;const d=v.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)show(at+(d<0?1:-1))});

document.addEventListener('input',v=>{const l=v.target.closest('.lens');if(l)l.style.setProperty('--x',v.target.value+'%')});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(S.email);$('copy').textContent='Email copied'}catch{$('copy').textContent='Select the address above to copy it'}setTimeout(()=>$('copy').textContent='Copy email',2500)};
}
