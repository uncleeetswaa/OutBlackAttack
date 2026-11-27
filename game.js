const $=q=>document.querySelector(q),rn=Math.random,GR=900,PI=Math.PI;let W=360,H=640,GY=470;
const cv=$('#cv');let ctx=cv.getContext('2d');
let S={coins:0,uc:[0,1,2,3],ua:[0,1],lv:1,gore:1,snd:1,df:2};
try{Object.assign(S,JSON.parse(localStorage.getItem('oba')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('oba',JSON.stringify(S))}catch(e){}};
if(S.v!==2){S.v=2;S.uc=[3,2,0]}
function rs(){const ls=innerWidth>innerHeight*1.15;if(ls!=LS||!cv.width){LS=ls;W=ls?640:360;H=ls?360:640;GY=ls?262:470;cv.width=W*2;cv.height=H*2;if(typeof G!=='undefined'&&G&&G.pl){G.pl[0].x=ls?110:62;G.pl[1].x=ls?530:298;G.pl.forEach(p=>p.y=gh(p.x))}}
const k=Math.min(innerWidth/W,innerHeight/H),w=$('#wrap');w.style.width=W*k+'px';w.style.height=H*k+'px';ui_fit()}
let LS=null;function ui_fit(){const u=$('#ui');if(u)u.classList.toggle('ls',!!LS)}
addEventListener('resize',rs);addEventListener('orientationchange',()=>setTimeout(rs,200));

/* ---------- DATA ---------- */
const WP={
spear:{n:'Hunting Spear',v:1.05,g:.5,r:5,m:1.4,d:42,fx:'pierce',al:1},
boomerang:{n:'Boomerang',v:.95,g:.7,r:9,m:.8,d:36,fx:'chop',ret:1,sp:14},
flagon:{n:'Glass Flagon',v:.9,g:1,r:7,m:1,d:38,fx:'splash',col:'#e0a030',sp:8},
syringe:{n:'Syringes',v:1.05,g:.6,r:5,m:.5,d:30,fx:'splash',col:'#7be03a',al:1},
phone:{n:'Flying Phone',v:1,g:.85,r:7,m:.6,d:36,fx:'stars',sp:9},
present:{n:'Exploding Present',v:.9,g:1,r:10,m:1.2,d:34,fx:'boom',aoe:55,sp:5},
glove:{n:'Glove Launcher',v:1,g:.8,r:11,m:1.4,d:40,fx:'punch',kb:200,sp:6},
sling:{n:'Slingshot',v:1.1,g:.9,r:5,m:.7,d:28,fx:'stars',sp:3},
speaker:{n:'Speaker Cannon',v:1.2,g:.08,r:12,m:.3,d:34,fx:'wave',al:1},
tomahawk:{n:'Tomahawk',v:1,g:.9,r:8,m:1,d:44,fx:'chop',sp:12}};
const C=[
{n:'Black Warrior',sk:'#4a2a18',cl:'#9a4a1e',ac:'paint band',w:'spear',hp:230,dm:1.1,c:0},
{n:'Mr Chief',sk:'#5c3a22',cl:'#2e6f8e',ac:'grin grey',w:'boomerang',hp:215,dm:1,c:0},
{n:'Ghetto',sk:'#4a2c1a',cl:'#e8312a',pt:'#1a1a1a',sh:'#ffcf1f',ac:'cap bag',w:'flagon',hp:205,dm:1.05,c:0},
{n:'Junkyard',sk:'#5d3a22',cl:'#6b6b5a',ac:'grey beard scar',w:'syringe',hp:200,dm:.95,c:0},
{n:'Rich Black',sk:'#3e2415',cl:'#1c1c2e',sh:'#ffcf1f',ac:'shades chain',w:'phone',hp:210,dm:1.05,c:150},
{n:'Black Santa',sk:'#4a2c1a',cl:'#d42020',ac:'santa',w:'present',hp:240,dm:1,c:200},
{n:'Deadly Daughter',sk:'#5a3420',cl:'#17b8a6',ac:'pony',w:'glove',hp:215,dm:1.1,c:250},
{n:'Bushy',sk:'#6a4426',cl:'#8a7a4a',ac:'hat tash grey',w:'sling',hp:205,dm:1,c:300},
{n:'Lil Deadly',sk:'#4e301c',cl:'#ffcf1f',ac:'hood phones',w:'speaker',hp:180,dm:1.15,c:350},
{n:'Uncle Mayhem',sk:'#523322',cl:'#7a4a8a',ac:'glasses grey angry',w:'tomahawk',hp:215,dm:1.1,c:400}];
/* SPECIALTIES: a=longer aim line, d=more damage, h=more health, s=splash syringe. Everyone shares the same base stats. */
const ST={'Black Warrior':['a'],'Mr Chief':['a'],'Bushy':['a'],'Uncle Mayhem':['d'],'Deadly Daughter':['d'],'Rich Black':['d'],'Ghetto':['h'],'Lil Deadly':['h'],'Black Santa':['a','d','h'],'Junkyard':['s']};
C.forEach(c=>{const t=ST[c.n]||[];c.sp=t;c.hp=200+(t.includes('h')?35:0);c.dm=1+(t.includes('d')?.12:0);c.acc=t.includes('a')?1:0});
/* UNLOCK ORDER (character index) and coin costs */
const ORDER=[3,2,0,1,6,7,8,4,9,5],COSTS=[0,0,0,100,180,260,340,420,500,600];ORDER.forEach((id,n)=>C[id].c=COSTS[n]);
const A=[
{n:'The Outback',sk:['#ffb347','#ffd9a0'],gr:'#c1440e',gt:'#e0702a',ob:[24,60,'#8d3a1b'],wind:1,am:'#e0702a',r:196},
{n:'Ghetto Streets',sk:['#5b6b8a','#c9a0a0'],gr:'#3a3a44',gt:'#666',ob:[26,50,'#7a7a88'],wind:0,am:'#ffcf1f',r:220},
{n:'Zac’s House',sk:['#7ec8f0','#e8f6ff'],gr:'#5aa83a',gt:'#7ed05a',ob:[22,55,'#a8502a'],wind:1,am:'#fff',r:174},
{n:'The City',sk:['#1a1040','#e8318a'],gr:'#22222e',gt:'#3a3a50',ob:[30,70,'#44445a'],wind:1,am:'#4af0ff',r:247},
{n:'Heaven',sk:['#a8d8ff','#fff6d0'],gr:'#f4f4ff',gt:'#fff',ob:[34,48,'#fff'],wind:1,am:'#ffe680',r:262},
{n:'The Local Pub',sk:['#f0a070','#ffe0b0'],gr:'#8a5a30',gt:'#a8743c',ob:[40,40,'#6a3a18'],wind:0,am:'#ffe680',r:185},
{n:'Bush Camp',sk:['#2a6a5a','#a8d890'],gr:'#6a4a2a',gt:'#8a6a3a',ob:[22,58,'#5a5a50'],wind:1,am:'#ff8a2a',r:165},
{n:'The Coast',sk:['#40b8e8','#d8f4ff'],gr:'#f0d890',gt:'#fff0b0',ob:[26,46,'#6a6a78'],wind:1,am:'#fff',r:208}];
A.forEach(a=>a.c=a.c||0);const AC_COST=[0,0,120,160,200,240,280,320];

const IM={"ch":[["images/char0_pose0.png","images/char0_pose1.png","images/char0_pose2.png"],["images/char1_pose0.png","images/char1_pose1.png","images/char1_pose2.png"],["images/char2_pose0.png","images/char2_pose1.png","images/char2_pose2.png"],["images/char3_pose0.png","images/char3_pose1.png","images/char3_pose2.png"],["images/char4_pose0.png","images/char4_pose1.png","images/char4_pose2.png"],["images/char5_pose0.png","images/char5_pose1.png","images/char5_pose2.png"],["images/char6_pose0.png","images/char6_pose1.png","images/char6_pose2.png"],["images/char7_pose0.png","images/char7_pose1.png","images/char7_pose2.png"],["images/char8_pose0.png","images/char8_pose1.png","images/char8_pose2.png"],["images/char9_pose0.png","images/char9_pose1.png","images/char9_pose2.png"],["images/char10_pose0.png","images/char10_pose1.png","images/char10_pose2.png"]],"ar":["images/arena0.jpg","images/arena1.jpg","images/arena2.jpg","images/arena3.jpg","images/arena4.jpg","images/arena5.jpg","images/arena6.jpg","images/arena7.jpg"],"wp":{"spear":"images/weapon_spear.png","boomerang":"images/weapon_boomerang.png","flagon":"images/weapon_flagon.png","syringe":"images/weapon_syringe.png","phone":"images/weapon_phone.png","present":"images/weapon_present.png","glove":"images/weapon_glove.png","sling":"images/weapon_sling.png","speaker":"images/weapon_speaker.png","tomahawk":"images/weapon_tomahawk.png"},"fx":{"blood":"images/fx_blood.png","water":"images/fx_water.png","boom":"images/fx_boom.png","fire":"images/fx_fire.png","star":"images/fx_star.png","skull":"images/fx_skull.png"},"logo":"images/logo.png"};const ARC=[["#581a55", "#a1309a", "#782c23", "#3c1611"], ["#4c187c", "#8a2ce2", "#7a4d4e", "#3d2627"], ["#4e1f66", "#8f38bb", "#868540", "#434220"], ["#4b177e", "#8a2be6", "#3d1753", "#1e0b29"], ["#3e507a", "#7192df", "#917694", "#483b4a"], ["#59244f", "#a24291", "#8f452c", "#472216"], ["#5a1c4b", "#a43488", "#914411", "#482208"], ["#57247f", "#9f42e7", "#877553", "#433a29"]];
const LD=u=>{const i=new Image();i.src=u;return i};const SP=IM.ch.map(r=>r.map(LD)),ARI=IM.ar.map(LD),WPS={},FXS={};for(const k in IM.wp)WPS[k]=LD(IM.wp[k]);for(const k in IM.fx)FXS[k]=LD(IM.fx[k]);const LOGO=IM.logo;A.forEach((a,i)=>{[a.t1,a.t2,a.g1,a.g2]=ARC[i]});
Object.assign(WP.spear,{stab:1});Object.assign(WP.tomahawk,{stab:1});Object.assign(WP.syringe,{stab:1,d:34,bonus:5});Object.assign(WP.flagon,{glass:1});
/* ---------- AUDIO ---------- */
let AX;function au(){if(!AX)try{AX=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
function bp(f,d,t='square',v=.07,s=0){if(!S.snd||!AX)return;const o=AX.createOscillator(),g=AX.createGain(),n=AX.currentTime;o.type=t;o.frequency.setValueAtTime(f,n);if(s)o.frequency.exponentialRampToValueAtTime(Math.max(30,f+s),n+d);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g);g.connect(AX.destination);o.start();o.stop(n+d)}
const SFX={throw:()=>bp(300,.2,'sawtooth',.05,500),hit:()=>{bp(120,.15,'square',.1,-80);bp(60,.2,'sine',.15)},head:()=>{[600,800,1000,1400].forEach((f,i)=>setTimeout(()=>bp(f,.12,'square',.07),i*60));bp(90,.3,'sine',.2)},boom:()=>{bp(80,.5,'sawtooth',.15,-60);bp(50,.6,'square',.12)},glass:()=>[2000,2600,3200].forEach((f,i)=>setTimeout(()=>bp(f,.1,'triangle',.05),i*30)),wave:()=>bp(200,.4,'sine',.15,300),win:()=>[523,659,784,1047].forEach((f,i)=>setTimeout(()=>bp(f,.25,'square',.07),i*140)),lose:()=>[400,330,260,180].forEach((f,i)=>setTimeout(()=>bp(f,.3,'sawtooth',.06),i*180))};
/* ---------- WEAPON SOUNDS ---------- */
function sn(d,v,f0,f1,q=1.2){if(!S.snd||!AX)return;const n=AX.sampleRate*d|0,bf=AX.createBuffer(1,n,AX.sampleRate),da=bf.getChannelData(0);for(let i=0;i<n;i++)da[i]=Math.random()*2-1;const s3=AX.createBufferSource(),g=AX.createGain(),f=AX.createBiquadFilter(),t=AX.currentTime;f.type='bandpass';if(f.Q)f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);s3.buffer=bf;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+d*.35);g.gain.exponentialRampToValueAtTime(.0001,t+d);s3.connect(f);f.connect(g);g.connect(AX.destination);s3.start(t)}
function tw(k){if(k=='speaker'){[392,523,659,784,988].forEach((f,i)=>setTimeout(()=>bp(f,.14,'triangle',.08),i*45));return}const m={spear:[500,2500,.35],boomerang:[700,1800,.5],flagon:[600,1500,.3],syringe:[1500,4000,.25],phone:[900,2200,.3],present:[500,1200,.4],glove:[400,1800,.4],sling:[900,3500,.3],tomahawk:[500,2000,.35]}[k]||[600,2000,.3];sn(m[2],.6,m[0],m[1])}
function stab(){sn(.12,.5,2500,600,2);bp(160,.14,'sawtooth',.09,-110)}
function imp(w){if(w.stab)stab();else if(!w.glass&&w.fx!='boom'&&w.fx!='splash')SFX.hit()}
/* ---------- MUSIC ---------- */
const MU=[
{n:'drone',bpm:84,root:110,sc:[0,3,5,7,10],bs:[0,0,-5,0],d:'drone',k:[1,0,0,0,1,0,0,0],h:0},
{n:'street',bpm:92,root:98,sc:[0,3,5,7,10],bs:[0,0,3,5],d:'hat',k:[1,0,0,1,0,0,1,0],h:1},
{n:'estate',bpm:100,root:131,sc:[0,2,4,7,9],bs:[0,5,0,7],d:'hat',k:[1,0,1,0,1,0,1,0],h:1},
{n:'city',bpm:112,root:87,sc:[0,3,7,10,12],bs:[0,0,-4,-2],d:'synth',k:[1,0,0,0,1,0,0,0],h:1},
{n:'heaven',bpm:66,root:196,sc:[0,2,4,7,9],bs:[0,4,5,7],d:'pad',k:[0,0,0,0,0,0,0,0],h:0},
{n:'pub',bpm:108,root:123,sc:[0,2,4,5,7,9],bs:[0,0,5,7],d:'hat',k:[1,0,1,0,1,0,1,1],h:1},
{n:'camp',bpm:76,root:104,sc:[0,2,5,7,9],bs:[0,0,-3,-5],d:'drone',k:[1,0,0,0,0,0,1,0],h:0},
{n:'coast',bpm:96,root:147,sc:[0,2,4,7,9],bs:[0,5,7,5],d:'pad',k:[1,0,0,0,1,0,0,1],h:1},
{n:'menu',bpm:100,root:110,sc:[0,3,5,7,10],bs:[0,0,5,3],d:'hat',k:[1,0,0,0,1,0,0,0],h:1}];
let mst={i:0,nx:0,st:0,bar:0,mel:0,on:0};
function tone(f,t,d,type,v,s2){if(!AX)return;const o=AX.createOscillator(),g=AX.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(s2)o.frequency.exponentialRampToValueAtTime(Math.max(25,f+s2),t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}
function noise(t,d,v,hp){if(!AX)return;const n=AX.sampleRate*d|0,bf=AX.createBuffer(1,n,AX.sampleRate),da=bf.getChannelData(0);for(let i=0;i<n;i++)da[i]=Math.random()*2-1;const s3=AX.createBufferSource(),g=AX.createGain(),f=AX.createBiquadFilter();f.type='highpass';f.frequency.value=hp;s3.buffer=bf;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s3.connect(f);f.connect(g);g.connect(MG);s3.start(t)}
let MG=null;
function musicStart(ai){if(!AX)return;if(!MG){MG=AX.createGain();MG.connect(AX.destination)}MG.gain.value=S.mus===0?0:.45;mst={i:ai,nx:AX.currentTime+.1,st:0,bar:0,mel:2,on:1}}
function musicStop(){mst.on=0}
function musicMenu(){if(!AX)return;if(!MG){MG=AX.createGain();MG.connect(AX.destination)}MG.gain.value=S.mus===0?0:.45;if(mst.on&&mst.i==8)return;mst={i:8,nx:AX.currentTime+.1,st:0,bar:0,mel:2,on:1}}
function mnote(r,sc,k){return r*Math.pow(2,(sc[k%sc.length]+12*Math.floor(k/sc.length))/12)}
setInterval(()=>{if(!AX||!mst.on||!S.snd||S.mus===0||(G&&G.pause))return;if(AX.state=='suspended')AX.resume();const m=MU[mst.i],sd=60/m.bpm/2;
while(mst.nx<AX.currentTime+.3){const t=mst.nx,st=mst.st%8,bar=Math.floor(mst.st/8)%4,rt=m.root*Math.pow(2,m.bs[bar]/12);
if(m.d=='drone'){if(st==0){tone(rt/2,t,sd*8,'sawtooth',.05);tone(rt/2*1.005,t,sd*8,'triangle',.07);tone(rt,t,sd*8,'sine',.03)}if(st%2==0)tone(rt*.5,t,sd*.9,'square',.012)}
else if(m.d=='pad'){if(st==0){[0,4,7].forEach(x=>tone(rt*Math.pow(2,x/12),t,sd*8,'sine',.04))}}
else if(m.d=='synth'){if(st%2==0)tone(rt/2,t,sd*1.6,'sawtooth',.05);if(st==0)tone(rt*2,t,sd*8,'triangle',.03)}
else{if(st%2==0)tone(rt/2,t,sd*1.8,'triangle',.11);}
if(m.k[st]){tone(120,t,.18,'sine',.2,-90)}
if(m.h&&st%2==1)noise(t,.04,.05,6000);if(m.h&&(st==2||st==6))noise(t,.1,.07,2000);
if(m.n=='drone'&&st==4)noise(t,.3,.02,300);
if(st%2==0||(m.h&&Math.random()<.35)){if(Math.random()<.68){mst.mel=Math.max(0,Math.min(m.sc.length*2-1,mst.mel+Math.floor(Math.random()*5)-2));tone(mnote(rt*2,m.sc,mst.mel),t,sd*(m.d=='pad'?3:1.4),m.d=='pad'||m.d=='drone'?'sine':'triangle',m.d=='pad'?.05:.06)}}
mst.nx+=sd;mst.st++}},90);
/* ---------- DRAWING ---------- */
const fr=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)},ci=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()},pg=(p,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)ctx.lineTo(p[i],p[i+1]);ctx.fill()};
const tree=(x,s=1)=>{fr(x-4*s,GY-50*s,8*s,50*s,'#6b4a2a');ci(x,GY-58*s,24*s,'#6a8a3a');ci(x-16*s,GY-48*s,15*s,'#7a9a4a')};
const cloud=(x,y,s,c='#fff')=>{ci(x,y,14*s,c);ci(x+14*s,y+3*s,11*s,c);ci(x-14*s,y+4*s,10*s,c)};
const SC=[
t=>{ci(290,110,40,'#fff3a0');pg([0,GY,0,380,70,360,150,GY],'#b5532a');pg([250,GY,290,330,340,310,360,320,360,GY],'#a0431f');fr(78,GY-110,6,110,'#666');ctx.save();ctx.translate(81,GY-110);ctx.rotate(t*1.5);for(let i=0;i<4;i++){ctx.rotate(PI/2);fr(-2,0,4,36,'#ddd')}ctx.restore();tree(28,1);tree(335,.8)},
t=>{for(let i=0;i<4;i++){fr(i*95-10,200+i%2*50,85,GY-200-i%2*50,['#6a6a7a','#8a6a6a','#5a6a7a','#7a7a6a'][i]);for(let j=0;j<5;j++)for(let k=0;k<3;k++)fr(i*95+k*26,230+i%2*50+j*40,14,20,(i+j+k)%3?'#ffe08a':'#333')}fr(10,350,70,16,'#e8318a');fr(20,380,50,12,'#17b8a6');fr(290,GY-120,5,120,'#444');fr(275,GY-150,36,26,'#fff');ctx.strokeStyle='#ff6a1a';ctx.lineWidth=3;ctx.strokeRect(293,GY-140,18,8)},
t=>{cloud(80,90,1.5);cloud(270,60,1.2);for(let i=0;i<2;i++){const x=i?230:10;fr(x,GY-120,110,120,'#b84a2a');pg([x-10,GY-120,x+55,GY-190,x+120,GY-120],'#6a2a1a');fr(x+20,GY-90,24,30,'#8ad0f0');fr(x+66,GY-90,24,30,'#8ad0f0');fr(x+46,GY-50,22,50,'#5a3a1a')}for(let x=0;x<W;x+=12)fr(x,GY-22,8,22,'#fff')},
t=>{for(let i=0;i<5;i++){const h=180+(i*53%120);fr(i*74-8,GY-h-20,66,h+20,'#232345');for(let j=0;j<h/24;j++)for(let k=0;k<3;k++)fr(i*74+k*20,GY-h+j*24,10,12,(i*j+k)%3?'#ffe08a':'#2a2a50')}ctx.globalAlpha=.6+.4*Math.sin(t*9);fr(24,250,90,26,'#ff2a9a');fr(250,180,80,22,'#2af0ff');ctx.globalAlpha=1;fr((t*60)%420-40,GY-12,34,10,'#ff4a4a');fr(340-(t*45)%420,GY-12,34,10,'#ffd02a')},
t=>{cloud(70,100,2);cloud(280,140,2.2);cloud(160,300,1.6);fr(105,230,16,GY-230,'#ffd23a');fr(240,230,16,GY-230,'#ffd23a');ctx.strokeStyle='#ffd23a';ctx.lineWidth=8;ctx.beginPath();ctx.arc(180,230,75,PI,0);ctx.stroke();for(let x=0;x<W;x+=40)cloud(x+20,GY,1.4)},
t=>{fr(30,GY-150,300,150,'#8a4a2a');pg([15,GY-150,180,GY-215,345,GY-150],'#4a2a1a');fr(130,GY-135,100,32,'#ffe08a');fr(150,GY-86,60,86,'#3a2010');for(let i=0;i<9;i++)ci(30+i*37,GY-155+Math.sin(i)*6,5,i%2?'#ff6a3a':'#ffe680');ci(50,GY-12,14,'#a07040');ci(310,GY-12,14,'#a07040')},
t=>{tree(40,1.2);tree(320,1.2);pg([70,GY,110,GY-80,150,GY],'#d8b87a');pg([230,GY,275,GY-90,320,GY],'#8a9a5a');const f=Math.sin(t*14)*3;pg([105,GY,115,GY-20-f,125,GY],'#ff8a2a');pg([108,GY,115,GY-10,122,GY],'#ffe03a')},
t=>{ci(70,100,34,'#fff3a0');fr(0,GY-70,W,70,'#2a8ac8');ctx.strokeStyle='#fff';ctx.lineWidth=3;for(let i=0;i<6;i++){ctx.beginPath();ctx.arc(30+i*62+Math.sin(t*2+i)*6,GY-45+i%2*14,12,PI,0);ctx.stroke()}fr(0,GY-30,120,6,'#8a5a30');for(let x=0;x<120;x+=16)fr(x,GY-30,4,30,'#6a4220');pg([270,GY,300,GY-50,340,GY-30,360,GY],'#5a5a68')}];
function bg(a,t){const im=ARI[A.indexOf(a)];let g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,a.t1);g.addColorStop(1,a.t2);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
if(im.naturalWidth){const hz=GY+14,sc=Math.max(W*1.08/im.naturalWidth,(hz)/im.naturalHeight*.9),w=im.naturalWidth*sc,h=im.naturalHeight*sc,ox=(W-w)/2+Math.sin(t*.2)*5;ctx.drawImage(im,ox,hz-h,w,h);
const sk=ctx.createLinearGradient(0,0,0,hz-h+30);sk.addColorStop(0,a.t1);sk.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=sk;ctx.fillRect(0,0,W,Math.max(0,hz-h+30));
g=ctx.createLinearGradient(0,hz-60,0,hz);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.22)');ctx.fillStyle=g;ctx.fillRect(0,hz-60,W,60)}
ctx.globalAlpha=.6;for(let i=0;i<14;i++)ci((i*97+t*(12+i%4*8))%W,(i*61+Math.sin(t+i)*20)%GY,1.8,a.am);ctx.globalAlpha=1;terrain(a,t)}
function dp(k,x,y,a,s=1){const im=WPS[k];if(!im||!im.naturalWidth||k=='speaker'||k=='sling')return dpOld(k,x,y,a,s);const L={spear:60,boomerang:34,flagon:26,syringe:40,phone:28,present:28,glove:26,tomahawk:30}[k]||28,w=L*s,h=w*im.naturalHeight/im.naturalWidth;ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.drawImage(im,-w/2,-h/2,w,h);ctx.restore()}
function dpOld(k,x,y,a,s=1){ctx.save();ctx.translate(x,y);ctx.rotate(a);ctx.scale(s,s);ctx.lineWidth=2.5;ctx.strokeStyle='#1a1020';ctx.fillStyle='#ddd';
switch(k){
case'spear':ctx.fillStyle='#8a5a2b';ctx.fillRect(-26,-2,50,4);ctx.strokeRect(-26,-2,50,4);pg([24,-6,38,0,24,6],'#ddd');break;
case'boomerang':ctx.fillStyle='#e8a33a';ctx.beginPath();ctx.moveTo(-12,-10);ctx.quadraticCurveTo(14,-6,12,12);ctx.lineTo(5,10);ctx.quadraticCurveTo(6,0,-12,-3);ctx.closePath();ctx.fill();ctx.stroke();break;
case'flagon':ctx.fillStyle='#e0a030';ctx.beginPath();ctx.roundRect(-6,-9,12,18,4);ctx.fill();ctx.stroke();fr(-3,-14,6,6,'#8a5a2b');break;
case'syringe':fr(-12,-3,20,6,'#bdf');ctx.strokeRect(-12,-3,20,6);fr(-8,-2,10,4,'#7be03a');pg([8,-1,18,0,8,1],'#ccc');fr(-16,-4,4,8,'#888');break;
case'phone':ctx.fillStyle='#222';ctx.beginPath();ctx.roundRect(-5,-9,10,18,2);ctx.fill();ctx.stroke();fr(-3,-7,6,12,'#4af0ff');break;
case'present':ctx.fillStyle='#e8318a';ctx.fillRect(-9,-9,18,18);ctx.strokeRect(-9,-9,18,18);fr(-2,-9,4,18,'#ffd23a');fr(-9,-2,18,4,'#ffd23a');break;
case'glove':ci(0,0,10,'#e8312a');ctx.stroke();ci(8,0,6,'#e8312a');ctx.stroke();fr(-14,-4,6,8,'#fff');break;
case'sling':ci(0,0,5,'#888');ctx.stroke();break;
case'speaker':ctx.strokeStyle='#4af0ff';ctx.lineWidth=4;for(let i=1;i<4;i++){ctx.beginPath();ctx.arc(-8,0,i*7,-.9,.9);ctx.stroke()}break;
case'tomahawk':fr(-12,-2,24,4,'#8a5a2b');pg([6,-3,18,-12,18,10,6,3],'#bbb');ctx.stroke();break}
ctx.restore()}
C.push({n:'White',sk:'#f3d8c4',cl:'#fff',ac:'',w:'sling',hp:235,dm:1.12,acc:1,sp:['a','d','h'],c:9999,secret:1});
const spf=(i,p)=>SP[i][p];
const FM=[[],[],[]],FC=['rgba(255,120,170,.5)','rgba(90,170,255,.5)','rgba(255,210,70,.5)'];
function famIm(j,p){if(!FM[j][p]){const s0=SP[10][p],w0=s0.width||s0.naturalWidth;if(!w0)return s0;const c=document.createElement('canvas');c.width=w0;c.height=s0.height||s0.naturalHeight;const x=c.getContext('2d');x.drawImage(s0,0,0);x.globalCompositeOperation='source-atop';x.fillStyle=FC[j];x.fillRect(0,0,c.width,c.height);FM[j][p]=c}return FM[j][p]}
/* DANCES: torso stays still, only the legs shake (knees pumping in/out). pr = victory prop. Replace with custom moves later. */
const DN=[{sp:14,kn:7,pr:'btl'},{sp:12,kn:8,pr:'btl'},{sp:16,kn:6,pr:'bong'},{sp:18,kn:9,pr:'bong'},{sp:13,kn:7,pr:'cash'},{sp:11,kn:8,pr:'gift'},{sp:15,kn:6,pr:'cig'},{sp:12,kn:9,pr:'btl'},{sp:16,kn:7,pr:'spk'},{sp:12,kn:7,pr:'cig'},{sp:14,kn:8,pr:'fam'}];
function shake(im,w,h,sl,s1,kn,k){ctx.save();ctx.beginPath();ctx.rect(-w,-h-14,w*2,sl+14);ctx.clip();ctx.drawImage(im,-w/2,-h,w,h);ctx.restore();
for(const sd of[-1,1]){ctx.save();ctx.beginPath();ctx.rect(sd<0?-w:0,-h+sl-1,w,h);ctx.clip();ctx.translate(sd*s1*kn*k,0);ctx.translate(0,-h+sl);ctx.rotate(sd*s1*.1);ctx.translate(0,h-sl);ctx.drawImage(im,-w/2,-h,w,h);ctx.restore()}}
function smoke(x,y,t,h,go){if(!go)return;ctx.lineWidth=1.5;for(let i=0;i<7;i++){const q=((t*.9+i*.14)%1);ctx.globalAlpha=.8*(1-q);ctx.fillStyle='#f2f2f2';ctx.strokeStyle='#999';ctx.beginPath();ctx.arc(x+q*h*.3+Math.sin(q*7+i)*5,y-q*h*.55,h*.05+q*h*.14,0,7);ctx.fill();ctx.stroke()}ctx.globalAlpha=1}
function note(x,y,c){ctx.fillStyle=c;ctx.strokeStyle='#000';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(x,y,4,0,7);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(x+4,y);ctx.lineTo(x+4,y-14);ctx.stroke()}
function prop(pr,t,w,h){const ph=(t%3.2)/3.2,mx=w*.14,my=-h*.8,hx=w*.34,hy=-h*.52,up=ph<.2?ph/.2:ph<.55?1:ph<.72?1-(ph-.55)/.17:0,bx=hx+(mx-hx)*up,by=hy+(my-hy)*up,ex=ph>.5&&ph<.98;ctx.lineWidth=2.5;ctx.strokeStyle='#1a1020';
if(pr=='bong'){ctx.save();ctx.translate(bx,by);ctx.rotate(-.25*up);ctx.fillStyle='#4ad0e8';ctx.beginPath();ctx.roundRect(-5,-2,10,24,4);ctx.fill();ctx.stroke();ctx.fillStyle='#7a5a3a';ctx.fillRect(-3,-9,6,8);ctx.strokeRect(-3,-9,6,8);if(up>.9){ctx.fillStyle='#ff7a1a';ctx.beginPath();ctx.arc(0,-11,3,0,7);ctx.fill()}ctx.restore();smoke(mx+4,my-4,t,h,ex)}
else if(pr=='cig'){const cx=mx+w*.04,cy=my+4;ctx.save();ctx.translate(bx*(1-up)+cx*up,by*(1-up)+cy*up);ctx.rotate(-.1);ctx.fillStyle='#fff';ctx.fillRect(-9,-1.6,14,3.2);ctx.lineWidth=1.5;ctx.strokeRect(-9,-1.6,14,3.2);ctx.fillStyle='#ff6a1a';ctx.fillRect(5,-1.6,3,3.2);ctx.restore();smoke(cx+8,cy-4,t,h,ex)}
else if(pr=='btl'){ctx.save();ctx.translate(bx,by);ctx.rotate(-up*2.1);ctx.fillStyle='#7a3a12';ctx.beginPath();ctx.roundRect(-5,-3,10,20,3);ctx.fill();ctx.stroke();ctx.fillRect(-2,-13,4,10);ctx.strokeRect(-2,-13,4,10);ctx.fillStyle='#e8d8a0';ctx.fillRect(-4,5,8,6);ctx.restore()}
else if(pr=='spk'){const pz=1+Math.sin(t*14)*.08,im=WPS.speaker;ctx.save();ctx.translate(w*.38,-h*.42);ctx.scale(pz,pz);if(im&&im.naturalWidth)ctx.drawImage(im,-16,-14,32,32*im.naturalHeight/im.naturalWidth);ctx.restore();for(let i=0;i<4;i++){const q=(t*.8+i*.25)%1;ctx.globalAlpha=1-q;note(w*.42+q*w*.4+i*3,-h*.5-q*h*.5+Math.sin(q*8+i)*6,i%2?'#ffd23a':'#4af0ff')}ctx.globalAlpha=1}}
function rain(pr,x,y,t,h,w){for(let i=0;i<24;i++){const q=((t*(pr=='cash'?.55:.45)+i*.043)%1),px=x+((i*61)%100-50)*w/90+Math.sin(t*3+i)*(pr=='cash'?10:3),py=y-h*1.5+q*h*1.5;ctx.save();ctx.translate(px,py);ctx.rotate(Math.sin(t*4+i)*.7);ctx.globalAlpha=q<.9?1:(1-q)*10;ctx.lineWidth=1.3;ctx.strokeStyle='#1a1020';
if(pr=='cash'){ctx.fillStyle='#3fb55a';ctx.fillRect(-8,-4,16,8);ctx.strokeRect(-8,-4,16,8);ctx.fillStyle='#d8f8d8';ctx.beginPath();ctx.arc(0,0,2,0,7);ctx.fill()}else{ctx.fillStyle=['#e8318a','#4af0ff','#ffd23a','#7be03a'][i%4];ctx.fillRect(-7,-7,14,14);ctx.strokeRect(-7,-7,14,14);ctx.fillStyle='#fff';ctx.fillRect(-1.5,-7,3,14);ctx.fillRect(-7,-1.5,14,3)}ctx.restore()}ctx.globalAlpha=1}
/* GORE: each hit tears a ragged chunk out of the sprite at the point of impact (bigger hits and headshots bite deeper). Bites leave a dark red torn rim. */
function wnd(p,im){const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,cv2=p.oc||(p.oc=document.createElement('canvas'));cv2.width=nw;cv2.height=nh;const x=cv2.getContext('2d');x.drawImage(im,0,0);
for(const w of p.wd){const R=w.r*(nw/130),u=w.fx*nw,v=w.fy*nh;
const blob=(rr,j)=>{x.beginPath();for(let a=0;a<14;a++){const g=a/14*PI*2,rd=rr*(.72+.4*Math.abs(Math.sin(w.sd*5+a*1.9+j)));x[a?'lineTo':'moveTo'](u+Math.cos(g)*rd,v+Math.sin(g)*rd)}x.closePath()};
x.globalCompositeOperation='source-atop';x.fillStyle='#7a0c0c';blob(R*1.3,0);x.fill();x.fillStyle='#c01818';blob(R*1.12,1);x.fill();
x.globalCompositeOperation='destination-out';x.fillStyle='#000';blob(R,2);x.fill()}
x.globalCompositeOperation='source-over';return cv2}
function dc(c,x,y,dir,o){const id=C.indexOf(c),d=DN[id]||DN[0],t=o.t||0;let pose=o.pose||0;if(o.win)pose=0;
let im=spf(id,pose);if(!im||!(im.naturalWidth||im.width))return;if(S.gore&&o.p&&o.p.wd&&o.p.wd.length)im=wnd(o.p,im);
const nw=im.naturalWidth||im.width,nh=im.naturalHeight||im.height,k=o.sc||(LS?.5:.68),w=nw*k,h=nh*k;
ctx.save();ctx.translate(x,y);ctx.globalAlpha=.3;ctx.fillStyle='#000';ctx.beginPath();ctx.ellipse(0,2,w*.35,5,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.scale(dir,1);
if(o.win){const sl=nh*.56*k;shake(im,w,h,sl,Math.sin(t*d.sp),d.kn,k);
if(d.pr=='fam')[[-.85,.92],[.8,.55],[1.15,.5]].forEach((m,j)=>{const sc=Math.min(1,((o.we||0)-j*.15)/.45);if(sc<=0)return;const f=famIm(j,0);if(!(f.width||f.naturalWidth))return;ctx.save();ctx.translate(m[0]*w,0);ctx.scale(m[1]*sc,m[1]*sc);shake(f,w,h,sl,Math.sin(t*d.sp+j*1.3),d.kn,k);ctx.restore()});
prop(d.pr,t,w,h)}
else{ctx.translate(0,Math.sin(t*3)*1.2);ctx.rotate(o.rot||0);ctx.drawImage(im,-w/2,-h,w,h)}
if(o.wet){ctx.fillStyle=o.wet;for(let i=0;i<4;i++){ctx.beginPath();ctx.arc(-14+i*9,-h*.55+((t*35+i*11)%(h*.5)),2.5,0,7);ctx.fill()}}ctx.restore();
if(o.win&&(d.pr=='cash'||d.pr=='gift'))rain(d.pr,x,y,t,h,w)}
function gore(pl,z,d,w,sh){const k=LS?.5:.68,zk=z.k,big=d>=w.d*sh.c.dm*1.8,cx=pl.x+pl.kx;pl.gz[zk]=(pl.gz[zk]||0)+1;
const fu=Math.max(.1,Math.min(.9,((z.x-cx)*pl.dir/k+67)/134)),fv=Math.max(.06,Math.min(.95,((z.y-pl.y)/k+137)/137));
const r=({head:10,body:13,arm:7,leg:8})[zk]*(zk=='head'||big?1.35:1)*(1+Math.min(pl.gz[zk]-1,3)*.18);
pl.wd.push({k:zk,fx:fu,fy:fv,r,sd:rn()*10});if(pl.wd.length>16)pl.wd.shift();
burst(z.x,z.y,8+(big?6:0),['#d01c1c','#8a0c0c'],260,800,'c',5,2.2);burst(z.x,z.y,3,pl.c.sk,230,800,'c',zk=='head'||big?9:6,2.6);
txt(z.x,z.y+14,({head:'HEAD CHUNK!',body:'CHUNK OUT!',arm:'ARM CHUNK!',leg:'LEG CHUNK!'})[zk],'#ff6a6a',15,1.2)}
/* CHEATS */
const CODES={CHICKEN:()=>{for(let i=0;i<10;i++)if(!S.uc.includes(i))S.uc.push(i);return'ALL FIGHTERS UNLOCKED!'},WHITE:()=>{if(!S.uc.includes(10))S.uc.push(10);return'WHITE UNLOCKED! Find him at the end of fighter select.'}};
function cheats(m=''){ui(`<h2>CHEAT CODE</h2><input id="cc" maxlength="16" autocomplete="off" autocapitalize="characters" placeholder="ENTER CODE" style="font:inherit;font-size:26px;text-align:center;text-transform:uppercase;padding:10px;border:3px solid #000;border-radius:12px;width:230px;background:#fff;color:#1a1020;user-select:text;-webkit-user-select:text"><button class="b" onclick="cheat()">APPLY</button><p style="color:#ffd23a;min-height:44px;font-size:20px">${m}</p><button class="b r" onclick="menu()">BACK</button>`)}
function cheat(){const v=(($('#cc')||{}).value||'').trim().toUpperCase(),f=CODES[v];if(f){const m=f();save();cheats(m)}else cheats('NOT A VALID CODE')}

/* ---------- TERRAIN ---------- */
const TR=[
{h:x=>-30*Math.exp(-Math.pow((x-.5)/.16,2))-14*Math.sin(x*6)+16,bar:{k:'rock',w:46,h:70}},
{h:x=>x<.3?0:x<.7?-34:0,bar:{k:'fence',w:20,h:56}},
{h:x=>-20*Math.sin(x*PI)+8*Math.sin(x*14),bar:{k:'brick',w:30,h:62}},
{h:x=>x<.26?-52:x>.74?-12:-30*Math.sin((x-.26)*PI/.48)*0+(-52+(x-.26)/.48*40),bar:{k:'sign',w:18,h:80}},
{h:x=>-26*Math.sin(x*PI*2)*Math.cos(x*PI)-10,bar:{k:'cloud',w:44,h:60}},
{h:x=>x<.32?-8:x>.68?-8:-40*Math.sin((x-.32)/.36*PI),bar:{k:'barrel',w:34,h:50}},
{h:x=>-34*Math.sin(x*PI)+10*Math.sin(x*18),bar:{k:'log',w:56,h:34}},
{h:x=>-6-30*Math.exp(-Math.pow((x-.2)/.15,2))-18*Math.exp(-Math.pow((x-.8)/.18,2)),bar:{k:'boat',w:50,h:40}}];
function gh(x){const t=TR[A.indexOf(G&&G.a||A[0])];const u=Math.max(0,Math.min(1,x/W));return GY+t.h(u)*(LS?.62:1)}
function barX(){return W/2}
function barTop(){return gh(W/2)-TR[A.indexOf(G.a)].bar.h*(LS?.8:1)}
function terrain(a,t){const i=A.indexOf(a),tr=TR[i];const pts=[];for(let x=0;x<=W;x+=4)pts.push([x,gh(x)]);
const g=ctx.createLinearGradient(0,GY-60,0,H);g.addColorStop(0,a.g1);g.addColorStop(1,a.g2);ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,H);pts.forEach(p=>ctx.lineTo(p[0],p[1]));ctx.lineTo(W,H);ctx.closePath();ctx.fill();
ctx.lineWidth=5;ctx.strokeStyle='#1a1020';ctx.lineJoin='round';ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke();
ctx.lineWidth=4;ctx.strokeStyle=a.gt;ctx.beginPath();pts.forEach((p,j)=>j?ctx.lineTo(p[0],p[1]+4):ctx.moveTo(p[0],p[1]+4));ctx.stroke();
ctx.globalAlpha=.25;ctx.fillStyle='#000';for(let j=0;j<26;j++){const x=(j*83.7)%W,y=gh(x)+14+(j*37)%Math.max(30,H-GY-30);ctx.beginPath();ctx.ellipse(x,y,5+j%4*3,2.5,0,0,7);ctx.fill()}ctx.globalAlpha=1;
for(let x=14;x<W;x+=34){const y=gh(x);ctx.strokeStyle=a.gt;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x,y+2);ctx.lineTo(x-3,y-5);ctx.moveTo(x,y+2);ctx.lineTo(x+3,y-6);ctx.stroke()}
const b=tr.bar,k=LS?.8:1,bw=b.w*k,bh=b.h*k,bx=W/2,by=gh(bx);ctx.lineWidth=3;ctx.strokeStyle='#1a1020';
const R=(x,y,w,h,c,r=4)=>{ctx.fillStyle=c;ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill();ctx.stroke()};
switch(b.k){
case'rock':ctx.fillStyle='#a8502a';ctx.beginPath();ctx.moveTo(bx-bw/2,by+4);ctx.lineTo(bx-bw*.38,by-bh*.7);ctx.lineTo(bx-bw*.1,by-bh);ctx.lineTo(bx+bw*.25,by-bh*.8);ctx.lineTo(bx+bw/2,by+4);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#c8683a';ctx.beginPath();ctx.moveTo(bx-bw*.1,by-bh);ctx.lineTo(bx+bw*.25,by-bh*.8);ctx.lineTo(bx,by-bh*.4);ctx.closePath();ctx.fill();break;
case'fence':for(let j=-1;j<=1;j++)R(bx+j*bw*.6-5,by-bh,10,bh+3,'#c89a5a',2);R(bx-bw*1.1,by-bh*.7,bw*2.2,8,'#a87a3a',2);R(bx-bw*1.1,by-bh*.35,bw*2.2,8,'#a87a3a',2);break;
case'brick':R(bx-bw/2,by-bh,bw,bh+3,'#b84a2a',3);ctx.lineWidth=1.5;for(let y=by-bh+12;y<by;y+=12){ctx.beginPath();ctx.moveTo(bx-bw/2,y);ctx.lineTo(bx+bw/2,y);ctx.stroke()}ctx.lineWidth=3;R(bx-bw/2-4,by-bh-6,bw+8,8,'#8a3a1a',2);break;
case'sign':R(bx-3,by-bh,6,bh+3,'#555',1);R(bx-bw*1.4,by-bh-6,bw*2.8,24,'#e8318a',5);ctx.fillStyle='#fff';ctx.font='14px Bangers,Impact';ctx.textAlign='center';ctx.fillText('OPEN',bx,by-bh+11);break;
case'cloud':ctx.fillStyle='#fff';[[0,-bh*.35,bw*.5],[-bw*.45,-bh*.15,bw*.34],[bw*.45,-bh*.15,bw*.34],[-bw*.15,-bh*.7,bw*.36],[bw*.22,-bh*.6,bw*.3]].forEach(c=>{ctx.beginPath();ctx.arc(bx+c[0],by+c[1]+Math.sin(t*2)*2,c[2],0,7);ctx.fill();ctx.stroke()});ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(bx,by-bh*.35+Math.sin(t*2)*2,bw*.48,0,7);ctx.fill();break;
case'barrel':R(bx-bw/2,by-bh,bw,bh+3,'#8a5a30',8);ctx.lineWidth=2.5;[.25,.7].forEach(f=>{ctx.beginPath();ctx.moveTo(bx-bw/2,by-bh*f);ctx.lineTo(bx+bw/2,by-bh*f);ctx.stroke()});ctx.fillStyle='#ffd23a';ctx.font='13px Bangers,Impact';ctx.textAlign='center';ctx.fillText('XXX',bx,by-bh*.45);break;
case'log':R(bx-bw/2,by-bh,bw,bh+3,'#7a4a20',14);ctx.fillStyle='#d8a860';ctx.beginPath();ctx.ellipse(bx+bw/2-4,by-bh/2,6,bh/2-2,0,0,7);ctx.fill();ctx.stroke();break;
case'boat':ctx.fillStyle='#c8402a';ctx.beginPath();ctx.moveTo(bx-bw/2,by-bh*.5);ctx.lineTo(bx+bw/2,by-bh*.5);ctx.lineTo(bx+bw*.34,by+2);ctx.lineTo(bx-bw*.34,by+2);ctx.closePath();ctx.fill();ctx.stroke();R(bx-2,by-bh,4,bh*.55,'#6a4220',1);ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(bx+3,by-bh);ctx.lineTo(bx+bw*.45,by-bh*.55);ctx.lineTo(bx+3,by-bh*.55);ctx.fill();ctx.stroke();break}}
/* ---------- GAME ---------- */
var G=null;let F={},aim=null;
const zones=p=>{const x=p.x+p.kx,y=p.y,q=LS?.74:1;return[{k:'head',x,y:y-80*q,r:16*q,m:2},{k:'arm',x:x+22*q,y:y-52*q,r:9*q,m:.5},{k:'arm',x:x-22*q,y:y-52*q,r:9*q,m:.5},{k:'body',x,y:y-54*q,r:17*q,m:1},{k:'body',x,y:y-36*q,r:16*q,m:1},{k:'leg',x:x-8*q,y:y-12*q,r:12*q,m:.5},{k:'leg',x:x+8*q,y:y-12*q,r:12*q,m:.5}]};
function mk(i,x,dir,sc=1){const c=C[i];return{c,x,y:0,dir,hp:c.hp*sc,mh:c.hp*sc,wd:[],gz:{},kx:0,kv:0,rot:0,ht:0,dead:0,win:0,wet:0,arm:.3,th:0}}
function start(mode,c1,c2,a,lv){const sc=mode=='camp'?1+lv*.04:mode=='cpu'?1+S.df*.1:1;
G={mode,args:[mode,c1,c2,a,lv],a:A[a],lv,pl:[mk(c1,LS?110:62,1),mk(c2,LS?530:298,-1,sc)],t:0,turn:0,st:'aim',cpu:[0,mode=='2p'?0:1],par:[],tx:[],pr:null,shake:0,slow:0,pause:0,over:0,ct:0,wt:0};
G.pl.forEach(p=>p.y=gh(p.x));if(mode=='cpu')G.lv=S.df*3;musicStart(a);newTurn();$('#ui').className='h';$('#pz').style.display='block'}
function newTurn(){G.wind=G.a.wind?Math.round((rn()*2-1)*10)/10:0;G.st='aim';G.ct=0;G.pl[G.turn].th=0}
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d);
function launch(p,ux,uy,pw){const w=WP[p.c.w];const v=600*w.v*pw,l=Math.hypot(ux,uy)||1;G.pr={x:p.x+p.dir*12,y:p.y-58*(LS?.74:1),vx:ux/l*v,vy:uy/l*v,w,k:p.c.w,a:0,t:0,own:G.turn,back:0,hit:0,dead:0};G.st='fly';p.th=.3;tw(p.c.w)}
function step(p,dt){const w=p.w;p.t+=dt;if(w.ret&&p.t>.5)p.back=1;
if(p.back){const o=G.pl[p.own],dx=o.x-p.x,dy=o.y-50-p.y,d=Math.hypot(dx,dy)||1;p.vx+=dx/d*1800*dt;p.vy+=dy/d*1800*dt;p.vx*=.985;p.vy*=.985;if(d<22)p.dead=1}
else{p.vy+=GR*w.g*dt;p.vx+=G.wind*70/w.m*dt}
p.x+=p.vx*dt;p.y+=p.vy*dt;p.a=w.al?Math.atan2(p.vy,p.vx):p.a+(w.sp||10)*dt*Math.sign(p.vx||1)}
function probe(p,tg){const b=TR[A.indexOf(G.a)].bar,k=LS?.8:1;if(p.y>=gh(p.x)-3)return{g:1};if(Math.abs(p.x-W/2)<b.w*k/2+p.w.r*.5&&p.y>barTop())return{o:1};if(tg&&!p.hit)for(const z of zones(tg))if(dist(p.x,p.y,z.x,z.y)<z.r+p.w.r)return{z};return null}
function burst(x,y,n,col,sp,g=600,sh='c',r=3,l=1){for(let i=0;i<n;i++){const a=rn()*7,s=sp*(.3+rn());G.par.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-sp*.3,g,c:Array.isArray(col)?col[i%col.length]:col,sh,r:r*(.6+rn()),l:l*(.6+rn()*.6),m:l*1.6})}}
const spr=(im,x,y,sz,l=.5)=>G.par.push({x,y,vx:0,vy:0,g:0,c:'#fff',sh:'i',im,r:sz,l,m:l});
const txt=(x,y,s,c,sz=22,l=1.2)=>G.tx.push({x,y,s,c,sz,l,m:l});
function fxAt(w,x,y,vx){const gore=S.gore,bl=gore?['#d81818','#a00']:['#ffd23a','#ff8a2a'];
switch(w.fx){
case'pierce':case'chop':spr(S.gore?'blood':'star',x,y,64,.6);burst(x,y,gore?26:10,bl,260,700,gore?'c':'s',3.5);if(w.fx=='chop')G.shake=5;break;
case'splash':spr('water',x,y,64,.6);burst(x,y,24,w.col,230,700,'c',3.5);burst(x,y,10,'#e8f8ff',300,900,'s',3);if(w.glass)SFX.glass();break;
case'boom':spr('boom',x,y,120,.55);spr('fire',x,y-10,60,.7);burst(x,y,22,'#777',120,-60,'c',9,1.6);burst(x,y,26,['#ff4a8a','#ffd23a','#4af0ff','#7be03a'],340,500,'s',4,1.6);burst(x,y,12,'#ff8a2a',280,300,'c',5,.6);G.shake=9;SFX.boom();break;
case'punch':spr('star',x,y,70,.4);burst(x,y,14,'#ffd23a',300,200,'s',6);G.par.push({x,y,vx:0,vy:0,g:0,c:'#fff',sh:'r',r:6,l:.4,m:.4});G.shake=7;break;
case'wave':for(let i=0;i<3;i++)G.par.push({x,y,vx:0,vy:0,g:0,c:'#4af0ff',sh:'r',r:6+i*8,l:.5+i*.1,m:.5+i*.1});G.shake=8;SFX.wave();break;
default:spr('star',x,y,60,.4);burst(x,y,14,'#ffd23a',240,300,'s',6);G.shake=3}}
function hurt(i,z,p){const pl=G.pl[i],sh=G.pl[p.own],w=p.w;p.hit=1;imp(w);let m=z.m,crit=rn()<.12;let d=Math.round(w.d*sh.c.dm*m*(crit?1.5:1)*(.9+rn()*.2));
pl.hp=Math.max(0,pl.hp-d);if(w.bonus){pl.hp=Math.max(0,pl.hp-w.bonus);txt(z.x,z.y+16,'+'+w.bonus+' SPLASH','#7be03a',15,1.1)}pl.ht=.6;pl.kv=Math.sign(p.vx||1)*(w.kb||70);
const lab=z.k=='head'?'HEADSHOT!':crit?'CRITICAL HIT!':z.k=='body'?'DIRECT HIT!':'';
if(lab)txt(z.x,z.y-30,lab,z.k=='head'?'#ffd23a':crit?'#ff4a8a':'#fff',z.k=='head'?30:24,1.4);
txt(z.x,z.y-6,'-'+d+' DAMAGE','#fff',20,1.3);
fxAt(w,p.x,p.y,p.vx);
if(w.fx=='splash')pl.wet=w.col;
if(z.k=='head'){SFX.head();spr('skull',z.x,z.y-48,50,.9);G.slow=.5;G.shake=Math.max(G.shake,9);burst(z.x,z.y,14,'#ffd23a',320,300,'s',7)}
if(S.gore)gore(pl,z,d,w,sh);
if(w.fx=='boom'||w.fx=='wave')p.dead=1;else if(w.ret)p.hit=1;else p.dead=1;
if(pl.hp<=0){if(G.mode=='prac'){pl.hp=pl.mh;txt(pl.x,pl.y-110,'KO! RESET','#fff',22)}else{pl.dead=1}}}
function impact(p,gnd){const w=p.w;imp(w);if(gnd&&w.bonus){const o=G.pl[1-p.own];if(dist(p.x,gh(p.x),o.x,o.y-30)<48){o.hp=Math.max(0,o.hp-w.bonus);o.ht=.4;txt(o.x,o.y-90,'+'+w.bonus+' SPLASH','#7be03a',16,1.1);if(o.hp<=0&&G.mode!='prac')o.dead=1}}if(gnd){if(w.fx=='splash'){fxAt(w,p.x,gh(p.x)-4,0)}else if(w.fx=='boom'||w.fx=='wave')fxAt(w,p.x,gh(p.x)-6,0);else burst(p.x,gh(p.x)-2,8,G.a.gt,140,500,'c',3);
if(w.aoe){const o=G.pl[1-p.own];if(dist(p.x,p.y,o.x,o.y-52)<w.aoe+15){const d=Math.round(w.d*.6*G.pl[p.own].c.dm);o.hp=Math.max(0,o.hp-d);o.ht=.6;o.kv=Math.sign(o.x-p.x)*200;txt(o.x,o.y-110,'BLAST! -'+d,'#ff8a2a',22);if(o.hp<=0&&G.mode!='prac')o.dead=1}}}
p.dead=1}
function cpuShot(){const me=G.pl[1],tg=G.pl[0],w=WP[me.c.w],lv=G.lv,hd=rn()<.3+.05*lv;let best=1e9,ba=45,bp=.7;
const ty=tg.y-(hd?80:52);
for(let a=8;a<=80;a+=2)for(let pw=.3;pw<=1.001;pw+=.03){const r=a*PI/180,v=600*w.v*pw;const p={x:me.x-12,y:me.y-58*(LS?.74:1),vx:-Math.cos(r)*v,vy:-Math.sin(r)*v,w,a:0,t:0,own:1,back:0,hit:0,dead:0};let md=1e9;for(let i=0;i<150;i++){step(p,.02);const d=dist(p.x,p.y,tg.x,ty);if(d<md)md=d;const pr=probe(p,null);if(pr||p.x<-50||p.x>W+50)break}if(md<best){best=md;ba=a;bp=pw}}
const err=Math.max(.5,15-lv*1.2),ea=(rn()*2-1)*err,r=(ba+ea)*PI/180,pw=Math.min(1,bp*(1+(rn()*2-1)*err/70));
launch(me,-Math.cos(r),-Math.sin(r),pw)}
function update(dt){G.t+=dt;if(G.pause)return;const rd=dt;if(G.slow>0){G.slow-=rd;dt*=.3}G.shake*=.9;
G.pl.forEach(p=>{p.y=gh(p.x+p.kx);p.kx+=p.kv*dt;p.kv*=Math.pow(.02,dt);if(!p.dead)p.kx*=Math.pow(.15,dt);p.kx=Math.max(-70,Math.min(70,p.kx));p.kx=Math.max(24-p.x,Math.min(W-24-p.x,p.kx));p.ht=Math.max(0,p.ht-dt);p.th=Math.max(0,p.th-dt);
const tr=p.dead?(p.dir>0?-1.5:1.5):Math.sin(p.ht*40)*.2*p.ht;p.rot+=(tr-p.rot)*Math.min(1,8*dt);p.arm=p.th>0?-1.2+(.3-p.th)*6:aim&&G.pl[G.turn]==p?-.5:.3});
if(G.st=='aim'&&G.cpu[G.turn]){G.ct+=dt;if(G.ct>1.1){if(G.mode=='prac'){G.turn=0;newTurn()}else cpuShot()}}
if(G.st=='fly'){const p=G.pr;for(let i=0;i<3&&!p.dead;i++){step(p,dt/3);const o=1-G.turn,pr=probe(p,G.pl[o]);if(pr&&pr.z)hurt(o,pr.z,p);else if(pr&&(pr.g||pr.o)){if(p.w.ret&&pr.o){p.back=1}else impact(p,1)}if(p.x<-300||p.x>W+300||p.t>5)p.dead=1}
if(p.dead){G.st='wait';G.wt=.9;G.pr=null}}
else if(G.st=='wait'){G.wt-=dt;if(G.wt<=0){const dd=G.pl.findIndex(p=>p.dead);if(dd>=0){G.st='end';G.wt=3.6;G.pl[1-dd].win=1;{const w2=G.pl[1-dd];burst(w2.x,w2.y-90,44,['#ffd23a','#e8318a','#4af0ff','#7be03a'],320,500,'s',6,2.6);txt(w2.x,w2.y-120,'VICTORY!','#ffd23a',26,2.5)}G.over=1;(dd==1||G.mode=='2p')&&SFX.win();dd==0&&G.mode!='2p'&&SFX.lose()}else{G.turn=G.mode=='prac'?0:1-G.turn;newTurn()}}}
else if(G.st=='end'){G.wt-=dt;if(G.wt<=0){G.st='done';fin(G.pl.findIndex(p=>p.win))}}
G.par=G.par.filter(q=>{q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.g*dt;if(q.sh=='r')q.r+=90*dt;if(q.y>gh(q.x)-1&&q.g>0){q.y=gh(q.x)-1;q.vy*=-.3;q.vx*=.7}return q.l>0});
G.tx=G.tx.filter(q=>{q.l-=dt;q.y-=22*dt;return q.l>0})}
function draw(){const t=G.t;ctx.setTransform(2,0,0,2,0,0);ctx.save();if(G.shake>.5)ctx.translate((rn()-.5)*G.shake,(rn()-.5)*G.shake);bg(G.a,t);
G.pl.forEach((p,i)=>dc(p.c,p.x+p.kx,p.y,p.dir,{t:t+i,rot:p.rot,arm:p.arm,pose:(p.dead||p.ht>.2)?2:((G.turn==i&&G.st=='aim'&&aim)||p.th>0)?1:0,wet:p.wet,win:p.win,p:p,we:3.6-G.wt}));
if(G.pr){const p=G.pr;dp(p.k,p.x,p.y,p.a,1.1)}
if(G.st=='aim'&&!G.cpu[G.turn]&&!aim){const p=G.pl[G.turn];ctx.fillStyle='#ffd23a';ctx.strokeStyle='#000';ctx.lineWidth=2;const by=p.y-118+Math.sin(t*6)*4;ctx.beginPath();ctx.moveTo(p.x-8,by-10);ctx.lineTo(p.x+8,by-10);ctx.lineTo(p.x,by);ctx.closePath();ctx.fill();ctx.stroke()}
if(aim&&G.st=='aim'){const p=G.pl[G.turn],dx=aim.sx-aim.cx,dy=aim.sy-aim.cy,l=Math.min(Math.hypot(dx,dy),110),pw=l/110,w=WP[p.c.w],nl=Math.hypot(dx,dy)||1,v=600*w.v*pw;
const q={x:p.x+p.dir*12,y:p.y-58*(LS?.74:1),vx:dx/nl*v,vy:dy/nl*v,w,a:0,t:0,own:G.turn,back:0};
const nd=p.c.acc?15:9;for(let i=0;i<nd;i++){step(q,.04);ctx.globalAlpha=1-i/(nd+1);ci(q.x,q.y,Math.max(1.5,3.4-i*.13),'#fff');ctx.strokeStyle='#000';ctx.lineWidth=1;ctx.stroke()}ctx.globalAlpha=1;
fr(p.x-30,p.y+14,60,8,'#000');fr(p.x-28,p.y+16,56*pw,4,pw>.8?'#e8312a':'#ffd23a')}
G.par.forEach(q=>{ctx.globalAlpha=Math.min(1,q.l/(q.m*.5));if(q.sh=='r'){ctx.strokeStyle=q.c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(q.x,q.y,q.r,0,7);ctx.stroke()}else if(q.sh=='i'){const im=FXS[q.im];if(im&&im.naturalWidth){const k=q.r*(1+(1-q.l/q.m)*.5),h=k*im.naturalHeight/im.naturalWidth;ctx.drawImage(im,q.x-k/2,q.y-h/2,k,h)}}else if(q.sh=='s'){ctx.fillStyle=q.c;ctx.font=q.r*3+'px sans-serif';ctx.textAlign='center';ctx.fillText('★',q.x,q.y)}else ci(q.x,q.y,q.r,q.c)});ctx.globalAlpha=1;
ctx.textAlign='center';G.tx.forEach(q=>{ctx.globalAlpha=Math.min(1,q.l*2);ctx.font=q.sz+'px Bangers,Impact';ctx.lineWidth=5;ctx.strokeStyle='#000';ctx.strokeText(q.s,q.x,q.y);ctx.fillStyle=q.c;ctx.fillText(q.s,q.x,q.y)});ctx.globalAlpha=1;ctx.restore();hud()}
function hud(){ctx.textAlign='left';G.pl.forEach((p,i)=>{const w=LS?220:140,x=i?W-w-10:10,r=p.hp/p.mh;fr(x-2,10,w+4,20,'#000');fr(x,12,w,16,'#444');fr(x+(i?w*(1-r):0),12,w*r,16,r>.5?'#4ad04a':r>.25?'#ffd23a':'#e8312a');ctx.font='16px Bangers,Impact';ctx.textAlign=i?'right':'left';ctx.fillStyle='#fff';ctx.lineWidth=3;ctx.strokeStyle='#000';const nx=i?x+w:x;ctx.strokeText(p.c.n,nx,45);ctx.fillText(p.c.n,nx,45);ctx.font='13px Bangers,Impact';ctx.fillStyle='#ffd23a';ctx.strokeText(WP[p.c.w].n,nx,60);ctx.fillText(WP[p.c.w].n,nx,60)});
ctx.textAlign='center';ctx.font='17px Bangers,Impact';ctx.fillStyle='#fff';const wd=G.wind;const s='WIND '+(wd==0?'CALM':(wd<0?'◀ ':'')+Math.abs(wd).toFixed(1)+(wd>0?' ▶':''));const cx=W/2,wy=LS?24:70;ctx.strokeText(s,cx,wy);ctx.fillText(s,cx,wy);const cs='🪙 '+S.coins;ctx.strokeText(cs,cx,wy+20);ctx.fillText(cs,cx,wy+20);
const hu=!G.cpu[G.turn],ts=G.st=='aim'||G.st=='fly'||G.st=='wait'?(G.mode=='2p'?'PLAYER '+(G.turn+1)+'’S TURN':hu?(G.mode=='prac'?'PRACTICE - HOLD, DRAG, RELEASE':'YOUR TURN - HOLD, DRAG, RELEASE'):'CPU IS AIMING…'):'';ctx.font='20px Bangers,Impact';ctx.fillStyle=hu?'#ffd23a':'#fff';ctx.strokeText(ts,W/2,H-14);ctx.fillText(ts,W/2,H-14)}
let last=0;function loop(n){const dt=Math.min(.033,(n-last)/1000||0);last=n;if(G){update(dt);draw()}requestAnimationFrame(loop)}

/* ---------- INPUT ---------- */
const pt=e=>{const r=cv.getBoundingClientRect();return[(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height]};
document.addEventListener('pointerdown',()=>{au();if(!G&&!(mst&&mst.on))musicMenu()});cv.addEventListener('pointerdown',e=>{au();if(!G||G.pause||G.st!='aim'||G.cpu[G.turn])return;const[x,y]=pt(e),p=G.pl[G.turn];if(dist(x,y,p.x+p.kx,p.y-40)<90){aim={sx:x,sy:y,cx:x,cy:y};cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(aim){[aim.cx,aim.cy]=pt(e)}});
const rel=()=>{if(!aim)return;const a=aim;aim=null;if(!G||G.st!='aim')return;const dx=a.sx-a.cx,dy=a.sy-a.cy,l=Math.hypot(dx,dy);if(l>14)launch(G.pl[G.turn],dx,dy,Math.min(l,110)/110)};
cv.addEventListener('pointerup',rel);cv.addEventListener('pointercancel',()=>aim=null);

/* ---------- MENUS ---------- */
const ui=h=>{const u=$('#ui');u.innerHTML=h;u.className=LS?'ls':'';$('#pz').style.display='none';u.scrollTop=0};
function drawThumbs(){const m=ctx;document.querySelectorAll('canvas[data-i]').forEach(c=>{c.width=144;c.height=180;ctx=c.getContext('2d');ctx.setTransform(2,0,0,2,0,0);dc(C[c.dataset.i],36,84,1,{t:0,sc:.48})});ctx=m}
function menu(){G&&(G=null);musicMenu();ui(`<img src="${LOGO}" style="width:100%;max-width:340px"><p>Hold your fighter, drag back, let go.</p><button class="b r" onclick="go('camp')">CAMPAIGN</button><button class="b" onclick="go('cpu')">VS COMPUTER</button><button class="b t" onclick="go('2p')">2 PLAYER</button><button class="b" onclick="go('prac')">PRACTICE</button><button class="b s" onclick="sets()">SETTINGS</button><button class="b s" onclick="cheats()">CHEATS</button><p>🪙 ${S.coins} coins</p>`)}
function sets(){ui(`<h2>SETTINGS</h2><button class="b" onclick="S.gore=1-S.gore;save();sets()">GORE EFFECTS: ${S.gore?'ON':'OFF'}</button><button class="b" onclick="S.snd=1-S.snd;save();sets()">SOUND FX: ${S.snd?'ON':'OFF'}</button><button class="b" onclick="S.mus=S.mus===0?1:0;save();sets()">MUSIC: ${S.mus===0?'OFF':'ON'}</button><button class="b" onclick="S.df=S.df%3+1;save();sets()">CPU LEVEL: ${['','EASY','NORMAL','HARD'][S.df]}</button><button class="b r" onclick="menu()">BACK</button>`)}
function go(m){F={m,c:[]};if(m=='camp')return camp();chars(m=='2p'?'PLAYER 1: PICK FIGHTER':'PICK YOUR FIGHTER')}
function camp(){let h='<h2>CAMPAIGN</h2><p>Replay any level with any fighter.</p><div class="g">';for(let i=1;i<=12;i++)h+=i<=S.lv?`<button class="b s" onclick="F.lv=${i};chars('PICK YOUR FIGHTER')">LEVEL ${i}<br>${A[(i-1)%8].n}</button>`:`<button class="b s" disabled style="opacity:.4">🔒 LEVEL ${i}</button>`;ui(h+'</div><button class="b r" onclick="menu()">BACK</button>')}
function chars(t){let h=`<h2>${t}</h2><p>🪙 ${S.coins}</p><div class="g">`;ORDER.concat([10]).forEach(i=>{const c=C[i],u=S.uc.includes(i);if(c.secret&&!u)return;h+=`<div class="cd ${u?'':'l'}" onclick="pickC(${i})"><canvas data-i="${i}"></canvas><br>${c.n}<br><small>${WP[c.w].n}</small><br>${u?'HP '+c.hp+(c.sp&&c.sp.length?'<br>'+c.sp.map(x=>({a:'LONG AIM',d:'MORE DMG',h:'MORE HP',s:'SPLASH'})[x]).join(' · '):''):'🔒 🪙 '+c.c}</div>`});ui(h+'</div><button class="b r" onclick="menu()">BACK</button>');drawThumbs();setTimeout(drawThumbs,250)}
function pickC(i){if(!S.uc.includes(i)){if(S.coins>=C[i].c){S.coins-=C[i].c;S.uc.push(i);save();return chars('UNLOCKED '+C[i].n+'!')}return chars('NEED 🪙 '+C[i].c)}
F.c.push(i);if(F.m=='2p'&&F.c.length==1)return chars('PLAYER 2: PICK FIGHTER');if(F.m=='camp'){const l=F.lv;return start('camp',F.c[0],(l*3+1)%10,(l-1)%8,l)}arenas()}
function arenas(){let h='<h2>PICK ARENA</h2><p>🪙 '+S.coins+'</p><div class="g">';A.forEach((a,i)=>{const u=S.ua.includes(i);h+=`<div class="cd ${u?'':'l'}" onclick="pickA(${i})"><img src="${IM.ar[i]}" style="width:100%;height:64px;object-fit:cover;border-radius:8px"><br><b style="font-size:18px">${a.n}</b><br>${u?(a.wind?'Windy':'Calm'):'🔒 🪙 '+AC_COST[i]}</div>`});ui(h+'</div><button class="b r" onclick="menu()">BACK</button>')}
function pickA(i){if(!S.ua.includes(i)){if(S.coins>=AC_COST[i]){S.coins-=AC_COST[i];S.ua.push(i);save();return arenas()}return arenas()}
start(F.m,F.c[0],F.m=='2p'?F.c[1]:Math.floor(rn()*10),i,0)}
function pause(){if(!G)return;G.pause=1;ui('<h2>PAUSED</h2><button class="b" onclick="resume()">▶ RESUME</button><button class="b t" onclick="start(...G.args)">RESTART</button><button class="b r" onclick="menu()">QUIT</button>')}
function resume(){G.pause=0;$('#ui').className='h';$('#pz').style.display='block'}
function fin(w){const m=G.mode;let h='',won=w==0;$('#pz').style.display='none';
if(m=='2p')h=`<h1>PLAYER ${w+1}<br>WINS!</h1><button class="b" onclick="start(...G.args)">REMATCH</button>`;
else if(won){const c=m=='camp'?40+G.lv*10:25+S.df*15;S.coins+=c;if(m=='camp')S.lv=Math.max(S.lv,Math.min(13,G.lv+1));save();h=`<h1>VICTORY!</h1><h2>+${c} COINS</h2>`+(m=='camp'&&G.lv<12?`<button class="b" onclick="start('camp',G.args[1],(${G.lv+1}*3+1)%10,${G.lv}%8,${G.lv+1})">NEXT LEVEL</button>`:'')+`<button class="b t" onclick="start(...G.args)">PLAY AGAIN</button>`}
else h='<h1>DEFEATED!</h1><p>Aim for the head - it does double damage.</p><button class="b" onclick="start(...G.args)">RETRY</button>';
ui(h+'<button class="b r" onclick="menu()">MENU</button>')}
rs();menu();requestAnimationFrame(loop);
