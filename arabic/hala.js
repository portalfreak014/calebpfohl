import {parseGlossary,selectWords} from './chaos-vocabulary.js';
import {ANSWER_HOLD_MS,QUESTION_TIME_MS} from './chaos-config.js';
const SLO_CHANCE=.25,SLO_TIME_FACTOR=1.6,SLO_RATE=.75;
const SONGS=['Gravity','Slow Dancing in a Burning Room','Daughters','Neon','Waiting on the World to Change','Your Body Is a Wonderland','Belief','Vultures','Why Georgia','Heartbreak Warfare','Half of My Heart','Last Train Home'];
const $=id=>document.getElementById(id),panels=['setup','count','game','results'];
const motion=matchMedia('(prefers-reduced-motion: reduce)');$('reduced').checked=motion.matches;
function isReduced(){return $('reduced').checked||motion.matches;}
function effects(){clearReaction();document.body.classList.toggle('reduced',isReduced());if(isReduced())setSlow(false);}
const shuffle=values=>{const a=[...values];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
let state='setup',unit=null,deck=[],pool=[],index=0,streak=0,best=0,score=0,correct=0,missed=[],answered=false,countdown=null,advanceTimer=null,questionTimer=null,frame=null,deadline=0,duration=QUESTION_TIME_MS,reactionTimer=null;
const cache=new Map(),player=new Audio(new URL('./assets/newlight.mp3',import.meta.url).href);player.loop=true;player.preload='none';player.volume=.25;
function setSlow(on){document.body.classList.toggle('slo',on);$('slo').hidden=!on;player.playbackRate=on?SLO_RATE:1;}
function clearReaction(){clearTimeout(reactionTimer);reactionTimer=null;const r=$('reactions');if(r)r.replaceChildren();}
$('reduced').onchange=effects;motion.addEventListener('change',effects);effects();
let musicAttempt=0;
function music(){const attempt=++musicAttempt;try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch{}player.play().then(()=>{if(attempt===musicAttempt){$('audio-status').textContent='';$('audio-retry').hidden=true;}}).catch(()=>{if(attempt!==musicAttempt)return;$('audio-status').textContent='Tap Play music to retry the soundtrack.';$('audio-retry').hidden=false;});}
$('audio-retry').onclick=music;
$('mute').onclick=()=>{player.muted=!player.muted;$('mute').textContent=player.muted?'Unmute music':'Mute music';$('mute').setAttribute('aria-pressed',String(player.muted));};
$('volume').oninput=()=>{const value=Number($('volume').value);player.volume=value;$('volume').style.setProperty('--fill',`${value*100}%`);$('volume-value').textContent=`${Math.round(value*100)}%`;};
function clearQuestion(){clearTimeout(questionTimer);questionTimer=null;cancelAnimationFrame(frame);frame=null;}
function clearAdvance(){clearTimeout(advanceTimer);advanceTimer=null;}
function clearEffects(){clearReaction();}
function show(next){state=next;for(const id of panels)$(id).hidden=id!==next;}
function peak(){clearReaction();const node=document.createElement('div');node.className='reaction';node.textContent='peak';$('reactions').append(node);reactionTimer=setTimeout(clearReaction,document.body.classList.contains('slo')?4000:1600);}
function chooseUnits(){clearQuestion();clearAdvance();clearInterval(countdown);clearEffects();setSlow(false);show('setup');$('units').hidden=false;$('chapter-panel').hidden=true;$('setup-title').textContent='Choose a unit';$('load').textContent='';$('setup-title').focus();}
function chooseUnit(id){unit=id;$('units').hidden=true;$('chapter-panel').hidden=false;$('setup-title').textContent=`Unit ${id.replace('unit','')}`;$('chapters').replaceChildren();
  for(const chapter of window.UnitsManifest.getAvailableChapters(id)){const button=document.createElement('button');button.type='button';button.textContent=chapter.number;button.setAttribute('aria-label',chapter.title);button.onclick=()=>start(chapter.id);$('chapters').append(button);}
  const all=document.createElement('button');all.textContent='All';all.setAttribute('aria-label','All chapters in this unit');all.onclick=()=>start('all');$('chapters').append(all);$('setup-title').focus();}
window.UnitsManifest.listUnits().forEach((id,i)=>{const n=id.replace('unit','');const song=SONGS[i%SONGS.length];const button=document.createElement('button');button.type='button';button.setAttribute('aria-label',`Unit ${n}: ${song}`);const num=document.createElement('span');num.textContent=n;const small=document.createElement('small');small.textContent=song;button.append(num,small);button.onclick=()=>chooseUnit(id);$('units').append(button);});
$('back').onclick=chooseUnits;
async function vocabulary(selectedUnit,chapter){let parsed=cache.get(selectedUnit);if(!parsed){const response=await fetch(`data/glossary/${selectedUnit}-glossary.md`);if(!response.ok)throw new Error('Could not load this glossary');parsed=parseGlossary(await response.text());cache.set(selectedUnit,parsed);}return selectWords(parsed,chapter,window.UnitsManifest.getAvailableChapters(selectedUnit).map(c=>c.id));}
async function start(chapter){if(state==='loading')return;state='loading';const selectedUnit=unit;for(const button of $('setup').querySelectorAll('button'))button.disabled=true;$('load').textContent='Loading…';music();try{const words=await vocabulary(selectedUnit,chapter);if(words.length<2)throw new Error('This selection needs at least two words');pool=words;$('load').textContent='';reset(words);}catch(error){show('setup');$('load').textContent=error.message+'. Please retry.';}finally{for(const button of $('setup').querySelectorAll('button'))button.disabled=false;}}
function reset(items){clearQuestion();clearAdvance();clearEffects();clearInterval(countdown);setSlow(false);deck=shuffle(items).slice(0,20);index=0;streak=0;best=0;score=0;correct=0;missed=[];answered=false;show('count');let n=3;$('count-text').textContent=n;$('count-text').focus();countdown=setInterval(()=>{n--;if(n>0)$('count-text').textContent=n;else{clearInterval(countdown);countdown=null;question();}},1000);}
function scoreText(){ $('score').textContent=`${index+1}/${deck.length} · ${score} points · ${streak} streak · Best ${best}`; }
function clock(){frame=null;if(state!=='game'||answered)return;const remaining=Math.max(0,deadline-performance.now());$('clock').textContent=(remaining/1000).toFixed(3);$('clock').classList.toggle('urgent',remaining<=3000);if(remaining<=0){settle(null,false,true);return;}frame=requestAnimationFrame(clock);}
function expire(){if(state!=='game'||answered)return;const remaining=deadline-performance.now();if(remaining>0){questionTimer=setTimeout(expire,remaining);return;}settle(null,false,true);}
function question(){clearQuestion();clearAdvance();show('game');answered=false;$('feedback').textContent='';const slow=!isReduced()&&Math.random()<SLO_CHANCE;setSlow(slow);duration=slow?QUESTION_TIME_MS*SLO_TIME_FACTOR:QUESTION_TIME_MS;const q=deck[index];scoreText();$('prompt').textContent=q.arabic;$('prompt').lang='ar';$('prompt').dir='auto';
  const others=[...new Set(pool.filter(word=>word.arabic!==q.arabic&&word.english!==q.english).map(word=>word.english))];$('answers').replaceChildren();
  for(const text of shuffle([q.english,...shuffle(others).slice(0,3)])){const button=document.createElement('button');button.textContent=text;button.dir='auto';button.dataset.correct=String(text===q.english);button.onclick=()=>{if(state!=='game'||answered)return;if(performance.now()>=deadline)settle(null,false,true);else settle(button,text===q.english,false);};$('answers').append(button);}
  $('clock').textContent=(duration/1000).toFixed(3);$('clock').classList.remove('urgent');$('prompt').focus();deadline=performance.now()+duration;questionTimer=setTimeout(expire,duration);frame=requestAnimationFrame(clock);}
function advance(){clearAdvance();if(state!=='game'||!answered)return;index++;if(index<deck.length)question();else finish();}
function scheduleAdvance(){clearAdvance();advanceTimer=setTimeout(advance,ANSWER_HOLD_MS);}
function settle(button,yes,timedOut){if(answered||state!=='game')return;answered=true;clearQuestion();const q=deck[index];if(timedOut)$('clock').textContent='0.000';else $('clock').textContent=(Math.max(0,deadline-performance.now())/1000).toFixed(3);$('clock').classList.remove('urgent');
  if(yes){streak++;correct++;best=Math.max(best,streak);score+=100+Math.min(streak-1,5)*20;peak();}else{clearEffects();streak=0;missed.push(q);if(button)button.classList.add('wrong');}
  for(const item of $('answers').children){item.disabled=true;if(item.dataset.correct==='true')item.classList.add('correct');}
  $('feedback').textContent=yes?`Peak! ${streak} in a row.`:`${timedOut?'Time is up. ':''}Correct answer: ${q.english}`;scoreText();$('feedback').focus();scheduleAdvance();}
function finish(){clearQuestion();clearAdvance();clearEffects();setSlow(false);show('results');$('summary').textContent=`${correct}/${deck.length} correct (${Math.round(correct/deck.length*100)}%) · ${score} points · Best streak ${best}`;$('misses').replaceChildren();for(const q of missed){const li=document.createElement('li');li.textContent=`${q.arabic} — ${q.english}`;li.dir='auto';$('misses').append(li);}$('retry').hidden=!missed.length;$('results-title').focus();}
$('retry').onclick=()=>{music();reset([...missed]);};$('again').onclick=chooseUnits;
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&state==='game'&&!answered){cancelAnimationFrame(frame);clock();}});
window.addEventListener('pagehide',()=>{clearQuestion();clearAdvance();clearInterval(countdown);clearEffects();musicAttempt++;player.pause();});
window.addEventListener('pageshow',event=>{if(!event.persisted)return;if(state==='game'){if(answered)scheduleAdvance();else clock();}else if(state==='count'){question();}music();});
