const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=path.join(__dirname,'..'),html=fs.readFileSync(path.join(root,'index.html'),'utf8');
class El{
 constructor(tag='DIV'){this.tagName=tag;this.children=[];this.style={setProperty:(k,v)=>this.style[k]=v};this.dataset={};this.listeners={};this.classList={remove(){},add(){},toggle(){return true}};this.hidden=false;this.disabled=false;this.value='';this.textContent='';this.src=''}
 append(...items){this.children.push(...items)}setAttribute(){}addEventListener(k,v){this.listeners[k]=v}click(){if(!this.disabled)this.listeners.click?.({preventDefault(){}})}pause(){this.paused=true}load(){}
 querySelector(){return new El()}
 getContext(){return {clearRect(){},save(){},scale(){},clip(){},drawImage(){},restore(){}}}
}
const ids=Object.fromEntries([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new El()]));
for(const name of ['login','home','about','profile','choose','study','exit'])ids[name].id=name;
const nav=[...html.matchAll(/data-go="([^"]+)"/g)].map(m=>{let el=new El('BUTTON');el.dataset.go=m[1];return el});
const pages=['login','home','about','profile','choose','study','exit'].map(x=>ids[x]);
const doc={getElementById:k=>ids[k],querySelectorAll:q=>q==='[data-go]'?nav:q==='.page'?pages:[],documentElement:new El(),body:new El(),createElement:t=>new El(t.toUpperCase()),addEventListener(){}};
let now=0,tick;class DateMock extends Date{static now(){return now}};
const data=new Map();class ImageMock{constructor(){this.complete=false}}
const context=vm.createContext({document:doc,window:null,Image:ImageMock,Date:DateMock,localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},confirm:()=>true,setInterval:f=>{tick=f},setTimeout,clearTimeout,console});
context.window=context;context.addEventListener=()=>{};context.scrollTo=()=>{};
for(const f of ['assets/mask.js','timer.js','app.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),context);
assert.equal(ids.login.hidden,false);assert.equal(ids.study.hidden,true);
ids.username.value='test';ids.password.value='study';ids['login-form'].listeners.submit({preventDefault(){}});assert.equal(ids.home.hidden,false);
nav.find(x=>x.dataset.go==='choose').click();assert.equal(ids['study-grid'].children.length,6);ids['study-grid'].children[3].click();assert.equal(ids.study.hidden,false);assert.equal(ids.display.textContent,'00:00:00');assert.equal(ids['pet-stage'].dataset.level,'0');
ids.startButton.click();now=3*3600000;tick();assert.equal(ids.display.textContent,'03:00:00');assert.equal(ids['pet-stage'].dataset.level,'1');
now=6*3600000;tick();assert.equal(ids.display.textContent,'06:00:00');assert.equal(ids['pet-stage'].dataset.level,'2');
ids.stopButton.click();now+=3600000;tick();assert.equal(ids.display.textContent,'06:00:00');
ids.resetButton.click();assert.equal(ids.display.textContent,'00:00:00');assert.equal(ids['pet-stage'].dataset.level,'0');
ids['audio-source'].value='local';ids['audio-source'].listeners.change();assert.equal(ids.audio.src,'assets/white-noise-local.mp3');
console.log('PASS: login, navigation, six theme choices, count-up, all stages, pause, reset, and audio source change (mock DOM).');
