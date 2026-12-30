/* Studio engine: a timeline of layers drawn on a 720x1280 canvas. No UI code here. */
(function(g){
const W=720,H=1280;
const clamp=(u,a=0,b=1)=>u<a?a:u>b?b:u;
const ease=u=>{u=clamp(u);return u*u*(3-2*u)};
const easeOut=u=>{u=clamp(u);return 1-Math.pow(1-u,3)};
const isAr=s=>/[\u0600-\u06FF]/.test(s||'');

/* ---------- images ---------- */
const IMG={};
function img(src){
  if(!src)return null;
  let i=IMG[src];
  if(!i){i=new Image();if(/^https?:/.test(src))i.crossOrigin='anonymous';i.src=src;IMG[src]=i}
  return i;
}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
const FOILS=Object.fromEntries([["ذهبي", ["#d9ad45", "#b98a22", "#e8c866", "#a8761a"]], ["ذهبي فاتح", ["#f0d98c", "#d9b855", "#f7e8ae", "#c9a243"]], ["ذهبي قديم", ["#b99a52", "#8f7230", "#cfb56e", "#7d6226"]], ["شمبانيا", ["#f3e3c3", "#dcc79b", "#faf0d8", "#cdb585"]], ["ذهبي وردي", ["#e2a98a", "#c98563", "#efc2a6", "#bd7650"]], ["روز غولد غامق", ["#c98a82", "#a96a63", "#dba59d", "#9a5c56"]], ["نحاسي", ["#cf9570", "#b06a45", "#dfae90", "#9c5835"]], ["برونزي", ["#a8794a", "#7d5530", "#c19467", "#6b4627"]], ["فضي", ["#c4c9ce", "#98a0a8", "#d6dadf", "#818890"]], ["فضي أزرق", ["#b9c6d8", "#8ea1bb", "#cfd9e7", "#7a8ea9"]], ["أخضر مذهّب", ["#9aa66b", "#6f7e45", "#b7c184", "#5f6d3a"]], ["بنفسجي لامع", ["#9a7bb5", "#71538f", "#b79bcf", "#5f437d"]]].map(f=>['foil:'+f[0],f[1]]));
function paintFill(g,col,w){const st=FOILS[col];if(!st)return col;const gr=g.createLinearGradient(-w/2,-w/6,w/2,w/6),a=[st[3],st[0],st[2],st[1],st[0],st[2],st[3]];a.forEach((v,i)=>gr.addColorStop(i/(a.length-1),v));return gr}
const FADE={};
function faded(pic,w,h,shape,f){
  const key=(pic.src||'')+'|'+Math.round(w)+'|'+Math.round(h)+'|'+shape+'|'+f;if(FADE[key])return FADE[key];
  const pw=pic.naturalWidth||pic.width,ph=pic.naturalHeight||pic.height;
  const k=Math.min(1,1000/Math.max(w,h)),W=Math.max(1,Math.round(w*k)),H=Math.max(1,Math.round(h*k));
  const t=document.createElement('canvas');t.width=W;t.height=H;const g=t.getContext('2d');
  const s=Math.max(W/pw,H/ph);if(shape)g.drawImage(pic,(W-pw*s)/2,(H-ph*s)/2,pw*s,ph*s);else g.drawImage(pic,0,0,W,H);
  g.globalCompositeOperation='destination-in';const stop=Math.min(.5,f/2);
  if(shape==='circle'){g.translate(W/2,H/2);g.scale(W/2,H/2);const r=g.createRadialGradient(0,0,Math.max(0,1-f),0,0,1);r.addColorStop(0,'#000');r.addColorStop(1,'#0000');g.fillStyle=r;g.fillRect(-1,-1,2,2)}
  else for(const[x1,y1]of[[W,0],[0,H]]){const l=g.createLinearGradient(0,0,x1,y1);l.addColorStop(0,'#0000');l.addColorStop(stop,'#000');l.addColorStop(1-stop,'#000');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(0,0,W,H)}
  return FADE[key]=t;
}
const TINT={};
function tinted(src,color){
  const i=img(src);if(!ok(i))return null;
  const k=src+'|'+color;if(TINT[k])return TINT[k];
  const c=document.createElement('canvas');c.width=i.naturalWidth;c.height=i.naturalHeight;
  const x=c.getContext('2d');x.drawImage(i,0,0);x.globalCompositeOperation='source-in';x.translate(c.width/2,c.height/2);x.fillStyle=paintFill(x,color,c.width);x.fillRect(-c.width/2,-c.height/2,c.width,c.height);
  return TINT[k]=c;
}
const ATLAS={}; // ring atlas metadata json cache
function atlasMeta(src){
  if(ATLAS[src]!==undefined)return ATLAS[src];
  ATLAS[src]=null;
  fetch(src.replace(/\.(webp|png)$/,'.json')).then(r=>r.json()).then(j=>ATLAS[src]=j).catch(()=>{ATLAS[src]=null});
  return null;
}

/* ---------- Arabic stretch (tatweel) ---------- */
const NOJOIN='ادذرزوةءأإآؤى';
function stretch(s,n){
  if(!n||n<=0||!isAr(s))return s;
  const chars=[...s];const spots=[];
  for(let i=0;i<chars.length-1;i++){
    const a=chars[i],b=chars[i+1];
    if(/[\u0621-\u064A]/.test(a)&&!NOJOIN.includes(a)&&/[\u0621-\u064A]/.test(b))spots.push(i);
  }
  if(!spots.length)return s;
  // spread n tatweels over the spots, favouring the middle ones
  const per=Math.max(1,Math.round(n/spots.length));
  let left=n;const out=[];
  for(let i=0;i<chars.length;i++){
    out.push(chars[i]);
    if(spots.includes(i)&&left>0){const k=Math.min(per,left);out.push('\u0640'.repeat(k));left-=k}
  }
  return out.join('');
}

/* ---------- layer drawing ---------- */
const LC=document.createElement('canvas');LC.width=W;LC.height=H;const lc=LC.getContext('2d');
const MC=document.createElement('canvas');MC.width=W;MC.height=H;const mc=MC.getContext('2d');

function maskReveal(mode,u,box){
  const [x0,y0,x1,y1]=box,edge=70;
  mc.clearRect(0,0,W,H);mc.fillStyle='#000';let gr;
  const e=ease(u);
  if(mode==='rtl'){const p=x1-(x1-x0+edge)*e;mc.fillRect(p+edge,0,W,H);gr=mc.createLinearGradient(p,0,p+edge,0);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');mc.fillStyle=gr;mc.fillRect(p,0,edge,H)}
  else if(mode==='ltr'){const p=x0+(x1-x0+edge)*e;mc.fillRect(0,0,p-edge,H);gr=mc.createLinearGradient(p-edge,0,p,0);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=gr;mc.fillRect(p-edge,0,edge,H)}
  else if(mode==='down'){const p=y0+(y1-y0+edge)*e;mc.fillRect(0,0,W,p-edge);gr=mc.createLinearGradient(0,p-edge,0,p);gr.addColorStop(0,'#000');gr.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=gr;mc.fillRect(0,p-edge,W,edge)}
  else if(mode==='up'){const p=y1-(y1-y0+edge)*e;mc.fillRect(0,p+edge,W,H);gr=mc.createLinearGradient(0,p,0,p+edge);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(1,'#000');mc.fillStyle=gr;mc.fillRect(0,p,W,edge)}
  else if(mode==='center'){const hw=(x1-x0+edge)/2*e,cx=(x0+x1)/2;mc.fillRect(cx-hw+edge/2,0,Math.max(0,2*hw-edge),H);let g1=mc.createLinearGradient(cx-hw,0,cx-hw+edge/2,0);g1.addColorStop(0,'rgba(0,0,0,0)');g1.addColorStop(1,'#000');mc.fillStyle=g1;mc.fillRect(cx-hw,0,edge/2,H);let g2=mc.createLinearGradient(cx+hw-edge/2,0,cx+hw,0);g2.addColorStop(0,'#000');g2.addColorStop(1,'rgba(0,0,0,0)');mc.fillStyle=g2;mc.fillRect(cx+hw-edge/2,0,edge/2,H)}
  lc.globalCompositeOperation='destination-in';lc.drawImage(MC,0,0);lc.globalCompositeOperation='source-over';
}

/* an animation spec: {in:'fade|rtl|ltr|up|down|center|rise|zoom|blur', out:'fade|rtl|ltr|up|down|rise|zoom|blur|none'} */
function animState(L,t){
  const tin=L.t0,din=Math.max(.01,L.inDur==null?.8:L.inDur);
  const pin=clamp((t-tin)/din);
  let pout=0;
  if(L.end!=null&&L.end>0){const dout=Math.max(.01,L.outDur==null?.6:L.outDur);pout=clamp((t-L.end)/dout)}
  return{pin,pout};
}

function drawText(L,box){
  lc.save();if(L.rot){lc.translate(L.x,L.y);lc.rotate(L.rot*Math.PI/180);lc.translate(-L.x,-L.y)}
  const lines=String(L.text==null?'':L.text).split('\n');
  const size=L.size||40,lh=(L.lh||1.35)*size;
  lc.textBaseline='middle';
  lc.fillStyle=L.color||'#fff';
  if(L.grad&&L.grad.length>1){const hh=lines.length*lh,gy0=L.y-hh/2,g=lc.createLinearGradient(0,gy0,0,gy0+hh);L.grad.forEach((c,i)=>g.addColorStop(i/(L.grad.length-1),c));lc.fillStyle=g}
  const ls=L.ls||0;
  if('letterSpacing' in lc)lc.letterSpacing=ls+'px';
  if(L.shadow){lc.shadowColor=L.shadowColor||'rgba(0,0,0,.45)';lc.shadowBlur=L.shadow}
  let x0=1e9,x1=-1e9;
  const total=lines.length;
  lines.forEach((raw,i)=>{
    const s=stretch(raw,L.stretch||0);
    const ar=isAr(s);
    lc.font=`${L.weight||400} ${size}px "${L.font||'Tajawal'}"`;
    lc.direction=ar?'rtl':'ltr';
    let w=lc.measureText(s).width,sz=size;
    const maxw=L.maxw||W-60;
    while(w>maxw&&sz>10){sz-=1;lc.font=`${L.weight||400} ${sz}px "${L.font||'Tajawal'}"`;w=lc.measureText(s).width}
    const y=L.y+(i-(total-1)/2)*lh;
    let ax=L.x;lc.textAlign='center';
    if(L.align==='left'){lc.textAlign='left'}else if(L.align==='right'){lc.textAlign='right'}
    lc.fillText(s,ax,y);
    const l=L.align==='left'?ax:L.align==='right'?ax-w:ax-w/2;
    x0=Math.min(x0,l);x1=Math.max(x1,l+w);
  });
  lc.shadowBlur=0;lc.restore();
  box[0]=x0-8;box[2]=x1+8;box[1]=L.y-(total/2)*lh-6;box[3]=L.y+(total/2)*lh+6;
}

function drawLayerContent(L,t,box){
  const k=L.kind;
  if(k==='text'){drawText(L,box);return true}
  if(k==='image'){
    const src=L.tint?tinted(L.src,L.tint):img(L.src);
    const im=L.tint?src:(ok(src)?src:null);
    if(!im)return false;
    const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
    const w=L.w||iw,h=L.h||(w*ih/iw);
    const x=L.x-w/2,y=L.y-h/2;
    lc.save();lc.translate(L.x,L.y);if(L.rot)lc.rotate(L.rot*Math.PI/180);if(L.flip||L.flipV)lc.scale(L.flip?-1:1,L.flipV?-1:1);
    if(L.sh){lc.shadowColor='rgba(0,0,0,.45)';lc.shadowBlur=18;lc.shadowOffsetY=4}
    if(L.soft){lc.drawImage(faded(im,w,h,L.shape||'',L.soft/100),-w/2,-h/2,w,h)}
    else if(L.shape){lc.save();lc.beginPath();if(L.shape==='circle')lc.ellipse(0,0,w/2,h/2,0,0,7);else lc.rect(-w/2,-h/2,w,h);lc.clip();const kk=Math.max(w/iw,h/ih);lc.drawImage(im,-iw*kk/2,-ih*kk/2,iw*kk,ih*kk);lc.restore();
      const bw=L.bw==null?12:L.bw;if(bw>0){lc.shadowColor='transparent';lc.strokeStyle=paintFill(lc,L.bcol||'#ffffff',w);lc.lineWidth=bw;lc.beginPath();if(L.shape==='circle')lc.ellipse(0,0,w/2,h/2,0,0,7);else lc.rect(-w/2,-h/2,w,h);lc.stroke()}}
    else lc.drawImage(im,-w/2,-h/2,w,h);
    lc.restore();
    box[0]=x;box[1]=y;box[2]=x+w;box[3]=y+h;return true;
  }
  if(k==='ring'){
    const im=img(L.src),meta=atlasMeta(L.src);
    if(!ok(im)||!meta)return false;
    L._mblend=meta.blend||'';
    const n=meta.n,fps=(L.fps||meta.fps||30)*(L.speed||1);
    let f=Math.max(0,(t-L.t0)*fps+(L.offset||0));
    if(L.loop==='pingpong'){const p=f%(2*(n-1));f=p<n?p:2*(n-1)-p}
    else if(L.loop==='once'){f=Math.min(n-1,f)}
    else f=f%n;
    f=Math.floor(f);
    const col=f%meta.cols,row=Math.floor(f/meta.cols);
    const w=L.w||meta.w,h=L.h||w*meta.h/meta.w;
    lc.save();lc.translate(L.x,L.y);if(L.rot)lc.rotate(L.rot*Math.PI/180);
    if(L.shadow){const sg=lc.createRadialGradient(0,h*.34,2,0,h*.34,w*.5);sg.addColorStop(0,'rgba(0,0,0,'+(.55*L.shadow)+')');sg.addColorStop(1,'rgba(0,0,0,0)');lc.save();lc.scale(1,.28);lc.fillStyle=sg;lc.beginPath();lc.arc(0,h*.34/.28,w*.5,0,6.283);lc.fill();lc.restore()}
    lc.drawImage(im,col*meta.w,row*meta.h,meta.w,meta.h,-w/2,-h/2,w,h);lc.restore();
    box[0]=L.x-w/2;box[1]=L.y-h/2;box[2]=L.x+w/2;box[3]=L.y+h/2;return true;
  }
  if(k==='line'){
    const w=L.w||400,lw=L.lw||2,x=L.x,y=L.y,col=L.color||'#fff';
    const u=L._u==null?1:L._u;
    lc.strokeStyle=col;lc.fillStyle=col;lc.lineWidth=lw;lc.lineCap='round';
    const st=L.style||'dots';const org=L.origin||'center';
    let a,b;const half=w/2;
    if(org==='right'){b=x+half;a=b-w*u}else if(org==='left'){a=x-half;b=a+w*u}else{a=x-half*u;b=x+half*u}
    lc.beginPath();
    if(st==='double'){lc.moveTo(a,y-4);lc.lineTo(b,y-4);lc.moveTo(a,y+4);lc.lineTo(b,y+4)}
    else if(st==='gap'){const gap=22*u;lc.moveTo(a,y);lc.lineTo(x-gap,y);lc.moveTo(x+gap,y);lc.lineTo(b,y)}
    else{lc.moveTo(a,y);lc.lineTo(b,y)}
    lc.stroke();
    if(st==='dots'&&u>.02){lc.beginPath();lc.arc(a,y,lw*1.6,0,6.283);lc.arc(b,y,lw*1.6,0,6.283);lc.fill()}
    if(st==='diamond'&&u>.5){lc.save();lc.translate(x,y);lc.rotate(Math.PI/4);const s=7*Math.min(1,(u-.5)*2);lc.fillRect(-s/2,-s/2,s,s);lc.restore()}
    if(st==='gap'&&u>.3){lc.save();lc.translate(x,y);lc.rotate(Math.PI/4);lc.strokeRect(-5,-5,10,10);lc.restore()}
    box[0]=x-half-6;box[1]=y-10;box[2]=x+half+6;box[3]=y+10;return true;
  }
  if(k==='shape'){
    lc.save();lc.translate(L.x,L.y);if(L.rot)lc.rotate(L.rot*Math.PI/180);
    lc.fillStyle=L.fill||'rgba(0,0,0,0)';lc.strokeStyle=L.color||'#fff';lc.lineWidth=L.lw||2;
    const w=L.w||200,h=L.h||200;
    lc.beginPath();
    if(L.shape==='circle')lc.ellipse(0,0,w/2,h/2,0,0,6.283);
    else if(L.shape==='heart'){const a=w/2,b=h/2;lc.moveTo(0,b*.9);lc.bezierCurveTo(-a*1.25,b*.15,-a*.95,-b*.95,0,-b*.35);lc.bezierCurveTo(a*.95,-b*.95,a*1.25,b*.15,0,b*.9);lc.closePath()}
    else if(L.shape==='star'){const R=Math.min(w,h)/2,r=R*.45;for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r:R;i?lc.lineTo(Math.cos(a)*q,Math.sin(a)*q):lc.moveTo(Math.cos(a)*q,Math.sin(a)*q)}lc.closePath()}
    else if(L.shape==='sparkle'){const a=w/2,b=h/2,k=.14;lc.moveTo(0,-b);lc.quadraticCurveTo(a*k,-b*k,a,0);lc.quadraticCurveTo(a*k,b*k,0,b);lc.quadraticCurveTo(-a*k,b*k,-a,0);lc.quadraticCurveTo(-a*k,-b*k,0,-b);lc.closePath()}
    else if(L.shape==='diamond'){lc.moveTo(0,-h/2);lc.lineTo(w/2,0);lc.lineTo(0,h/2);lc.lineTo(-w/2,0);lc.closePath()}
    else if(L.shape==='triangle'){lc.moveTo(0,-h/2);lc.lineTo(w/2,h/2);lc.lineTo(-w/2,h/2);lc.closePath()}
    else if(L.shape==='moon'){lc.arc(0,0,w/2,Math.PI*.2,Math.PI*1.8,false);lc.arc(w*.18,-h*.04,w*.4,Math.PI*1.75,Math.PI*.25,true);lc.closePath()}
    else if(L.shape==='frame'){const r=Math.min(w,h)*.08;if(lc.roundRect){lc.roundRect(-w/2,-h/2,w,h,r);lc.moveTo(w/2-w*.04+0,0)}else lc.rect(-w/2,-h/2,w,h)}
    else if(L.shape==='arch'){lc.moveTo(-w/2,h/2);lc.lineTo(-w/2,-h/2+w/2);lc.arc(0,-h/2+w/2,w/2,Math.PI,0);lc.lineTo(w/2,h/2);lc.closePath()}
    else{const r=L.radius||0;if(lc.roundRect)lc.roundRect(-w/2,-h/2,w,h,r);else lc.rect(-w/2,-h/2,w,h)}
    if(L.fill)lc.fill();if(L.lw!==0)lc.stroke();lc.restore();
    box[0]=L.x-w/2;box[1]=L.y-h/2;box[2]=L.x+w/2;box[3]=L.y+h/2;return true;
  }
  return false;
}

/* ---------- background layers ---------- */
const VID={};
function vid(src){let v=VID[src];if(!v){v=document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto';v.src=src;VID[src]=v}return v}
function drawBg(ctx,L,t,tEnd){
  const d1=Math.max(.01,L.fadeIn==null?.5:L.fadeIn),d2=Math.max(.01,L.fadeOut==null?.5:L.fadeOut);
  const end=L.end>0?L.end:tEnd;
  const a=clamp((t-L.t0)/d1)*(1-clamp((t-end)/d2));
  if(a<=0)return;
  ctx.save();ctx.globalAlpha=a;
  if(L.hue||(L.sat!=null&&L.sat!==1)||(L.bri!=null&&L.bri!==1))ctx.filter='hue-rotate('+(L.hue||0)+'deg) saturate('+(L.sat==null?1:L.sat)+') brightness('+(L.bri==null?1:L.bri)+')';
  if(L.src){
    const isV=/\.mp4$/i.test(L.src);const im=isV?vid(L.src):img(L.src);
    if(isV&&im.readyState>=1&&im.duration){
      const d=im.duration||10,want=(Math.max(0,t-L.t0)*(L.vspeed||1))%d;
      if(Math.abs(im.currentTime-want)>0.06&&!im.seeking)im.currentTime=want;
    }
    if(isV?(im.videoWidth>0&&im.readyState>=1):ok(im)){
      const dur=Math.max(.01,end-L.t0),z=1+(L.zoom||0)*clamp((t-L.t0)/dur);
      const iw=im.naturalWidth||im.videoWidth,ih=im.naturalHeight||im.videoHeight;
      const k=Math.max(W/iw,H/ih)*z;
      const px=(L.panX||0)*clamp((t-L.t0)/dur),py=(L.panY||0)*clamp((t-L.t0)/dur);
      ctx.drawImage(im,W/2-iw*k/2+px,H/2-ih*k/2+py,iw*k,ih*k);
    }else{ctx.fillStyle=L.color||'#222';ctx.fillRect(0,0,W,H)}
  }else{
    const g=ctx.createLinearGradient(0,0,0,H);const cs=L.colors||['#222','#444'];
    cs.forEach((c,i)=>g.addColorStop(cs.length===1?0:i/(cs.length-1),c));
    ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  }
  if(L.overlay){ctx.globalAlpha=a*(L.overlayA==null?.25:L.overlayA);ctx.fillStyle=L.overlay;ctx.fillRect(0,0,W,H)}
  ctx.restore();
}

/* ---------- effects ---------- */
const RND=(function(){let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
const PARTS=Array.from({length:70},()=>({x:RND()*W,y:RND()*H,r:1+RND()*2.6,v:14+RND()*30,p:RND()*6.28}));
function drawEffect(ctx,L,t){
  const a0=clamp((t-L.t0)/Math.max(.01,L.inDur||1))*(L.end>0?1-clamp((t-L.end)/.6):1);
  if(a0<=0)return;
  ctx.save();ctx.fillStyle=L.color||'#f3d287';
  const n=Math.min(PARTS.length,L.count||46);
  if(L.effect==='stars'){
    for(let i=0;i<n;i++){const s=PARTS[i];ctx.globalAlpha=a0*(.2+.8*Math.abs(Math.sin(t*1.3+s.p)))*(L.alpha==null?1:L.alpha);ctx.beginPath();ctx.arc(s.x,(s.y*.9),s.r*.7,0,6.283);ctx.fill()}
  }else if(L.effect==='sparkle'){
    for(let i=0;i<n;i++){const s=PARTS[i];const tw=Math.pow(Math.abs(Math.sin(t*1.1+s.p*3)),6);const r=(s.r*2.2+3)*tw;if(r<.5)continue;ctx.globalAlpha=a0*tw*(L.alpha==null?1:L.alpha);ctx.beginPath();const x=s.x,y=s.y*.95;ctx.moveTo(x,y-r*2.2);ctx.lineTo(x+r*.35,y-r*.35);ctx.lineTo(x+r*2.2,y);ctx.lineTo(x+r*.35,y+r*.35);ctx.lineTo(x,y+r*2.2);ctx.lineTo(x-r*.35,y+r*.35);ctx.lineTo(x-r*2.2,y);ctx.lineTo(x-r*.35,y-r*.35);ctx.closePath();ctx.fill()}
  }else if(L.effect==='bokeh'){
    for(let i=0;i<Math.min(n,22);i++){const s=PARTS[i];const R=24+s.r*11;const y=((s.y-t*s.v*.35)%(H+200)+H+200)%(H+200)-100,x=s.x+Math.sin(t*.35+s.p)*30;
      const g=ctx.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,L.color||'#f3d287');g.addColorStop(1,'rgba(255,255,255,0)');ctx.globalAlpha=a0*(.12+.28*Math.abs(Math.sin(t*.6+s.p)))*(L.alpha==null?1:L.alpha);ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,6.283);ctx.fill()}
  }else if(L.effect==='hearts'){
    for(let i=0;i<Math.min(n,26);i++){const s=PARTS[i];const y=((s.y-t*s.v*.8)%(H+80)+H+80)%(H+80)-40,x=s.x+Math.sin(t*.9+s.p)*20,z=5+s.r*3.2;
      ctx.globalAlpha=a0*(.35+.5*Math.abs(Math.sin(t*1.2+s.p)))*(L.alpha==null?.9:L.alpha);ctx.beginPath();ctx.moveTo(x,y+z);ctx.bezierCurveTo(x-z*1.4,y-z*.2,x-z*.9,y-z*1.2,x,y-z*.5);ctx.bezierCurveTo(x+z*.9,y-z*1.2,x+z*1.4,y-z*.2,x,y+z);ctx.fill()}
  }else if(L.effect==='rays'){
    ctx.globalCompositeOperation='lighter';
    for(let i=0;i<7;i++){const ang=-.5+i*.17+Math.sin(t*.25+i)*.04,x0=W*.5+(i-3)*30;const g=ctx.createLinearGradient(x0,0,x0+Math.sin(ang)*900,900);g.addColorStop(0,L.color||'#f3d287');g.addColorStop(1,'rgba(255,255,255,0)');
      ctx.globalAlpha=a0*(.07+.05*Math.sin(t*.7+i*1.3))*(L.alpha==null?1:L.alpha)*1.6;ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(x0-14,0);ctx.lineTo(x0+14,0);ctx.lineTo(x0+Math.sin(ang)*1100+160,1100);ctx.lineTo(x0+Math.sin(ang)*1100-160,1100);ctx.closePath();ctx.fill()}
  }else if(L.effect==='glitter'){
    for(let i=0;i<n*2&&i<PARTS.length;i++){const s=PARTS[i];const tw=Math.abs(Math.sin(t*3.2+s.p*7));ctx.globalAlpha=a0*tw*tw*(L.alpha==null?1:L.alpha);ctx.beginPath();ctx.arc((s.x*1.7+i*37)%W,(s.y*1.3+i*53)%H,.8+s.r*.35,0,6.283);ctx.fill()}
  }else{ // dust rising
    for(let i=0;i<n;i++){const s=PARTS[i];const y=((s.y-t*s.v)%(H+40)+H+40)%(H+40)-20,x=s.x+Math.sin(t*.8+s.p)*14;
      ctx.globalAlpha=a0*(.25+.6*Math.abs(Math.sin(t*1.7+s.p)))*(L.alpha==null?.9:L.alpha);ctx.beginPath();ctx.arc(x,y,s.r,0,6.283);ctx.fill()}
  }
  ctx.restore();
}

/* ---------- main render ---------- */
/* ---------- envelope: closed paper opens, then lets the card show ---------- */
function drawEnvelope(ctx,L,t){
  const t0=L.t0||0;if(t<t0)return;const tt=t-t0,hold=L.hold==null?1.2:L.hold,od=L.od||3.2;
  if(tt>=hold+od)return;
  const pap=img(L.src),has=ok(pap),sx=(L.sx==null?.5:L.sx)*W,sy=(L.sy==null?.5:L.sy)*H;
  const dr=()=>{if(has)ctx.drawImage(pap,0,0,W,H);else{ctx.fillStyle='#e9dcc6';ctx.fillRect(0,0,W,H)}};
  const u=Math.max(0,tt-hold)/od;                 // 0..1 over the opening
  const seg=(a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
  const e3=x=>x*x*(3-2*x);
  const shine=()=>{const ph=((tt*.45)%2.4)-.7,gx=ph*W*1.4,lg=ctx.createLinearGradient(gx-160,0,gx+160,H*.6);lg.addColorStop(0,'rgba(255,255,255,0)');lg.addColorStop(.5,'rgba(255,255,255,.2)');lg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=lg;ctx.fillRect(0,0,W,H)};
  const spark=(a)=>{if(a<=0)return;ctx.save();for(let i=0;i<6;i++){const k=Math.max(0,Math.sin(tt*2.4+i*1.3));ctx.globalAlpha=a*k;const an=i*1.05+tt*.5,r=34+15*i,x=sx+Math.cos(an)*r,y=sy+Math.sin(an)*r*.8,s=8+12*k;ctx.fillStyle='#fff6d8';ctx.beginPath();ctx.moveTo(x,y-s);ctx.quadraticCurveTo(x,y,x+s,y);ctx.quadraticCurveTo(x,y,x,y+s);ctx.quadraticCurveTo(x,y,x-s,y);ctx.quadraticCurveTo(x,y,x,y-s);ctx.fill()}ctx.restore()};
  ctx.save();
  if((L.mode||'top')==='doors'){
    const dx=e3(u)*(W/2+30);
    for(const left of[true,false]){ctx.save();ctx.translate(left?-dx:dx,0);ctx.beginPath();ctx.rect(left?0:W/2,0,W/2,H);ctx.clip();dr();shine();ctx.restore()}
    spark(1-seg(0,.3));
  }else{
    const hy=(L.hinge==null?.42:L.hinge)*H;
    const pSeal=seg(0,.18),pFlap=e3(seg(.12,.52)),pSlide=e3(seg(.5,1));
    const dy=pSlide*pSlide*(H-hy+60);
    // body (below the hinge) slides down and away
    ctx.save();ctx.beginPath();ctx.rect(0,hy,W,H-hy);ctx.clip();
    ctx.shadowColor='rgba(30,15,5,.45)';ctx.shadowBlur=28;ctx.shadowOffsetY=-8;
    ctx.translate(0,dy);dr();shine();ctx.restore();
    // flap (above the hinge) folds down onto the body, then goes with it
    const fs=1-pFlap;
    if(fs>.01||dy>0){ctx.save();ctx.beginPath();ctx.rect(0,0,W,hy);ctx.clip();ctx.translate(0,hy+dy);ctx.scale(1,Math.max(.001,fs));ctx.translate(0,-hy);dr();shine();
      ctx.restore()}
    // seal glow while it breaks
    if(pSeal<1&&u===0)spark(1);else spark(1-seg(.05,.3));
    if(pSeal>0&&pSeal<1){ctx.save();ctx.globalAlpha=.5*Math.sin(pSeal*Math.PI);const hz=ctx.createRadialGradient(sx,sy,10,sx,sy,260);hz.addColorStop(0,'rgba(255,250,238,1)');hz.addColorStop(1,'rgba(255,250,238,0)');ctx.fillStyle=hz;ctx.fillRect(0,0,W,H);ctx.restore()}
  }
  ctx.restore();
}
function render(ctx,P,t){
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle=P.bgColor||'#000';ctx.fillRect(0,0,W,H);
  const T=P.dur;
  // backgrounds first (in layer order), then the rest in order
  for(const L of P.layers){if(L.kind==='bg'&&!L.hidden)drawBg(ctx,L,t,T)}
  for(const L of P.layers){
    if(L.hidden||L.kind==='bg')continue;
    if(L.kind==='effect'){drawEffect(ctx,L,t);continue}
    if(L.kind==='envelope'){drawEnvelope(ctx,L,t);continue}
    if(t<L.t0)continue;
    const {pin,pout}=animState(L,t);
    if(pout>=1)continue;
    lc.clearRect(0,0,W,H);
    lc.save();
    const box=[0,0,W,H];
    // anims that transform
    const ai=L.anim||'fade',ao=L.animOut||'fade';
    let tx=0,ty=0,sc=1,alpha=(L.opacity==null?1:L.opacity),blur=0,rot=0,sx=1;
    const eI=easeOut(pin),eO=ease(pout);
    if(L.kind==='line'){L._u=ai==='fade'?1:ease(pin)}
    if(ai==='rise'){ty+=(1-eI)*26}
    if(ai==='drop'){ty-=(1-eI)*26}
    if(ai==='zoom'){sc*=.82+.18*eI}
    if(ai==='blur'){blur+=(1-eI)*14}
    if(ai==='slideR')tx+=(1-eI)*110;
    if(ai==='slideL')tx-=(1-eI)*110;
    if(ai==='slideU')ty+=(1-eI)*110;
    if(ai==='slideD')ty-=(1-eI)*110;
    if(ai==='zoomout')sc*=1.45-.45*eI;
    if(ai==='spin'){rot-=(1-eI)*200;sc*=.5+.5*eI}
    if(ai==='flip')sx=Math.max(.02,eI);
    if(ai==='bounce'){const b=pin<1?(1-Math.pow(1-pin,3)*Math.cos(pin*9)):1;ty-=(1-b)*170}
    if(ao==='rise')ty-=eO*26;
    if(ao==='zoom')sc*=1+.12*eO;
    if(ao==='blur')blur+=eO*14;
    if(ao==='slideR')tx+=eO*110;
    if(ao==='slideL')tx-=eO*110;
    if(ao==='slideU')ty-=eO*110;
    if(ao==='slideD')ty+=eO*110;
    if(ao==='zoomout')sc*=1-.45*eO;
    if(ao==='spin'){rot+=eO*200;sc*=1-.5*eO}
    if(ao==='flip')sx=Math.max(.02,1-eO);
    const okc=drawLayerContent(L,t,box);
    lc.restore();
    if(!okc)continue;
    // reveal masks
    const wipes=['rtl','ltr','up','down','center'];
    if(wipes.includes(ai)&&pin<1)maskReveal(ai,pin,box);
    if(wipes.includes(ao)&&pout>0){maskReveal(ao==='rtl'?'ltr':ao==='ltr'?'rtl':ao==='up'?'down':ao==='down'?'up':'center',1-pout,box)}
    // fades
    let a=alpha;
    if(['fade','rise','drop','zoom','blur','slideR','slideL','slideU','slideD','zoomout','spin','flip','bounce'].includes(ai))a*=ai==='bounce'?Math.min(1,pin*4):eI;
    if(['fade','rise','zoom','blur','slideR','slideL','slideU','slideD','zoomout','spin','flip'].includes(ao))a*=1-eO;
    if(L.kind==='line'&&ai==='fade')a=alpha*eI;
    ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,a));
    const bl=L.blend||L._mblend;
    if(bl==='lighter'||bl==='screen')ctx.globalCompositeOperation=bl;
    if(blur>.2)ctx.filter=`blur(${blur}px)`;
    if(tx||ty||sc!==1||rot||sx!==1){const cx=L.x||W/2,cy=L.y||H/2;ctx.translate(cx+tx,cy+ty);if(rot)ctx.rotate(rot*Math.PI/180);ctx.scale(sc*sx,sc);ctx.translate(-cx,-cy)}
    if(L.glow){ctx.shadowColor=L.glowColor||L.color||'#fff';ctx.shadowBlur=L.glow}
    ctx.drawImage(LC,0,0);
    ctx.restore();
  }
}

function bbox(L){ // approximate selection box for UI
  lc.clearRect(0,0,1,1);
  const box=[0,0,0,0];
  try{lc.save();drawLayerContent(Object.assign({},L,{_u:1}),(L.t0||0)+1,box);lc.restore()}catch(e){}
  return box;
}

/* ---------- project helpers ---------- */
let UID=1;
function uid(){return 'L'+(UID++)+'_'+Math.random().toString(36).slice(2,6)}
function newLayer(kind,extra){
  const base={id:uid(),kind,t0:0,inDur:.8,end:0,outDur:.6,anim:'fade',animOut:'fade',x:W/2,y:H/2,opacity:1};
  const defs={
    text:{text:'نص جديد',font:'Tajawal',size:44,weight:400,color:'#ffffff',ls:0,stretch:0,lh:1.35,align:'center',shadow:4},
    image:{src:'',w:300,tint:''},
    ring:{src:'',w:260,loop:'pingpong',speed:1},
    line:{w:420,lw:2,color:'#ffffff',style:'dots',origin:'center',anim:'ltr'},
    shape:{shape:'circle',w:200,h:200,color:'#ffffff',fill:'',lw:2},
    envelope:{src:'',sx:.5,sy:.5,hold:1.2,od:3.2,mode:'top',hinge:.42},
    effect:{effect:'dust',color:'#f3d287',count:46,alpha:.9},
    bg:{src:'',zoom:.03,fadeIn:.5,fadeOut:.5}
  };
  return Object.assign(base,defs[kind]||{},extra||{});
}
function projectEnd(P){
  let m=0;for(const L of P.layers){if(L.kind==='bg'){m=Math.max(m,L.end||0);continue}m=Math.max(m,(L.end>0?L.end+(L.outDur||.6):L.t0+(L.inDur||.8)))}
  return m;
}
g.Studio={FOILS,VID,W,H,render,bbox,newLayer,uid,img,ok,atlasMeta,projectEnd,isAr,stretch,clamp,ease};
})(window);
