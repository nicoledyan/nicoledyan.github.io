(()=>{
const reduced=matchMedia('(prefers-reduced-motion: reduce)'),clamp=x=>Math.min(1,Math.max(0,x)),lerp=(a,b,t)=>a+(b-a)*t;
function distance(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1];const t=clamp(((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy||1));return [Math.hypot(x-a[0]-dx*t,y-a[1]-dy*t),t]}
function limb(x,y,a,b,r0,r1){const [d,t]=distance(x,y,a,b);return d<lerp(r0,r1,t)}
function figurePart(x,y,j){
 const [head,neck,sl,sr,el,er,wl,wr,hl,hr,kl,kr,al,ar,tl,tr]=j;
 const oval=(p,rx,ry)=>((x-p[0])/rx)**2+((y-p[1])/ry)**2<1;
 // A dancer-inspired silhouette: a tapered leotard, curved waist, and a distinct swept-up bun.
 const bun=[head[0]+3.4,head[1]-7.2];
 if(oval(bun,3.2,3.3)||(oval([head[0]+.4,head[1]-2],5.55,4.7)&&y<head[1]-.6))return 'hair';
 if(oval(head,4.65,6.3)||limb(x,y,head,neck,1.9,2.1))return 'skin';
 const a=[(sl[0]+sr[0])/2,(sl[1]+sr[1])/2-1.5],b=[(hl[0]+hr[0])/2,(hl[1]+hr[1])/2+1.2];
 const [d,t]=distance(x,y,a,b);
 const width=t<.42?lerp(7.9,4.9,t/.42):lerp(4.9,9.1,(t-.42)/.58);
 if(d<width&&y>=Math.min(a[1],b[1])-2&&y<=Math.max(a[1],b[1])+3)return 'body';
 if(limb(x,y,sl,el,2.6,1.85)||limb(x,y,el,wl,1.85,1.15)||limb(x,y,sr,er,2.6,1.85)||limb(x,y,er,wr,1.85,1.15)||oval(wl,1.55,1.8)||oval(wr,1.55,1.8))return 'skin';
 if(limb(x,y,hl,kl,4.0,2.45)||limb(x,y,kl,al,2.6,1.65)||limb(x,y,hr,kr,4.0,2.45)||limb(x,y,kr,ar,2.6,1.65)||limb(x,y,al,tl,1.65,1.35)||limb(x,y,ar,tr,1.65,1.35))return 'body';
 return '';
}

const cache=new WeakMap();
function fit(c){let r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);let w=Math.round(r.width),h=Math.round(r.height);if(!w||!h)return null;let m=cache.get(c);if(!m||m.w!==w||m.h!==h){c.width=w*d;c.height=h*d;const ctx=c.getContext('2d');ctx.setTransform(d,0,0,d,0,0);m={w,h,ctx};cache.set(c,m)}return m}
let scrolled=0,frame=0,sigCache=null,lastT=0;
const poseAt=p=>{let u=clamp(p)*(seq.length-1),i=Math.min(seq.length-2,Math.floor(u)),f=u-i,t=f*f*(3-2*f);return seq[i].pts.map((a,k)=>a.map((v,l)=>lerp(v,seq[i+1].pts[k][l],t)))};
// Literal FIGlet-style character patterns from the two selected reference fonts.
const fontPatterns={"doom": [[" _   _ _           _", "| \\ | (_)         | |", "|  \\| |_  ___ ___ | | ___", "| . ` | |/ __/ _ \\| |/ _ \\", "| |\\  | | (_| (_) | |  __/", "\\_| \\_/_|\\___\\___/|_|\\___|"], ["  ___             _     _", " / _ \\           (_)   | |", "/ /_\\ \\_ ____   ___  __| |___ ___  ___  _ __", "|  _  | '__\\ \\ / / |/ _` / __/ __|/ _ \\| '_ \\", "| | | | |   \\ V /| | (_| \\__ \\__ \\ (_) | | | |", "\\_| |_/_|    \\_/ |_|\\__,_|___/___/\\___/|_| |_|"]], "nscript": [[" ,ggg, ,ggggggg,", "dP\"\"Y8,8P\"\"\"\"\"Y8b                               ,dPYb,", "Yb, `8dP'     `88                               IP'`Yb", " `\"  88'       88   gg                          I8  8I", "     88        88   \"\"                          I8  8'", "     88        88   gg     ,gggg,    ,ggggg,    I8 dP   ,ggg,", "     88        88   88    dP\"  \"Yb  dP\"  \"Y8ggg I8dP   i8\" \"8i", "     88        88   88   i8'       i8'    ,8I   I8P    I8, ,8I", "     88        Y8,_,88,_,d8,_    _,d8,   ,d8'  ,d8b,_  `YbadP'", "     88        `Y88P\"\"Y8P\"\"Y8888PPP\"Y8888P\"    8P'\"Y88888P\"Y888"], ["           ,ggg,", "          dP\"\"8I                                           8I", "         dP   88                                           8I", "        dP    88                              gg           8I", "       ,8'    88                              \"\"           8I", "       d88888888    ,gggggg,     ggg    gg    gg     ,gggg,8I    ,g,       ,g,       ,ggggg,     ,ggg,,ggg,", " __   ,8\"     88    dP\"\"\"\"8I    d8\"Yb   88bg  88    dP\"  \"Y8I   ,8'8,     ,8'8,     dP\"  \"Y8ggg ,8\" \"8P\" \"8,", "dP\"  ,8P      Y8   ,8'    8I   dP  I8   8I    88   i8'    ,8I  ,8'  Yb   ,8'  Yb   i8'    ,8I   I8   8I   8I", "Yb,_,dP       `8b,,dP     Y8,,dP   I8, ,8I  _,88,_,d8,   ,d8b,,8'_   8) ,8'_   8) ,d8,   ,d8'  ,dP   8I   Yb,", " \"Y8P\"         `Y88P      `Y88\"     \"Y8P\"   8P\"\"Y8P\"Y8888P\"`Y8P' \"YY8P8PP' \"YY8P8PP\"Y8888P\"    8P'   8I   `Y8"]]};
let artStyle='nscript';
try{if(fontPatterns[localStorage.getItem('signal-lettering-v2')])artStyle=localStorage.getItem('signal-lettering-v2')}catch{}
function sourcePoints(w,h){
 const blocks=fontPatterns[artStyle],cols=Math.max(...blocks.flat().map(r=>r.length));
 const totalRows=blocks.reduce((n,b)=>n+b.length,0)+1.65;
 const maxWidth=w*(w<650?.99:.87);
 const ratio=artStyle==='nscript'?(w<650?.44:.56):.61;
 const fs=Math.min(maxWidth/(cols*ratio),h*.65/(totalRows*.93),artStyle==='doom'?32:20);
 const dx=fs*ratio,dy=fs*.93,pts=[];
 let y=(h-totalRows*dy)/2+dy*.5;
 for(const block of blocks){
   const width=Math.max(...block.map(r=>r.length));const x=(w-width*dx)/2+dx*.5;
   for(const row of block){for(let i=0;i<row.length;i++)if(row[i]!==' ')pts.push([x+i*dx,y,row[i]]);y+=dy}
   y+=dy*1.65;
 }
 return {pts,fs,dx};
}
function targetPoints(w,h,j){
 // An outline of the same character grid, not a raster of a filled silhouette.
 // Preserve the width of a monospace cell and draw slashes along the local contour.
 const span=Math.max(18,Math.min(w*(w<650?.79:.55),h*.62,410));
 const fs=Math.max(w<650?7.4:6.6,Math.min(12,span/33)),dx=fs*.61,dy=fs*.91;
 const scale=span/108,cols=Math.ceil(span/dx),rows=Math.ceil(span/dy);
 const ox=(w-cols*dx)/2+dx*.5,oy=(h-rows*dy)/2+dy*.5;
 const at=(c,r)=>figurePart((c+.5)*dx/scale-4,(r+.5)*dy/scale-4,j);
 const out=[];
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
  const part=at(c,r);if(!part)continue;
  const l=!!at(c-1,r),rr=!!at(c+1,r),u=!!at(c,r-1),d=!!at(c,r+1);
  const edge=!(l&&rr&&u&&d);
  let mark,alpha=edge?1:.72;
  if(edge){
   const nx=Number(l)-Number(rr),ny=Number(u)-Number(d);
   mark=nx&&ny?(nx===ny?'/':'\\'):nx?'|':ny?(d?'_':'-'):'.';
   if(artStyle==='nscript'&&((c*7+r*11)%13===0))mark=['.',"'",','][r%3];
  }else{
   // A few fine internal marks give the leotard, hair and limbs dimension.
   const seam=(part==='hair'&&((c+r)%2===0||at(c,r+1)!=='hair'))||(part==='body'&&((c+2*r)%4===0||at(c,r-1)==='skin'));
   if(!seam)continue;
   mark=part==='hair'?"'":(c+r)%3===0?'-':'.';
   alpha=part==='hair'?.95:.67;
  }
  out.push([ox+c*dx,oy+r*dy,mark,part,alpha]);
 }
 return {pts:out,fs};
}
function signal(p){
 const c=document.querySelector('#signal-art'),m=fit(c);if(!m)return;
 const {ctx,w,h}=m;ctx.clearRect(0,0,w,h);
 if(!sigCache||sigCache.w!==w||sigCache.h!==h){sigCache={...sourcePoints(w,h),w,h}}
 let {pts,fs,dx}=sigCache;
 let t=clamp(p/.48);t=t*t*(3-2*t);
 const target=targetPoints(w,h,poseAt(clamp((p-.5)*2))),dest=target.pts;
 const total=Math.max(pts.length,dest.length),size=lerp(fs,target.fs,t);
 ctx.font=(w<650?'600 ':'')+size+'px Mono,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let i=0;i<total;i++){
   const a=pts[i%pts.length],b=dest[i%dest.length];if(!a||!b)continue;
   const aa=i<pts.length?1:0,bb=i<dest.length?b[4]:0;
   const drift=Math.sin(i*1.618)*Math.sin(t*Math.PI)*Math.min(w,h)*.055;
   ctx.globalAlpha=lerp(aa,bb,t);ctx.fillStyle=t<.48?'#f0edf5':b[3]==='skin'?'#f0edf5':'#e1d4fc';
   const glyph=t>(.32+((i*37)%67)/180)?b[2]:a[2];
   ctx.fillText(glyph,lerp(a[0],b[0],t)+drift,lerp(a[1],b[1],t)+Math.cos(i*.89)*drift*.6,lerp(dx,target.fs*.61,t));
 }
 ctx.globalAlpha=1;
}
const styleButtons=[...document.querySelectorAll('[data-lettering]')];
function updateStyleButtons(){styleButtons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lettering===artStyle)))}
styleButtons.forEach(b=>b.addEventListener('click',()=>{
 artStyle=b.dataset.lettering;sigCache=null;updateStyleButtons();
 try{localStorage.setItem('signal-lettering-v2',artStyle)}catch{}
 schedule();
}));
updateStyleButtons();

const opening=document.querySelector('#opening'),pin=document.querySelector('.pin');
// A higher-contrast character study, sized independently of the large hero.
const miniTree=[[50,26],[50,34],[43,37],[57,37],[34,21],[66,21],[48,5],[52,5],[46,56],[54,56],[46,74],[73,64],[46,92],[49,76],[40,95],[45,76]];
const miniWarrior=[[47,24],[48,32],[40,35],[56,35],[25,35],[73,35],[10,35],[90,35],[43,54],[54,54],[25,72],[72,73],[24,91],[88,91],[15,94],[96,94]];
const miniSeated=[[50,23],[50,31],[42,35],[58,35],[36,52],[64,52],[23,66],[77,66],[45,62],[55,62],[24,76],[76,76],[56,84],[44,84],[67,84],[33,84]];
function mini(c,j){
 let m=fit(c);if(!m)return;
 let {ctx,w,h}=m;ctx.clearRect(0,0,w,h);
 // Fit to the visible anatomy rather than a mostly empty square.
 let minX=105,minY=105,maxX=-5,maxY=-5;
 for(let y=-3;y<103;y+=2)for(let x=-3;x<103;x+=2)if(figurePart(x,y,j)){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}
 const scale=Math.min((w-8)/(maxX-minX+5),(h-8)/(maxY-minY+5));
 const ox=(w-(maxX-minX)*scale)/2-minX*scale,oy=(h-(maxY-minY)*scale)/2-minY*scale;
 const step=Math.max(4.2,Math.min(6,w/16)), dx=step*.62,dy=step*.77;
 const marks={hair:'##@#',skin:'++*=+',body:'##+=##:='};
 ctx.font='700 '+step+'px Mono,monospace';ctx.textAlign='center';ctx.textBaseline='middle';
 for(let y=dy/2,r=0;y<h;y+=dy,r++)for(let x=dx/2,k=0;x<w;x+=dx,k++){
 const part=figurePart((x-ox)/scale,(y-oy)/scale,j);
 if(part){ctx.fillStyle=part==='skin'?'#f5eefb':part==='hair'?'#d5c1ff':'#c0a9f3';const g=marks[part];ctx.fillText(g[(k+r*3)%g.length],x,y)}
 }
}
const miniPoses=[{name:'Warrior II',pts:miniWarrior},{name:'Tree',pts:miniTree},{name:'Seated meditation',pts:miniSeated}];
const seq=miniPoses;
const interactiveFigures=[['work-guide',0],['about-guide',1],['rest',2]].map(([id,index])=>({canvas:document.getElementById(id),index}));
function paintFigure(f){const pose=miniPoses[f.index];mini(f.canvas,pose.pts);f.canvas.parentElement.setAttribute('aria-label',pose.name+' yoga figure. Change pose.')}
function paintStatic(){interactiveFigures.forEach(paintFigure)}
interactiveFigures.forEach(f=>f.canvas.parentElement.addEventListener('click',()=>{
 f.index=(f.index+1)%miniPoses.length;paintFigure(f);
 if(!reduced.matches&&f.canvas.animate)f.canvas.animate([{opacity:.15,transform:'scale(.94)'},{opacity:1,transform:'scale(1)'}],{duration:350,easing:'ease-out'});
}));
function draw(){signal(lastT);
for(const e of document.querySelectorAll('[data-motion]')){let r=e.getBoundingClientRect(),p=clamp((innerHeight-r.top)/(innerHeight+r.height*.7));e.style.setProperty('--p',reduced.matches?.5:p)}
}
function render(){frame=0;let p=reduced.matches?0:scrolled;let delta=p-lastT;lastT=reduced.matches?p:lastT+delta*.23;if(Math.abs(delta)<.002)lastT=p;draw();if(Math.abs(p-lastT)>.002&&!reduced.matches)frame=requestAnimationFrame(render)}
function schedule(){if(!frame)frame=requestAnimationFrame(render)}
function sync(){let d=Math.max(1,opening.offsetHeight-pin.offsetHeight);scrolled=clamp((scrollY-opening.offsetTop+document.querySelector('.nav').offsetHeight)/d);schedule()}
addEventListener('scroll',sync,{passive:true});addEventListener('resize',()=>{sigCache=null;paintStatic();sync()},{passive:true});reduced.addEventListener?.('change',sync);Promise.all([document.fonts.load('700 48px Plex'),document.fonts.load('12px Mono'),document.fonts.ready]).then(()=>{sigCache=null;paintStatic();sync()});paintStatic();sync();
})();