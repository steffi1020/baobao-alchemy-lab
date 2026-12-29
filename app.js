(function(){
 const $=id=>document.getElementById(id);
 const Timer=window.StudyTimer;
 // Exact original foreground, panel, border, and button color values.
 const themes=[
  {id:'classic',name:'經典貝貝豹',ink:'#fff',panel:'rgb(83, 83, 83)',border:'#1d1d1d',button:'#efefef',buttonText:'#222',page:'#333',light:'#777',desc:'最原始的經典灰黑色陪伴主題。',props:['cake.png','experiment/star.png','experiment/pot.png','experiment/bottle.png','experiment/pudding.png']},
  {id:'pink',name:'草莓貝貝豹',ink:'rgb(117, 21, 87)',panel:'rgb(255, 228, 246)',border:'#cc438e',button:'#c66399',page:'#b25b8d',light:'#f9d5e9',desc:'原本的粉紅色主題，搭配草莓和蛋糕。',props:['cake.png','experiment/berry.png','experiment/walkcake.png','experiment/jam.png','experiment/pudding.png']},
  {id:'blue',name:'純水貝貝豹',ink:'rgb(21, 50, 117)',panel:'rgb(228, 245, 255)',border:'#4397cc',button:'#63b2c6',page:'#6aa7c5',light:'#e4f5ff',desc:'原本的淺藍色主題，陪你安靜地讀書。',props:['experiment/milk.png','experiment/star.png','experiment/pot.png','experiment/bottle.png','experiment/pudding.png']},
  {id:'purple',name:'星砂貝貝豹',ink:'rgb(79, 21, 117)',panel:'rgb(216, 202, 255)',border:'#594690',button:'#8e63c6',page:'#8263a2',light:'#e4d7ff',desc:'原本的紫色主題，慢慢集齊星砂與煉金道具。',props:['experiment/star.png','experiment/petal.png','experiment/pot.png','experiment/bottle.png','experiment/pudding.png']},
  {id:'green',name:'花園貝貝豹',ink:'rgb(31, 117, 21)',panel:'rgb(237, 255, 228)',border:'#7ccc43',button:'#7fc663',page:'#81b065',light:'#e7f6d9',desc:'原本的淺綠色主題，陪你收集花瓣和植物的靈感。',props:['experiment/petal.png','experiment/berry.png','experiment/pot.png','experiment/jam.png','experiment/bottle.png']},
  {id:'gold',name:'陽華貝貝豹',ink:'rgb(117, 103, 21)',panel:'rgb(255, 246, 228)',border:'#ccb143',button:'#c6ad63',page:'#b8a26c',light:'#fff3d3',desc:'原本的米黃色主題，帶著陽華與小星星陪伴你。',props:['experiment/petal.png','experiment/star.png','experiment/pot.png','experiment/bottle.png','experiment/pudding.png']}
 ];
 const key='baobao-study-v2';let theme=themes[0],page='login',sessions={},t=Timer.reset();
 try{const data=JSON.parse(localStorage.getItem(key)||'{}');for(const item of themes){if(Timer.valid(data[item.id]))sessions[item.id]=data[item.id]}}catch{}
 function save(){sessions[theme.id]=t;try{localStorage.setItem(key,JSON.stringify(sessions))}catch{}}
 function styleTheme(target,el=document.documentElement){for(const [k,v] of Object.entries({'ink':target.ink,'panel':target.panel,'border':target.border,'button':target.button,'button-text':target.buttonText||'#fff','page':target.page,'page-light':target.light}))el.style.setProperty('--'+k,v)}
 const art=new Image();
 function paint(canvas){
  if(!art.complete||!art.naturalWidth||!canvas)return;
  const ctx=canvas.getContext('2d');ctx.clearRect(0,0,canvas.width,canvas.height);ctx.save();
  ctx.scale(canvas.width/253.5,canvas.height/169);
  // The original WPF clip geometry is reused as-is, without redrawing the mascot.
  ctx.clip(new Path2D(BAOBAO_MASK),'evenodd');ctx.drawImage(art,0,0,253.5,169);ctx.restore();
 }
 art.onload=()=>document.querySelectorAll('canvas.baobao').forEach(paint);
 art.src='assets/baobao.jpg';
 function tile(item,view){
  const b=document.createElement('button');b.className='grid-item';b.style.setProperty('--tile-panel',item.panel);b.style.setProperty('--tile-ink',item.ink);b.style.setProperty('--tile-border',item.border);
  const holder=document.createElement('div');holder.className='grid-art';const cv=document.createElement('canvas');cv.className='baobao';cv.width=507;cv.height=338;cv.setAttribute('aria-hidden','true');holder.append(cv);
  const prop=document.createElement('img');prop.src='assets/'+item.props[0];prop.alt='';holder.append(prop);
  const name=document.createElement('span');name.className='grid-name';name.textContent=item.name;b.append(holder,name);b.addEventListener('click',()=>{selectTheme(item);go(view)});paint(cv);return b
 }
 for(const item of themes){$('about-grid').append(tile(item,'profile'));$('study-grid').append(tile(item,'study'))}
 function selectTheme(item){if(page==='study'){t=Timer.stop(t,Date.now());save()}theme=item;t=sessions[item.id]||Timer.reset();styleTheme(item)}
 function renderStudy(){
  $('study-title').textContent=theme.name+'來陪你讀書囉~';
  ['one','two','three','four','five'].forEach((p,i)=>$('prop-'+p).src='assets/'+theme.props[i]);
  $('timer-feedback').textContent='';updateTimer()
 }
 function go(next){
  if(page==='study'&&next!=='study'){t=Timer.stop(t,Date.now());save();$('audio').pause()}
  page=next;
  document.querySelectorAll('.page').forEach(el=>el.hidden=el.id!==next);
  const themed=next==='study'||next==='profile';document.body.dataset.themed=String(themed);
  if(themed)styleTheme(theme);else {document.documentElement.style.setProperty('--ink','#634b37');document.documentElement.style.setProperty('--button','#4d7775');document.documentElement.style.setProperty('--button-text','#fff')}
  if(next==='profile'){$('profile-name').textContent=theme.name;$('profile-description').textContent=theme.desc}
  if(next==='study')renderStudy();
  if(next==='exit'){$('exit-scene').classList.remove('paused');$('exit-play').textContent='暫停動畫'}
  document.querySelectorAll('canvas.baobao').forEach(paint);window.scrollTo(0,0)
 }
 document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',()=>go(el.dataset.go)));
 $('login-form').addEventListener('submit',ev=>{ev.preventDefault();if($('username').value.trim()&&$('password').value==='study'){$('login-error').textContent='';$('password').value='';go('home')}else $('login-error').textContent='哎呀，咒語錯啦！'});
 $('profile-study').addEventListener('click',()=>go('study'));
 function updateTimer(){
  const elapsed=Timer.elapsed(t,Date.now()),level=Timer.stage(elapsed);
  $('display').textContent=Timer.format(elapsed);$('pet-stage').dataset.level=String(level);
  $('stage-label').textContent=['初始造型','3 小時・第一組道具解鎖','6 小時・華麗煉金桌面'][level];
  $('startButton').disabled=Timer.isRunning(t);$('stopButton').disabled=!Timer.isRunning(t);$('resetButton').disabled=!Timer.isRunning(t)&&elapsed===0;
 }
 $('startButton').addEventListener('click',()=>{t=Timer.start(t,Date.now());save();updateTimer();$('timer-feedback').textContent='開始計時'});
 $('stopButton').addEventListener('click',()=>{t=Timer.stop(t,Date.now());save();updateTimer();$('timer-feedback').textContent='已暫停，可按 start 繼續'});
 $('resetButton').addEventListener('click',()=>{if(!confirm('重置這次讀書時間與造型？'))return;t=Timer.reset();save();updateTimer();$('timer-feedback').textContent='已重置'});
 $('audio-source').addEventListener('change',()=>{const audio=$('audio');audio.pause();audio.src=$('audio-source').value==='original'?'assets/white-noise-original.mp3':'assets/white-noise-local.mp3';audio.load()});
 $('exit-play').addEventListener('click',()=>{const pause=$('exit-scene').classList.toggle('paused');$('exit-play').textContent=pause?'播放動畫':'暫停動畫'});
 let side=0,pawTimeout;
 document.addEventListener('keydown',ev=>{if(page!=='study'||!Timer.isRunning(t)||ev.repeat||/^(INPUT|SELECT|BUTTON|TEXTAREA)$/.test(ev.target?.tagName))return;const paws=[$('pet-stage').querySelector('.left-paw'),$('pet-stage').querySelector('.right-paw')];paws.forEach(p=>p.classList.remove('tap'));paws[side].classList.add('tap');side=1-side;clearTimeout(pawTimeout);pawTimeout=setTimeout(()=>paws.forEach(p=>p.classList.remove('tap')),125)});
 setInterval(()=>{if(page==='study')updateTimer()},250);
 document.addEventListener('visibilitychange',()=>{if(!document.hidden&&page==='study')updateTimer()});
 window.addEventListener('pagehide',()=>{if(page==='study')save()});
 go('login');
})();
