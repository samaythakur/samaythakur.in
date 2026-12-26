// Samay Thakur portfolio: builds the pages from content.js. You should not need to edit this file.
{
const $=i=>document.getElementById(i), S=SITE;
const e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
for(const n of document.querySelectorAll('[data-t]')) n.textContent=S[n.dataset.t];
for(const n of document.querySelectorAll('[data-h]')) n.href=S[n.dataset.h];
document.querySelector('h1').textContent=S.hello.replace(S.name,S.name.replace(/ /g,'\u00a0')); // keeps the name on one line
$('mail').textContent=S.email; $('mail').href='mailto:'+S.email;
$('foot').innerHTML=`<span>© ${new Date().getFullYear()} ${e(S.name)}, ${e(S.location)}</span>`;

const P=S.projects.filter(p=>!p.hidden), find=id=>P.find(p=>p.id===id);
const isVid=m=>/\.(mp4|webm)$/i.test(m[0]), pics=p=>p.media.filter(m=>!isVid(m));
const steps=p=>`<ol class="steps">${p.steps.map(s=>`<li>${e(s)}</li>`).join('')}</ol>`;
const link=p=>`<a href="#${e(p.id)}">${e(p.title)}</a>`;

// Homepage
$('intro').innerHTML=S.intro.map(x=>`<p>${e(x)}</p>`).join('');
$('photo').innerHTML=`<img src="${e(S.photo[0])}" alt="${e(S.photo[1])}">`;
$('quick').innerHTML=S.quickFacts.map(q=>`<div><dt>${e(q[0])}</dt><dd>${e(q[1])}${q[2]?`<span class="soft">${e(q[2])}</span>`:''}</dd></div>`).join('');
const card=p=>{const m=p.thumb?[p.thumb]:pics(p)[0];return `<article class="card"><div class="pic">${p.steps?steps(p):m?`<img src="${e(m[0])}" alt="">`:''}</div><h3>${link(p)}</h3><span class="soft">${e(p.type)}</span><p class="sum">${e(p.summary)}</p><b>${e(p.result)}</b></article>`};
$('feat').innerHTML=P.filter(p=>p.featured).map(card).join('');
$('rest').innerHTML=P.filter(p=>!p.featured).map(card).join('');
$('about').innerHTML=S.about.map(t=>`<p>${e(t)}</p>`).join('');
const rec=a=>a.map(t=>`<li><span class="soft">${e(t[0])}</span><div><b>${e(t[1])}</b>${e(t[2])}${t[3]?`<br>${e(t[3])}`:''}</div></li>`).join('');
$('edu').innerHTML=rec(S.education);$('exp').innerHTML=rec(S.experience);$('act').innerHTML=rec(S.activities);
$('skl').innerHTML=S.skills.map(k=>`<li><b>${e(k[0])}</b><div>${e(k[1])}<br><span class="soft">Used in ${k[2].map(find).filter(Boolean).map(link).join(', ')}</span></div></li>`).join('')
 +[['Also familiar with',S.alsoFamiliar],['Coursework',S.coursework]].filter(x=>x[1]).map(x=>`<li><b>${x[0]}</b><div>${e(x[1])}</div></li>`).join('')
 +`<li class="cert"><b>Certificates</b><div>${S.certificates.map(c=>`<p>${e(c[0])}<span class="soft">${e(c[1])}</span><a href="${e(c[2])}">Verify certificate</a></p>`).join('')}</div></li>`;

// Project pages
const sec=(s,i)=>{const mx=s.bars?Math.max(...s.bars.map(b=>b[1])):0;return `<section class="sec" id="sec${i}"><h2>${e(s.title)}</h2>
 ${s.bars?`<div class="bars">${s.bars.map(b=>`<span>${e(b[0])}</span><i${b[1]===mx?' class="top1"':''} style="width:${b[1]/mx*100}%"></i><b>${e(b[1])} ${e(s.barUnit)}</b>`).join('')}</div>`:''}
 ${(s.text||[]).map(t=>`<p>${e(t)}</p>`).join('')}
 ${s.flow?`<ol class="flow">${s.flow.map(f=>`<li><b>${e(f[0])}</b><span>${e(f[1])}</span></li>`).join('')}</ol>`:''}${s.qa?`<div class="qa">${s.qa.map(q=>`<details><summary>${e(q[0])}</summary><p>${e(q[1])}</p></details>`).join('')}</div>`:''}${s.files?`<ul class="files">${s.files.map(f=>`<li><a href="${e(f[2])}">${e(f[0])}</a><span>${e(f[1])}</span></li>`).join('')}</ul>`:''}
 ${s.list?`<ul>${s.list.map(t=>`<li>${e(t)}</li>`).join('')}</ul>`:''}
 ${s.table?`<table role="table"><thead role="rowgroup"><tr role="row">${s.table[0].map(c=>`<th role="columnheader" scope="col">${e(c)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${s.table.slice(1).map(r=>`<tr role="row">${r.map((c,i)=>`<td role="cell"${i&&r.length>2?` data-l="${e(s.table[0][i])}"`:''}>${e(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`:''}</section>`};
let open=null;
const page=p=>{open=p;const im=pics(p),top=p.steps||p.compare?null:im[0],n=P[(P.indexOf(p)+1)%P.length],g=p.media.some(m=>m!==top);
 const shot=m=>`<button class="shot" data-i="${im.indexOf(m)}" aria-label="Enlarge: ${e(m[1])}"><img src="${e(m[0])}" alt="${e(m[1])}"></button>`;
 const gt=p.media.some(isVid)?'Images and video':'Images';
 const titles=[...p.sections.map(s=>s.title),...(g?[gt]:[])];
 $('case').innerHTML=`<p class="crumb"><a href="#projects">All projects</a></p>
 <header class="head"><h1 tabindex="-1">${e(p.title)}</h1><p class="soft">${e(p.subtitle)}</p><p class="lead">${e(p.summary)}</p><div class="row">${p.links.map((l,i)=>`<a class="btn${i?'':' main'}" href="${e(l[1])}">${e(l[0])}</a>`).join('')}</div></header>
 <dl class="sheet">${p.info.map(x=>`<div><dt>${e(x[0])}</dt><dd>${e(x[1])}</dd></div>`).join('')}</dl>
 ${p.brief?`<dl class="brief">${p.brief.map(b=>`<div><dt>${e(b[0])}</dt><dd>${e(b[1])}</dd></div>`).join('')}</dl>`:''}
 ${p.compare?`<figure class="cover"><div class="lens"><img src="${e(p.compare[0])}" alt="${e(p.compare[3]||'Before')}"><img class="heat" src="${e(p.compare[1])}" alt="${e(p.compare[4]||'After')}"><i></i><input type="range" min="4" max="96" value="46" aria-label="Compare the two pictures"></div><figcaption>${e(p.compare[2])}</figcaption></figure>`:top?`<figure class="cover">${shot(top)}<figcaption>${e(top[1])}</figcaption></figure>`:p.steps?`<div class="cover">${steps(p)}</div>`:''}
 <dl class="facts">${p.facts.map(f=>`<div><dt>${e(f[1])}</dt><dd>${e(f[0])}</dd></div>`).join('')}</dl>
 <div class="body"><details class="jump"><summary>Jump to a section</summary><ul>${titles.map((t,i)=>`<li><button data-s="${i}">${e(t)}</button></li>`).join('')}</ul></details><ul class="toc" aria-label="On this page">${titles.map((t,i)=>`<li><button data-s="${i}">${e(t)}</button></li>`).join('')}</ul>
 <div>${p.sections.map(sec).join('')}${g?`<section class="sec" id="sec${p.sections.length}"><h2>${gt}</h2><div class="pics">${p.media.filter(m=>m!==top).map(m=>`<figure>${isVid(m)?`<video controls playsinline preload="metadata" poster="${e(m[2])}" aria-label="${e(m[1])}"><source src="${e(m[0])}" type="video/mp4"></video>`:shot(m)}<figcaption>${e(m[1])}${isVid(m)?`<a class="btn vid" href="${e(m[0])}" target="_blank" rel="noopener">Open video in a new tab</a>`:''}</figcaption></figure>`).join('')}</div></section>`:''}</div></div>
 <nav class="next" aria-label="More projects"><a href="#projects">All projects</a><span>Next project: ${link(n)}</span></nav>`};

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
 $('homepage').hidden=!!p;$('case').hidden=!p;
 if(p){page(p);document.title=`${p.title}, ${S.name}`;mark('projects');scrollTo(0,want??0);if(!first)$('case').querySelector('h1').focus({preventScroll:true})}
 else{open=null;$('case').innerHTML='';document.title=`${S.name} portfolio`;mark('');const t=id&&$(id),y=ret??want;if(y!==null)scrollTo(0,y);else if(id==='home'||!t){if(!first)scrollTo(0,0)}else t.scrollIntoView()}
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
 v.preventDefault();const m=pics(p)[0],g=p.links[0];
 $('peek').innerHTML=`<div class="pic${p.steps?'':' whole'}">${p.steps?steps(p):m?`<img src="${e(m[0])}" alt="${e(m[1])}">`:''}</div><div class="in"><div><h2 id="peekh">${e(p.title)}</h2><p class="soft">${e(p.subtitle)}</p></div><p>${e(p.summary)}</p>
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
 if(s){cur=pics(open);show(+s.dataset.i);pop($('box'))}
 if(t){const j=t.closest('.jump');if(j)j.open=false;$('sec'+t.dataset.s).scrollIntoView()}};
$('prev').onclick=()=>show(at-1);$('next').onclick=()=>show(at+1);$('shut').onclick=()=>$('box').close();
$('box').onkeydown=v=>{if(v.key==='ArrowLeft')show(at-1);if(v.key==='ArrowRight')show(at+1)};

// Swipe between pictures on a phone (one finger only, so pinch to zoom still works)
let sx=null;$('box').addEventListener('touchstart',v=>{sx=v.touches.length===1?v.touches[0].clientX:null},{passive:true});
$('box').addEventListener('touchend',v=>{if(sx===null||cur.length<2||(window.visualViewport&&visualViewport.scale>1.05))return;const d=v.changedTouches[0].clientX-sx;sx=null;if(Math.abs(d)>50)show(at+(d<0?1:-1))});

$('case').addEventListener('input',v=>{const l=v.target.closest('.lens');if(l)l.style.setProperty('--x',v.target.value+'%')});
$('copy').onclick=async()=>{try{await navigator.clipboard.writeText(S.email);$('copy').textContent='Email copied'}catch{$('copy').textContent='Select the address above to copy it'}setTimeout(()=>$('copy').textContent='Copy email',2500)};
}
