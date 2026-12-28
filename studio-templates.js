(function(){
const k=1.25,C='assets/studio/cal/',R='assets/studio/ring/',B='assets/studio/bg/';
const AR='Tajawal',LA='Cormorant Garamond';
let n=0;const id=()=>'t'+(++n)+Math.random().toString(36).slice(2,5);
const bg=(src,t0,end,o)=>Object.assign({id:id(),kind:'bg',src,t0,end:end||0,fadeIn:.6,fadeOut:.8,zoom:.03,outDur:.6,inDur:.8,anim:'fade',animOut:'fade'},o||{});
const tx=(text,x,y,size,t0,o)=>Object.assign({id:id(),kind:'text',text,x:x*k,y:y*k,size:size*k,font:AR,weight:400,color:'#ffffff',ls:0,stretch:0,lh:1.3,align:'center',shadow:0,t0,inDur:1,end:0,outDur:.7,anim:'fade',animOut:'fade',opacity:1,maxw:640},o||{});
const im=(src,x,y,w,t0,o)=>Object.assign({id:id(),kind:'image',src,x:x*k,y:y*k,w:w*k,t0,inDur:1.4,end:0,outDur:.7,anim:'rtl',animOut:'fade',opacity:1,tint:''},o||{});
const rg=(src,x,y,w,t0,o)=>Object.assign({id:id(),kind:'ring',src,x:x*k,y:y*k,w:w*k,t0,inDur:1.2,end:0,outDur:.7,anim:'fade',animOut:'fade',opacity:1,loop:'pingpong',speed:1},o||{});
const ln=(x,y,w,t0,o)=>Object.assign({id:id(),kind:'line',x:x*k,y:y*k,w:w*k,lw:1.6,color:'#ffffff',style:'plain',origin:'left',t0,inDur:1,end:0,outDur:.7,anim:'ltr',animOut:'fade',opacity:1},o||{});
const fx=(effect,t0,o)=>Object.assign({id:id(),kind:'effect',effect,color:'#f3d287',count:40,alpha:.8,t0,inDur:2,end:0},o||{});
const LAT=o=>Object.assign({font:LA,weight:600,ls:1.5},o||{});
const P=(layers,dur)=>({name:'',dur,speed:1,bgColor:'#000',layers});

const T1=()=>P([
 bg(B+'silk_burgundy_1.jpg',0,8.6,{fadeOut:.8}),bg(B+'silk_burgundy_2.jpg',8.2,0,{fadeIn:.8}),
 im(C+'monogram_mk.webp',287,355,125,.5,{anim:'down',end:8,inDur:1.5}),
 tx('MOHAMED & KARKAZA',288,556,22,2,LAT({end:8,inDur:.9})),tx('08 . AVRIL . 2026',288,606,19,3.3,LAT({end:8,weight:500})),
 rg(R+'diamond1.webp',285,725,220,3,{end:7.9,loop:'once'}),
 tx('إهـــــداء',288,912,22,6,{end:8}),tx('من أخت العـــروس السالكـــة مـــولاي',288,980,24,6.4,{end:8}),
 im(C+'bismillah_1.webp',290,95,190,9,{inDur:1}),
 tx('في العمـر ايــام يزينهــــا الســرور',288,166,25,10.5,{inDur:1.3}),tx('وسرور هذا اليــوم مختـلـف',288,204,25,11.1,{inDur:1.3}),
 im(C+'yad3ukum_1.webp',285,292,440,13.8,{inDur:1.6}),
 tx('أهل مولاي مُحند البشير وعائلة أهل العيمار',288,387,23,16),tx('بآعـلي لحضوركم حفل زفاف أبنتــــهم',288,424,23,16.6),
 im(C+'name_k.webp',175,506,170,17.5),im(C+'name_m.webp',400,511,160,17.5),
 tx('عبدالله مولاي',170,565,23,18.5),tx('شيكر الحسين الركيبي',395,565,23,18.6),
 rg(R+'diamond2.webp',290,552,90,19,{loop:'once'}),
 tx('MR & MRS',288,637,19,21,{font:'Alexandria',weight:400}),tx('السمارة دائرة حــوزة حي 2',288,715,23,22),
 ln(197,752,145,23),ln(375,752,150,23.3),tx('08 . AVRIL . 2026',288,800,18,25,LAT({weight:500})),
 tx('على بســـاط',390,862,24,26.5),tx('المــودة والفرح نستقبلــكم',288,900,24,27.3)
],30.4);


const T2=()=>P([
 bg(B+'lamp_gold.jpg',0,0,{zoom:.025}),fx('dust',0,{count:36,alpha:.6}),
 rg(R+'pear_gold.webp',288,300,170,.2,{loop:'once',inDur:1.5}),
 tx('15\n\n01\n\n2027',288,440,18,.5,{font:LA,weight:600,lh:1.45,end:8}),
 tx('AHMED HAME  ||  DEBYE ABDI',288,544,17,1.5,LAT({end:8,ls:1.5})),
 tx('The wedding Of',300,656,46,3,{font:'Allura',end:8,inDur:1.8,anim:'rtl'}),
 tx('وبحضوركم تزداد لنا الفرحة والسرور',288,400,30,8.6,{font:'Aref Ruqaa',inDur:1.8,anim:'rtl',weight:700}),
 tx('الحمدلله الذي بكرمه تؤلف قلوب',288,454,20,9.6,{font:'Amiri',inDur:1.2}),tx('العباد وبنعمته تتم الصالحات',288,490,20,10.2,{font:'Amiri',inDur:1.2}),
 tx('Ahmed Hame   &   DebYe Abdi',288,557,24,11.2,LAT({weight:500})),tx('15.    01.    2026',288,611,22,11.8,LAT({weight:500})),
 tx('سيتم بفضل الله عقد قران',288,688,32,13,{font:'Aref Ruqaa',weight:700,anim:'rtl',inDur:1.6}),
 tx('أحمد',288,748,50,15,{font:'Aref Ruqaa',weight:700,anim:'rtl',inDur:1.8}),tx('دبية',288,810,50,15.8,{font:'Aref Ruqaa',weight:700,anim:'rtl',inDur:1.8})
],24);

const T3=()=>P([
 bg('',0,0,{colors:['#e9cfae','#f3dcc2','#e8c9a6'],zoom:0}),
 tx('وبحضوركم تزداد الفرحة والسرور',288,154,30,.8,{end:13.2,font:'Aref Ruqaa',color:'#2b2118',weight:700,anim:'rtl',inDur:1.6}),
 tx('يسعدنا أن تكونوا جزءاً من فرحتنا',288,224,20,2.2,{end:13.2,color:'#3a2c20'}),tx('يوم تساق الفرحة لقلوبنا',288,262,20,2.8,{end:13.2,color:'#3a2c20'}),
 tx('بدعوتكم لحضور حفل زفاف',288,336,22,3.6,{end:13.2,color:'#3a2c20',weight:700}),
 tx('مريم',215,400,46,5,{end:13.2,font:'Aref Ruqaa',weight:700,color:'#2b2118',anim:'rtl',inDur:1.6}),tx('فاضل',360,400,46,5.6,{end:13.2,font:'Aref Ruqaa',weight:700,color:'#2b2118',anim:'rtl',inDur:1.6}),
 tx('بلاهي',420,474,20,6.6,{end:13.2,color:'#3a2c20'}),tx('الشيخ الولي',150,474,20,6.8,{end:13.2,color:'#3a2c20'}),
 tx('31 .  12 .  2026',288,720,20,8,LAT({end:13.2,color:'#3a2c20',ls:2})),
 tx('وبحضوركم يتم لنا الفرح والسرور',288,800,22,9,{end:13.2,color:'#2b2118',weight:700}),tx('ذلك بمشيئة الله تعالى',288,864,22,10,{end:13.2,color:'#3a2c20',font:'Amiri'}),
 tx('مريم',288,300,110,14,{font:'Aref Ruqaa',weight:700,color:'#1f1812',anim:'rtl',inDur:1.8,out:0}),tx('فاضل',288,420,110,15,{font:'Aref Ruqaa',weight:700,color:'#1f1812',anim:'rtl',inDur:1.8}),
 tx('31 .  12 .  2026',380,560,17,16.5,LAT({color:'#3a2c20',ls:2})),tx('أدام الله علينا وعليكم الأفراح',288,900,24,17.5,{font:'Amiri',color:'#3a2c20',weight:700})
],22);

const T4=()=>P([
 bg(B+'arch_cream.jpg',0,0,{zoom:.02}),
 tx('يدعوكم أهل العريس والعروس لحضور حفل زفاف',288,214,17,3,{color:'#6b5d4f',font:'Amiri'}),tx('ابنتهم وإقامة الفرح والسرور',288,256,17,3.6,{color:'#6b5d4f',font:'Amiri'}),
 tx('الشرف',288,349,30,5.5,{font:'Aref Ruqaa',color:'#5a4a3a',weight:700}),
 tx('عائلة محمد لخضور حفل زفاف ابنتها',288,448,22,7,{color:'#5a4a3a'}),
 ln(110,512,150,8.2,{color:'#5a4a3a',lw:1.4}),ln(320,512,140,8.4,{color:'#5a4a3a',lw:1.4}),
 tx('سيدي عبدالله',180,555,19,8.8,{color:'#5a4a3a'}),tx('الشيخ الولي',410,555,19,9,{color:'#5a4a3a'}),
 tx('20 .  10 .  2026',288,656,24,10,LAT({color:'#5a4a3a',ls:2})),
 tx('اعداد: اسم المصمم',288,762,14,12,{color:'#8a7a6a'})
],20);

const T5=()=>P([
 bg(B+'silk_chocolate.jpg',0,0,{zoom:.025}),
 rg(R+'diamond_choco.webp',300,585,240,.2,{loop:'once',inDur:1}),
 tx('THE WADDING OF',288,120,18,1.2,LAT({color:'#f3e9dc',ls:3,end:9})),tx('اهداء من أخت العروس فاطمة المامي',288,214,16,2,{color:'#f3e9dc',end:9}),
 im(C+'v5_glyph.webp',296,368,73,2.5,{anim:'down',inDur:1.3,end:9}),
 tx("Sid'Ahmed Salem El jiwaly\nLemane Mahfoudh El Mamy",288,605,20,3.5,LAT({lh:1.35,weight:500,end:9})),tx('27.    12.    2026',288,685,24,4.2,LAT({weight:500,end:9})),
 im(C+'v5_glyph.webp',296,160,73,10,{anim:'down',inDur:1.3}),tx('27.    12.    2026',289,235,21,10.6,LAT({weight:500})),
 im(C+'v5_dawa.webp',289,292,379,11.2,{inDur:1.6}),
 tx('سيتم بفضل الله عقد القران',288,372,29,12.4,{inDur:1.2}),im(C+'v5_aqd.webp',292,425,118,13.4),
 im(C+'v5_sayed.webp',112,650,135,14.4),im(C+'v5_lamana.webp',461,648,83,14.6),
 tx("Sid'Ahmed Salem El jiwaly",131,683,15,15,LAT({weight:500})),tx('Lemane Mahfoudh El Mamy',444,689,15,15.2,LAT({weight:500})),
 tx('27.    12.    2026',270,774,18,16,LAT({weight:500})),tx('اقاعة الحمد للحفلات',253,831,21,16.6),tx('نرجو منكم ان تشرفونا 20:00',219,886,21,17)
],25);

const T6=()=>P([
 bg(B+'silk_red.jpg',0,0,{zoom:.03}),
 im(C+'v6_am.webp',160,126,107,.8,{anim:'fade',inDur:1.2,end:9.5}),
 tx('THE WADDING OF',390,182,18,1.6,LAT({ls:2,end:9.5})),tx('الحمدلله الذي بنعمته تتم الصالحات',288,250,22,2.4,{end:9.5}),
 rg(R+'diamond_red.webp',288,470,200,1.5,{loop:'once',end:9.5}),
 tx('AICHA MEDOH\nMOHAMED SIDI MOKHTAR',288,605,22,3.6,LAT({lh:1.35,end:9.5})),tx('12.    12.    2026',288,690,20,4.6,LAT({end:9.5,weight:500})),
 im(C+'v6_top.webp',288,96,308,10,{inDur:1.6}),tx('بكل الحب والود تدعوكم كل من عائلة',301,181,24,11.2),
 im(C+'v6_ahl.webp',287,250,195,12.2),im(C+'v6_hafl.webp',288,317,352,13.2),
 im(C+'v6_muhammad.webp',139,428,222,14.4),im(C+'v6_aisha.webp',441,417,212,14.4),
 tx('MOHAMED SIDI MOKHTAR',288,485,19,15.4,LAT()),tx('AICHA MEDOH',288,539,21,15.8,LAT()),tx('12.    12.    2026',288,585,21,16.2,LAT({weight:500})),
 tx('The wedding of',292,643,34,17,{font:'Allura',inDur:1.2}),
 tx('اللهم اجعل عقدهما تعتد به سعادتهما\nاللهم بارك لهما وبارك عليهما وجمع بينهما بخير',285,794,22,18,{lh:1.55,font:'Amiri'}),
 im(C+'v6_am.webp',138,932,129,18.6,{anim:'fade'})
],27);

const T7=()=>P([
 bg(B+'waves_navy.jpg',0,0,{zoom:.03}),fx('stars',0,{count:55,color:'#ffffff',alpha:.9}),
 tx('06\n12\n2026',330,520,17,1.6,LAT({end:8,lh:1.5,ls:2})),
 tx('AHMED MEHMOUD | JEMILE',288,720,14,3.4,LAT({end:8,ls:3,weight:500})),
 im(C+'v7_alhamd.webp',294,252,156,9.4,{inDur:1.2}),tx('الذي بنعمته تتم الصالحات',288,300,27,10,{font:'Amiri'}),
 tx('تمت بفضل الله',288,380,23,10.8,{font:'Amiri'}),
 im(C+'v7_khutba.webp',299,487,162,11.6,{inDur:1.6}),
 im(C+'v7_ahmed.webp',434,600,241,13.4),im(C+'v7_jamila.webp',138,600,192,13.6),tx('|',288,600,24,13.8,{font:LA}),
 tx('AHMED MEHMOUD AHMED SALEM',285,654,17,14.8,LAT({ls:3,weight:500})),tx('JEMILE RAMDAN',290,695,17,15.2,LAT({ls:3,weight:500})),
 tx('06.    12.    2026',288,756,17,16.2,LAT({weight:500,ls:2})),
 tx('في يوم يخلد فيه أجمل الذكريات',323,820,25,17.4,{font:'Amiri'})
],21);

const T8=()=>P([
 bg(B+'birthday_pink.jpg',0,5.6,{fadeOut:.8}),bg(B+'ribbons_grey.jpg',5.2,0,{fadeIn:.8}),
 tx("Ma'mouna",290,474,52,1.2,{font:'Allura',color:'#c98a9a',inDur:1.4,end:5.4,anim:'rtl'}),tx('27 .  12 .  2026',350,586,22,2.4,{font:LA,weight:700,ls:2,color:'#6a4a52',end:5.4}),
 tx('أتمنت عاماً جديداً من عمري',288,112,38,7,{font:'Aref Ruqaa',weight:700,color:'#ffffff',anim:'rtl',inDur:1.5,shadow:5}),
 tx('وأود أن أبدأه بوجود الأشخاص الذين أحبهم',288,176,21,8.4,{color:'#ffffff',shadow:5,weight:700}),
 tx('يسعدني دعوتكم لحضور',288,256,28,9.4,{color:'#ffffff',shadow:5,weight:700}),
 ln(130,392,250,10.4,{color:'#e8b7c2',lw:2}),tx('عيد ميلادي',288,368,32,10.6,{font:'Aref Ruqaa',color:'#ffffff',shadow:5}),
 tx('وذلك بمشيئة الله تعالى',288,512,26,11.8,{color:'#ffffff',shadow:5,font:'Amiri'}),
 tx('19:00h         PK9         27.12.2026',288,688,19,13,{color:'#ffffff',weight:700,shadow:4,font:'Montserrat'}),
 tx('وبحضوركم يتم لنا الفرح',288,800,26,14.6,{color:'#ffffff',weight:700,shadow:5})
],22);

const T9=()=>P([
 bg(B+'lines_dark.jpg',0,0,{zoom:.03}),fx('dust',0,{count:30,color:'#d8c0a0',alpha:.5}),
 rg(R+'diamond_dark.webp',295,575,210,.2,{loop:'once',inDur:1.5}),
 im(C+'v9_glyph.webp',299,378,87,1.2,{anim:'down',inDur:1.4}),
 im(C+'v9_mama.webp',116,690,198,3.2),im(C+'v9_mohamed.webp',395,622,300,3.6),tx('MAMA\nMOUHAMED',111,752,19,4,LAT({lh:1.45,weight:600})),
 tx('MOUHAMED\nJEDOU',430,778,19,4.4,LAT({lh:1.45,weight:600})),
 tx('14  DECEMBER  2026',288,832,19,5.2,{font:'Montserrat',weight:600,ls:3}),
 tx('الحمـــــدلله الذي بفضله تؤلف القلـــــوب',288,79,26,7),tx('وبنعمتـــــــه تتم الصـــــالحات',288,134,26,7.7),tx('تمت بفضل الله',288,181,26,8.4),
 im(C+'v9_khutba.webp',288,247,344,9.2,{inDur:1.6})
],23);

const T10=()=>P([
 bg(B+'lamp_burgundy.jpg',0,0,{zoom:.025,fadeIn:.8}),fx('dust',0,{count:30,alpha:.5,color:'#f1d6d2'}),
 rg(R+'solitaire_rot.webp',288,408,480,.4,{end:7.6,loop:'once',inDur:.8,outDur:.8}),
 tx('ALI  |  MARYAM',288,600,26,1.2,LAT({end:7.6,ls:5,weight:500,color:'#f6e9e6'})),
 tx('15 . AUGUST . 2026',288,646,18,2,LAT({end:7.6,ls:5,weight:500,color:'#e9d3cf'})),
 tx('في هذه الليلة المباركة، نفتح بابًا جديدًا\nلحياتنا، ونبدأ معًا رحلة أساسها المودة\nوالرحمة والسكينة',288,340,25,8.6,{end:19.6,lh:1.5,inDur:1.4,color:'#f6e9e6'}),
 tx('وبكل الحب والفرح، نسأل الله أن يبارك لنا\nهذه الخطوة، وأن يجعل اجتماعنا خيرًا\nوسعادة طوال العمر',288,520,25,11.6,{end:19.6,lh:1.5,inDur:1.4,color:'#f6e9e6'}),
 im(C+'v10_ahlan.webp',288,735,350,15.4,{end:19.6,inDur:1.6,anim:'rtl'}),
 tx('بكل الحب والود، ندعوكم لتشاركونا أجمل\nلحظات العمر، وتكونوا جزءًا من فرحتنا\nوبداية حكايتنا الجميلة',288,230,25,20.4,{lh:1.5,inDur:1.4,color:'#f6e9e6'}),
 im(C+'v10_ali.webp',205,398,84,22.6,{inDur:1.2,anim:'rtl'}),im(C+'v10_maryam.webp',378,390,104,23.4,{inDur:1.2,anim:'rtl'}),
 rg(R+'solitaire_spin.webp',288,545,150,24.5,{loop:'loop',inDur:1.2}),
 tx('وذلك بمشيئة الله تعالى',288,700,21,30,{inDur:1.2,color:'#e9d3cf'}),
 tx('15 . AUGUST . 2026',288,745,19,31,LAT({ls:5,weight:500,color:'#f6e9e6'}))
],38);
// T9 second line y fix
const make=(f)=>f;
const boost=(f,m)=>()=>{const p=f();p.layers.forEach(l=>{if(l.kind==='text')l.size*=m});return p};
const list=[
 ['burgundy silk and ring','حرير عنابي وخاتم','Soie bordeaux et bague',boost(T1,1.25),'tpl_1'],
 ['golden lamp','مصباح ذهبي','Lampe dorée',boost(T2,1.3),'tpl_2'],
 ['couple arch','قوس العروسين','Arche des mariés',T3,'tpl_3'],
 ['cream arch','قوس كريمي','Arche crème',boost(T4,1.2),'tpl_4'],
 ['chocolate silk and ring','حرير شوكولا وخاتم','Soie chocolat et bague',boost(T5,1.2),'tpl_5'],
 ['red silk and doves','حرير أحمر','Soie rouge',boost(T6,1.2),'tpl_6'],
 ['navy waves engagement','خطوبة أمواج زرقاء','Fiançailles vagues bleues',boost(T7,1.2),'tpl_7'],
 ['pink birthday','عيد ميلاد وردي','Anniversaire rose',T8,'tpl_8'],
 ['dark engagement ring','خطوبة داكنة وخاتم','Fiançailles sombre et bague',T9,'tpl_9'],
 ['burgundy lamp rotating ring','مصباح عنابي وخاتم يدور','Lampe bordeaux, bague tournante',T10,'tpl_10']
];
window.STUDIO_DATA.templates=list.map(a=>({title:{en:a[0],ar:a[1],fr:a[2]},thumb:'assets/studio/tpl/'+a[4]+'.jpg',make:a[3]}));
})();
