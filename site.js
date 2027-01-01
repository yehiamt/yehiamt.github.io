const data = window.portfolio;
const main = document.querySelector("main");
const mediaPath = (p, file) => p.id+"--"+file;
const project = p => {
 const types = Object.keys(p.media);
 const available = types.filter(type => p.media[type]?.length);
 const initial = available[0] || "Video";
 return `<article class="project" id="${p.id}"><div class="visual"><div class="screen"></div><div class="tabs" aria-label="Gallery category">${available.map(t=>`<button aria-pressed="${t===initial}" data-type="${t}">${t}</button>`).join("")}</div></div><div class="copy"><small>${p.period}</small><h2>${p.title}</h2><p>${p.summary}</p><dl class="facts"><dt>My role</dt><dd>${p.role}</dd><dt>Result</dt><dd>${p.result}</dd></dl><details><summary>Project details</summary><dl>${["challenge","tools"].map(k=>`<dt>${k}</dt><dd>${p[k]}</dd>`).join("")}</dl>${p.source?`<a href="${p.source}">Original project post ↗</a>`:""}</details></div></article>`
};
main.innerHTML = `<section class="hero" id="home"><div class="cover-frames">${data.coverSlides.map(([src,alt],i)=>`<div class="cover-frame ${i===0?'current':''}" style="--photo:url('${src.replace('/','--')}')"><img src="${src.replace('/','--')}" alt="${alt}"></div>`).join('')}</div><div class="shade"></div><div class="heroText"><small>Mechatronics & automation <i></i> ${data.location}</small><h1>${data.name.split(" ").slice(0,2).join(" ")}<br>${data.name.split(" ").at(-1)}<em>.</em></h1><p>${data.positioning}</p><div class="actions"><a class="cta" href="Yehia-Talaat-CV.pdf">View CV ↗</a><a href="#contact">Contact me ↗</a></div></div><div class="credit"><span class="cover-caption"></span> <button class="motion">Pause slideshow</button></div></section><section class="block" id="experience"><h2>Internships</h2>${data.internships.map(([date,company,role,detail,award])=>`<div class="job"><small>${date}</small><div><h3>${company}</h3><strong>${role}</strong>${award ? `<span class="intern-award"><span aria-hidden="true">★</span> ${award}</span>` : ""}<p>${detail}</p></div></div>`).join("")}</section><div id="projects" class="band"><h2>Featured projects</h2></div>${data.projects.slice(0,4).map(project).join("")}<section class="block"><h2>More projects</h2><div class="grid">${data.projects.slice(4).map(project).join("")}</div></section><section class="block" id="racing"><small>Racing team</small><h2>${data.racing[0]}</h2><h3>${data.racing[1]}</h3><p>${data.racing[2]}</p><a href="${data.racingPost}">Summit photos on LinkedIn ↗</a></section><section class="block"><h2>Skills & education</h2><h3>${data.education}</h3><p>${data.degrees.join("<br>")}</p><dl>${data.skills.map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></section><section class="block contact" id="contact"><small>Contact</small><h2>Get in touch<em>.</em></h2><a href="mailto:${data.email}">${data.email} ↗</a><a href="${data.linkedin}">LinkedIn ↗</a></section>`;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const videoObserver = new IntersectionObserver(entries=>entries.forEach(({target:v,isIntersecting})=>{
 if(isIntersecting){if(!v.src)v.src=v.dataset.src;if(!reduced.matches && !v.dataset.paused)v.play().catch(()=>{});}
 else v.pause();
}));
const frames=[...main.querySelectorAll(".cover-frame")];
const motion=main.querySelector(".motion");
const caption=main.querySelector(".cover-caption");
let slide=0, paused=reduced.matches;
function paintCover(){
 frames.forEach((frame,i)=>{frame.classList.toggle("current",i===slide);frame.setAttribute("aria-hidden",i!==slide)});
 caption.textContent=data.coverSlides[slide][1];
 motion.textContent=paused?"Play slideshow":"Pause slideshow";
}
motion.onclick=()=>{paused=!paused;paintCover()};
reduced.addEventListener("change",()=>{paused=reduced.matches;paintCover()});
paintCover();
setInterval(()=>{if(!paused&&!document.hidden&&main.querySelector("#home").getBoundingClientRect().bottom>0 && scrollY<innerHeight){slide=(slide+1)%frames.length;paintCover()}},5500);
reduced.onchange=()=>{if(reduced.matches)document.querySelectorAll("video").forEach(v=>v.pause())};
for(const p of data.projects){
 const a=document.getElementById(p.id),screen=a.querySelector(".screen"),buttons=[...a.querySelectorAll(".tabs button")];
 function show(type){
  screen.querySelectorAll("video").forEach(v=>{videoObserver.unobserve(v);v.pause()});
  buttons.forEach(b=>b.setAttribute("aria-pressed",b.dataset.type===type));
  screen.dataset.rotate = String(["Photos","CAD"].includes(type));const files=p.media[type]||[];
  screen.innerHTML=type==="Documentation" ? `<a class="report" href="${mediaPath(p,files[0])}" target="_blank" rel="noopener"><img src="${mediaPath(p,"report-preview.jpg")}" alt="Technical report preview"><strong>Read engineering report ↗</strong></a>` : files.length?files.map((file,i)=>type==="Video"?`<video controls muted playsinline loop preload="none" data-src="${mediaPath(p,file)}"></video>`:`<img loading="lazy" src="${mediaPath(p,file)}" alt="${p.title} — ${type} view ${i+1}">`).join(""):`<div class="empty">${p.flow?`<div class="flow">${p.flow.join(" <span>→</span> ")}</div>`:""}<small>${type} · Awaiting project media</small></div>`;
  const photoGrid=Boolean(p.photoGrid && type==="Photos");
  screen.classList.toggle("all-photos",photoGrid);
  if(photoGrid){
   screen.dataset.rotate="false";
   [...screen.querySelectorAll("img")].forEach(img=>{
    const link=document.createElement("a");link.href=img.src;link.target="_blank";link.rel="noopener";img.replaceWith(link);link.append(img);
    const caption=p.photoCaptions?.[img.src.split("--").pop()];
    if(caption){
     const figure=document.createElement("figure"),label=document.createElement("figcaption");
     label.textContent=caption;figure.style.margin="0";link.replaceWith(figure);figure.append(link,label);
    }
   });
  }
  screen.scrollLeft=0;screen.querySelectorAll("video").forEach(v=>videoObserver.observe(v));
  a.querySelector(".pager")?.remove();
  if (files.length > 1 && !photoGrid) {
   const nav = document.createElement("div");
   nav.className = "pager";
   nav.setAttribute("role", "group");
   nav.setAttribute("aria-label", p.title + " gallery views");
   files.forEach((file, i) => {
    const button = document.createElement("button");
    button.textContent = type==="Video" && p.videoLabels ? p.videoLabels[i] : i + 1;
    button.setAttribute("aria-label", "Show " + type + " " + (i + 1) + " of " + files.length);
    button.onclick = () => { screen.scrollLeft = screen.children[i].offsetLeft - screen.children[0].offsetLeft; };
    nav.append(button);
   });
   const updatePage = () => {
    const current = Math.round(screen.scrollLeft / screen.clientWidth);
    [...nav.children].forEach((button, i) => button.setAttribute("aria-current", String(i === current)));
   };
   screen.onscroll = updatePage;
   a.querySelector(".visual").append(nav);
   updatePage();
  } else {
   screen.onscroll = null;
  }
 }
 buttons.forEach(b=>b.onclick=()=>show(b.dataset.type));show(buttons.find(b=>b.getAttribute("aria-pressed")==="true")?.dataset.type || "Media");
}
for(const p of data.projects.filter(p=>p.caption)){
 const caption=document.createElement("small");caption.className="caption";caption.textContent=p.caption;
 document.querySelector("#"+p.id+" .visual").append(caption);
}
for(const story of data.photoStories){
 const target=document.querySelector(story.target);
 const section=document.createElement("section");section.className="photo-story";
 const heading=document.createElement("h3");heading.textContent=story.title;if(!target.matches(".job"))section.append(heading);
 const rail=document.createElement("div");rail.className=target.matches(".job")?"intern-photos":"photo-rail";section.append(rail);
 for(const [src,caption] of story.photos){
  const figure=document.createElement("figure"),link=document.createElement("a"),img=new Image(),label=document.createElement("figcaption");
  img.src=src;img.alt=caption;img.loading="lazy";link.href=src;link.append(img);label.textContent=caption;figure.append(link,label);rail.append(figure);
 }
 if(target.matches(".job"))target.lastElementChild.append(section);else if(target.matches(".grid"))target.after(section);else target.append(section);
}
const galleries = [...document.querySelectorAll(".photo-rail,.screen")];
for(const gallery of galleries){
 const control=document.createElement("button");
 control.className="rotate-control";
 let paused=false;
 function update(){
  const active=gallery.children.length>1 && (gallery.matches(".photo-rail") || gallery.dataset.rotate==="true");
  control.hidden=!active || reduced.matches;
  control.textContent=paused?"Resume slideshow":"Pause slideshow";
 }
 control.onclick=()=>{paused=!paused;update()};
 gallery.after(control);
 new MutationObserver(update).observe(gallery,{childList:true,attributes:true,attributeFilter:["data-rotate"]});
 reduced.addEventListener("change",update);update();
 setInterval(()=>{
  const box=gallery.getBoundingClientRect();
  if(document.hidden||control.hidden||paused||gallery.matches(":hover,:focus-within")||box.bottom<0||box.top>innerHeight)return;
  const slides=[...gallery.children],first=slides[0].offsetLeft;
  const index=slides.findIndex(el=>el.offsetLeft-first>gallery.scrollLeft+4);
  gallery.scrollTo({left:index<0?0:slides[index].offsetLeft-first,behavior:"smooth"});
 },4500);
}
