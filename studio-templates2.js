(function(){
const k=1.25,C='assets/studio/cal/',R='assets/studio/ring/',B='assets/studio/bg/';
const AR='Tajawal',LA='Cormorant Garamond';
let n=0;const id=()=>'u'+(++n)+Math.random().toString(36).slice(2,5);
const bg=(src,o)=>Object.assign({id:id(),kind:'bg',src,t0:0,end:0,fadeIn:.8,fadeOut:.8,zoom:.03,outDur:.6,inDur:.8,anim:'fade',animOut:'fade'},o||{});
const tx=(text,x,y,size,t0,o)=>Object.assign({id:id(),kind:'text',text,x:x*k,y:y*k,size:size*k,font:AR,weight:400,color:'#ffffff',ls:0,stretch:0,lh:1.4,align:'center',shadow:0,t0,inDur:1.2,end:0,outDur:.7,anim:'fade',animOut:'fade',opacity:1,maxw:640},o||{});
const im=(src,x,y,w,t0,o)=>Object.assign({id:id(),kind:'image',src,x:x*k,y:y*k,w:w*k,t0,inDur:1.4,end:0,outDur:.7,anim:'rtl',animOut:'fade',opacity:1,tint:''},o||{});
const rg=(src,x,y,w,t0,o)=>Object.assign({id:id(),kind:'ring',src,x:x*k,y:y*k,w:w*k,t0,inDur:1.4,end:0,outDur:.8,anim:'fade',animOut:'fade',opacity:1,loop:'loop',speed:1},o||{});
const ln=(x,y,w,t0,o)=>Object.assign({id:id(),kind:'line',x:x*k,y:y*k,w:w*k,lw:1.6,color:'#ffffff',style:'plain',origin:'left',t0,inDur:1,end:0,outDur:.7,anim:'ltr',animOut:'fade',opacity:1},o||{});
const fx=(effect,t0,o)=>Object.assign({id:id(),kind:'effect',effect,color:'#f3d287',count:36,alpha:.7,t0,inDur:2,end:0},o||{});
const LAT=o=>Object.assign({font:LA,weight:600,ls:1.5},o||{});
const P=(layers,dur)=>({name:'',dur,speed:1,bgColor:'#000',layers});

/* Layout A: ring on top, Latin names under it, Arabic invitation after */
const layA=s=>P([
 bg(B+s.bg),fx('dust',0,{color:s.dust}),
 rg(R+s.ring+'.webp',288,s.ry||330,s.rw,.3,{end:s.sw}),
 tx(s.lat,288,s.ny||650,28,1.4,LAT({ls:5,end:s.sw,color:s.col,weight:500})),
 ln(190,(s.ny||650)+34,196,2,{color:s.acc,end:s.sw}),
 tx(s.date,288,(s.ny||650)+66,17,2.6,LAT({ls:5,end:s.sw,color:s.acc,weight:500})),
 im(C+'bismillah_1.webp',288,s.lamp?385:150,190,s.sw+.4,{inDur:1.2}),
 tx(s.p1,288,s.lamp?470:330,26,s.sw+1.8,{color:s.col,lh:1.6,inDur:1.4}),
 tx(s.p2,288,s.lamp?620:520,26,s.sw+4.4,{color:s.col,lh:1.6,inDur:1.4}),
 tx(s.ar,288,s.lamp?770:720,40,s.sw+7,{font:'Aref Ruqaa',weight:700,color:s.acc,anim:'rtl',inDur:1.6}),
 tx(s.date,288,s.lamp?850:800,18,s.sw+8.4,LAT({ls:5,color:s.col,weight:500}))
],s.sw+13);
/* Layout B: Arabic first, ring centre */
const layB=s=>P([
 bg(B+s.bg),fx('dust',0,{color:s.dust}),
 im(C+'bismillah_1.webp',288,120,200,.6,{inDur:1.2}),
 tx(s.p1,288,230,25,2,{color:s.col,lh:1.6,inDur:1.4}),
 rg(R+s.ring+'.webp',288,s.ry||520,s.rw,3.2),
 tx(s.ar,288,s.ny||770,46,5,{font:'Aref Ruqaa',weight:700,color:s.acc,anim:'rtl',inDur:1.6}),
 tx(s.lat,288,(s.ny||770)+60,20,6,LAT({ls:5,color:s.col,weight:500})),
 tx(s.date,288,(s.ny||770)+104,17,7,LAT({ls:5,color:s.acc,weight:500})),
 tx(s.p2,288,(s.ny||770)+170,23,9,{color:s.col,lh:1.6,inDur:1.4})
],17);
/* Layout C: names first, big ring bottom */
const layC=s=>P([
 bg(B+s.bg),fx('stars',0,{color:s.dust,count:30}),
 tx(s.lat,288,150,30,.8,LAT({ls:6,color:s.col,weight:500})),
 ln(190,190,196,1.6,{color:s.acc}),
 tx(s.date,288,226,17,2,LAT({ls:5,color:s.acc,weight:500})),
 rg(R+s.ring+'.webp',288,s.ry||560,s.rw,2.6),
 tx(s.p1,288,s.ty||850,25,6,{color:s.col,lh:1.6,inDur:1.4}),
 tx(s.p2,288,(s.ty||850)+100,25,9,{color:s.col,lh:1.6,inDur:1.4}),
 tx(s.ar,288,(s.ty||850)+185,36,11.5,{font:'Aref Ruqaa',weight:700,color:s.acc,anim:'rtl',inDur:1.6})
],17);
/* one-page layout: everything on a single screen */
const layOne=s=>{const lp=!!s.lamp,ny=lp?730:640;return P([
 bg(B+s.bg),fx('dust',0,{color:s.dust}),
 ...(lp?[]:[im(C+'bismillah_1.webp',288,90,170,.5,{inDur:1.2})]),
 rg(R+s.ring+'.webp',288,lp?335:285,Math.min(s.rw,360)*.72,.3,{inDur:1.4}),
 tx(s.ar,288,ny-75,38,2,{font:'Aref Ruqaa',weight:700,color:s.acc,anim:'rtl',inDur:1.6}),
 tx(s.lat,288,ny,26,3,LAT({ls:5,color:s.col,weight:500})),
 ln(190,ny+32,196,3.8,{color:s.acc}),
 tx(s.date,288,ny+62,17,4.4,LAT({ls:5,color:s.acc,weight:500})),
 tx(s.p2,288,ny+140,22,5.6,{color:s.col,lh:1.6,inDur:1.4})
],12)};
const L={A:layA,B:layB,C:layC};
const PH1='في هذه الليلة المباركة، نفتح بابًا جديدًا\nلحياتنا، ونبدأ معًا رحلة أساسها المودة\nوالرحمة والسكينة';
const PH2='بكل الحب والود، ندعوكم لتشاركونا\nأجمل لحظات العمر وبداية حكايتنا';
const PH3='خطبة مباركة بإذن الله\nندعوكم لمشاركتنا هذه الفرحة';
const S=(en,ar,fr,lay,bgf,ring,rw,col,acc,dust,o)=>Object.assign({en,ar,fr,lay,bg:bgf,ring,rw,col,acc,dust,sw:9,lat:'ALI  |  MARYAM',date:'15 . AUGUST . 2026',ar:'علي ومريم',p1:PH1,p2:PH2},o||{},{title:{en,ar,fr}});
const specs=[
 S('Navy waves, stacked rings','أمواج زرقاء وخواتم متراصة','Vagues bleues, bagues empilées','A','waves_navy.jpg','ring_07',360,'#eef3f8','#c9d6e6','#dfe9f5',{ry:340}),
 S('Red silk, oval diamond','حرير أحمر وألماس بيضاوي','Soie rouge, diamant ovale','B','silk_red.jpg','ring_13',380,'#fff1ee','#f3cfc8','#ffe0d8',{ry:530}),
 S('Golden lamp, gold solitaire','مصباح ذهبي وخاتم ذهب','Lampe dorée, solitaire or','A','lamp_gold.jpg','ring_15',300,'#fff6e0','#f1d58f','#f3d287',{ry:330,ny:660,lamp:1}),
 S('Chocolate silk, gold marquise','حرير شوكولا وماركيز ذهب','Soie chocolat, marquise or','C','silk_chocolate.jpg','ring_24',420,'#fbeee0','#e8c98f','#f3d287',{ry:560}),
 S('Dark lines, ring bands','خطوط داكنة وخاتم متعدد','Lignes sombres, bague multiple','B','lines_dark.jpg','ring_35',330,'#f3ecdf','#d8c0a0','#d8c0a0',{ry:520}),
 S('Burgundy lamp, eternity ring','مصباح عنابي وخاتم دائري','Lampe bordeaux, alliance','A','lamp_burgundy.jpg','ring_03',300,'#f6e9e6','#e9d3cf','#f1d6d2',{ry:330,lamp:1}),
 S('Burgundy silk, pear diamond','حرير عنابي وألماس كمثري','Soie bordeaux, poire','C','silk_burgundy_2.jpg','ring_28',520,'#fbeae6','#ecc9c1','#f1d6d2',{ry:520}),
 S('Navy waves, pear ring','أمواج زرقاء وخاتم كمثري','Vagues bleues, bague poire','B','waves_navy.jpg','ring_32',420,'#eef3f8','#c9d6e6','#dfe9f5',{ry:530}),
 S('Red silk, gold band','حرير أحمر وخاتم ذهبي','Soie rouge, anneau or','A','silk_red.jpg','ring_26',300,'#fff1ee','#f3d287','#ffe0d8',{ry:330}),
 S('Dark lines, pear diamond','خطوط داكنة وكمثري','Lignes sombres, poire','C','lines_dark.jpg','ring_09',440,'#f3ecdf','#d8c0a0','#d8c0a0',{ry:560}),
 S('Burgundy silk, gold vertical ring','حرير عنابي وخاتم ذهب قائم','Soie bordeaux, bague or verticale','A','silk_burgundy_1.jpg','ring_31',330,'#fbeae6','#f3d287','#f1d6d2',{ry:330}),
 S('Gold lamp, twisted ring','مصباح ذهبي وخاتم ملتف','Lampe dorée, bague torsadée','A','lamp_gold.jpg','ring_19',330,'#fff6e0','#f1d58f','#f3d287',{ry:340,lamp:1}),

];
const T=window.STUDIO_DATA.templates;
specs.forEach((s,i)=>{T.push({title:s.title,thumb:'assets/studio/tpl/tpl_'+(11+i)+'.jpg',make:()=>(window.STUDIO_PAGES===1?layOne:L[s.lay])(s)})});
/* birthday */
const bday=(o)=>()=>P([
 bg(B+o.bg),fx('stars',0,{color:o.dust,count:26}),
 tx('Happy Birthday',288,300,56,1,{font:'Allura',color:o.acc,anim:'rtl',inDur:1.6}),
 tx('عيد ميلاد سعيد',288,420,44,2.8,{font:'Aref Ruqaa',weight:700,color:o.col,shadow:o.sh,inDur:1.4}),
 ln(188,478,200,4.2,{color:o.acc,lw:2}),
 tx('MA\'MOUNA',288,540,34,4.8,LAT({ls:6,color:o.col,weight:600,shadow:o.sh})),
 tx('27 .  12 .  2026',288,600,20,5.8,LAT({ls:4,color:o.acc,weight:600,shadow:o.sh})),
 tx('يسعدنا دعوتكم لحضور\nحفل عيد ميلادها',288,730,28,7.5,{color:o.col,lh:1.6,shadow:o.sh,inDur:1.4}),
 tx('19:00        27.12.2026',288,860,19,9.5,{font:'Montserrat',weight:600,color:o.col,shadow:o.sh}),
 tx('وبحضوركم يتم لنا الفرح',288,930,26,11,{color:o.col,shadow:o.sh})
],15);
T.push({title:{en:'Grey birthday invitation',ar:'دعوة عيد ميلاد رمادي',fr:'Invitation anniversaire gris'},thumb:'assets/studio/tpl/tpl_24.jpg',make:bday({hb:1,bg:'ribbons_grey.jpg',col:'#ffffff',acc:'#e8e8e8',dust:'#f0f0f0',sh:5})});
})();
