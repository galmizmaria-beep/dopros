(function(){
'use strict';
const root=document.getElementById('root');
const S=CFG.settings||{}, theme=CFG.theme||{}, sizes=CFG.sizes||{}, assets=CFG.assets||{};
const T=(typeof LANGS!=='undefined'&&LANGS[CFG.lang])||(typeof LANGS!=='undefined'&&LANGS.ru)||{};
const ru=CFG.lang==='ru'||!CFG.lang;
const EXTRA={
ru:{investigation:'СЕКРЕТНОЕ РАССЛЕДОВАНИЕ',dossier:'Досье',clues:'Улики',points:'Баллы',progress:'Прогресс',suspect:'Подозреваемый',hint:'Подсказка',neutral:'ОЖИДАНИЕ',need:'Выберите или введите ответ',multi:'Можно выбрать несколько',order:'Нажмите в правильной последовательности',clear:'Сбросить',approved:'Ответ принят',oralYes:'Верно',oralNo:'Неверно',retry:'Попробуйте ещё раз',close:'Закрыть',choose:'Выберите подозреваемого',finished:'Допрос завершён',accusation:'Финальное обвинение',accuseWho:'Кто оказался виновником?',noEvidence:'Пока нет улик',correctLabel:'Верных ответов',lost:'Время истекло',ready:'Готов к допросу',hintNone:'Подсказка недоступна',evidence:'Улика',round:'Допрос',sound:'Звук',rules:'Раскройте правду. Проверяйте показания и собирайте доказательства.',explanation:'Пояснение',refutation:'Докажите, почему показание неверно',match:'Соотнесите элементы',group:'Распределите по категориям',cloze:'Заполните пропуски',correction:'Исправьте ошибку',correctAnswer:'Правильный ответ',home:'На главный экран',noQuestions:'Добавьте задания в редакторе',simulate:'Игровой эффект • не измеряет реальные эмоции'},
en:{investigation:'CONFIDENTIAL INVESTIGATION',dossier:'Case file',clues:'Evidence',points:'Points',progress:'Progress',suspect:'Suspect',hint:'Hint',neutral:'STANDBY',need:'Select or enter an answer',multi:'Select all that apply',order:'Choose in the correct order',clear:'Clear',approved:'Answer accepted',oralYes:'Correct',oralNo:'Incorrect',retry:'Try again',close:'Close',choose:'Choose a suspect',finished:'Interview complete',accusation:'Final accusation',accuseWho:'Who is responsible?',noEvidence:'No evidence yet',correctLabel:'Correct answers',lost:'Time is up',ready:'Ready for questioning',hintNone:'No hint available',evidence:'Evidence',round:'Interview',sound:'Sound',rules:'Investigate the statements and collect evidence.',explanation:'Explanation',refutation:'Prove why the statement is false',match:'Match the items',group:'Group the items',cloze:'Fill in the blanks',correction:'Correct the error',correctAnswer:'Correct answer',home:'Main screen',noQuestions:'Add questions in the editor',simulate:'Game effect • not a real measurement'},
de:{dossier:'Akte',clues:'Hinweise',points:'Punkte',progress:'Fortschritt',suspect:'Verdächtige Person',hint:'Tipp',neutral:'BEREIT',need:'Wähle oder gib eine Antwort ein',multi:'Mehrere Antworten möglich',order:'Wähle die richtige Reihenfolge',clear:'Zurücksetzen',oralYes:'Richtig',oralNo:'Falsch',retry:'Versuche es erneut',close:'Schließen',choose:'Wähle eine verdächtige Person',finished:'Verhör beendet',accusation:'Schlussfolgerung',accuseWho:'Wer ist verantwortlich?',lost:'Zeit abgelaufen',correctLabel:'Richtige Antworten'},
fr:{dossier:'Dossier',clues:'Indices',points:'Points',progress:'Progression',suspect:'Suspect',hint:'Indice',neutral:'EN ATTENTE',need:'Choisissez ou saisissez une réponse',multi:'Plusieurs réponses possibles',order:'Choisissez dans le bon ordre',clear:'Effacer',oralYes:'Correct',oralNo:'Incorrect',retry:'Réessayez',close:'Fermer',choose:'Choisissez un suspect',finished:'Interrogatoire terminé',accusation:'Accusation finale',accuseWho:'Qui est responsable ?',lost:'Temps écoulé',correctLabel:'Bonnes réponses'},
es:{dossier:'Expediente',clues:'Pistas',points:'Puntos',progress:'Progreso',suspect:'Sospechoso',hint:'Pista',neutral:'EN ESPERA',need:'Selecciona o escribe una respuesta',multi:'Selecciona todas las opciones correctas',order:'Elige en el orden correcto',clear:'Borrar',oralYes:'Correcto',oralNo:'Incorrecto',retry:'Inténtalo de nuevo',close:'Cerrar',choose:'Elige un sospechoso',finished:'Interrogatorio terminado',accusation:'Acusación final',accuseWho:'¿Quién es responsable?',lost:'Se acabó el tiempo',correctLabel:'Respuestas correctas'},
kk:{dossier:'Іс',clues:'Дәлелдер',points:'Ұпайлар',progress:'Барысы',suspect:'Күдікті',hint:'Көмек',neutral:'КҮТУ',need:'Жауапты таңдаңыз немесе енгізіңіз',multi:'Бірнеше жауап мүмкін',order:'Дұрыс ретпен таңдаңыз',clear:'Тазарту',oralYes:'Дұрыс',oralNo:'Қате',retry:'Қайта көріңіз',close:'Жабу',choose:'Күдіктіні таңдаңыз',finished:'Сұрақ алу аяқталды',accusation:'Қорытынды айыптау',accuseWho:'Кім жауапты?',lost:'Уақыт аяқталды',correctLabel:'Дұрыс жауаптар'},
ko:{dossier:'사건 파일',clues:'증거',points:'점수',progress:'진행',suspect:'용의자',hint:'힌트',neutral:'대기',need:'답을 선택하거나 입력하세요',multi:'여러 답을 선택할 수 있습니다',order:'올바른 순서로 선택하세요',clear:'지우기',oralYes:'정답',oralNo:'오답',retry:'다시 시도',close:'닫기',choose:'용의자를 선택하세요',finished:'심문 완료',accusation:'최종 판정',accuseWho:'누가 책임이 있습니까?',lost:'시간 종료',correctLabel:'정답 수'}
};
const X={...EXTRA.en,...(EXTRA[CFG.lang]||EXTRA.ru)};
const tr=(k,f)=>T[k]||X[k]||f||k;
const E=v=>typeof esc==='function'?esc(v):String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const M=v=>typeof renderMath==='function'?renderMath(String(v??'')):E(v);
const n=(v,d,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))&&v!==''?Number(v):d));
const safeURI=v=>typeof v==='string'&&/^(?:data:image\/|https?:\/\/|blob:)/i.test(v)?E(v):'';
const img=(v,alt,cl='')=>safeURI(v)?'<img class="'+cl+'" src="'+safeURI(v)+'" alt="'+E(alt||'')+'">':'';
const color=(v,f)=>/^#[0-9a-f]{6}$/i.test(v||'')?v:f;
const rootVars={
 '--title':color(theme.titleColor,'#c7eaf0'),'--question':color(theme.question,'#ffffff'),
 '--answer':color(theme.answer,'#d7e7ec'),'--button':color(theme.button,'#0c9d9c'),'--button-text':color(theme.buttonText,'#ffffff'),
 '--game-bg':color(theme.gameBg,'#071522'),'--panel':color(theme.panel,'#102837'),
 '--accent':color(theme.accent,'#39dacd'),'--poly-green':color(theme.polyGreen||theme.polyNormal,'#31e6a2'),'--poly-red':color(theme.polyRed||theme.polyStress,'#ff577b'),
 '--poly-needle':color(theme.polyNeedle,'#ffffff'),'--panel-opacity':n(theme.panelOpacity,94,0,100)+'%',
 '--radius':n(sizes.radius,18,0,50)+'px','--title-size':n(sizes.title,54,16,110)+'px',
 '--q-size':n(sizes.question,30,12,90)+'px','--answer-size':n(sizes.answer,17,10,64)+'px'
};for(const [k,v] of Object.entries(rootVars))root.style.setProperty(k,v);
if(typeof FONTS!=='undefined'){const font=FONTS[CFG.font];if(typeof font==='string')root.style.fontFamily=font}
document.body.style.backgroundColor=rootVars['--game-bg'];
root.style.backgroundColor=rootVars['--game-bg'];
const bg=CFG.bg;
if(safeURI(bg))root.style.setProperty('--backdrop','url("'+safeURI(bg)+'")');
const dl={hero:{x:3,y:17,w:36,h:45},poly:{x:3,y:64,w:36,h:28},task:{x:41,y:17,w:56,h:75},title:{x:20,y:19,w:60,h:64},startButton:{x:12,y:64,w:22,h:12}};
function rect(key){let d=dl[key],v=(CFG.layout||{})[key]||{},x=n(v.x,d.x,0,99),y=n(v.y,d.y,0,99);return{x,y,w:n(v.w,d.w,1,100-x),h:n(v.h,d.h,1,100-y)}}
function pos(key){let r=rect(key);return 'style="left:'+r.x+'%;top:'+r.y+'%;width:'+r.w+'%;height:'+r.h+'%" data-layout="'+key+'"'}
const $=s=>root.querySelector(s), $$=s=>Array.from(root.querySelectorAll(s));
function scale(){root.style.setProperty('--scale',Math.min(window.innerWidth/1600,window.innerHeight/900));}scale();window.addEventListener('resize',scale);
let qs=[], i=-1, current=null, phase='idle', selected=[], pairs={}, correctCount=0,lives=0,score=0,hints=0,clues=[], done=new Set(), results={}, pendingGroups=[],currentGroup=null;
let tick=null,delay=null,heartbeat=null,remaining=0,deadline=0,gameRemaining=0,epoch=0,editing=false,previewMode=false,soundOn=S.sound!==false, audio=null;
const timer=Math.max(0,Number(S.timer)||0),isGlobal=S.timerMode==='game',lifeLimit=Math.max(0,Math.floor(Number(S.lives)||0));
function shuffled(items){let out=items.slice();for(let j=out.length-1;j>0;j--){let k=Math.floor(Math.random()*(j+1));[out[j],out[k]]=[out[k],out[j]]}return out}
const suspectList=Array.isArray(CFG.suspects)&&CFG.suspects.length?CFG.suspects:[{id:'legacy',name:(CFG.suspect||{}).name||X.suspect,role:(CFG.suspect||{}).role||'',img:CFG.suspectImg||''}];
function suspectFor(q){return suspectList.find(x=>String(x.id)===String(q&&q.suspectId))||suspectList[0]}
function groupKey(q){return String(suspectFor(q).id)}
function caseMode(){return S.mode==='case'}
function twostep(q){return !q.truth&&S.mode!=='truth'&&(S.mode==='refute'||Array.isArray(q.rebuttals)&&q.rebuttals.length>0)}
function clearDelay(){if(delay!==null){clearTimeout(delay);delay=null}}
function stopClock(){if(tick!==null){clearInterval(tick);tick=null}if(deadline){remaining=Math.max(0,deadline-Date.now());if(isGlobal)gameRemaining=remaining;deadline=0}}
function cancel(){epoch++;clearDelay();stopClock();stopBeat()}
function later(fn,ms){let e=epoch;clearDelay();delay=setTimeout(()=>{delay=null;if(e===epoch)fn()},Math.max(0,ms))}
function setNotice(text,kind=''){let el=$('#notice');if(el){el.innerHTML=text;el.dataset.kind=kind}}
function pulse(type){if(!soundOn||Number(S.volume)===0||(!audio&&navigator.userActivation&&!navigator.userActivation.hasBeenActive)||typeof AudioContext==='undefined'&&typeof webkitAudioContext==='undefined')return;try{
 const AC=window.AudioContext||window.webkitAudioContext;if(!audio)audio=new AC();if(audio.state==='suspended')audio.resume().catch(()=>{});
 let now=audio.currentTime,osc=audio.createOscillator(),gain=audio.createGain();osc.type='sine';osc.frequency.setValueAtTime(type==='good'?510:type==='bad'?150:75,now);osc.frequency.exponentialRampToValueAtTime(type==='good'?800:type==='bad'?90:48,now+.20);gain.gain.setValueAtTime(n(S.volume,65,0,100)/100*.17,now);gain.gain.exponentialRampToValueAtTime(.001,now+.24);osc.connect(gain);gain.connect(audio.destination);osc.start(now);osc.stop(now+.25);
 }catch(e){}}
function stopBeat(){if(heartbeat!==null){clearInterval(heartbeat);heartbeat=null}}
function startBeat(){
 stopBeat();if(!soundOn||Number(S.volume)===0||S.polygraph===false||previewMode)return;
 let beat=()=>{if(!isInteractive()||!soundOn||!audio||audio.state!=='running')return;try{
 const t=audio.currentTime,volume=n(S.volume,65,0,100)/100*.035;
 for(const offset of [0,.16]){const osc=audio.createOscillator(),gain=audio.createGain();let at=t+offset;osc.type='sine';osc.frequency.setValueAtTime(offset?57:68,at);osc.frequency.exponentialRampToValueAtTime(29,at+.13);gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(Math.max(.0001,volume),at+.02);gain.gain.exponentialRampToValueAtTime(.0001,at+.14);osc.connect(gain);gain.connect(audio.destination);osc.start(at);osc.stop(at+.15)}
 }catch(e){}};
 heartbeat=setInterval(beat,900);
}
function unlockAudio(){if(!soundOn||navigator.userActivation&&!navigator.userActivation.isActive&&!audio)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(AC&&!audio)audio=new AC();if(audio&&audio.state==='suspended')audio.resume().catch(()=>{})}catch(e){}}
function dismiss(){const el=$('.modal');if(el)el.remove()}
function button(text,cl='',attrs=''){return '<button type="button" class="mainbtn '+cl+'" '+attrs+'>'+E(text)+'</button>'}
function resetData(){
 cancel();qs=(Array.isArray(CFG.questions)?CFG.questions:[]).slice();if(S.randomize)qs=shuffled(qs);
 i=-1;current=null;selected=[];pairs={};correctCount=0;score=0;lives=lifeLimit;hints=Math.max(0,Math.floor(Number(S.hints)||0));clues=[];done=new Set();results={};phase='idle';currentGroup=null;gameRemaining=timer*1000;remaining=timer*1000;
 pendingGroups=[...new Set(qs.map(groupKey))];
}
function start(){unlockAudio();editing=false;previewMode=false;resetData();if(!qs.length){end(false,X.noQuestions);return}
 if(caseMode()&&pendingGroups.length>1)chooseSuspect();else next();
}
function renderStart(){
 cancel();phase='idle';let titleImage=assets.titleImg||CFG.titleImg||'', cover=assets.titleBg||titleImage, has=!!safeURI(cover);
 if(CFG.titleMode==='cover'&&has){
  let name=CFG.texts?.start||tr('start','Играть'),custom=CFG.titleButtonMode!=='hotspot'&&!!safeURI(assets.startBtnImg);
  root.className='stage start cover full-cover';
  root.innerHTML=img(cover,'','cover-art')+'<div class="cover-start-area" '+pos('startButton')+'><button type="button" id="playBtn" class="cover-play '+(custom?'custom-cover-play':'baked-cover-play')+'" aria-label="'+E(name)+'">'+(custom?img(assets.startBtnImg,''):'')+'</button></div>';
 }else{
  root.className='stage start'+(has?' cover':'');
  root.innerHTML=(has?img(cover,'','cover-art'):'<div class="scope rings"></div><div class="scope rings secondary-ring"></div>')+'<div class="startcard" '+pos('title')+'>'+(assets.titleBg&&safeURI(titleImage)?img(titleImage,'','title-badge'):'')+'<div class="eyebrow"><span class="dot"></span>'+E(X.investigation)+'</div><h1>'+M(CFG.title||'Детектор лжи')+'</h1><p class="sub">'+M(CFG.subtitle||'')+'</p><div class="start-rule">'+E(X.rules)+'</div><button id="playBtn" class="mainbtn start-button '+(safeURI(assets.startBtnImg)?'image-button':'')+'">'+(safeURI(assets.startBtnImg)?img(assets.startBtnImg,CFG.texts?.start||tr('start')):E(CFG.texts?.start||tr('start','Играть'))+' <span>→</span>')+'</button><small>'+E(lifeLimit?'♥ '+lifeLimit+' · ':'')+E(qs.length||CFG.questions?.length||0)+' '+E(ru?'заданий':'tasks')+'</small></div>';
 }
 $('#playBtn').onclick=start;enableDrag();if(!CFG.titlePage&&!previewMode)start();
}
function header(){
 let hearts=lifeLimit?(lives<=10?'❤'.repeat(Math.max(0,lives)):('❤ '+lives)):'∞';
 return '<header class="top"><div class="top-brand"><div class="brand-icon">◈</div><div><div class="title">'+M(CFG.title)+'</div><div class="sub">'+M(CFG.subtitle||'')+'</div></div></div><div class="hud"><span class="badge lives"><small>'+E(tr('lives'))+'</small><b id="livesText">'+E(hearts)+'</b></span><span class="badge"><small>'+E(X.points)+'</small><b id="pointsText">'+score+'</b></span>'+(timer?'<span class="badge"><small>'+E(tr('time'))+'</small><b id="timerText">'+Math.ceil(remaining/1000)+'s</b></span>':'')+'<button class="hud-btn" id="dossierBtn" title="'+E(X.dossier)+'">▤ '+E(X.clues)+' <b id="clueCount">'+clues.length+'</b></button><button class="hud-btn sound" id="soundBtn" aria-label="'+E(X.sound)+'">'+(soundOn?'♪':'♩')+'</button></div><div class="progressbar"><span style="width:'+Math.min(100,done.size/Math.max(1,qs.length)*100)+'%"></span></div></header>'
}
function bindHeader(){if($('#dossierBtn'))$('#dossierBtn').onclick=showDossier;if($('#soundBtn'))$('#soundBtn').onclick=()=>{soundOn=!soundOn;$('#soundBtn').textContent=soundOn?'♪':'♩';if(soundOn){unlockAudio();if(isInteractive())startBeat()}else stopBeat()}}
function updateHUD(){if($('#pointsText'))$('#pointsText').textContent=score;if($('#livesText'))$('#livesText').textContent=lifeLimit?(lives<=10?'❤'.repeat(Math.max(0,lives)):'❤ '+lives):'∞';if($('#clueCount'))$('#clueCount').textContent=clues.length;let bar=$('.progressbar span');if(bar)bar.style.width=done.size/Math.max(1,qs.length)*100+'%'}
function silhouette(s){
 const name=String(s?.name||'');return '<svg class="avatar" viewBox="0 0 300 290" aria-hidden="true"><defs><linearGradient id="a" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#487787"/><stop offset="1" stop-color="#163747"/></linearGradient></defs><path d="M56 272v-42q9-53 77-67h34q68 14 77 67v42z" fill="url(#a)" stroke="#567e8c" stroke-width="2"/><rect x="122" y="146" width="56" height="48" rx="18" fill="#b68e78"/><ellipse cx="150" cy="106" rx="53" ry="64" fill="#deb39c"/><path d="M96 103q-13-52 28-68 23-19 55 0 40 14 25 61l-19-24q-50 13-65-5z" fill="#263949"/><path d="M110 109q14-8 26 0m28 0q13-8 27 0" fill="none" stroke="#39404a" stroke-width="5" stroke-linecap="round"/><circle cx="124" cy="117" r="4" fill="#293340"/><circle cx="176" cy="117" r="4" fill="#293340"/><path d="M134 144q15 9 31-1" stroke="#755349" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M116 174l34 26 33-27 21 29-24 70h-60l-24-70z" fill="#243f50" stroke="#527c8b"/><path d="M150 200l-8 17 8 47 8-47z" fill="#57aea8"/></svg>'
}
function hero(s){let src=s?.img||CFG.suspectImg;return '<section class="suspect panel" '+pos('hero')+'><div class="panel-tag"><span class="record-dot"></span> CAM  01 <span>● REC</span></div><div class="hero-portrait" id="portrait">'+(safeURI(src)?img(src,s?.name,'hero-image'):silhouette(s))+'</div><div class="hero-ident"><span>'+E(X.suspect)+'</span><strong id="suspectName">'+E(s?.name||X.suspect)+'</strong><span class="role">'+E(s?.role||'')+'</span></div>'+(s?.reply?'<div class="reply">'+M(s.reply)+'</div>':'')+'</section>'}
function renderPoly(){if(S.polygraph===false)return'';return '<section class="poly panel" '+pos('poly')+'>'+img(assets.polyImg,'','poly-art')+'<div class="polyhead"><span><span class="record-dot"></span> '+E(tr('polyHead'))+'</span><span id="zoneText">'+E(X.neutral)+'</span></div><div class="zone"><span class="needle"></span></div><div class="lights"><span class="light green"></span><span class="light red"></span><span class="poly-caption">'+E(X.simulate)+'</span></div><div class="chart"><svg viewBox="0 0 1000 100" preserveAspectRatio="none" class="wave moving"><path id="wave" d="M0 50 L1000 50" fill="none" stroke-width="2.8" vector-effect="non-scaling-stroke"/></svg><i class="scanline"></i></div></section>'}
function poly(kind){
 let el=$('.poly');if(!el)return;let status=kind==='stress'?'stress':kind==='normal'?'normal':'neutral';el.dataset.status=status;
 let needle=$('.needle'), red=$('.light.red'), green=$('.light.green'), z=$('#zoneText'), w=$('#wave');
 if(needle)needle.style.left=(status==='stress'?89:status==='normal'?25:50)+'%';
 red?.classList.toggle('on',status==='stress');green?.classList.toggle('on',status==='normal');if(z)z.textContent=status==='stress'?tr('zoneStress'):status==='normal'?tr('zoneNormal'):X.neutral;
 if(w){let d='M0 50';for(let x=0;x<=1000;x+=5){let v=status==='stress'?Math.sin(x*.37)*19+Math.sin(x*.11)*14:(status==='normal'?Math.sin(x*.11)*8+Math.sin(x*.031)*2:Math.sin(x*.045)*3);d+=' L'+x+' '+(50+v)}w.setAttribute('d',d)}
}
function animate(kind){let s=suspectFor(current),por=$('#portrait');if(!por)return;let src=kind==='correct'?(s.correctImg||CFG.correctImg):kind==='wrong'?(s.wrongImg||CFG.wrongImg):kind==='rebuttal'?(s.rebuttalImg||CFG.rebuttalImg||s.wrongImg||CFG.wrongImg||s.img||CFG.suspectImg):s.img||CFG.suspectImg;if(safeURI(src))por.innerHTML=img(src,s.name,'hero-image');let motion=CFG.anim?.[kind]||'none';if(!/^[a-z-]+$/.test(motion))motion='none';por.className='hero-portrait motion-'+motion;void por.offsetWidth}
function showDossier(){
 dismiss();let content=clues.length?clues.map((c,j)=>'<article class="evidence-card">'+(safeURI(c.img)?img(c.img,c.name):'<span class="evidence-icon">▤</span>')+'<b>'+M(c.name||X.evidence+' '+(j+1))+'</b><small>'+E(c.suspect||'')+'</small></article>').join(''):'<p class="empty-note">'+E(X.noEvidence)+'</p>';
 let per=caseMode()?'<div class="mini-stats">'+suspectList.map(s=>'<span>'+E(s.name||X.suspect)+': '+(results[String(s.id)]||0)+'</span>').join('')+'</div>':'';
 root.insertAdjacentHTML('beforeend','<div class="modal"><section class="dialog"><div class="modal-head"><h2>▤ '+E(X.dossier)+'</h2>'+button('×','small','id="closeDossier"')+'</div>'+per+'<div class="evidence-grid">'+content+'</div></section></div>');$('#closeDossier').onclick=dismiss;$('.modal').onclick=e=>{if(e.target===$('.modal'))dismiss()};
}
function renderQuestion(q){
 current=q;selected=[];pairs={};phase='answer';root.className='stage playing';let s=suspectFor(q);let nr=Math.min(qs.length,done.size+1);
 root.innerHTML=header()+hero(s)+renderPoly()+'<section class="task panel" '+pos('task')+'><div class="task-head"><span class="label">'+E(q.type==='lie'?tr('statement'):tr('question'))+' · '+nr+' / '+qs.length+'</span><span class="case-tag">#'+String(nr).padStart(2,'0')+'</span></div><div class="task-body"><div class="question">'+M(q.text)+'</div>'+(safeURI(q.img||q.image)?img(q.img||q.image,'','question-image'):'')+'<div id="answerArea"></div></div><div class="task-foot"><div class="actions" id="actions"></div><div class="notice" id="notice"></div>'+(timer?'<div class="timerbar"><div id="timerfill" class="timerfill"></div></div>':'')+'</div></section>';
 bindHeader();poly(S.showHint===true&&q.type==='lie'?(q.truth?'normal':'stress'):'neutral');animate('idle');setup(q);enableDrag();
}
function checkButton(){return button(tr('check','Проверить'),'','id="checkBtn"')}
function attachCheck(fn){const b=$('#checkBtn');if(b)b.onclick=fn}
function hintButton(){
 if(!hints||!$('#actions')||previewMode)return;
 $('#actions').insertAdjacentHTML('beforeend',button(X.hint+' · '+hints,'secondary','id="hintBtn"'));
 $('#hintBtn').onclick=()=>{
 if(!['answer','rebuttal'].includes(phase)||hints<=0)return;const q=current;let content=q.hint||q.explanation;
 if(!content&&q.type==='lie'){poly(q.truth?'normal':'stress');content=q.truth?tr('truth'):tr('false')}
 if(!content&&['single','multi','order'].includes(q.type)&&Array.isArray(q.correct))content=q.correct.map(j=>q.options[j]).filter(Boolean).join(' · ');
 if(!content){setNotice(E(X.hintNone),'hint');return}
 hints--;if(hints)$('#hintBtn').textContent=X.hint+' · '+hints;else $('#hintBtn').remove();setNotice(M(content),'hint');
 };
}
function isInteractive(){return phase==='answer'||phase==='rebuttal'}
function choiceHTML(items){return '<div class="options">'+items.map((v,j)=>'<button class="option" type="button" data-j="'+j+'"><span class="ord-num"></span><span class="option-value">'+M(v)+'</span></button>').join('')+'</div>'}
function bindChoice(q,order=false){
 $$('.option').forEach((el,j)=>{el.onclick=()=>{
 if(phase!=='answer')return;
 if(order){const k=selected.indexOf(j);if(k>=0)selected.splice(k,1);else selected.push(j)}
 else if(q.type==='single')selected=[j];else if(selected.includes(j))selected=selected.filter(v=>v!==j);else selected.push(j);
 $$('.option').forEach((b,k)=>{b.classList.toggle('selected',selected.includes(k));b.setAttribute('aria-pressed',selected.includes(k));let o=b.querySelector('.ord-num');if(o)o.textContent=order&&selected.includes(k)?String(selected.indexOf(k)+1):''});
 };});
}
function answersList(a){return Array.isArray(a)?a:String(a??'').split('|').map(v=>v.trim()).filter(Boolean)}
function matches(input,expected,q){return typeof answerMatches==='function'?answerMatches(input,answersList(expected),q):answersList(expected).some(v=>String(v).trim().toLowerCase()===String(input).trim().toLowerCase())}
function textInput(id){return '<input class="text-answer" id="'+id+'" autocomplete="off" placeholder="'+E(tr('answer'))+'">'}
function setup(q){const a=$('#answerArea'),ac=$('#actions');if(!a||!ac)return;
 if(q.type==='lie'){
  a.innerHTML='<div class="verdict-illustration"><span>?</span><p>'+E(ru?'Проверьте достоверность показания.':'Verify the statement.')+'</p></div>';
  ac.innerHTML=button(tr('truth'),'truth-btn','id="truthBtn"')+button(tr('lie'),'liebtn','id="lieBtn"');
  $('#truthBtn').onclick=()=>judge(true);$('#lieBtn').onclick=()=>judge(false);
 }else if(q.type==='oral'){
  a.innerHTML='<div class="oral-prompt">◉ <span>'+E(tr('oral'))+'</span></div>';
  ac.innerHTML=button(X.oralYes,'truth-btn','id="oralYes"')+button(X.oralNo,'liebtn','id="oralNo"');
  $('#oralYes').onclick=()=>finish(true);$('#oralNo').onclick=()=>finish(false);
 }else if(q.type==='text'||q.type==='correction'){
  a.innerHTML=(q.type==='correction'?'<p class="type-hint">'+E(X.correction)+'</p>':'')+textInput('textAnswer');ac.innerHTML=checkButton();
  const fn=()=>{let v=$('#textAnswer').value;if(!v.trim()){setNotice(E(X.need),'hint');return}finish(matches(v,q.correct,q))};
  attachCheck(fn);$('#textAnswer').onkeydown=e=>{if(e.key==='Enter'&&phase==='answer')fn()};
 }else if(q.type==='match'||q.type==='group'){
  let data=Array.isArray(q.pairs)?q.pairs:[];let rights=[...new Set(data.map(p=>String(p.right??'')))];rights=shuffled(rights);
  a.innerHTML='<p class="type-hint">'+E(q.type==='match'?X.match:X.group)+'</p><div class="pair-grid">'+data.map((p,j)=>'<div class="pair-row"><b>'+M(p.left)+'</b><div class="pair-options">'+rights.map((v,k)=>'<button class="pair-choice" data-row="'+j+'" data-choice="'+k+'">'+M(v)+'</button>').join('')+'</div></div>').join('')+'</div>';
  $$('.pair-choice').forEach(e=>e.onclick=()=>{if(phase!=='answer')return;let row=Number(e.dataset.row),v=Number(e.dataset.choice);pairs[row]=v;$$('.pair-choice').filter(b=>Number(b.dataset.row)===row).forEach(b=>b.classList.toggle('selected',Number(b.dataset.choice)===v));});
  ac.innerHTML=checkButton();attachCheck(()=>{if(!data.length||Object.keys(pairs).length!==data.length){setNotice(E(X.need),'hint');return}finish(data.every((p,j)=>rights[pairs[j]]===String(p.right??'')))});
 }else if(q.type==='cloze'){
  let blanks=Array.isArray(q.blanks)?q.blanks:[];
  a.innerHTML='<p class="type-hint">'+E(X.cloze)+'</p><div class="cloze-grid">'+blanks.map((v,j)=>'<label class="cloze-row"><span>'+M(v.prompt||String(j+1))+'</span>'+textInput('blank'+j)+'</label>').join('')+'</div>';ac.innerHTML=checkButton();
  attachCheck(()=>{let vals=blanks.map((_,j)=>$('#blank'+j).value.trim());if(!vals.length||vals.some(v=>!v)){setNotice(E(X.need),'hint');return}finish(blanks.every((v,j)=>matches(vals[j],v.answers,q)))});
 }else{
  let options=Array.isArray(q.options)?q.options:[];let ordered=q.type==='order';
  a.innerHTML=(ordered?'<p class="type-hint">'+E(X.order)+'</p>':q.type==='multi'?'<p class="type-hint">'+E(X.multi)+'</p>':'')+choiceHTML(options);
  bindChoice(q,ordered);ac.innerHTML=checkButton()+(ordered?button(X.clear,'secondary','id="clearOrder"'):'');
  if($('#clearOrder'))$('#clearOrder').onclick=()=>{if(phase!=='answer')return;selected=[];$$('.option').forEach(b=>{b.classList.remove('selected');b.querySelector('.ord-num').textContent=''})};
  attachCheck(()=>{const key=Array.isArray(q.correct)?q.correct.map(Number):[];if(!selected.length||!key.length){setNotice(E(X.need),'hint');return}
   if(ordered&&selected.length!==options.length){setNotice(E(X.need),'hint');return}
   let cmp=key=>key.slice().sort((a,b)=>a-b);let yes=ordered?JSON.stringify(selected)===JSON.stringify(key):JSON.stringify(cmp(selected))===JSON.stringify(cmp(key));
   if(yes&&!ordered)$$('.option').forEach((b,j)=>b.classList.toggle('correct',key.includes(j)));
   finish(yes);
  })
 }
 hintButton();
}
function judge(v){if(phase!=='answer')return;let q=current;if(v!==Boolean(q.truth)){finish(false);return}
 if(!twostep(q)){finish(true);return}
 poly('stress');phase='rebuttal';animate('rebuttal');
 let arr=Array.isArray(q.rebuttals)?q.rebuttals:[];
 if(arr.length&&Number.isInteger(Number(q.correctRebuttal))&&Number(q.correctRebuttal)>=0&&Number(q.correctRebuttal)<arr.length){
  $('#answerArea').innerHTML='<p class="type-hint">'+E(tr('rebuttal',X.refutation))+'</p>'+choiceHTML(arr);
  $('#actions').innerHTML='';$$('.option').forEach((b,j)=>{b.onclick=()=>{if(phase!=='rebuttal')return;selected=[j];finish(j===Number(q.correctRebuttal))}})
 }else if(S.mode==='refute'){
  $('#answerArea').innerHTML='<div class="oral-prompt">'+E(X.refutation)+'<p>'+E(tr('oral'))+'</p></div>';
  $('#actions').innerHTML=button(X.oralYes,'truth-btn','id="oralYes"')+button(X.oralNo,'liebtn','id="oralNo"');
  $('#oralYes').onclick=()=>finish(true);$('#oralNo').onclick=()=>finish(false);
 }else{finish(true);return}
 setNotice(E(X.refutation),'hint');hintButton();
}
function showExplanation(q,ok,timedOut){let m=E(timedOut?X.lost:ok?tr('correct'):tr('wrong'));if(q.explanation)m+=' <span class="feedback-exp">'+M(q.explanation)+'</span>';if(!ok&&S.retry&&(!lifeLimit||lives>0)&&!timedOut)m+=' · '+E(X.retry);setNotice(m,ok?'good':'bad')}
function finish(ok,timedOut=false){
 if(!isInteractive()||previewMode||!current)return;phase='feedback';stopClock();stopBeat();let q=current;let qi=qs.indexOf(q);$$('#actions button,#answerArea button,#answerArea input,#answerArea select').forEach(el=>el.disabled=true);
 if(ok){
  if(!done.has(qi)){correctCount++;score+=Math.max(0,Number(S.points??10)||0);done.add(qi);results[groupKey(q)]=(results[groupKey(q)]||0)+1;
   if(caseMode()||q.clue?.name||q.clue?.img){clues.push({name:q.clue?.name||X.evidence+' '+(clues.length+1),img:q.clue?.img||'',suspect:suspectFor(q)?.name})}}
  poly('normal');animate('correct');pulse('good');
 }else{
  if(lifeLimit)lives=Math.max(0,lives-1);
  poly('stress');animate('wrong');pulse('bad');
  $$('.option').forEach((b,j)=>{if(selected.includes(j))b.classList.add('wrong')});
  if(!S.retry||timedOut)done.add(qi);
 }
 showExplanation(q,ok,timedOut);updateHUD();let outOfTime=timedOut&&isGlobal;let terminal=outOfTime||(lifeLimit&&lives<=0);
 const wait=n(S.interval,1.5,0,60)*1000;
 later(()=>{if(terminal){end(false);return}
   if(!ok&&S.retry&&!timedOut){remaining=isGlobal?gameRemaining:timer*1000;renderQuestion(q);startClock();return}
   next()
 },wait);
}
function tickClock(){if(!isInteractive())return;remaining=Math.max(0,deadline-Date.now());if(isGlobal)gameRemaining=remaining;let timeEl=$('#timerText');if(timeEl)timeEl.textContent=Math.ceil(remaining/1000)+'s';let fill=$('#timerfill');if(fill)fill.style.width=(timer?Math.max(0,Math.min(100,remaining/(timer*1000)*100)):100)+'%';if(remaining<=0){clearInterval(tick);tick=null;deadline=0;finish(false,true)}}
function startClock(){if(!previewMode&&isInteractive())startBeat();if(!timer||previewMode||!isInteractive())return;stopClock();remaining=isGlobal?gameRemaining:timer*1000;deadline=Date.now()+remaining;tick=setInterval(tickClock,100);tickClock()}
function next(){
 cancel();previewMode=false;
 if(caseMode()&&currentGroup!==null){
   let j=qs.findIndex((q,k)=>!done.has(k)&&groupKey(q)===currentGroup);
   if(j<0){pendingGroups=pendingGroups.filter(x=>x!==currentGroup);currentGroup=null;if(pendingGroups.length){chooseSuspect();return}}else{i=j;remaining=isGlobal?gameRemaining:timer*1000;renderQuestion(qs[i]);startClock();return}
 }
 let idx=qs.findIndex((q,j)=>!done.has(j));if(idx<0){let passed=qs.length>0&&correctCount/qs.length*100>=n(S.passPercent,51,0,100);
  if(passed&&caseMode()&&String(S.culpritId??'')!==''&&suspectList.some(s=>String(s.id)===String(S.culpritId)))accusation();else end(passed);
  return
 }
 i=idx;remaining=isGlobal?gameRemaining:timer*1000;renderQuestion(qs[i]);startClock();
}
function chooseSuspect(){
 cancel();phase='choose';root.className='stage choose';root.innerHTML=header()+'<section class="selection panel"><div class="eyebrow">'+E(X.round)+'</div><h2>'+E(X.choose)+'</h2><div class="suspect-grid">'+suspectList.filter(s=>pendingGroups.includes(String(s.id))).map(s=>'<button class="suspect-card" data-suspect="'+E(String(s.id))+'">'+(safeURI(s.img)?img(s.img,s.name):silhouette(s))+'<strong>'+E(s.name||X.suspect)+'</strong><span>'+E(s.role||'')+'</span></button>').join('')+'</div></section>';bindHeader();
 $$('.suspect-card').forEach(b=>b.onclick=()=>{if(phase!=='choose')return;currentGroup=b.dataset.suspect;next()});
}
function accusation(){
 cancel();phase='accusation';root.className='stage choose';root.innerHTML=header()+'<section class="selection panel"><div class="eyebrow">'+E(X.accusation)+'</div><h2>'+E(S.finalQuestion||X.accuseWho)+'</h2><div class="suspect-grid">'+suspectList.map(s=>'<button class="suspect-card" data-suspect="'+E(String(s.id))+'">'+(safeURI(s.img)?img(s.img,s.name):silhouette(s))+'<strong>'+E(s.name||X.suspect)+'</strong><span>'+E(s.role||'')+'</span></button>').join('')+'</div></section>';bindHeader();$$('.suspect-card').forEach(b=>b.onclick=()=>{if(phase!=='accusation')return;end(b.dataset.suspect===String(S.culpritId))});
}
function end(win,extra=''){
 cancel();phase='end';root.className='stage ending '+(win?'victory':'defeat');let f=(win?CFG.winScreen:CFG.loseScreen)||{};
 root.innerHTML=(safeURI(f.bg)?img(f.bg,'','cover-art'):'<div class="result-bg"></div>')+'<section class="end panel '+(safeURI(f.img)?'has-image':'')+'">'+(safeURI(f.img)?'<div class="result-image">'+img(f.img,'')+'</div>':'<div class="result-symbol">'+(win?'✓':'×')+'</div>')+'<div class="result-content"><span class="eyebrow">'+E(win?tr('win'):tr('over'))+'</span><h2>'+M(f.title|| (win?tr('win'):tr('over')))+'</h2><p>'+M(extra||f.text||'')+'</p><div class="result-stats"><div><b>'+correctCount+' / '+qs.length+'</b><small>'+E(X.correctLabel)+'</small></div><div><b>'+score+'</b><small>'+E(X.points)+'</small></div><div><b>'+clues.length+'</b><small>'+E(X.clues)+'</small></div></div><div class="result-actions">'+button(CFG.texts?.replay||tr('restart'),'','id="replayBtn"')+button(X.home,'secondary','id="homeBtn"')+'</div></div></section>';
 $('#replayBtn').onclick=start;$('#homeBtn').onclick=()=>{resetData();editing=false;previewMode=false;renderStart()};
}
function enableDrag(){
 if(!editing)return;
 root.classList.add('editing');
 $$('[data-layout]').forEach(el=>{let key=el.dataset.layout;
  let handle=el.querySelector('.drag-handle');if(handle)handle.remove();handle=document.createElement('span');handle.className='drag-handle';handle.textContent='✥';el.appendChild(handle);
  handle.onpointerdown=e=>{
   e.preventDefault();e.stopPropagation();let startX=e.clientX,startY=e.clientY,r=rect(key),rs=root.getBoundingClientRect();handle.setPointerCapture(e.pointerId);
   let move=ev=>{let x=n(r.x+(ev.clientX-startX)/rs.width*100,r.x,0,100-r.w),y=n(r.y+(ev.clientY-startY)/rs.height*100,r.y,0,100-r.h);el.style.left=x+'%';el.style.top=y+'%';el.dataset.x=x;el.dataset.y=y};
   handle.onpointermove=move;handle.onpointerup=ev=>{handle.onpointermove=null;handle.onpointerup=null;let x=Number(el.dataset.x||r.x),y=Number(el.dataset.y||r.y);CFG.layout=CFG.layout||{};CFG.layout[key]={...r,x,y};parent.postMessage({cmd:'layout',key,x,y,layout:{...r,x,y}},'*')};
  };
 });
}
function preview(screen,edit){
 resetData();editing=!!edit;previewMode=true;
 if(screen==='win'||screen==='lose'||screen==='victory'||screen==='defeat'){end(screen==='win'||screen==='victory');return}
 if(screen==='title'||screen==='start'){renderStart();return}
 let q=qs[0]||{type:'single',text:X.noQuestions,options:[],correct:[]};i=0;renderQuestion(q);phase='preview';
}
window.addEventListener('message',e=>{
 if(e.source!==window.parent||!e.data||typeof e.data!=='object')return;
 if(e.data.cmd==='start')start();
 if(e.data.cmd==='reset'){resetData();previewMode=false;editing=false;renderStart()}
 if(e.data.cmd==='preview')preview(e.data.screen,e.data.editing);
 if(e.data.cmd==='editLayout'){editing=!!e.data.enabled;if(editing)enableDrag();else{root.classList.remove('editing');$$('.drag-handle').forEach(el=>el.remove())}}
});
resetData();renderStart();
})();
