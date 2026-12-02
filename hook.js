// ==UserScript==
// @name         Hook Buy 313 W BINGO
// @namespace    hookbuy313.wbingo
// @version      2.0
// @description  Hook Buy 313 W BINGO | Owner: Trong Nghia W 313
// @author       Trong Nghia W 313
// @match        https://discord.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function(){
'use strict';
if(window.__HB313B__) return;
window.__HB313B__ = true;

const OWNER = 'Trong Nghia W 313';
const BRAND = 'Hook Buy 313 W BINGO';
const VERSION = 'v2.0';

let GUI = {
    hue: 0,
    rainbow: true,
    snowFullscreen: true,
    discordBgEffect: true,
    watermark: true,
    effectType: 'snow',
    primaryColor: '#00e5ff'
};
try {
    const s = localStorage.getItem('hb313b_gui');
    if (s) GUI = Object.assign(GUI, JSON.parse(s));
} catch(e){}

const P = {
    gain: 1000, boost: 500, master: 100, width: 1.6, postGain: 2.5, ultraBoost: 1.5,
    eqBass: 10, eqMid: 20, eqTreble: 8, musicVol: 0.5,
    voicePitch: 1.0, voiceMix: 0.0, lyEngine: 1,
    gateEnable: 1, gateThreshold: -40, compEnable: 1,
    echoEnable: 1, echoDelay: 0.45, echoFeedback: 0.82, earMode: 6,
    apoEnable: 1, apoDrive: 1.8, apoPreamp: 3.5,
    nkEnable: 1, nkMode: 3,
    nkStrength: 0.82, nkSpectral: 1, nkHum: 1, nkClick: 1,
    nkBreath: 0.5, nkHiss: 0.6, nkPlosive: 0.6, nkWind: 0.7,
    dqEnable: 1, dqStrength: 0.8,
    agcEnable: 1, agcTarget: 0.3,
    limiterEnable: 1, limiterCeiling: 0.95,
    warmthEnable: 1, warmthAmount: 0.3,
    clarityEnable: 1, clarityAmount: 0.6,
    airEnable: 1, airAmount: 0.5,
    hpFilter: 100, lpFilter: 16000,
    plosiveKiller: 0.7, breathKiller: 0.5, keyboardKiller: 0.8,
    roomNoiseCut: 0.7, fanNoiseCut: 0.8, windNoiseCut: 0.6,
    hissKiller: 0.7, rumbleKiller: 0.8, humKiller: 0.9,
    deEsser: 0.6, clickKiller: 0.9, popKiller: 0.7,
    bypassDiscord: 1
};

const NK_MODES = {
    0: { name: 'OFF',     strength: 0.0,  spectral: 0, hum: 0, click: 0, breath: 0, hiss: 0, plosive: 0, wind: 0 },
    1: { name: 'LIGHT',   strength: 0.40, spectral: 1, hum: 1, click: 1, breath: 0.2, hiss: 0.3, plosive: 0.3, wind: 0.4 },
    2: { name: 'NORMAL',  strength: 0.65, spectral: 1, hum: 1, click: 1, breath: 0.35, hiss: 0.45, plosive: 0.45, wind: 0.55 },
    3: { name: 'STRONG',  strength: 0.82, spectral: 1, hum: 1, click: 1, breath: 0.5, hiss: 0.6, plosive: 0.6, wind: 0.7 },
    4: { name: 'EXTREME', strength: 0.98, spectral: 1, hum: 1, click: 1, breath: 0.75, hiss: 0.85, plosive: 0.85, wind: 0.9 },
    5: { name: 'MAXIMUM', strength: 1.0,  spectral: 1, hum: 1, click: 1, breath: 1.0, hiss: 1.0, plosive: 1.0, wind: 1.0 }
};

const PRESETS = {
    'CLEAN':   { gain: 300,  boost: 200, master: 60,  width: 1.0,  postGain: 0.8, ultraBoost: 1.0,  eqBass: 3,  eqMid: 6,  eqTreble: 4,  nkEnable: 1, nkMode: 2 },
    'STUDIO':  { gain: 750,  boost: 350, master: 95,  width: 1.15, postGain: 1.6, ultraBoost: 1.15, eqBass: 5,  eqMid: 10, eqTreble: 6,  nkEnable: 1, nkMode: 3 },
    'STREAM':  { gain: 850,  boost: 400, master: 100, width: 1.25, postGain: 1.9, ultraBoost: 1.25, eqBass: 6,  eqMid: 12, eqTreble: 7,  nkEnable: 1, nkMode: 3 },
    'RECORD':  { gain: 900,  boost: 420, master: 100, width: 1.35, postGain: 2.1, ultraBoost: 1.3,  eqBass: 7,  eqMid: 14, eqTreble: 8,  nkEnable: 1, nkMode: 4 },
    'PODCAST': { gain: 950,  boost: 450, master: 100, width: 1.4,  postGain: 2.3, ultraBoost: 1.35, eqBass: 8,  eqMid: 16, eqTreble: 9,  nkEnable: 1, nkMode: 4 },
    'GAME':    { gain: 1050, boost: 500, master: 105, width: 1.5,  postGain: 2.5, ultraBoost: 1.45, eqBass: 9,  eqMid: 18, eqTreble: 10, nkEnable: 1, nkMode: 4 },
    'MAX':     { gain: 2000, boost: 900, master: 200, width: 1.8,  postGain: 5.0, ultraBoost: 2.5,  eqBass: 15, eqMid: 25, eqTreble: 12, nkEnable: 1, nkMode: 5 },
    'NO-NOISE':{ gain: 1200, boost: 600, master: 150, width: 1.6,  postGain: 3.0, ultraBoost: 1.8,  eqBass: 10, eqMid: 20, eqTreble: 8,  nkEnable: 1, nkMode: 5 },
    'WAR':     { gain: 2500, boost: 1200,master: 300, width: 2.0,  postGain: 8.0, ultraBoost: 4.0,  eqBass: 20, eqMid: 30, eqTreble: 15, nkEnable: 1, nkMode: 4 }
};

let isMusicPlaying = false;

const WORKLET = `
class BQ{
constructor(t,f,q,sr){this.type=t;this.freq=f;this.Q=q;this.sr=sr;this.gain=0;
this.x1=0;this.x2=0;this.y1=0;this.y2=0;this.b0=1;this.b1=0;this.b2=0;this.a1=0;this.a2=0;this.update();}
update(){const w=2*Math.PI*this.freq/this.sr;const c=Math.cos(w),s=Math.sin(w);
const a=s/(2*this.Q);const A=Math.pow(10,this.gain/40);
let b0,b1,b2,a0,a1,a2;
if(this.type==='peak'){b0=1+a*A;b1=-2*c;b2=1-a*A;a0=1+a/A;a1=-2*c;a2=1-a/A;}
else if(this.type==='lowpass'){b0=(1-c)/2;b1=1-c;b2=(1-c)/2;a0=1+a;a1=-2*c;a2=1-a;}
else if(this.type==='highpass'){b0=(1+c)/2;b1=-(1+c);b2=(1+c)/2;a0=1+a;a1=-2*c;a2=1-a;}
else if(this.type==='lowshelf'){const bt=Math.sqrt(A)/this.Q;b0=A*((A+1)-(A-1)*c+bt*s);b1=2*A*((A-1)-(A+1)*c);b2=A*((A+1)-(A-1)*c-bt*s);a0=(A+1)+(A-1)*c+bt*s;a1=-2*((A-1)+(A+1)*c);a2=(A+1)+(A-1)*c-bt*s;}
else if(this.type==='highshelf'){const bt=Math.sqrt(A)/this.Q;b0=A*((A+1)+(A-1)*c+bt*s);b1=-2*A*((A-1)+(A+1)*c);b2=A*((A+1)+(A-1)*c-bt*s);a0=(A+1)-(A-1)*c+bt*s;a1=2*((A-1)-(A+1)*c);a2=(A+1)-(A-1)*c-bt*s;}
else{b0=1;b1=0;b2=0;a0=1;a1=0;a2=0;}
this.b0=b0/a0;this.b1=b1/a0;this.b2=b2/a0;this.a1=a1/a0;this.a2=a2/a0;}
setFreq(f){this.freq=Math.max(20,Math.min(this.sr/2-100,f));this.update();}
setGain(g){this.gain=g;this.update();}
process(x){const y=this.b0*x+this.b1*this.x1+this.b2*this.x2-this.a1*this.y1-this.a2*this.y2;
this.x2=this.x1;this.x1=x;this.y2=this.y1;this.y1=y;return y;}
}
class V extends AudioWorkletProcessor{
static get parameterDescriptors(){
const p=[];
const A=(n,d,mn,mx)=>p.push({name:n,defaultValue:d,minValue:mn,maxValue:mx});
A('gain',1000,0,5000);A('boost',500,0,3000);A('master',100,0,1000);
A('width',1.6,0,5);A('postGain',2.5,0,500);A('ultraBoost',1.5,0.5,20);
A('eqBass',10,-45,45);A('eqMid',20,-45,45);A('eqTreble',8,-45,45);
A('voicePitch',1,0.3,2.5);A('voiceMix',0,0,1);A('lyEngine',1,0,1);
A('gateEnable',1,0,1);A('gateThreshold',-40,-100,0);A('compEnable',1,0,1);
A('echoEnable',1,0,1);A('echoDelay',0.45,0.05,1);A('echoFeedback',0.82,0,0.95);
A('earMode',6,0,7);A('apoEnable',1,0,1);A('apoDrive',1.8,0.5,5);A('apoPreamp',3.5,0,10);
A('nkEnable',1,0,1);A('nkMode',3,0,5);A('nkStrength',0.82,0,1);
A('nkSpectral',1,0,1);A('nkHum',1,0,1);A('nkClick',1,0,1);
A('nkBreath',0.5,0,1);A('nkHiss',0.6,0,1);A('nkPlosive',0.6,0,1);A('nkWind',0.7,0,1);
A('dqEnable',1,0,1);A('dqStrength',0.8,0,1);
A('agcEnable',1,0,1);A('agcTarget',0.3,0.05,1);
A('limiterEnable',1,0,1);A('limiterCeiling',0.95,0.5,1);
A('warmthEnable',1,0,1);A('warmthAmount',0.3,0,1);
A('clarityEnable',1,0,1);A('clarityAmount',0.6,0,1);
A('airEnable',1,0,1);A('airAmount',0.5,0,1);
A('hpFilter',100,20,2000);A('lpFilter',16000,500,22000);
A('plosiveKiller',0.7,0,1);A('breathKiller',0.5,0,1);A('keyboardKiller',0.8,0,1);
A('roomNoiseCut',0.7,0,1);A('fanNoiseCut',0.8,0,1);A('windNoiseCut',0.6,0,1);
A('hissKiller',0.7,0,1);A('rumbleKiller',0.8,0,1);A('humKiller',0.9,0,1);
A('deEsser',0.6,0,1);A('clickKiller',0.9,0,1);A('popKiller',0.7,0,1);
return p;}
constructor(){
super();
const sr=48000;
this.eqL={lo:new BQ('lowshelf',100,0.707,sr),md:new BQ('peak',1000,0.9,sr),hi:new BQ('highshelf',6000,0.707,sr)};
this.eqR={lo:new BQ('lowshelf',100,0.707,sr),md:new BQ('peak',1000,0.9,sr),hi:new BQ('highshelf',6000,0.707,sr)};
this.humHP={L:new BQ('highpass',80,0.707,sr),R:new BQ('highpass',80,0.707,sr)};
this.mainHP={L:new BQ('highpass',100,0.707,sr),R:new BQ('highpass',100,0.707,sr)};
this.mainLP={L:new BQ('lowpass',16000,0.707,sr),R:new BQ('lowpass',16000,0.707,sr)};
this.deEssL=new BQ('highpass',6500,3,sr);this.deEssR=new BQ('highpass',6500,3,sr);
this.clarityL=new BQ('highshelf',5000,0.707,sr);this.clarityR=new BQ('highshelf',5000,0.707,sr);
this.warmthL=new BQ('lowshelf',200,0.707,sr);this.warmthR=new BQ('lowshelf',200,0.707,sr);
this.airL=new BQ('highshelf',10000,0.707,sr);this.airR=new BQ('highshelf',10000,0.707,sr);
this.fanL=new BQ('peak',300,2,sr);this.fanR=new BQ('peak',300,2,sr);
this.roomL=new BQ('peak',500,1.5,sr);this.roomR=new BQ('peak',500,1.5,sr);
this.revL=new Float32Array(192000);this.revR=new Float32Array(192000);this.revPtr=0;
this.echoL=new Float32Array(192000);this.echoR=new Float32Array(192000);this.echoPtr=0;
this.earSize=Math.floor(sr*0.02);
this.earHistL=new Float32Array(this.earSize);this.earHistR=new Float32Array(this.earSize);this.earPtr=0;
this.dcPrevL=0;this.dcPrevR=0;this.dcL=0;this.dcR=0;
this.gateEnv=0;this.gateGain=1;
this.compEnv=0;
this.smartGateEnv=0;
this.prevSampleL=0;this.prevSampleR=0;
this.plosiveEnv=0;
this.windEnvL=0;this.windEnvR=0;
this.breathEnv=0;
this.specEnv=0;
this.hissEnv=0;
this.rumbleEnv=0;
this.humEnv=0;
this.deEssEnv=0;
this.clickEnv=0;
this.popEnv=0;
this.agcEnv=0.3;
this.dqBands=new Array(8).fill(0).map(()=>({env:0,coeff:0.995}));
this.limiterEnv=1;
this.normL=0;this.normR=0;
this.ultraLim=1;
}
process(inputs,outputs,params){
const inp=inputs[0],out=outputs[0];
if(!inp||!inp[0]||!out||!out[0]) return true;
const G=(n)=>params[n][0];
const gain=G('gain'),boost=G('boost'),master=G('master');
const width=G('width'),postGain=G('postGain'),ultraBoost=G('ultraBoost');
const voicePitch=G('voicePitch'),voiceMix=G('voiceMix'),lyEngine=G('lyEngine');
const gateEnable=G('gateEnable'),gateThreshold=G('gateThreshold'),compEnable=G('compEnable');
const echoEnable=G('echoEnable'),echoDelay=G('echoDelay'),echoFeedback=Math.min(0.95,G('echoFeedback'));
const earMode=Math.round(G('earMode'));
const apoEnable=G('apoEnable'),apoDrive=G('apoDrive'),apoPreamp=G('apoPreamp');
const nkEnable=G('nkEnable'),nkMode=Math.round(G('nkMode')),nkG=G('nkStrength');
const nkSpectral=G('nkSpectral'),nkHum=G('nkHum'),nkClick=G('nkClick');
const nkBreath=G('nkBreath'),nkHiss=G('nkHiss'),nkPlosive=G('nkPlosive'),nkWind=G('nkWind');
const dqEnable=G('dqEnable'),dqStrength=G('dqStrength');
const agcEnable=G('agcEnable'),agcTarget=G('agcTarget');
const limiterEnable=G('limiterEnable'),limiterCeiling=G('limiterCeiling');
const warmthEnable=G('warmthEnable'),warmthAmount=G('warmthAmount');
const clarityEnable=G('clarityEnable'),clarityAmount=G('clarityAmount');
const airEnable=G('airEnable'),airAmount=G('airAmount');
const hpFilter=G('hpFilter'),lpFilter=G('lpFilter');
const plosiveKiller=G('plosiveKiller'),breathKiller=G('breathKiller'),keyboardKiller=G('keyboardKiller');
const roomNoiseCut=G('roomNoiseCut'),fanNoiseCut=G('fanNoiseCut'),windNoiseCut=G('windNoiseCut');
const hissKiller=G('hissKiller'),rumbleKiller=G('rumbleKiller'),humKiller=G('humKiller');
const deEsserAmt=G('deEsser'),clickKiller=G('clickKiller'),popKiller=G('popKiller');

this.eqL.lo.setGain(params.eqBass[0]);this.eqR.lo.setGain(params.eqBass[0]);
this.eqL.md.setGain(params.eqMid[0]);this.eqR.md.setGain(params.eqMid[0]);
this.eqL.hi.setGain(params.eqTreble[0]);this.eqR.hi.setGain(params.eqTreble[0]);
this.mainHP.L.setFreq(hpFilter);this.mainHP.R.setFreq(hpFilter);
this.mainLP.L.setFreq(lpFilter);this.mainLP.R.setFreq(lpFilter);
this.clarityL.setGain(clarityEnable>0.5?clarityAmount*18:0);this.clarityR.setGain(clarityEnable>0.5?clarityAmount*18:0);
this.warmthL.setGain(warmthEnable>0.5?warmthAmount*15:0);this.warmthR.setGain(warmthEnable>0.5?warmthAmount*15:0);
this.airL.setGain(airEnable>0.5?airAmount*15:0);this.airR.setGain(airEnable>0.5?airAmount*15:0);
this.fanL.setGain(-fanNoiseCut*15);this.fanR.setGain(-fanNoiseCut*15);
this.roomL.setGain(-roomNoiseCut*12);this.roomR.setGain(-roomNoiseCut*12);
this.deEssL.setGain(-deEsserAmt*8);this.deEssR.setGain(-deEsserAmt*8);

const len=inp[0].length;
const gateLin=Math.pow(10,gateThreshold/20);
const echoSamples=Math.max(64,Math.floor(echoDelay*48000));
const echoBufSize=this.echoL.length;
const apoNorm=apoEnable>0.5?(1/Math.max(0.001,Math.atan(apoDrive))):1;
const apoPre=apoEnable>0.5?apoPreamp:1;
const nkOn=nkEnable>0.5&&nkMode>0;
const gateAtkC=1-Math.exp(-1/(0.004*48000));
const gateRelC=1-Math.exp(-1/(0.1*48000));
const compAtkC=1-Math.exp(-1/(0.005*48000));
const compRelC=1-Math.exp(-1/(0.12*48000));
const compThresh=1.5;
const compRatio=4;
const compMakeup=1.2;
const agcAtkC=1-Math.exp(-1/(0.001*48000));
const agcRelC=1-Math.exp(-1/(0.05*48000));

for(let i=0;i<len;i++){
let L=inp[0][i];
let R=inp[1]?inp[1][i]:L;
if(!isFinite(L))L=0;if(!isFinite(R))R=0;

const dcL=L-this.dcPrevL+0.995*this.dcL;
const dcR=R-this.dcPrevR+0.995*this.dcR;
this.dcPrevL=L;this.dcPrevR=R;this.dcL=dcL;this.dcR=dcR;
L=dcL;R=dcR;

if(nkOn){
if(nkHum>0.5){L=this.humHP.L.process(L);R=this.humHP.R.process(R);}
if(nkWind>0.1){
this.windEnvL=this.windEnvL*0.9995+L*0.0005;
this.windEnvR=this.windEnvR*0.9995+R*0.0005;
const wm=Math.max(Math.abs(this.windEnvL),Math.abs(this.windEnvR));
if(wm>0.1){const gr=1-Math.min(0.9,wm*nkWind);L*=gr;R*=gr;}
}
if(nkClick>0.5){
const cL=Math.abs(L-this.prevSampleL);
const cR=Math.abs(R-this.prevSampleR);
if(cL>0.5||cR>0.5){L=(L+this.prevSampleL)*0.5;R=(R+this.prevSampleR)*0.5;}
this.prevSampleL=L;this.prevSampleR=R;
}
if(nkPlosive>0.1){
this.plosiveEnv=this.plosiveEnv*0.997+Math.abs(L)*0.003;
if(this.plosiveEnv>0.5){const gr=1-nkPlosive*0.7;L*=gr;R*=gr;}
}
if(nkHiss>0.1){
const mag=Math.max(Math.abs(L),Math.abs(R));
if(mag<0.05){const gr=1-nkHiss*0.9;L*=gr;R*=gr;}
else if(mag<0.15){const gr=1-nkHiss*0.4;L*=gr;R*=gr;}
}
if(nkSpectral>0.5&&nkG>0.3){
this.specEnv=this.specEnv*0.998+Math.abs(L)*0.002;
const nf=0.008*(1-nkG*0.5);
const mag=Math.max(Math.abs(L),Math.abs(R));
if(mag<nf){const gr=1-nkG;L*=gr;R*=gr;}
else if(mag<nf*3){const gr=1-nkG*0.5;L*=gr;R*=gr;}
}
if(nkBreath>0.1){
this.breathEnv=this.breathEnv*0.998+Math.abs(L)*0.002;
if(this.breathEnv>0.02&&this.breathEnv<0.08){const gr=1-nkBreath*0.4;L*=gr;R*=gr;}
}
if(nkG>0.5){
const mag=Math.max(Math.abs(L),Math.abs(R));
const th=0.005*(1-nkG*0.7);
const tgt=mag<th?0:1;
if(tgt>this.smartGateEnv)this.smartGateEnv+=0.01*(tgt-this.smartGateEnv);
else this.smartGateEnv+=0.0005*(tgt-this.smartGateEnv);
const sg=0.3+this.smartGateEnv*0.7;
L*=sg;R*=sg;
}
}

if(humKiller>0.01){L=this.humHP.L.process(L);R=this.humHP.R.process(R);}
if(rumbleKiller>0.01){
this.rumbleEnv=this.rumbleEnv*0.999+Math.abs(L)*0.001;
if(this.rumbleEnv>0.3){const gr=1-rumbleKiller*0.5;L*=gr;R*=gr;}
}
if(hissKiller>0.01){
this.hissEnv=this.hissEnv*0.997+Math.abs(L)*0.003;
if(this.hissEnv<0.02){const gr=1-hissKiller*0.7;L*=gr;R*=gr;}
}
if(clickKiller>0.01){
this.clickEnv=this.clickEnv*0.99+Math.abs(L-this.prevSampleL)*0.01;
if(this.clickEnv>0.4){const gr=1-clickKiller*0.6;L*=gr;R*=gr;}
this.prevSampleL=L;this.prevSampleR=R;
}
if(popKiller>0.01){
this.popEnv=this.popEnv*0.998+Math.abs(L)*0.002;
if(this.popEnv>0.6){const gr=1-popKiller*0.5;L*=gr;R*=gr;}
}
if(plosiveKiller>0.01){
this.plosiveEnv=this.plosiveEnv*0.997+Math.abs(L)*0.003;
if(this.plosiveEnv>0.4){const gr=1-plosiveKiller*0.6;L*=gr;R*=gr;}
}
if(breathKiller>0.01){
this.breathEnv=this.breathEnv*0.998+Math.abs(L)*0.002;
if(this.breathEnv>0.02&&this.breathEnv<0.08){const gr=1-breathKiller*0.5;L*=gr;R*=gr;}
}
if(keyboardKiller>0.01){
this.specEnv=this.specEnv*0.99+Math.abs(L)*0.01;
if(this.specEnv>0.3){const gr=1-keyboardKiller*0.4;L*=gr;R*=gr;}
}

if(dqEnable>0.5){
const energy=Math.abs(L)+Math.abs(R);
for(let b=0;b<8;b++){this.dqBands[b].env=this.dqBands[b].env*0.995+energy*0.005;}
const total=this.dqBands.reduce((s,b)=>s+b.env,0)/8;
if(total>0.01){const gr=1-dqStrength*Math.min(0.5,total*2);L*=gr;R*=gr;}
}

if(deEsserAmt>0.01){L=this.deEssL.process(L);R=this.deEssR.process(R);}
if(clarityEnable>0.5){L=this.clarityL.process(L);R=this.clarityR.process(R);}
if(warmthEnable>0.5){L=this.warmthL.process(L);R=this.warmthR.process(R);}
if(airEnable>0.5){L=this.airL.process(L);R=this.airR.process(R);}
if(fanNoiseCut>0.01){L=this.fanL.process(L);R=this.fanR.process(R);}
if(roomNoiseCut>0.01){L=this.roomL.process(L);R=this.roomR.process(R);}

L=this.mainHP.L.process(L);R=this.mainHP.R.process(R);
L=this.mainLP.L.process(L);R=this.mainLP.R.process(R);

if(apoEnable>0.5){L*=apoPre;R*=apoPre;L=Math.atan(L*apoDrive)*apoNorm;R=Math.atan(R*apoDrive)*apoNorm;}

if(gateEnable>0.5){
const mag=Math.max(Math.abs(L),Math.abs(R));
const tgt=mag<gateLin?0:1;
if(tgt>this.gateEnv)this.gateEnv+=gateAtkC*(tgt-this.gateEnv);
else this.gateEnv+=gateRelC*(tgt-this.gateEnv);
this.gateGain+=(this.gateEnv-this.gateGain)*0.02;
const g=Math.sqrt(this.gateGain);L*=g;R*=g;
}

if(voiceMix>0.001&&Math.abs(voicePitch-1)>0.005){
const pr=voicePitch;
L=L*(1-voiceMix)+L*pr*voiceMix;
R=R*(1-voiceMix)+R*pr*voiceMix;
}

if(echoEnable>0.5){
const rIdx=(this.echoPtr-echoSamples+echoBufSize)%echoBufSize;
const eL=this.echoL[rIdx],eR=this.echoR[rIdx];
this.echoL[this.echoPtr]=L+eL*echoFeedback;
this.echoR[this.echoPtr]=R+eR*echoFeedback;
this.echoPtr=(this.echoPtr+1)%echoBufSize;
L+=eL*0.45;R+=eR*0.45;
}

let g=(gain/100)*(boost/100)*(master/100);
if(g>1){L=Math.tanh(L*g*0.7)*1.4;R=Math.tanh(R*g*0.7)*1.4;}
else{L*=g;R*=g;}

L=this.eqL.hi.process(this.eqL.md.process(this.eqL.lo.process(L)));
R=this.eqR.hi.process(this.eqR.md.process(this.eqR.lo.process(R)));

if(Math.abs(width-1)>0.01){
const mid=(L+R)*0.5;let side=(L-R)*0.5;
const wSafe=width>1?1+(width-1)*0.7:width;
side*=wSafe;L=mid+side;R=mid-side;
}

if(compEnable>0.5){
const peak=Math.max(Math.abs(L),Math.abs(R));
if(peak>this.compEnv)this.compEnv+=compAtkC*(peak-this.compEnv);
else this.compEnv+=compRelC*(peak-this.compEnv);
if(this.compEnv>compThresh){
const over=this.compEnv/compThresh;
const gr=1/(1+(over-1)*(1-1/compRatio));
L*=gr*compMakeup;R*=gr*compMakeup;
}
}

if(agcEnable>0.5){
const mag=Math.max(Math.abs(L),Math.abs(R));
const err=agcTarget-mag;
if(err>0)this.agcEnv+=agcAtkC*err;
else this.agcEnv+=agcRelC*err;
this.agcEnv=Math.max(-0.5,Math.min(0.5,this.agcEnv));
L*=1+this.agcEnv;R*=1+this.agcEnv;
}

const finalGain=postGain*ultraBoost;
L*=finalGain;R*=finalGain;

if(echoEnable>0.5){
const revL=this.revL[this.revPtr],revR=this.revR[this.revPtr];
this.revL[this.revPtr]=L+revL*0.7;
this.revR[this.revPtr]=R+revR*0.7;
this.revPtr=(this.revPtr+1)%192000;
L=L*0.75+revL*0.35;R=R*0.75+revR*0.35;
}

L=Math.tanh(L*0.85)*1.05;R=Math.tanh(R*0.85)*1.05;
const pk=Math.max(Math.abs(L),Math.abs(R));
if(pk>this.ultraLim)this.ultraLim+=0.4*(pk-this.ultraLim);
else this.ultraLim+=0.0003*(pk-this.ultraLim);
if(this.ultraLim>1.15){const gr=1.15/this.ultraLim;L*=gr;R*=gr;}

this.earHistL[this.earPtr]=L;this.earHistR[this.earPtr]=R;
const ptr=this.earPtr;
const d=(ms)=>Math.floor(ms*48);
if(earMode===0){const m=(L+R)*0.5;L=m;R=m;}
else if(earMode===1){L=L*1.15;R=this.earHistL[(ptr-d(0.4)+this.earSize)%this.earSize]*0.75;}
else if(earMode===2){R=R*1.15;L=this.earHistR[(ptr-d(0.4)+this.earSize)%this.earSize]*0.75;}
else if(earMode===3){const mid=(L+R)*0.5,side=(L-R)*0.1;L=mid+side;R=mid-side;}
else if(earMode===4){const dl=this.earHistL[(ptr-d(0.3)+this.earSize)%this.earSize];const dr=this.earHistR[(ptr-d(0.3)+this.earSize)%this.earSize];L=L*0.85+dr*0.25;R=R*0.85+dl*0.25;}
else if(earMode===5){L=-L*1.05;R=-R*1.05;}
else if(earMode===6){const dl=this.earHistL[(ptr-d(0.5)+this.earSize)%this.earSize];const dr=this.earHistR[(ptr-d(0.5)+this.earSize)%this.earSize];L=(L*0.5+dr*0.5)*-1;R=(R*0.5+dl*0.5)*-1;}
else if(earMode===7){const dl=this.earHistL[(ptr-d(0.75)+this.earSize)%this.earSize];const dr=this.earHistR[(ptr-d(0.75)+this.earSize)%this.earSize];L=dr*1.05;R=dl*1.05;}
this.earPtr=(this.earPtr+1)%this.earSize;

if(lyEngine>0.5){L=Math.tanh(L*0.7)*1.35;R=Math.tanh(R*0.7)*1.35;}

if(limiterEnable>0.5){
const mag=Math.max(Math.abs(L),Math.abs(R));
const ceil=limiterCeiling;
if(mag>this.limiterEnv)this.limiterEnv+=(mag-this.limiterEnv)*0.5;
else this.limiterEnv+=(mag-this.limiterEnv)*0.001;
if(this.limiterEnv>ceil){const gr=ceil/this.limiterEnv;L*=gr;R*=gr;}
}

if(!isFinite(L))L=0;if(!isFinite(R))R=0;
if(L>1.5)L=1.5;if(L<-1.5)L=-1.5;
if(R>1.5)R=1.5;if(R<-1.5)R=-1.5;
out[0][i]=L;if(out[1])out[1][i]=R;
}
return true;
}
}
registerProcessor('hb313b',V);
`;

let _ctx=null,_analyser=null,_node=null,_musicSrc=null,_musicGain=null,_micGain=null,_outGain=null;

async function initCtx(){
if(_ctx)return;
_ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:'interactive',sampleRate:48000});
try{
const blob=new Blob([WORKLET],{type:'application/javascript'});
await _ctx.audioWorklet.addModule(URL.createObjectURL(blob));
badge('READY','#00ffaa');
}catch(e){badge('ERR','#ff3366');console.error(e);}
_analyser=_ctx.createAnalyser();_analyser.fftSize=128;
_outGain=_ctx.createGain();_outGain.gain.value=1;
const osc=_ctx.createOscillator();const g=_ctx.createGain();
g.gain.value=0.0001;osc.connect(g).connect(_ctx.destination);osc.start();
}

const _nativeGUM=navigator.mediaDevices.getUserMedia.bind(navigator.mediaDevices);
navigator.mediaDevices.getUserMedia=async function(c){
if(P.bypassDiscord&&c&&c.audio){
const flags={echoCancellation:false,noiseSuppression:false,autoGainControl:false,
googEchoCancellation:false,googAutoGainControl:false,googNoiseSuppression:false,
googHighpassFilter:false,googAudioShortTermEchoCancellation:false,
googAutoGainControl2:false,googExperimentalNoiseSuppression:false,
googBeamforming:false,googArrayGain:false,googTypingNoiseDetection:false,
googAudioMirroring:false,audioMirroring:false,googDAEchoCancellation:false,
googDucking:false,googVolume:false};
if(typeof c.audio==='object')Object.assign(c.audio,flags);
else c.audio=flags;
}
const raw=await _nativeGUM(c);
if(!P.bypassDiscord)return raw;
if(!_ctx)await initCtx();
if(!_ctx||!_ctx.audioWorklet)return raw;
try{
if(_ctx.state==='suspended')await _ctx.resume();
const src=_ctx.createMediaStreamSource(raw);
const dest=_ctx.createMediaStreamDestination();
_node=new AudioWorkletNode(_ctx,'hb313b',{numberOfOutputs:1,outputChannelCount:[2]});
_micGain=_ctx.createGain();_micGain.gain.value=1;
_musicGain=_ctx.createGain();_musicGain.gain.value=P.musicVol;
pushParams();
src.connect(_node);
_node.connect(_micGain);
_node.connect(_analyser);
_micGain.connect(_outGain);
_musicGain.connect(_outGain);
_outGain.connect(dest);
_outGain.connect(_ctx.destination);
const s=new MediaStream();
s.addTrack(dest.stream.getAudioTracks()[0]);
badge('LIVE','#00e5ff');
return s;
}catch(e){badge('BYPASS','#ffaa00');console.error(e);return raw;}
};

if(window.MediaStreamTrack){
const _ac=MediaStreamTrack.prototype.applyConstraints;
if(_ac){
MediaStreamTrack.prototype.applyConstraints=function(c){
if(c&&c.advanced)c.advanced=c.advanced.filter(x=>!x.echoCancellation&&!x.noiseSuppression&&!x.autoGainControl);
if(c)['echoCancellation','noiseSuppression','autoGainControl','googEchoCancellation','googAutoGainControl','googNoiseSuppression'].forEach(k=>{if(c[k]!==undefined)c[k]=false;});
return _ac.call(this,c);};
}
}
if(window.RTCPeerConnection){
const _origRTC=window.RTCPeerConnection;
window.RTCPeerConnection=function(cfg,cons){
if(cons&&cons.optional)cons.optional=cons.optional.filter(o=>!o.googEchoCancellation&&!o.googAutoGainControl&&!o.googNoiseSuppression);
return new _origRTC(cfg,cons);};
window.RTCPeerConnection.prototype=_origRTC.prototype;
}
if(navigator.mediaDevices&&navigator.mediaDevices.enumerateDevices){
const _enum=navigator.mediaDevices.enumerateDevices.bind(navigator.mediaDevices);
navigator.mediaDevices.enumerateDevices=async function(){
const devices=await _enum();
return devices.map(d=>{if(d.kind==='audioinput'&&!d.label)return Object.assign({},d,{label:'Default'});return d;});
};
}

function badge(t,c){
const e=document.getElementById('hb-st');if(e)e.innerText=t;
const d=document.getElementById('hb-dot');
if(d){d.style.background=c;d.style.boxShadow='0 0 12px '+c;}
}

function pushParams(){
if(!_node||!_ctx)return;
const mp=_node.parameters;const t=_ctx.currentTime;
['gain','boost','master','width','postGain','ultraBoost','eqBass','eqMid','eqTreble',
'voicePitch','voiceMix','lyEngine','gateEnable','gateThreshold','compEnable',
'echoEnable','echoDelay','echoFeedback','earMode','apoEnable','apoDrive','apoPreamp',
'nkEnable','nkMode','nkStrength','nkSpectral','nkHum','nkClick','nkBreath','nkHiss','nkPlosive','nkWind',
'dqEnable','dqStrength','agcEnable','agcTarget','limiterEnable','limiterCeiling',
'warmthEnable','warmthAmount','clarityEnable','clarityAmount','airEnable','airAmount',
'hpFilter','lpFilter','plosiveKiller','breathKiller','keyboardKiller',
'roomNoiseCut','fanNoiseCut','windNoiseCut','hissKiller','rumbleKiller','humKiller',
'deEsser','clickKiller','popKiller'].forEach(k=>{
try{const p=mp.get(k);if(p)p.setTargetAtTime(P[k],t,0.015);}catch(e){}
});
}

const Toast={
container:null,queue:[],active:0,maxActive:3,
init(){if(this.container)return;this.container=document.createElement('div');this.container.id='hb-toast';document.body.appendChild(this.container);},
show(msg,type,dur){
type=type||'info';dur=dur||2400;
this.init();
if(this.active>=this.maxActive){this.queue.push({msg:msg,type:type,dur:dur});return;}
this.active++;
const t=document.createElement('div');
t.className='hb-toast hb-t-'+type;
const icons={success:'✓',error:'✕',info:'ℹ',warn:'⚠',brand:'◆',music:'♪',owner:'★',snow:'❄'};
const titles={success:'THÀNH CÔNG',error:'LỖI',info:'THÔNG TIN',warn:'CẢNH BÁO',brand:'HOOK BUY 313 W BINGO',music:'NHẠC',owner:'CHỦ SỞ HỮU',snow:'TUYẾT'};
t.innerHTML='<div class="hb-toast-icon">'+(icons[type]||'◆')+'</div><div class="hb-toast-body"><div class="hb-toast-title">'+(titles[type]||'THÔNG BÁO')+'</div><div class="hb-toast-msg">'+msg+'</div></div><div class="hb-toast-bar" style="animation-duration:'+dur+'ms"></div>';
this.container.appendChild(t);
setTimeout(function(){t.classList.add('hb-toast-show');},20);
setTimeout(function(){
t.classList.remove('hb-toast-show');
t.classList.add('hb-toast-out');
setTimeout(function(){
t.remove();Toast.active--;
if(Toast.queue.length>0){var n=Toast.queue.shift();Toast.show(n.msg,n.type,n.dur);}
},400);
},dur);
}
};

const Watermark={
el:null,
init(){
const w=document.createElement('div');
w.id='hb-wm';
w.innerHTML='<span class="hb-wm-snow">❄</span><span class="hb-wm-brand">HOOK BUY 313 W BINGO</span><span class="hb-wm-dot">•</span><span class="hb-wm-owner">★ '+OWNER+'</span>';
document.body.appendChild(w);
this.el=w;
w.onclick=function(){w.classList.toggle('hb-wm-mini');};
}
};

function setSl(id,v){const e=document.getElementById(id);if(e)e.value=v;}
function setLb(id,t){const e=document.getElementById(id);if(e)e.innerText=t;}

function syncUI(){
setSl('sl-gain',P.gain);setLb('lb-gain',P.gain.toFixed(0)+'%');
setSl('sl-boost',P.boost);setLb('lb-boost',P.boost.toFixed(0)+'%');
setSl('sl-master',P.master);setLb('lb-master',P.master.toFixed(0)+'%');
setSl('sl-wd',P.width);setLb('lb-wd',(P.width*100).toFixed(0)+'%');
setSl('sl-po',P.postGain);setLb('lb-po',P.postGain.toFixed(1)+'x');
setSl('sl-ultra',P.ultraBoost);setLb('lb-ultra',P.ultraBoost.toFixed(1)+'x');
setSl('sl-vp-pitch',P.voicePitch);setLb('lb-vp-pitch',P.voicePitch.toFixed(2));
setSl('sl-vp-mix',P.voiceMix);setLb('lb-vp-mix',(P.voiceMix*100).toFixed(0)+'%');
setSl('sl-echo-delay',P.echoDelay);setLb('lb-echo-delay',P.echoDelay.toFixed(2)+'s');
setSl('sl-echo-fb',P.echoFeedback);setLb('lb-echo-fb',(P.echoFeedback*100).toFixed(0)+'%');
const cbEcho=document.getElementById('cb-echo');if(cbEcho)cbEcho.checked=P.echoEnable===1;
const ecEl=document.getElementById('echo-controls');if(ecEl)ecEl.style.display=P.echoEnable===1?'block':'none';
setSl('sl-apo-drive',P.apoDrive);setLb('lb-apo-drive',P.apoDrive.toFixed(1)+'x');
setSl('sl-apo-pre',P.apoPreamp);setLb('lb-apo-pre',P.apoPreamp.toFixed(1)+'x');
const cbApo=document.getElementById('cb-apo');if(cbApo)cbApo.checked=P.apoEnable===1;
setSl('sl-eqb',P.eqBass);setLb('lb-eqb',P.eqBass+'dB');
setSl('sl-eqm',P.eqMid);setLb('lb-eqm',P.eqMid+'dB');
setSl('sl-eqt',P.eqTreble);setLb('lb-eqt',P.eqTreble+'dB');
setSl('sl-gate-th',P.gateThreshold);setLb('lb-gate-th',P.gateThreshold+' dB');
setSl('sl-mvol',P.musicVol);setLb('lb-mvol',(P.musicVol*100).toFixed(0)+'%');
setSl('sl-hp',P.hpFilter);setLb('lb-hp',P.hpFilter+' Hz');
setSl('sl-lp',P.lpFilter);setLb('lb-lp',P.lpFilter+' Hz');
setSl('sl-plosive',P.plosiveKiller);setLb('lb-plosive',(P.plosiveKiller*100).toFixed(0)+'%');
setSl('sl-breath',P.breathKiller);setLb('lb-breath',(P.breathKiller*100).toFixed(0)+'%');
setSl('sl-keyboard',P.keyboardKiller);setLb('lb-keyboard',(P.keyboardKiller*100).toFixed(0)+'%');
setSl('sl-room',P.roomNoiseCut);setLb('lb-room',(P.roomNoiseCut*100).toFixed(0)+'%');
setSl('sl-fan',P.fanNoiseCut);setLb('lb-fan',(P.fanNoiseCut*100).toFixed(0)+'%');
setSl('sl-wind',P.windNoiseCut);setLb('lb-wind',(P.windNoiseCut*100).toFixed(0)+'%');
setSl('sl-hiss',P.hissKiller);setLb('lb-hiss',(P.hissKiller*100).toFixed(0)+'%');
setSl('sl-rumble',P.rumbleKiller);setLb('lb-rumble',(P.rumbleKiller*100).toFixed(0)+'%');
setSl('sl-hum',P.humKiller);setLb('lb-hum',(P.humKiller*100).toFixed(0)+'%');
setSl('sl-deess',P.deEsser);setLb('lb-deess',(P.deEsser*100).toFixed(0)+'%');
setSl('sl-click',P.clickKiller);setLb('lb-click',(P.clickKiller*100).toFixed(0)+'%');
setSl('sl-pop',P.popKiller);setLb('lb-pop',(P.popKiller*100).toFixed(0)+'%');
const cbEng=document.getElementById('cb-engine');if(cbEng)cbEng.checked=P.lyEngine===1;
const cbGt=document.getElementById('cb-gate');if(cbGt)cbGt.checked=P.gateEnable===1;
const cbCp=document.getElementById('cb-comp');if(cbCp)cbCp.checked=P.compEnable===1;
const cbNk=document.getElementById('cb-nk');if(cbNk)cbNk.checked=P.nkEnable===1;
const cbByp=document.getElementById('cb-bypass');if(cbByp)cbByp.checked=P.bypassDiscord===1;
const cbDq=document.getElementById('cb-dq');if(cbDq)cbDq.checked=P.dqEnable===1;
document.querySelectorAll('.nk-btn').forEach(function(b){b.classList.toggle('on',parseInt(b.dataset.nk)===P.nkMode);});
document.querySelectorAll('.ear-btn').forEach(function(b){b.classList.toggle('on',parseInt(b.dataset.ear)===P.earMode);});
UI.drawEQ();
}

const UI={
el:null,collapsed:false,canvas:null,ctx2d:null,bgCanvas:null,bgCtx2d:null,
particles:[],bgParticles:[],snowParticles:[],snowCtx:null,snowCanvas:null,
hueTimer:null,

startRainbow(){
if(this.hueTimer)return;
this.hueTimer=setInterval(function(){
if(!GUI.rainbow)return;
GUI.hue=(GUI.hue+1)%360;
const root=document.getElementById('hb-root');
if(root){
const c1='hsl('+GUI.hue+',100%,55%)';
const c2='hsl('+((GUI.hue+60)%360)+',100%,50%)';
root.style.borderColor=c1;
root.style.boxShadow='0 0 24px '+c1+',0 0 48px '+c2+',0 12px 45px rgba(0,0,0,0.9)';
}
const title=document.getElementById('hb-title');
if(title){
title.style.background='linear-gradient(90deg,hsl('+GUI.hue+',100%,60%),hsl('+((GUI.hue+120)%360)+',100%,60%),hsl('+((GUI.hue+240)%360)+',100%,60%),hsl('+GUI.hue+',100%,60%))';
title.style.backgroundSize='300% 100%';
title.style.webkitBackgroundClip='text';
title.style.backgroundClip='text';
title.style.webkitTextFillColor='transparent';
}
},80);
},

showSplash(){
return new Promise(function(res){
const sp=document.createElement('div');
sp.id='hb-splash';
sp.innerHTML='<div class="hb-splash-inner"><div class="hb-splash-logo">❄</div><div class="hb-splash-title">HOOK BUY 313 W BINGO</div><div class="hb-splash-sub">AUDIO ENGINE v2.0</div><div class="hb-splash-owner">★ '+OWNER+'</div><div class="hb-splash-load">LOADING<span class="hb-dots"></span></div></div>';
document.body.appendChild(sp);
setTimeout(function(){sp.classList.add('hb-splash-out');},2800);
setTimeout(function(){sp.remove();res();},3600);
});
},

initSnow(){
this.snowCanvas=document.createElement('canvas');
this.snowCanvas.id='hb-snow';
document.body.appendChild(this.snowCanvas);
this.snowCtx=this.snowCanvas.getContext('2d');
const self=this;
const rs=function(){self.snowCanvas.width=window.innerWidth;self.snowCanvas.height=window.innerHeight;};
rs();window.addEventListener('resize',rs);
for(let i=0;i<70;i++)this.snowParticles.push(this.newSnow(true));
const loop=function(){
if(!GUI.snowFullscreen){self.snowCtx.clearRect(0,0,self.snowCanvas.width,self.snowCanvas.height);requestAnimationFrame(loop);return;}
self.snowCtx.clearRect(0,0,self.snowCanvas.width,self.snowCanvas.height);
for(let i=0;i<self.snowParticles.length;i++){
const p=self.snowParticles[i];
p.y+=p.speed;p.x+=Math.sin(p.phase)*p.swing;p.phase+=p.swingSpeed;p.rot+=p.rotSpeed;
if(p.y>self.snowCanvas.height+10)Object.assign(self.snowParticles[i],self.newSnow(false));
if(p.x>self.snowCanvas.width+10)p.x=-10;
if(p.x<-10)p.x=self.snowCanvas.width+10;
self.snowCtx.save();
self.snowCtx.globalAlpha=p.opacity;
self.snowCtx.shadowBlur=10;
self.snowCtx.shadowColor=p.color;
self.snowCtx.fillStyle=p.color;
self.snowCtx.strokeStyle=p.color;
self.snowCtx.translate(p.x,p.y);
self.snowCtx.rotate(p.rot);
self.drawFlake(self.snowCtx,p.r);
self.snowCtx.restore();
}
requestAnimationFrame(loop);
};
loop();
},

newSnow(init){
const hue=GUI.hue;
const colors=['#ffffff','#aaffff','hsl('+hue+',100%,70%)','hsl('+((hue+180)%360)+',100%,70%)','#c0ffff'];
return {
x:Math.random()*window.innerWidth,
y:init?Math.random()*window.innerHeight:-10,
r:Math.random()*3+1.2,
speed:Math.random()*1+0.4,
swing:Math.random()*0.7+0.2,
phase:Math.random()*Math.PI*2,
swingSpeed:Math.random()*0.02+0.005,
rot:Math.random()*Math.PI*2,
rotSpeed:(Math.random()-0.5)*0.02,
opacity:Math.random()*0.6+0.4,
color:colors[Math.floor(Math.random()*colors.length)]
};
},

drawFlake(ctx,r){
ctx.beginPath();
for(let i=0;i<6;i++){
const a=(Math.PI/3)*i;
ctx.moveTo(0,0);
ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r);
const mx=Math.cos(a)*r*0.6;
const my=Math.sin(a)*r*0.6;
ctx.moveTo(mx,my);
ctx.lineTo(mx+Math.cos(a+0.5)*r*0.3,my+Math.sin(a+0.5)*r*0.3);
ctx.moveTo(mx,my);
ctx.lineTo(mx+Math.cos(a-0.5)*r*0.3,my+Math.sin(a-0.5)*r*0.3);
}
ctx.lineWidth=0.8;
ctx.stroke();
ctx.beginPath();
ctx.arc(0,0,r*0.3,0,Math.PI*2);
ctx.fill();
},

async init(){
this.initSnow();
Watermark.init();
Toast.init();
await this.showSplash();
this.startRainbow();

const bg=document.createElement('canvas');
bg.id='hb-bg';
document.body.appendChild(bg);
this.bgCanvas=bg;this.bgCtx2d=bg.getContext('2d');

const root=document.createElement('div');
root.id='hb-root';
root.style.cssText='position:fixed;top:15px;right:15px;width:360px;z-index:999999;opacity:0;transform:translateX(420px) scale(0.75)';
root.innerHTML=this.buildPanel();
document.body.appendChild(root);
this.el=root;

this.injectCSS();
this.register();
this.initFX();
this.initVU();
this.makeDrag();
syncUI();

requestAnimationFrame(function(){
setTimeout(function(){
UI.el.style.transition='all 0.75s cubic-bezier(0.34, 1.56, 0.64, 1)';
UI.el.style.opacity='1';
UI.el.style.transform='translateX(0) scale(1)';
},60);
});

const seq=[
{msg:'Khởi động hoàn tất',type:'success',d:1800},
{msg:'Hook Buy 313 W BINGO',type:'brand',d:2600},
{msg:'Noise Killer v2 đang chạy',type:'info',d:2200},
{msg:'Bypass Discord: OK',type:'success',d:2200}
];
seq.forEach(function(s,i){setTimeout(function(){Toast.show(s.msg,s.type,s.d);},700+i*900);});
setTimeout(function(){Toast.show('★ '+OWNER,'owner',3500);},4700);

window.addEventListener('click',function(){if(_ctx&&_ctx.state==='suspended')_ctx.resume();},{once:true});
},

buildPanel(){
return `
<canvas id="hb-canvas-eff"></canvas>
<div id="hb-head">
<div id="hb-title-box">
<span id="hb-snow-icon">❄</span>
<div id="hb-title-group">
<span id="hb-title">HOOK BUY 313 W BINGO</span>
<span id="hb-owner-mini">★ ${OWNER}</span>
</div>
</div>
<div id="hb-right">
<div id="hb-badge"><span id="hb-dot"></span><span id="hb-st">WAIT</span></div>
<button id="hb-col">▼</button>
</div>
</div>
<div id="hb-vu"><div id="hb-vu-bar"></div></div>
<div id="hb-tabs">
<button class="hb-tab on" data-t="main">GAIN</button>
<button class="hb-tab" data-t="noise">NOISE</button>
<button class="hb-tab" data-t="clean">CLEAN</button>
<button class="hb-tab" data-t="voice">VOICE</button>
<button class="hb-tab" data-t="ear">EAR</button>
<button class="hb-tab" data-t="eq">EQ</button>
<button class="hb-tab" data-t="music">MUSIC</button>
<button class="hb-tab" data-t="gui">GUI</button>
<button class="hb-tab" data-t="info">INFO</button>
</div>
<div id="hb-body">

<div class="hb-panel on" id="t-main">
<div class="hb-sec">
<div class="hb-sec-title">PRESET</div>
<div id="hb-presets">${Object.keys(PRESETS).map(function(k){return '<button class="hb-preset" data-k="'+k+'">'+k+'</button>';}).join('')}</div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">APO CONFIG</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-apo" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT APO</span></div>
<div class="hb-row"><div class="hb-lb"><span>Preamp</span><span id="lb-apo-pre">3.5x</span></div><input type="range" id="sl-apo-pre" min="0" max="10" step="0.1" value="3.5"></div>
<div class="hb-row"><div class="hb-lb"><span>Drive</span><span id="lb-apo-drive">1.8x</span></div><input type="range" id="sl-apo-drive" min="0.5" max="5" step="0.1" value="1.8"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">AUDIO CORE</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-engine" checked><span class="hb-slider"></span></label><span class="hb-sw-title">W BINGO ENGINE</span></div>
<div class="hb-row"><div class="hb-lb"><span>GAIN</span><span id="lb-gain">1000%</span></div><input type="range" id="sl-gain" min="0" max="2500" step="10" value="1000"></div>
<div class="hb-row"><div class="hb-lb"><span>BOOST</span><span id="lb-boost">500%</span></div><input type="range" id="sl-boost" min="0" max="1200" step="10" value="500"></div>
<div class="hb-row"><div class="hb-lb"><span>MASTER</span><span id="lb-master">100%</span></div><input type="range" id="sl-master" min="0" max="500" step="1" value="100"></div>
<div class="hb-row"><div class="hb-lb"><span>WIDTH</span><span id="lb-wd">160%</span></div><input type="range" id="sl-wd" min="0" max="3" step="0.05" value="1.6"></div>
<div class="hb-row"><div class="hb-lb"><span>POST GAIN</span><span id="lb-po">2.5x</span></div><input type="range" id="sl-po" min="0.1" max="300" step="0.1" value="2.5"></div>
<div class="hb-row"><div class="hb-lb"><span>ULTRA BOOST</span><span id="lb-ultra">1.5x</span></div><input type="range" id="sl-ultra" min="0.5" max="10" step="0.05" value="1.5"></div>
</div>
</div>

<div class="hb-panel" id="t-noise">
<div class="hb-sec">
<div class="hb-sec-title">NOISE KILLER v2</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-nk" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT KHỬ TẠP ÂM</span></div>
<div id="nk-controls">
<div class="hb-sec-title" style="margin-top:8px">CHẾ ĐỘ</div>
<div id="hb-nk-matrix">
<button class="nk-btn" data-nk="0">OFF</button>
<button class="nk-btn" data-nk="1">LIGHT</button>
<button class="nk-btn" data-nk="2">NORMAL</button>
<button class="nk-btn on" data-nk="3">STRONG</button>
<button class="nk-btn" data-nk="4">EXTREME</button>
<button class="nk-btn" data-nk="5">MAXIMUM</button>
</div>
</div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">BYPASS DISCORD</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-bypass" checked><span class="hb-slider"></span></label><span class="hb-sw-title">TẮT AEC/NS/AGC</span></div>
</div>
</div>

<div class="hb-panel" id="t-clean">
<div class="hb-sec">
<div class="hb-sec-title">LỌC TẦN SỐ</div>
<div class="hb-row"><div class="hb-lb"><span>High-Pass Filter</span><span id="lb-hp">100 Hz</span></div><input type="range" id="sl-hp" min="20" max="2000" step="10" value="100"></div>
<div class="hb-row"><div class="hb-lb"><span>Low-Pass Filter</span><span id="lb-lp">16000 Hz</span></div><input type="range" id="sl-lp" min="500" max="22000" step="100" value="16000"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">KHỬ TẠP ÂM CHI TIẾT</div>
<div class="hb-row"><div class="hb-lb"><span>Plosive Killer</span><span id="lb-plosive">70%</span></div><input type="range" id="sl-plosive" min="0" max="1" step="0.01" value="0.7"></div>
<div class="hb-row"><div class="hb-lb"><span>Breath Killer</span><span id="lb-breath">50%</span></div><input type="range" id="sl-breath" min="0" max="1" step="0.01" value="0.5"></div>
<div class="hb-row"><div class="hb-lb"><span>Keyboard Killer</span><span id="lb-keyboard">80%</span></div><input type="range" id="sl-keyboard" min="0" max="1" step="0.01" value="0.8"></div>
<div class="hb-row"><div class="hb-lb"><span>Room Noise Cut</span><span id="lb-room">70%</span></div><input type="range" id="sl-room" min="0" max="1" step="0.01" value="0.7"></div>
<div class="hb-row"><div class="hb-lb"><span>Fan Noise Cut</span><span id="lb-fan">80%</span></div><input type="range" id="sl-fan" min="0" max="1" step="0.01" value="0.8"></div>
<div class="hb-row"><div class="hb-lb"><span>Wind Noise Cut</span><span id="lb-wind">60%</span></div><input type="range" id="sl-wind" min="0" max="1" step="0.01" value="0.6"></div>
<div class="hb-row"><div class="hb-lb"><span>Hiss Killer</span><span id="lb-hiss">70%</span></div><input type="range" id="sl-hiss" min="0" max="1" step="0.01" value="0.7"></div>
<div class="hb-row"><div class="hb-lb"><span>Rumble Killer</span><span id="lb-rumble">80%</span></div><input type="range" id="sl-rumble" min="0" max="1" step="0.01" value="0.8"></div>
<div class="hb-row"><div class="hb-lb"><span>Hum Killer</span><span id="lb-hum">90%</span></div><input type="range" id="sl-hum" min="0" max="1" step="0.01" value="0.9"></div>
<div class="hb-row"><div class="hb-lb"><span>De-Esser</span><span id="lb-deess">60%</span></div><input type="range" id="sl-deess" min="0" max="1" step="0.01" value="0.6"></div>
<div class="hb-row"><div class="hb-lb"><span>Click Killer</span><span id="lb-click">90%</span></div><input type="range" id="sl-click" min="0" max="1" step="0.01" value="0.9"></div>
<div class="hb-row"><div class="hb-lb"><span>Pop Killer</span><span id="lb-pop">70%</span></div><input type="range" id="sl-pop" min="0" max="1" step="0.01" value="0.7"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">DYNAMIC QUIET</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-dq" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT DQ</span></div>
</div>
</div>

<div class="hb-panel" id="t-voice">
<div class="hb-sec">
<div class="hb-sec-title">GIỌNG NÓI</div>
<div class="hb-row"><div class="hb-lb"><span>Pitch</span><span id="lb-vp-pitch">1.00</span></div><input type="range" id="sl-vp-pitch" min="0.5" max="2.0" step="0.02" value="1.0"></div>
<div class="hb-row"><div class="hb-lb"><span>Trộn giọng</span><span id="lb-vp-mix">0%</span></div><input type="range" id="sl-vp-mix" min="0" max="1" step="0.01" value="0"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">REVERB</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-echo" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT REVERB</span></div>
<div id="echo-controls">
<div class="hb-row"><div class="hb-lb"><span>Delay</span><span id="lb-echo-delay">0.45s</span></div><input type="range" id="sl-echo-delay" min="0.05" max="1.0" step="0.01" value="0.45"></div>
<div class="hb-row"><div class="hb-lb"><span>Feedback</span><span id="lb-echo-fb">82%</span></div><input type="range" id="sl-echo-fb" min="0" max="0.95" step="0.01" value="0.82"></div>
</div>
</div>
</div>

<div class="hb-panel" id="t-ear">
<div class="hb-sec">
<div class="hb-sec-title">CHẾ ĐỘ TAI</div>
<div id="hb-ear-matrix">
<button class="ear-btn" data-ear="0">CENTER</button>
<button class="ear-btn" data-ear="1">HAAS L</button>
<button class="ear-btn" data-ear="2">HAAS R</button>
<button class="ear-btn" data-ear="3">INHEAD</button>
<button class="ear-btn" data-ear="4">2 EAR</button>
<button class="ear-btn" data-ear="5">HIGH A</button>
<button class="ear-btn on" data-ear="6">HIGH B</button>
<button class="ear-btn" data-ear="7">HIGH C</button>
</div>
</div>
</div>

<div class="hb-panel" id="t-eq">
<div class="hb-sec">
<div class="hb-sec-title">EQ CHART</div>
<canvas id="hb-eq" width="330" height="110"></canvas>
</div>
<div class="hb-sec">
<div class="hb-sec-title">NOISE GATE</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-gate" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT GATE</span></div>
<div class="hb-row"><div class="hb-lb"><span>Threshold</span><span id="lb-gate-th">-40 dB</span></div><input type="range" id="sl-gate-th" min="-100" max="0" step="1" value="-40"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">EQ 3 BAND</div>
<div class="hb-row"><div class="hb-lb"><span>BASS</span><span id="lb-eqb">0dB</span></div><input type="range" id="sl-eqb" min="-45" max="45" step="1" value="0"></div>
<div class="hb-row"><div class="hb-lb"><span>MID</span><span id="lb-eqm">0dB</span></div><input type="range" id="sl-eqm" min="-45" max="45" step="1" value="0"></div>
<div class="hb-row"><div class="hb-lb"><span>TREBLE</span><span id="lb-eqt">0dB</span></div><input type="range" id="sl-eqt" min="-45" max="45" step="1" value="0"></div>
</div>
</div>

<div class="hb-panel" id="t-music">
<div class="hb-sec">
<div class="hb-sec-title">COMPRESSOR</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-comp" checked><span class="hb-slider"></span></label><span class="hb-sw-title">BẬT COMP</span></div>
<div class="hb-row"><div class="hb-lb"><span>MUSIC VOL</span><span id="lb-mvol">50%</span></div><input type="range" id="sl-mvol" min="0" max="1" step="0.01" value="0.5"></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">PLAY MUSIC</div>
<div id="hb-music-box">
<div id="hb-music-info">Chưa chọn file nhạc...</div>
<div class="hb-music-row">
<button id="btn-mount" class="hb-mbtn">📁 Chọn</button>
<button id="btn-play-pause" class="hb-mbtn">▶ Phát</button>
<button id="btn-kill" class="hb-mbtn hb-stop">⏹ Kill</button>
</div>
<input type="file" id="audio-file-input" accept="*/*" style="display:none">
</div>
</div>
</div>

<div class="hb-panel" id="t-gui">
<div class="hb-sec">
<div class="hb-sec-title">MÀU SẮC</div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-rainbow" checked><span class="hb-slider"></span></label><span class="hb-sw-title">7 MÀU RGB</span></div>
</div>
<div class="hb-sec">
<div class="hb-sec-title">HIỆU ỨNG</div>
<div class="hb-row"><div class="hb-lb"><span>Kiểu</span></div>
<select id="gui-eff-type" class="hb-select">
<option value="snow" ${GUI.effectType==='snow'?'selected':''}>❄ Tuyết</option>
<option value="meteor" ${GUI.effectType==='meteor'?'selected':''}>★ Sao Băng</option>
<option value="matrix" ${GUI.effectType==='matrix'?'selected':''}>◆ Matrix</option>
<option value="none" ${GUI.effectType==='none'?'selected':''}>✕ Tắt</option>
</select></div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-snow-full" checked><span class="hb-slider"></span></label><span class="hb-sw-title">❄ TUYẾT FULL</span></div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-discord-bg" checked><span class="hb-slider"></span></label><span class="hb-sw-title">◆ NỀN DISCORD</span></div>
<div class="hb-switch"><label class="hb-sw"><input type="checkbox" id="cb-wm" checked><span class="hb-slider"></span></label><span class="hb-sw-title">★ WATERMARK</span></div>
</div>
</div>

<div class="hb-panel" id="t-info">
<div class="hb-info-card">
<div class="hb-info-name">HOOK BUY 313 W BINGO</div>
<div class="hb-info-sub">AUDIO ENGINE MASTER</div>
<div class="hb-info-div"></div>
<div class="hb-info-owner">★ ${OWNER}</div>
<div class="hb-info-role">FOUNDER & DEVELOPER</div>
<div class="hb-info-div"></div>
<div class="hb-info-features">
<div class="hb-info-feat">◆ Noise Killer v2</div>
<div class="hb-info-feat">◆ Bypass Discord</div>
<div class="hb-info-feat">◆ 6 Noise Modes</div>
<div class="hb-info-feat">◆ 8 Ear Modes</div>
<div class="hb-info-feat">◆ 12 Filter Chi Tiết</div>
<div class="hb-info-feat">◆ 7 Màu RGB</div>
</div>
<div class="hb-info-ver">${VERSION}</div>
</div>
</div>

</div>
`;
},

injectCSS(){
const s=document.createElement('style');
s.textContent=''+
'#hb-snow{position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:999997;opacity:0.85}'+
'#hb-bg{position:fixed;top:0;left:0;width:100vw;height:100vh;pointer-events:none;z-index:9998;display:none}'+
'#hb-wm{position:fixed;bottom:16px;left:16px;z-index:999995;display:flex;align-items:center;gap:6px;padding:7px 14px;background:linear-gradient(135deg,rgba(0,26,46,0.92),rgba(0,50,90,0.85));border:1.5px solid #00e5ff;border-radius:24px;backdrop-filter:blur(10px);box-shadow:0 0 20px rgba(0,229,255,0.5);font-family:Segoe UI,system-ui,sans-serif;font-size:11px;font-weight:800;cursor:pointer;user-select:none;transition:all 0.4s}'+
'#hb-wm:hover{transform:translateY(-3px) scale(1.03);box-shadow:0 0 28px rgba(0,229,255,0.8)}'+
'#hb-wm.hb-wm-mini{padding:5px 10px;font-size:10px}'+
'#hb-wm.hb-wm-mini .hb-wm-dot,#hb-wm.hb-wm-mini .hb-wm-owner{display:none}'+
'.hb-wm-snow{color:#00e5ff;font-size:13px;animation:hbspin 4s linear infinite}'+
'@keyframes hbspin{to{transform:rotate(360deg)}}'+
'@keyframes hbflow{to{background-position:200% 0}}'+
'.hb-wm-brand{background:linear-gradient(90deg,#00e5ff,#00ffaa,#00e5ff);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hbflow 3s linear infinite}'+
'.hb-wm-dot{color:#5a8aa0;font-size:10px}'+
'.hb-wm-owner{color:#00ffaa;text-shadow:0 0 8px #00ffaa;font-weight:900}'+
'#hb-toast{position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:1000001;display:flex;flex-direction:column;gap:8px;pointer-events:none;align-items:center;max-width:90vw}'+
'.hb-toast{display:grid;grid-template-columns:38px 1fr;gap:10px;padding:12px 18px 14px 12px;background:linear-gradient(135deg,rgba(0,26,46,0.96),rgba(0,50,90,0.92));border:1.5px solid #00e5ff;border-radius:14px;color:#e0ffff;font-family:Segoe UI,system-ui,sans-serif;font-size:11.5px;font-weight:700;box-shadow:0 8px 32px rgba(0,0,0,0.6),0 0 24px rgba(0,229,255,0.5);opacity:0;transform:translateY(-40px) scale(0.85);transition:all 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);backdrop-filter:blur(14px);min-width:270px;max-width:400px;position:relative;overflow:hidden;pointer-events:none}'+
'.hb-toast-show{opacity:1;transform:translateY(0) scale(1)}'+
'.hb-toast-out{opacity:0!important;transform:translateY(-40px) scale(0.85)!important}'+
'.hb-toast-icon{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 30%,rgba(0,229,255,0.4),rgba(0,229,255,0.1));border:1.5px solid #00e5ff;font-size:18px;color:#00e5ff;text-shadow:0 0 12px currentColor}'+
'.hb-toast-body{display:flex;flex-direction:column;justify-content:center}'+
'.hb-toast-title{font-size:9px;font-weight:900;letter-spacing:1.5px;color:#00ffaa;text-transform:uppercase;margin-bottom:2px}'+
'.hb-toast-msg{font-size:11.5px;font-weight:700;color:#e0ffff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.hb-toast-bar{position:absolute;bottom:0;left:0;height:3px;width:100%;background:linear-gradient(90deg,#00e5ff,#00ffaa,#00e5ff);animation:hbbar linear forwards}'+
'@keyframes hbbar{from{width:100%}to{width:0%}}'+
'.hb-t-success{border-color:#00ffaa}'+
'.hb-t-error{border-color:#ff3366}'+
'.hb-t-warn{border-color:#ffaa00}'+
'.hb-t-brand{border-color:#00ffaa;background:linear-gradient(135deg,rgba(0,50,80,0.98),rgba(0,90,130,0.95))}'+
'.hb-t-owner{border-color:#ffcc00;background:linear-gradient(135deg,rgba(50,40,0,0.98),rgba(90,70,0,0.95))}'+
'.hb-t-music{border-color:#ff00aa;background:linear-gradient(135deg,rgba(50,0,40,0.96),rgba(90,0,60,0.92))}'+
'#hb-splash{position:fixed;inset:0;background:radial-gradient(ellipse at center,rgba(0,40,70,0.99) 0%,rgba(0,10,20,1) 100%);z-index:1000000;display:flex;align-items:center;justify-content:center;font-family:Segoe UI,system-ui,sans-serif;opacity:1;transition:opacity 0.8s,transform 0.8s;backdrop-filter:blur(10px);pointer-events:all}'+
'#hb-splash.hb-splash-out{opacity:0;transform:scale(1.15);pointer-events:none}'+
'.hb-splash-inner{text-align:center;padding:40px;display:flex;flex-direction:column;align-items:center;gap:14px}'+
'.hb-splash-logo{font-size:72px;animation:hbspin 4s linear infinite;filter:drop-shadow(0 0 30px #00e5ff);color:#00e5ff}'+
'.hb-splash-title{font-size:38px;font-weight:900;letter-spacing:4px;background:linear-gradient(90deg,#00e5ff,#00ffaa,#0099ff,#fff,#00e5ff);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hbflow 3s linear infinite}'+
'.hb-splash-sub{font-size:13px;color:#00e5ff;letter-spacing:6px;text-shadow:0 0 12px #00e5ff}'+
'.hb-splash-owner{font-size:16px;color:#00ffaa;font-weight:900;letter-spacing:2px;text-shadow:0 0 16px #00ffaa}'+
'.hb-splash-load{font-size:11px;color:#7aacc0;letter-spacing:3px;text-transform:uppercase;margin-top:6px}'+
'.hb-dots::after{content:"";animation:hbdots 1.5s steps(4,end) infinite;color:#00e5ff}'+
'@keyframes hbdots{0%{content:""}25%{content:"."}50%{content:".."}75%{content:"..."}100%{content:""}}'+
'#hb-root{position:fixed;width:360px;background:linear-gradient(155deg,#001a2e 0%,#00294a 50%,#001220 100%);border:2px solid #00e5ff;border-radius:14px;z-index:999999;font-family:Segoe UI,system-ui,sans-serif;color:#e0ffff;padding:12px;box-shadow:0 0 24px #00e5ff,0 0 48px rgba(0,229,255,0.4),0 12px 45px rgba(0,0,0,0.9);overflow:hidden;box-sizing:border-box}'+
'#hb-canvas-eff{position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:2;border-radius:12px}'+
'#hb-head{display:grid;grid-template-columns:1fr auto;align-items:center;margin-bottom:10px;position:relative;z-index:3;cursor:grab;user-select:none;padding-bottom:8px;border-bottom:1px solid rgba(0,229,255,0.2)}'+
'#hb-title-box{display:flex;align-items:center;gap:8px;overflow:hidden}'+
'#hb-snow-icon{font-size:18px;animation:hbspin 4s linear infinite;color:#00e5ff;flex-shrink:0}'+
'#hb-title-group{display:flex;flex-direction:column;gap:1px;overflow:hidden}'+
'#hb-title{font-weight:900;font-size:12px;letter-spacing:0.5px;white-space:nowrap;background:linear-gradient(90deg,#00e5ff,#00ffaa,#00e5ff,#0099ff,#00e5ff);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hbflow 4s linear infinite}'+
'#hb-owner-mini{font-size:8px;font-weight:800;color:#00ffaa;text-shadow:0 0 6px #00ffaa}'+
'#hb-right{display:flex;align-items:center;gap:5px;flex-shrink:0}'+
'#hb-badge{display:inline-flex;align-items:center;background:rgba(0,26,46,0.85);padding:3px 7px;border-radius:20px;font-size:9px;border:1px solid #00e5ff}'+
'#hb-dot{width:6px;height:6px;border-radius:50%;margin-right:4px;background:#00e5ff}'+
'#hb-st{font-weight:bold;color:#aaffff;font-size:9px}'+
'#hb-col{background:rgba(0,229,255,0.1);border:1px solid #00e5ff;color:#00e5ff;cursor:pointer;font-size:10px;font-weight:bold;padding:2px 6px;border-radius:4px}'+
'#hb-col:hover{background:#00e5ff;color:#001a2e}'+
'#hb-vu{width:100%;height:4px;background:rgba(0,26,46,0.85);border-radius:2px;margin-bottom:12px;overflow:hidden;position:relative;z-index:3;border:1px solid rgba(0,229,255,0.2)}'+
'#hb-vu-bar{width:0%;height:100%;background:linear-gradient(to right,#00e5ff,#00ffaa,#0099ff);transition:width 0.04s}'+
'#hb-tabs{display:flex;gap:2px;margin-bottom:10px;border-bottom:1px solid rgba(0,229,255,0.2);overflow-x:auto;position:relative;z-index:3;scrollbar-width:none;padding-bottom:2px}'+
'#hb-tabs::-webkit-scrollbar{display:none}'+
'.hb-tab{background:transparent;border:none;color:#5a8aa0;padding:6px 8px;font-size:9.5px;font-weight:700;cursor:pointer;font-family:inherit;flex-shrink:0;transition:all 0.25s;border-radius:4px 4px 0 0;position:relative}'+
'.hb-tab:hover{color:#00ffaa;background:rgba(0,255,170,0.06)}'+
'.hb-tab.on{color:#00e5ff!important;text-shadow:0 0 10px #00e5ff;background:rgba(0,229,255,0.08)}'+
'#hb-body{position:relative;z-index:3;max-height:72vh;overflow-y:auto;padding-right:4px}'+
'#hb-body::-webkit-scrollbar{width:5px}'+
'#hb-body::-webkit-scrollbar-track{background:rgba(0,26,46,0.5);border-radius:3px}'+
'#hb-body::-webkit-scrollbar-thumb{background:linear-gradient(180deg,#00e5ff,#00ffaa);border-radius:3px}'+
'.hb-panel{display:none}'+
'.hb-panel.on{display:block}'+
'.hb-sec{margin-bottom:12px;padding:8px 8px 10px;background:linear-gradient(135deg,rgba(0,229,255,0.04),rgba(0,255,170,0.02));border-radius:8px;border:1px solid rgba(0,229,255,0.15)}'+
'.hb-sec-title{font-size:9.5px;color:#00e5ff;font-weight:900;letter-spacing:1px;margin-bottom:8px;padding-bottom:4px;border-bottom:1px solid rgba(0,229,255,0.2);text-shadow:0 0 8px rgba(0,229,255,0.6)}'+
'#hb-presets{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}'+
'.hb-preset{background:linear-gradient(145deg,rgba(0,40,70,0.9),rgba(0,26,46,0.9));border:1px solid rgba(0,229,255,0.4);color:#00e5ff;border-radius:5px;padding:7px 4px;font-size:9px;font-weight:800;cursor:pointer;font-family:inherit;transition:all 0.25s;text-align:center}'+
'.hb-preset:hover{background:linear-gradient(145deg,rgba(0,80,120,0.95),rgba(0,50,90,0.95));border-color:#00ffaa;color:#fff}'+
'#hb-nk-matrix{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}'+
'.nk-btn{background:linear-gradient(145deg,rgba(0,40,70,0.9),rgba(0,26,46,0.9));border:1px solid rgba(0,229,255,0.4);color:#00e5ff;border-radius:5px;padding:8px 4px;font-size:9.5px;font-weight:800;cursor:pointer;font-family:inherit;transition:all 0.25s}'+
'.nk-btn:hover{background:linear-gradient(145deg,rgba(0,80,120,0.95),rgba(0,50,90,0.95));border-color:#00ffaa;color:#fff}'+
'.nk-btn.on{background:linear-gradient(145deg,#00e5ff,#00ffaa)!important;color:#001a2e!important;border-color:#fff!important;font-weight:900!important}'+
'#hb-ear-matrix{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}'+
'.ear-btn{background:linear-gradient(145deg,rgba(0,40,70,0.9),rgba(0,26,46,0.9));border:1px solid rgba(0,229,255,0.4);color:#00e5ff;border-radius:6px;padding:8px 2px;cursor:pointer;font-family:inherit;font-size:8px;font-weight:800;transition:all 0.25s;text-align:center}'+
'.ear-btn:hover{background:linear-gradient(145deg,rgba(0,80,120,0.95),rgba(0,50,90,0.95));border-color:#00ffaa;color:#fff}'+
'.ear-btn.on{background:linear-gradient(145deg,#00e5ff,#00ffaa)!important;color:#001a2e!important;border-color:#fff!important;font-weight:900!important}'+
'.hb-row{margin-bottom:9px}'+
'.hb-row:last-child{margin-bottom:0}'+
'.hb-lb{display:flex;justify-content:space-between;font-size:10.5px;color:#aaddff;margin-bottom:4px;font-weight:600}'+
'.hb-lb span:last-child{color:#00ffaa;font-weight:800;text-shadow:0 0 6px rgba(0,255,170,0.5)}'+
'input[type=range]{-webkit-appearance:none;width:100%;background:linear-gradient(90deg,rgba(0,26,46,1),rgba(0,50,90,0.5));height:5px;border-radius:3px;outline:none;border:1px solid rgba(0,229,255,0.3);cursor:pointer}'+
'input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#fff,#00e5ff 50%,#0077aa 100%);cursor:pointer;box-shadow:0 0 12px #00e5ff;border:1px solid #00ffaa}'+
'.hb-switch{display:flex;align-items:center;background:linear-gradient(135deg,rgba(0,229,255,0.08),rgba(0,255,170,0.05));padding:8px 10px;border-radius:6px;border:1px dashed rgba(0,229,255,0.5);margin-bottom:8px}'+
'.hb-switch:hover{border-color:#00ffaa}'+
'.hb-sw-title{font-size:9.5px;font-weight:800;color:#00e5ff;margin-left:10px;text-shadow:0 0 8px rgba(0,229,255,0.7)}'+
'.hb-sw{position:relative;display:inline-block;width:34px;height:18px;flex-shrink:0}'+
'.hb-sw input{opacity:0;width:0;height:0}'+
'.hb-slider{position:absolute;cursor:pointer;top:0;left:0;right:0;bottom:0;background:linear-gradient(90deg,#003a5a,#001a2e);border-radius:16px;transition:.3s;border:1px solid rgba(0,229,255,0.3)}'+
'.hb-slider:before{position:absolute;content:"";height:12px;width:12px;left:2px;bottom:2px;background:linear-gradient(135deg,#5a8aa0,#3a5a70);border-radius:50%;transition:.3s}'+
'input:checked+.hb-slider{background:linear-gradient(90deg,#00e5ff,#00ffaa);box-shadow:0 0 12px rgba(0,229,255,0.7)}'+
'input:checked+.hb-slider:before{transform:translateX(16px);background:radial-gradient(circle at 30% 30%,#fff,#e0ffff)}'+
'#hb-eq{background:linear-gradient(180deg,#001a2e,#00294a);border-radius:6px;border:1px solid rgba(0,229,255,0.3);width:100%;height:110px;display:block}'+
'#hb-music-box{display:flex;flex-direction:column;gap:8px}'+
'#hb-music-info{font-size:10px;color:#aaddff;background:linear-gradient(135deg,rgba(0,26,46,0.95),rgba(0,50,90,0.5));padding:8px;border-radius:5px;border:1px solid rgba(0,229,255,0.3);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
'.hb-music-row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}'+
'.hb-mbtn{background:linear-gradient(145deg,#00e5ff,#0077aa);border:none;color:#001a2e;padding:7px 6px;border-radius:5px;font-family:inherit;font-weight:900;cursor:pointer;font-size:10.5px}'+
'.hb-mbtn:hover{box-shadow:0 0 20px #00ffaa}'+
'.hb-stop{background:linear-gradient(145deg,#003a5a,#001a2e);border:1px solid #ff00aa;color:#ff00aa}'+
'.hb-select{width:100%;background:#001a2e;color:#00e5ff;border:1px solid rgba(0,229,255,0.4);padding:7px;border-radius:5px;font-family:inherit;font-size:10.5px;font-weight:700;cursor:pointer;outline:none}'+
'.hb-info-card{background:linear-gradient(155deg,rgba(0,40,70,0.95),rgba(0,15,30,0.95));padding:18px 14px;border-radius:10px;border:2px solid #00e5ff;text-align:center;box-shadow:0 0 30px rgba(0,229,255,0.5)}'+
'.hb-info-name{font-size:20px;font-weight:900;letter-spacing:1.5px;background:linear-gradient(90deg,#00e5ff,#00ffaa,#00e5ff,#fff,#00e5ff);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;animation:hbflow 3s linear infinite}'+
'.hb-info-sub{font-size:9px;color:#00e5ff;letter-spacing:4px;margin-top:4px}'+
'.hb-info-div{width:80%;height:1px;margin:12px auto;background:linear-gradient(90deg,transparent,#00e5ff,transparent)}'+
'.hb-info-owner{font-size:16px;font-weight:900;color:#00ffaa;letter-spacing:1.5px;text-shadow:0 0 14px #00ffaa}'+
'.hb-info-role{font-size:9px;color:#7aacc0;letter-spacing:2px;margin-top:4px}'+
'.hb-info-features{display:grid;grid-template-columns:repeat(2,1fr);gap:6px;margin:12px 0}'+
'.hb-info-feat{font-size:9px;color:#aaddff;padding:6px 4px;background:rgba(0,229,255,0.08);border:1px solid rgba(0,229,255,0.2);border-radius:4px;font-weight:600}'+
'.hb-info-ver{font-size:8.5px;color:#5a8aa0;margin-top:6px}'+
'';
document.head.appendChild(s);
},

initFX(){
this.canvas=document.getElementById('hb-canvas-eff');
if(!this.canvas)return;
this.ctx2d=this.canvas.getContext('2d');
const self=this;
const rs=function(){
const r=self.el.getBoundingClientRect();
self.canvas.width=r.width;self.canvas.height=r.height;
if(self.bgCanvas){self.bgCanvas.width=window.innerWidth;self.bgCanvas.height=window.innerHeight;}
};
window.addEventListener('resize',rs);rs();
const loop=function(){
const type=GUI.effectType;
if(!self.collapsed&&type!=='none'){
self.ctx2d.clearRect(0,0,self.canvas.width,self.canvas.height);
self.drawParticles(self.particles,self.canvas,self.ctx2d,type,12);
}
if(GUI.discordBgEffect&&type!=='none'&&self.bgCtx2d){
self.bgCtx2d.clearRect(0,0,self.bgCanvas.width,self.bgCanvas.height);
self.drawParticles(self.bgParticles,self.bgCanvas,self.bgCtx2d,type,25);
}
requestAnimationFrame(loop);
};
loop();
},

drawParticles(pts,cvs,ctx,type,max){
if(type==='meteor'&&pts.length<max&&Math.random()<0.12){
pts.push({x:Math.random()*cvs.width*1.5-cvs.width*0.5,y:-20,speed:Math.random()*5+4,drift:Math.random()*6+5,opacity:Math.random()*0.6+0.4});
}else if(type==='snow'&&pts.length<max&&Math.random()<0.1){
pts.push({x:Math.random()*cvs.width,y:-5,r:Math.random()*3+1,speed:Math.random()*0.8+0.3,drift:Math.random()*0.2-0.1});
}else if(type==='matrix'&&pts.length<max&&Math.random()<0.1){
pts.push({x:Math.floor(Math.random()*cvs.width/12)*12,y:-10,speed:Math.random()*3+2,text:String.fromCharCode(0x30A0+Math.random()*96)});
}
const hue=GUI.hue;
for(let i=pts.length-1;i>=0;i--){
const p=pts[i];
if(type==='meteor'){
p.x+=p.drift;p.y+=p.speed;
const g=ctx.createLinearGradient(p.x,p.y,p.x-p.drift*1.8,p.y-p.speed*1.8);
g.addColorStop(0,'hsla('+hue+',100%,55%,'+p.opacity+')');
g.addColorStop(0.3,'hsla('+((hue+60)%360)+',100%,50%,'+(p.opacity*0.7)+')');
g.addColorStop(1,'rgba(0,0,0,0)');
ctx.strokeStyle=g;ctx.lineWidth=2;
ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-p.drift*2,p.y-p.speed*2);ctx.stroke();
}else if(type==='snow'){
p.y+=p.speed;p.x+=p.drift;
ctx.fillStyle='hsla('+hue+',100%,70%,0.9)';
ctx.shadowBlur=6;ctx.shadowColor='hsl('+hue+',100%,60%)';
ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();
ctx.shadowBlur=0;
}else if(type==='matrix'){
p.y+=p.speed;
ctx.fillStyle='hsl('+hue+',100%,60%)';ctx.font='10px monospace';
ctx.fillText(p.text,p.x,p.y);
}
if(p.y>cvs.height+50||p.x>cvs.width+100)pts.splice(i,1);
}
},

initVU(){
const bar=document.getElementById('hb-vu-bar');
const data=new Uint8Array(_analyser?_analyser.frequencyBinCount:0);
const self=this;
const loop=function(){
if(_analyser&&!self.collapsed){
_analyser.getByteFrequencyData(data);
let sum=0;
for(let i=0;i<data.length;i++)sum+=data[i];
if(bar)bar.style.width=Math.min(100,(sum/data.length/120)*100)+'%';
}
requestAnimationFrame(loop);
};
loop();
},

drawEQ(){
const c=document.getElementById('hb-eq');
if(!c)return;
const ctx=c.getContext('2d');
ctx.clearRect(0,0,c.width,c.height);
const g=ctx.createLinearGradient(0,0,0,c.height);
g.addColorStop(0,'#001a2e');g.addColorStop(1,'#00294a');
ctx.fillStyle=g;ctx.fillRect(0,0,c.width,c.height);
ctx.strokeStyle='rgba(0,229,255,0.15)';
for(let db=-45;db<=45;db+=15){
const y=55-db*0.9;
ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(c.width,y);ctx.stroke();
}
const n=[
{x:60,y:55-P.eqBass*0.9,color:'hsl('+GUI.hue+',100%,60%)'},
{x:165,y:55-P.eqMid*0.9,color:'hsl('+((GUI.hue+120)%360)+',100%,60%)'},
{x:270,y:55-P.eqTreble*0.9,color:'#fff'}
];
ctx.strokeStyle='hsl('+GUI.hue+',100%,55%)';
ctx.lineWidth=3;
ctx.shadowBlur=12;ctx.shadowColor='hsl('+GUI.hue+',100%,60%)';
ctx.beginPath();
ctx.moveTo(0,n[0].y);
ctx.bezierCurveTo(n[0].x+30,n[0].y,n[1].x-30,n[1].y,n[1].x,n[1].y);
ctx.bezierCurveTo(n[1].x+30,n[1].y,n[2].x-30,n[2].y,c.width,n[2].y);
ctx.stroke();
ctx.shadowBlur=0;
n.forEach(function(p){
ctx.beginPath();
ctx.fillStyle=p.color;
ctx.arc(p.x,p.y,6,0,Math.PI*2);
ctx.fill();
ctx.strokeStyle='#fff';ctx.lineWidth=1.5;ctx.stroke();
});
},

makeDrag(){
const h=document.getElementById('hb-head');
if(!h)return;
const self=this;
let drag=false,sx=0,sy=0,lx=0,ly=0;
const start=function(e){
if(e.target.closest('button,input,select'))return;
drag=true;h.style.cursor='grabbing';
const cx=e.type.startsWith('touch')?e.touches[0].clientX:e.clientX;
const cy=e.type.startsWith('touch')?e.touches[0].clientY:e.clientY;
sx=cx-lx;sy=cy-ly;
if(e.type==='mousedown')e.preventDefault();
};
const move=function(e){
if(!drag)return;
const cx=e.type.startsWith('touch')?e.touches[0].clientX:e.clientX;
const cy=e.type.startsWith('touch')?e.touches[0].clientY:e.clientY;
lx=cx-sx;ly=cy-sy;
self.el.style.transform='translate3d('+lx+'px,'+ly+'px,0)';
};
const end=function(){if(!drag)return;drag=false;h.style.cursor='grab';};
h.addEventListener('mousedown',start);
window.addEventListener('mousemove',move);
window.addEventListener('mouseup',end);
h.addEventListener('touchstart',start,{passive:true});
window.addEventListener('touchmove',move,{passive:false});
window.addEventListener('touchend',end);
},

register(){
const self=this;
document.getElementById('hb-col').onclick=function(){
self.collapsed=!self.collapsed;
document.getElementById('hb-body').style.display=self.collapsed?'none':'block';
document.getElementById('hb-tabs').style.display=self.collapsed?'none':'flex';
document.getElementById('hb-vu').style.display=self.collapsed?'none':'block';
document.getElementById('hb-col').innerText=self.collapsed?'▲':'▼';
Toast.show(self.collapsed?'Thu gọn':'Mở rộng','info',1400);
};
document.querySelectorAll('.hb-tab').forEach(function(b){b.onclick=function(){
const t=b.dataset.t;
document.querySelectorAll('.hb-panel').forEach(function(p){p.classList.remove('on');});
document.querySelectorAll('.hb-tab').forEach(function(x){x.classList.remove('on');});
b.classList.add('on');
document.getElementById('t-'+t).classList.add('on');
if(t==='eq')self.drawEQ();
};});
const bind=function(id,key){
const el=document.getElementById(id);if(!el)return;
el.oninput=function(){
P[key]=parseFloat(el.value);
pushParams();
const lid=id.replace('sl-','lb-');
let d;
if(key==='voiceMix'||key==='echoFeedback'||key==='musicVol')d=(P[key]*100).toFixed(0)+'%';
else if(key==='width')d=(P[key]*100).toFixed(0)+'%';
else if(key==='postGain'||key==='ultraBoost'||key==='apoPreamp'||key==='apoDrive')d=P[key].toFixed(1)+'x';
else if(key==='echoDelay')d=P[key].toFixed(2)+'s';
else if(key==='voicePitch')d=P[key].toFixed(2);
else if(key==='gateThreshold')d=P[key]+' dB';
else if(key==='hpFilter'||key==='lpFilter')d=P[key]+' Hz';
else if(key.includes('Killer')||key.includes('Cut')||key==='deEsser')d=(P[key]*100).toFixed(0)+'%';
else if(key.includes('eq'))d=P[key]+'dB';
else if(key==='gain'||key==='boost'||key==='master')d=P[key].toFixed(0)+'%';
else d=P[key].toFixed(1);
setLb(lid,d);
if(key.includes('eq'))self.drawEQ();
};
};
bind('sl-gain','gain');bind('sl-boost','boost');bind('sl-master','master');
bind('sl-wd','width');bind('sl-po','postGain');bind('sl-ultra','ultraBoost');
bind('sl-vp-pitch','voicePitch');bind('sl-vp-mix','voiceMix');
bind('sl-eqb','eqBass');bind('sl-eqm','eqMid');bind('sl-eqt','eqTreble');
bind('sl-gate-th','gateThreshold');bind('sl-mvol','musicVol');
bind('sl-echo-delay','echoDelay');bind('sl-echo-fb','echoFeedback');
bind('sl-apo-drive','apoDrive');bind('sl-apo-pre','apoPreamp');
bind('sl-hp','hpFilter');bind('sl-lp','lpFilter');
bind('sl-plosive','plosiveKiller');bind('sl-breath','breathKiller');bind('sl-keyboard','keyboardKiller');
bind('sl-room','roomNoiseCut');bind('sl-fan','fanNoiseCut');bind('sl-wind','windNoiseCut');
bind('sl-hiss','hissKiller');bind('sl-rumble','rumbleKiller');bind('sl-hum','humKiller');
bind('sl-deess','deEsser');bind('sl-click','clickKiller');bind('sl-pop','popKiller');

const tog=function(name,on){Toast.show((on?'Đã bật':'Đã tắt')+' '+name,on?'success':'warn',1500);};

document.getElementById('cb-engine').onchange=function(e){P.lyEngine=e.target.checked?1:0;pushParams();tog('Engine',e.target.checked);};
document.getElementById('cb-gate').onchange=function(e){P.gateEnable=e.target.checked?1:0;pushParams();tog('Gate',e.target.checked);};
document.getElementById('cb-comp').onchange=function(e){P.compEnable=e.target.checked?1:0;pushParams();tog('Comp',e.target.checked);};
document.getElementById('cb-apo').onchange=function(e){P.apoEnable=e.target.checked?1:0;pushParams();tog('APO',e.target.checked);};
document.getElementById('cb-nk').onchange=function(e){
P.nkEnable=e.target.checked?1:0;
document.getElementById('nk-controls').style.display=e.target.checked?'block':'none';
pushParams();tog('Noise Killer',e.target.checked);
};
document.getElementById('cb-bypass').onchange=function(e){P.bypassDiscord=e.target.checked?1:0;tog('Bypass',e.target.checked);};
document.getElementById('cb-echo').onchange=function(e){
P.echoEnable=e.target.checked?1:0;
document.getElementById('echo-controls').style.display=e.target.checked?'block':'none';
pushParams();tog('Reverb',e.target.checked);
};
document.getElementById('cb-rainbow').onchange=function(e){GUI.rainbow=e.target.checked;saveGUI();tog('RGB',e.target.checked);};
document.getElementById('cb-snow-full').onchange=function(e){GUI.snowFullscreen=e.target.checked;saveGUI();tog('Tuyết full',e.target.checked);};
document.getElementById('cb-discord-bg').onchange=function(e){
GUI.discordBgEffect=e.target.checked;
self.bgCanvas.style.display=e.target.checked?'block':'none';
saveGUI();tog('Nền Discord',e.target.checked);
};
document.getElementById('cb-wm').onchange=function(e){
GUI.watermark=e.target.checked;
if(Watermark.el)Watermark.el.style.display=e.target.checked?'flex':'none';
saveGUI();tog('Watermark',e.target.checked);
};
document.getElementById('cb-dq').onchange=function(e){P.dqEnable=e.target.checked?1:0;pushParams();tog('DQ',e.target.checked);};

document.querySelectorAll('.nk-btn').forEach(function(b){b.onclick=function(){
const m=parseInt(b.dataset.nk);
const c=NK_MODES[m];
P.nkMode=m;
P.nkStrength=c.strength;
P.nkSpectral=c.spectral;
P.nkHum=c.hum;
P.nkClick=c.click;
P.nkBreath=c.breath;
P.nkHiss=c.hiss;
P.nkPlosive=c.plosive;
P.nkWind=c.wind;
pushParams();
document.querySelectorAll('.nk-btn').forEach(function(x){x.classList.remove('on');});
b.classList.add('on');
Toast.show('Noise: '+c.name,'success',1600);
};});

document.querySelectorAll('.ear-btn').forEach(function(b){b.onclick=function(){
document.querySelectorAll('.ear-btn').forEach(function(x){x.classList.remove('on');});
b.classList.add('on');
P.earMode=parseInt(b.dataset.ear);
pushParams();
Toast.show('Ear: '+b.innerText,'success',1400);
};});

document.querySelectorAll('.hb-preset').forEach(function(b){b.onclick=function(){
Object.assign(P,PRESETS[b.dataset.k]);
pushParams();
syncUI();
Toast.show('Preset: '+b.dataset.k,'brand',1900);
};});

document.getElementById('btn-mount').onclick=function(){document.getElementById('audio-file-input').click();};
document.getElementById('audio-file-input').onchange=function(e){
if(e.target.files[0])playMusic(e.target.files[0]);
};
document.getElementById('btn-play-pause').onclick=function(){
if(!_musicSrc||!_ctx)return;
if(_musicSrc._paused){
_musicSrc._paused=false;
document.getElementById('btn-play-pause').innerText='⏸ Tạm dừng';
Toast.show('Tiếp tục nhạc','music',1400);
}else{
_musicSrc._paused=true;
document.getElementById('btn-play-pause').innerText='▶ Phát';
Toast.show('Tạm dừng nhạc','warn',1400);
}
};
document.getElementById('btn-kill').onclick=function(){
if(_musicSrc){try{_musicSrc.stop();}catch(e){}_musicSrc=null;}
document.getElementById('btn-play-pause').innerText='▶ Phát';
document.getElementById('hb-music-info').innerText='Chưa chọn file nhạc...';
Toast.show('Đã dừng nhạc','error',1400);
};

document.getElementById('gui-eff-type').onchange=function(e){
GUI.effectType=e.target.value;
self.particles=[];self.bgParticles=[];
saveGUI();
Toast.show('Hiệu ứng: '+e.target.value.toUpperCase(),'info',1400);
};
}
};

function saveGUI(){
try{localStorage.setItem('hb313b_gui',JSON.stringify(GUI));}catch(e){}
}

function playMusic(file){
if(!_ctx)return;
const r=new FileReader();
r.onload=async function(e){
try{
const buf=await _ctx.decodeAudioData(e.target.result);
if(_musicSrc){try{_musicSrc.stop();}catch(err){}}
_musicSrc=_ctx.createBufferSource();
_musicSrc.buffer=buf;
_musicSrc.loop=true;
_musicSrc._paused=false;
if(!_musicGain){
_musicGain=_ctx.createGain();
_musicGain.gain.value=P.musicVol;
_musicGain.connect(_outGain);
}
_musicSrc.connect(_musicGain);
_musicSrc.start(0);
document.getElementById('hb-music-info').innerText=file.name.substring(0,24);
document.getElementById('btn-play-pause').innerText='⏸ Tạm dừng';
badge('MUSIC','#ff00aa');
Toast.show('Nhạc: '+file.name.substring(0,18),'music',2200);
}catch(err){
Toast.show('Lỗi file: '+err.message,'error',3000);
}};
r.readAsArrayBuffer(file);
}

if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){UI.init();});
else UI.init();

})();
