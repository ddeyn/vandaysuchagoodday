const $=s=>document.querySelector(s), sleep=ms=>new Promise(r=>setTimeout(r,ms));
const stage=$('#stage'),world=$('#world'),flins=$('#flins'),fw=$('#fw'),body=$('#body'),flipEl=$('#flip'),dlg=$('#dlg'),dtxt=$('#dtxt');
const fit=()=>{const u=stage.clientWidth/100;stage.style.fontSize=u+'px';stage.style.setProperty('--u',u+'px')};addEventListener('resize',fit);fit();

/* ---- Audio: your mp3 first, synth beep fallback (knock has no file yet) ---- */
let AC;const SYN={knock:[[110,.08,'square']],open:[[200,.3,'sawtooth']],blip:[[620,.03,'square']],chime:[[523,.2,'triangle'],[659,.2,'triangle',.15],[784,.4,'triangle',.3]]};
function paper(){try{AC=AC||new AudioContext();const n=AC.sampleRate*.35,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++){const t=i/n;d[i]=(Math.random()*2-1)*Math.max(0,1-t)*(Math.sin(t*60)>0?1:.35)}
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();f.type='highpass';f.frequency.value=1800;g.gain.value=.25;s.buffer=b;s.connect(f);f.connect(g);g.connect(AC.destination);s.start()}catch(e){}}
function synth(k){try{if(k==='paper')return paper();AC=AC||new AudioContext();(SYN[k]||[]).forEach(([f,d,t,w=0])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.value=.08;o.connect(g);g.connect(AC.destination);o.start(AC.currentTime+w);o.stop(AC.currentTime+w+d)})}catch(e){}}
function play(k,loop){const a=new Audio(CONFIG.audio[k]);a.loop=!!loop;a.onerror=()=>synth(k);a.play().catch(()=>synth(k));return a}

/* ---- Poses: aligned by the centre of the head, so switching between them looks natural ---- */
const ASP={},FRAME=i=>CONFIG.welcome.dir+String(i).padStart(2,'0')+'.webp',AX=60,OFF=125;
let loaded=false;
async function loadSprites(){if(loaded)return;loaded=true;
  const L=(n,u)=>new Promise(r=>{const i=new Image();i.onload=()=>{ASP[n]=i.width/i.height;r()};i.onerror=r;i.src=u});
  await Promise.all([...Object.entries(CONFIG.poses).map(([n,p])=>L(n,p.src)),...Object.values(CONFIG.portraits).map(u=>L(u,u)),...Array.from({length:CONFIG.welcome.count},(_,i)=>L('f'+i,FRAME(i+1)))]);
  drawCake();drawGift();flameLoop()}
function setPose(n,quiet){const P=CONFIG.poses[n]||CONFIG.poses.idle;
  body.style.cssText=`height:${P.h}em;width:${P.h*ASP[n]}em;top:${P.dy||0}em;transform:translate(${-P.hx*100}%,${-P.hy*100}%)`;
  flins.src=P.src;fw.classList.toggle('full',!!P.full);if(!quiet){flins.classList.remove('pin');void flins.offsetWidth;flins.classList.add('pin')}}
const setSprite=setPose;
function inset(n,mad){const p=$('#portrait');if(!n){p.className='';return}$('#portrait img').src=CONFIG.portraits[n];p.className='on'+(mad?' mad':'')}

/* ---- Pixel cake (3 tiers, strawberries, gold trim, sparkles) ---- */
function drawCake(){const c=$('#cake canvas'),x=c.getContext('2d');c.width=56;c.height=52;const R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
  R(2,47,52,2,'#f0d49a');R(2,49,52,2,'#d8b45a');R(6,51,44,1,'#a98430');
  R(5,32,46,15,'#f6b8c8');R(5,32,2,15,'#ffd9e2');R(45,32,6,15,'#e08aa6');R(5,41,46,1,'#f0d49a');R(5,44,46,3,'#d9758f');
  R(12,20,32,12,'#fff1cf');R(12,20,2,12,'#fffaf0');R(39,20,5,12,'#ecd29a');R(12,28,32,1,'#f0d49a');
  R(19,11,18,9,'#bfe6f2');R(19,11,2,9,'#e6f7fb');R(33,11,4,9,'#8fc6da');
  [[19,18,11],[12,32,20],[5,46,32]].forEach(([l,w,y])=>{R(l-1,y-1,w+2,3,'#fffaf0');for(let i=l;i<l+w;i+=4)R(i,y+2,3,2+((i-l)/4%2?2:0),'#fffaf0')});
  for(let i=8;i<46;i+=10){R(i,29,5,4,'#e8344f');R(i+1,29,1,1,'#ff9aa8');R(i,28,5,1,'#4fa84a')}
  [14,38].forEach(i=>{R(i,17,4,3,'#e8344f');R(i,16,4,1,'#4fa84a')});R(21,8,3,3,'#e8344f');R(33,8,3,3,'#e8344f');
  for(let k=0;k<10;k++)R(8+k*4+(k*7%3),36+(k*5%6),1,1,['#fff','#f0d49a','#8fc6ff','#fff'][k%4]);
  R(26,2,4,9,'#fff8e6');R(26,4,4,1,'#4f8fdc');R(26,7,4,1,'#4f8fdc');R(27,0,2,2,'#333');
  [[1,20],[54,26],[3,38],[52,12]].forEach(([a,b])=>{R(a,b-1,1,3,'#fff6c8');R(a-1,b,3,1,'#fff6c8')})}

/* Pixel candle flame: 3 swaying frames */
function flameLoop(){const x=$('#flame canvas').getContext('2d'),P={o:'#ff7a18',y:'#ffd23f',w:'#fff6c8'};
  const body=['..oooyo..','..ooyyo..','.ooyyyoo.','.ooywyyo.','.oyywwyo.','.oyywwyo.','.ooywwyo.','..ooyyo..','...ooo...'];
  const tips=[['....o....','....o....','...ooo...','...ooo...'],['.....o...','....oo...','...ooo...','...ooo...'],['...o.....','...oo....','...ooo...','...ooo...']];let k=0;
  setInterval(()=>{x.clearRect(0,0,9,13);[...tips[k++%3],...body].forEach((r,j)=>[...r].forEach((ch,i)=>{if(P[ch]){x.fillStyle=P[ch];x.fillRect(i,j,1,1)}}))},160)}
/* Pixel gift box with blue ribbon */
function drawGift(){const x=$('#gift canvas').getContext('2d'),R=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};
  R(1,8,26,13,'#6e5319');R(2,9,24,11,'#f3e9d4');R(2,9,3,11,'#fffaf0');R(21,9,5,11,'#d8cba8');R(2,18,24,2,'#cdbf9f');
  R(0,5,28,5,'#6e5319');R(1,6,26,3,'#f0d49a');R(1,6,26,1,'#fff6c8');R(12,6,4,15,'#4f8fdc');R(12,6,1,15,'#8fc6ff');R(15,6,1,15,'#2f6592');
  R(8,2,6,4,'#4f8fdc');R(14,2,6,4,'#4f8fdc');R(10,3,3,2,'#8fc6ff');R(13,4,2,3,'#2f6592')}

/* ---- Helpers ---- */
const show=id=>{document.querySelectorAll('.scene').forEach(s=>s.classList.remove('on'));$(id).classList.add('on')};
const zoom=(s,o)=>{if(o)world.style.transformOrigin=o;world.style.transform=`scale(${s})`};
const originOf=el=>{const a=el.getBoundingClientRect(),b=stage.getBoundingClientRect();return `${a.left-b.left+a.width/2}px ${a.top-b.top+a.height/2}px`};
const clickOnce=el=>new Promise(r=>{const f=()=>{el.removeEventListener('pointerdown',f);r()};el.addEventListener('pointerdown',f)});
async function walk(x,{flip=false,ms=2300}={}){     // the skeleton-fairy pose, bobbing along
  setPose('walk');flipEl.style.transform=flip?'scaleX(-1)':'';fw.style.transition=`left ${ms}ms linear`;fw.classList.add('walk');
  fw.style.left=x+'em';await sleep(ms);fw.classList.remove('walk');flipEl.style.transform=''}
const setMad=on=>{fw.classList.toggle('mad',on);fw.classList.toggle('shake',on);inset(on?'angry':null,on)};
const pop=el=>{el.style.display='block';el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop')};

/* ---- Song: starts quiet, rises with time, louder for the gifts, fades when credits start ---- */
let song,fadeT,vAudio,sid=0,leaving=false;
function fade(to,sec){clearInterval(fadeT);if(!song)return;const from=song.volume,n=Math.max(1,sec*10);let i=0;
  fadeT=setInterval(()=>{i++;song.volume=Math.min(1,Math.max(0,from+(to-from)*i/n));if(i>=n){clearInterval(fadeT);if(to===0)song.pause()}},100)}
function startSong(){const M=CONFIG.music;song=new Audio(CONFIG.audio.birthdaySong);song.loop=true;song.volume=M.start;song.play().catch(()=>{});fade(M.rise,M.riseSec)}

/* ---- Dialogue (the pose only changes per line, never rapidly) ---- */
async function say(text,{sprite='idle',rest=sprite,wait=true}={}){
  const me=++sid;$('#dname').textContent=CONFIG.name;dlg.style.display='block';dtxt.textContent='';if(sprite!=='keep')setPose(sprite);fw.classList.add('talk');
  for(let i=0;i<text.length&&me===sid;i++){dtxt.textContent+=text[i];if(i%2==0)play('blip');await sleep(35)}
  if(me!==sid)return;fw.classList.remove('talk');
  if(wait){await clickOnce(dlg);dlg.style.display='none'}if(rest!==sprite)setPose(rest)}
const sayAll=async(arr,o)=>{for(const t of arr)await say(t,o)};
async function voice(key,lines,{poses=[],insets=[],mad=false}={}){   // voice line + subtitles/poses synced to the audio
  const tot=lines.join('').length;++sid;$('#dname').textContent=CONFIG.name;dlg.style.display='block';dtxt.textContent=lines[0];fw.classList.add('talk');
  const upd=i=>{if(poses[i])setPose(poses[i]);if(!mad)inset(insets[i])};upd(0);
  await new Promise(res=>{const a=vAudio=new Audio(CONFIG.audio[key]);let k=0;
    a.ontimeupdate=()=>{if(!a.duration)return;const f=a.currentTime/a.duration;let c=0,i=0;for(;i<lines.length-1;i++){c+=lines[i].length/tot;if(f<c)break}if(i!==k){k=i;dtxt.textContent=lines[i];upd(i)}};
    a.onended=a.onpause=res;a.onerror=()=>{dtxt.textContent=lines.join(' ');setTimeout(res,4000)};a.play().catch(a.onerror)});
  fw.classList.remove('talk');if(!mad)inset(null);dlg.style.display='none'}

/* ---- Scenes ---- */
async function scene1(){                    // Celestia door: knock N times, door opens, we zoom in
  const c=$('#c'),h=$('#hint');h.style.display='block';h.textContent='KNOCK ON THE DOOR';Door.start();let n=0;
  await new Promise(res=>c.onclick=()=>{n++;play('knock');c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');
    h.textContent=n<CONFIG.doorClicks?`KNOCK... (${n}/${CONFIG.doorClicks})`:'';if(n>=CONFIG.doorClicks){c.onclick=null;res()}});
  play('open');Door.open();
  while(Door.state()!==2)await sleep(100);Door.next();
  while(Door.state()!==4)await sleep(100);
  await sleep(1000);$('#fl').style.opacity=1;await sleep(800);Door.stop();c.style.display='none';h.style.display='none';
}
async function scene2(){
  show('#room');fw.style.transition='none';fw.style.left=AX+'em';setPose('video',true);
  world.style.transition='none';zoom(2.4,'55% 55%');void world.offsetWidth;world.style.transition='';zoom(1);$('#fl').style.opacity=0;await sleep(1700);
  for(let i=1;i<=CONFIG.welcome.count;i++){flins.src=FRAME(i);await sleep(1000/CONFIG.welcome.fps)}   // the video: he opens the way (entry only)
  setPose('invite',true);await sayAll(CONFIG.dialogue.welcome,{sprite:'invite'});
  const D=CONFIG.dialogue;zoom(1.2,originOf(fw));await voice('welcomeVoice',D.voiceLines,{poses:D.voicePoses,insets:D.voiceInsets});zoom(1,'50% 50%');setPose('idle');
}
async function scene3(){
  await say(CONFIG.dialogue.cake[0],{sprite:'talking',rest:'idle'});
  await walk(OFF,{flip:true});await sleep(700);await walk(AX);setPose('idle');await sleep(300);
  pop($('#cake'));play('chime');startSong();zoom(1.45,originOf($('#cake')));    // the cake appears in his hand
  await say(CONFIG.dialogue.blow[0],{wait:false});
  const A=CONFIG.dialogue.angry;let iv;
  const t=setTimeout(async()=>{setMad(true);await voice('candleVoice',[CONFIG.dialogue.candleLine],{poses:['idle'],mad:true});   // cut-out last line of the monologue
    iv=setInterval(()=>say(A[Math.random()*A.length|0],{sprite:'keep',wait:false}),10000)},CONFIG.candleSeconds*1000);
  await clickOnce($('#flame'));clearTimeout(t);clearInterval(iv);vAudio&&vAudio.pause();++sid;dlg.style.display='none';fw.classList.remove('talk');setMad(false);
  play('chime');$('#flame').style.display='none';fw.classList.add('jump');setTimeout(()=>fw.classList.remove('jump'),800);
  const c=$('#cake');for(let i=0;i<6;i++){const s=document.createElement('i');s.className='smoke';s.style.left=(46+i*2)+'%';s.style.top='-1em';s.style.animationDelay=i*.1+'s';c.appendChild(s);setTimeout(()=>s.remove(),2000)}
  await sleep(1000);zoom(1,'50% 50%');inset('happy');await sayAll(CONFIG.dialogue.done);inset(null);
}
async function scene4(){
  fade(CONFIG.music.gifts,3);$('#cake').style.display='none';
  await walk(OFF,{flip:true});await sleep(700);await walk(AX);setPose('idle');await sleep(300);
  pop($('#gift'));play('chime');inset('happy');await sayAll(CONFIG.dialogue.box);inset(null);       // he presents the gift in his hand
  zoom(7,originOf($('#gift')));await sleep(1700);$('#boxView').style.display='grid';build();
  await new Promise(r=>window.allRead=r);$('#boxView').style.display='none';$('#gift').style.display='none';
}
function build(){
  const inner=$('#inner');inner.innerHTML='';const opened=new Set();
  CONFIG.letters.forEach((L,i)=>{
    const e=document.createElement('div');e.className='env';e.innerHTML='<span>'+(i+1)+'</span>';
    e.style.left=(4+(i%3)*28+Math.random()*4)+'em';e.style.top=(3+(i/3|0)*13+Math.random()*3)+'em';e.style.transform=`rotate(${Math.random()*20-10}deg)`;
    let sx,sy,ox,oy,moved;
    e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);sx=ev.clientX;sy=ev.clientY;ox=e.offsetLeft;oy=e.offsetTop;moved=0;e.classList.add('drag')};
    e.onpointermove=ev=>{if(!e.hasPointerCapture(ev.pointerId))return;const dx=ev.clientX-sx,dy=ev.clientY-sy;moved=Math.max(moved,Math.hypot(dx,dy));
      e.style.left=Math.min(Math.max(ox+dx,0),inner.clientWidth-e.offsetWidth)+'px';e.style.top=Math.min(Math.max(oy+dy,0),inner.clientHeight-e.offsetHeight)+'px'};
    e.onpointerup=()=>{e.classList.remove('drag');if(moved<6)openLetter(i,e,opened)};
    inner.appendChild(e)});
}
function openLetter(i,e,opened){
  const L=CONFIG.letters[i],lx=$('#lx');$('#lt').textContent=L.title;$('#lf').textContent=L.from;lx.innerHTML='';
  L.text.split('\n').forEach(t=>{const p=document.createElement('p');p.dir='auto';p.textContent=t;lx.appendChild(p)});
  const n=L.text.length;lx.style.fontSize=(n<200?1.9:n<500?1.6:1.3)+'em';lx.scrollTop=0;$('#letter').classList.add('on');play('paper');   // paper-opening sound
  $('#lc').onclick=()=>{$('#letter').classList.remove('on');e.classList.add('read');opened.add(i);if(opened.size===CONFIG.letters.length)setTimeout(()=>window.allRead(),400)};
}
async function scene5(){                    // farewell (unchanged feel), then he leaves through the exit door
  zoom(1,'50% 50%');await sleep(1700);
  setPose('waving');fw.classList.add('wave');await sayAll(CONFIG.dialogue.farewell,{sprite:'waving'});fw.classList.remove('wave');
  await walk(86,{flip:true});fw.style.opacity=0;$('#exitdoor').style.opacity=.8;await sleep(700);$('#fade').style.opacity=1;await sleep(1400);
}
async function scene6(){                    // fireworks + "Happy Birthday!" then the credits roll
  const C=CONFIG.credits,b=$('#banner');b.textContent=C.banner;$('#cthx').textContent=C.thanks;fade(0,4);
  $('#credits').style.display='block';$('#fade').style.opacity=0;Credits.start(5500);b.classList.add('on');await sleep(5000);b.classList.remove('on');
}
async function backToDoor(){                // after the credits (or on REPLAY): the entrance in reverse, then start over
  if(leaving)return;leaving=true;Credits.stop();$('#fl').style.opacity=1;await sleep(800);
  $('#credits').style.display='none';$('#room').classList.remove('on');$('#c').style.display='block';$('#hint').style.display='none';
  Door.reverse();play('open');$('#fl').style.opacity=0;
  while(Door.state()!==7)await sleep(100);
  await sleep(700);leaving=false;run()}
function reset(){
  clearInterval(fadeT);song&&song.pause();song=null;vAudio&&vAudio.pause();++sid;Credits.stop();Door.stop();setMad(false);inset(null);
  $('#credits').style.display='none';$('#banner').classList.remove('on');fw.style.cssText='';fw.className='';flipEl.style.transform='';flins.className='';
  $('#cake').style.display='none';$('#flame').style.display='';$('#gift').style.display='none';$('#exitdoor').style.opacity=0;
  $('#boxView').style.display='none';$('#fade').style.opacity=0;$('#fl').style.opacity=0;dlg.style.display='none';
  $('#room').classList.remove('on');$('#c').style.display='block';world.style.transition='none';zoom(1,'50% 50%');void world.offsetWidth;world.style.transition='';
}
async function run(){reset();await loadSprites();await scene1();await scene2();await scene3();await scene4();await scene5();await scene6()}
Credits.onEnd=backToDoor;window.restartAll=backToDoor;run();
