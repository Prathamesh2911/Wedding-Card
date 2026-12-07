/* Prajakta & Ganesh — wedding invitation interactions */

"use strict";
// -----------------------------------------------------------------------------
// Invitation data and shared settings
// -----------------------------------------------------------------------------
const MAP_URL="https://maps.app.goo.gl/88tasizw7QcJQj5v6";
const photoNames=["photo1.jpg","photo2.jpg","photo3.jpg","photo4.jpg","photo5.jpg"];
const photoCaptions=["A moment to remember","A moment to remember","A moment to remember","A moment to remember","A moment to remember"];
const reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const opening=document.getElementById("opening"), openButton=document.getElementById("openInvite");
let opened=false;
// -----------------------------------------------------------------------------
// Envelope opening and ambient effects
// -----------------------------------------------------------------------------
function openInvitation(){
 if(opened)return;opened=true;
 openButton.classList.add("opening");
 window.setTimeout(()=>{opening.classList.add("opened");document.body.style.overflow="";startEffects();},850);
}
document.body.style.overflow="hidden";
openButton.addEventListener("click",openInvitation);
openButton.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openInvitation();}});
function startEffects(){
 if(reducedMotion)return;
 const petalRoot=document.getElementById("petals"),sparkRoot=document.getElementById("sparkles");
 const petalCount=innerWidth<700?10:18;
 for(let i=0;i<petalCount;i++){const p=document.createElement("i");p.className="petal";p.style.left=(Math.random()*100)+"%";p.style.animationDuration=(18+Math.random()*18)+"s";p.style.animationDelay=(-Math.random()*28)+"s";p.style.setProperty("--drift",(Math.random()*130-65)+"px");p.style.transform="rotate("+Math.random()*360+"deg)";petalRoot.appendChild(p);}
 for(let i=0;i<30;i++){const s=document.createElement("i");s.className="spark";s.style.left=(Math.random()*100)+"%";s.style.top=(Math.random()*100)+"%";s.style.setProperty("--duration",(2+Math.random()*4)+"s");s.style.animationDelay=(-Math.random()*5)+"s";sparkRoot.appendChild(s);}
}
// -----------------------------------------------------------------------------
// Toast messages and live countdown
// -----------------------------------------------------------------------------
function showToast(message){const t=document.getElementById("toast");t.textContent=message;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
// Wedding moment is fixed to India Standard Time (UTC+05:30), wherever guests are.
const target=Date.parse("2026-12-27T11:45:00+05:30");
function updateCountdown(){
 const diff=target-Date.now();
 if(diff<=0){document.getElementById("countGrid").hidden=true;document.getElementById("marriedMessage").hidden=false;return;}
 const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};
 Object.entries(vals).forEach(([id,val])=>document.getElementById(id).textContent=String(val).padStart(2,"0"));
}
updateCountdown();setInterval(updateCountdown,1000);
// -----------------------------------------------------------------------------
// Calendar download and wish lantern interaction
// -----------------------------------------------------------------------------
const events=[
 {name:"Engagement",date:"2026-12-27",time:"07:30",display:"7.30 am"},
 {name:"Haldi",date:"2026-12-27",time:"09:30",display:"9.30 am"},
 {name:"Wedding",date:"2026-12-27",time:"11:45",display:"11.45 am"}
];
function downloadCalendar(){
 const stamp=new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d{3}/,"");
 const esc=s=>s.replace(/\\/g,"\\\\").replace(/,/g,"\\,").replace(/;/g,"\\;").replace(/\n/g,"\\n");
 const entries=events.map((ev,i)=>`BEGIN:VEVENT\nUID:wedding-${i+1}-prajakta-ganesh@invitation.local\nDTSTAMP:${stamp}\nDTSTART;TZID=Asia/Kolkata:${ev.date.replace(/-/g,"")}T${ev.time.replace(":","")}00\nSUMMARY:${esc(ev.name)}\nLOCATION:${esc("Hriday Banquet Hall, plot no 188, Spine Rd, Sant Nagar, Sector Number 4, Moshi, Pimpri-Chinchwad, Maharashtra 411070")}\nURL:${MAP_URL}\nEND:VEVENT`).join("\n");
 const ics=`BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//Wedding Invitation//Prajakta and Ganesh//EN\nCALSCALE:GREGORIAN\n${entries}\nEND:VCALENDAR`;
 const blob=new Blob([ics],{type:"text/calendar;charset=utf-8"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="Prajakta-Ganesh-Wedding.ics";document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
}
document.getElementById("calendarBtn").addEventListener("click",downloadCalendar);
document.getElementById("lanternBtn").addEventListener("click",()=>{
 for(let i=0;i<3;i++){const l=document.createElement("div");l.className="lantern";l.style.left=(25+i*25+Math.random()*8)+"%";l.style.setProperty("--side",(Math.random()*100-50)+"px");l.style.animationDelay=(i*.35)+"s";document.body.appendChild(l);setTimeout(()=>l.remove(),8000);}
});
// -----------------------------------------------------------------------------
// Optional photo gallery and lightbox
// -----------------------------------------------------------------------------
const album=document.getElementById("album"),grid=document.getElementById("photoGrid"),loadedPhotos=[];
photoNames.forEach((src,index)=>{
 const img=new Image();img.src=src;img.alt="Wedding photograph "+(index+1);img.loading="lazy";
 img.onload=()=>{
  loadedPhotos[index]={src,alt:img.alt,position:"center"};
  const fig=document.createElement("figure");fig.className="photo-frame reveal";
  const display=new Image();display.src=src;display.alt=img.alt;display.loading="lazy";display.style.objectPosition="center";
  display.addEventListener("click",()=>openLightbox(index));
  fig.appendChild(display);grid.appendChild(fig);album.hidden=false;
  if(!reducedMotion)observer.observe(fig);else fig.classList.add("visible");
 };
});
const lightbox=document.getElementById("lightbox"),lightboxImage=document.getElementById("lightboxImage"),photoCount=document.getElementById("photoCount");
let currentPhoto=0,touchStartX=0;
function availablePhotoIndices(){return loadedPhotos.map((p,i)=>p?i:null).filter(i=>i!==null);}
function openLightbox(index){if(!loadedPhotos[index])return;currentPhoto=index;renderLightbox();lightbox.hidden=false;document.getElementById("closePhoto").focus();}
function renderLightbox(){lightboxImage.src=loadedPhotos[currentPhoto].src;lightboxImage.alt=loadedPhotos[currentPhoto].alt;photoCount.textContent=(availablePhotoIndices().indexOf(currentPhoto)+1)+" / "+availablePhotoIndices().length;}
function movePhoto(dir){const ids=availablePhotoIndices();if(!ids.length)return;let pos=ids.indexOf(currentPhoto);pos=(pos+dir+ids.length)%ids.length;currentPhoto=ids[pos];renderLightbox();}
function closeLightbox(){lightbox.hidden=true;}
document.getElementById("prevPhoto").addEventListener("click",()=>movePhoto(-1));
document.getElementById("nextPhoto").addEventListener("click",()=>movePhoto(1));
document.getElementById("closePhoto").addEventListener("click",closeLightbox);
lightbox.addEventListener("click",e=>{if(e.target===lightbox)closeLightbox();});
lightbox.addEventListener("touchstart",e=>{touchStartX=e.changedTouches[0].screenX;},{passive:true});
lightbox.addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-touchStartX;if(Math.abs(dx)>45)movePhoto(dx<0?1:-1);},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!lightbox.hidden)closeLightbox();if(!lightbox.hidden&&e.key==="ArrowRight")movePhoto(1);if(!lightbox.hidden&&e.key==="ArrowLeft")movePhoto(-1);});
// -----------------------------------------------------------------------------
// Scroll reveal, candle glow, and floral trail animation
// -----------------------------------------------------------------------------
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>{if(reducedMotion)el.classList.add("visible");else observer.observe(el);});
if(!reducedMotion){
 const canvas=document.getElementById("glow"),ctx=canvas.getContext("2d");let points=[],mouse={x:-100,y:-100,active:false},raf=0,lastDraw=0,idleTimer=0;
 const finePointer=matchMedia("(hover: hover) and (pointer: fine)").matches;
 function resizeCanvas(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;canvas.style.width=innerWidth+"px";canvas.style.height=innerHeight+"px";ctx.setTransform(dpr,0,0,dpr,0,0);}
 resizeCanvas();addEventListener("resize",resizeCanvas,{passive:true});
 function addGlowPoint(x,y){points.push({x,y,a:1,r:Math.random()*3+2,seed:Math.random()*6.28});if(points.length>18)points.shift();mouse.x=x;mouse.y=y;mouse.active=true;wakeGlow();}
 function wakeGlow(){if(!raf)raf=requestAnimationFrame(drawGlow);clearTimeout(idleTimer);idleTimer=setTimeout(()=>{mouse.active=false;if(!points.length&&raf){cancelAnimationFrame(raf);raf=0;ctx.clearRect(0,0,innerWidth,innerHeight);}},1800);}
 if(finePointer){addEventListener("mousemove",e=>addGlowPoint(e.clientX,e.clientY),{passive:true});}
 else{addEventListener("pointerdown",e=>{if(e.pointerType!=="mouse")addGlowPoint(e.clientX,e.clientY);},{passive:true});}
 function drawGlow(now){raf=0;if(now-lastDraw<28){raf=requestAnimationFrame(drawGlow);return;}lastDraw=now;ctx.clearRect(0,0,innerWidth,innerHeight);
  if(mouse.active){const flicker=.92+Math.sin(now*.009)*.06+Math.sin(now*.023)*.025;const g=ctx.createRadialGradient(mouse.x,mouse.y,0,mouse.x,mouse.y,54*flicker);g.addColorStop(0,"rgba(255,220,157,.20)");g.addColorStop(.28,"rgba(224,180,105,.10)");g.addColorStop(1,"rgba(224,180,105,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(mouse.x,mouse.y,54*flicker,0,Math.PI*2);ctx.fill();}
  points.forEach(p=>{const alpha=p.a*.19;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*5);g.addColorStop(0,"rgba(255,222,166,"+alpha+")");g.addColorStop(1,"rgba(205,151,75,0)");ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*5,0,Math.PI*2);ctx.fill();p.a*=.90;});points=points.filter(p=>p.a>.035);
  if(points.length||mouse.active)raf=requestAnimationFrame(drawGlow);
 }
}
const planeSvg=document.getElementById("planeLayer"),planePath=document.getElementById("planePath"),planeTrail=document.getElementById("planeTrail"),planeGroup=document.getElementById("planeGroup");
let pathLength=0,planeFrame=0;
function buildPlanePath(){
 const height=Math.max(document.documentElement.scrollHeight,innerHeight),width=innerWidth;
 planeSvg.setAttribute("viewBox",`0 0 ${width} ${height}`);planeSvg.style.height=height+"px";
 const x1=width*.1,x2=width*.9;
 const d=`M ${x1} 0 C ${width*.92} ${height*.12}, ${width*.08} ${height*.20}, ${x2} ${height*.30} S ${width*.08} ${height*.48}, ${x1} ${height*.60} S ${width*.92} ${height*.82}, ${x2} ${height}`;
 planePath.setAttribute("d",d);planeTrail.setAttribute("d",d);pathLength=planePath.getTotalLength();planePath.style.strokeDasharray="4 8";planeTrail.style.strokeDasharray="4 8";
}
function updatePlane(){
 if(!pathLength)return;
 const scroll=scrollY,screenY=innerHeight*.42,docY=scroll+screenY;
 const fraction=Math.max(0,Math.min(1,docY/Math.max(1,document.documentElement.scrollHeight)));
 const p=planePath.getPointAtLength(pathLength*fraction),p2=planePath.getPointAtLength(Math.min(pathLength,pathLength*fraction+3));
 const angle=Math.atan2(p2.y-p.y,p2.x-p.x)*180/Math.PI;
 planeGroup.setAttribute("transform",`translate(${p.x} ${p.y}) rotate(${angle}) scale(.72)`);
 planeTrail.style.strokeDasharray=`${pathLength*fraction} ${pathLength}`;
 planeTrail.style.strokeDashoffset="0";
}
function requestPlane(){if(planeFrame)return;planeFrame=requestAnimationFrame(()=>{planeFrame=0;updatePlane();});}
buildPlanePath();updatePlane();addEventListener("scroll",requestPlane,{passive:true});addEventListener("resize",()=>{buildPlanePath();requestPlane();},{passive:true});
if("ResizeObserver"in window){new ResizeObserver(()=>{buildPlanePath();requestPlane();}).observe(document.body);}
