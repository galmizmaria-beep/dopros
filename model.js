const LANGS = {
  ru: { name: "Русский", start: "ИГРАТЬ", lie: "ЛОЖЬ!", accuse: "ОПРОВЕРГНУТЬ", next: "ДАЛЬШЕ", check: "ПРОВЕРИТЬ", time: "ВРЕМЯ", lives: "ЖИЗНИ", truth: "ПРАВДА", false: "ЛОЖЬ", correct: "Верно!", wrong: "Неверно!", over: "Игра окончена", win: "Победа!", rebuttal: "Выберите опровержение:", restart: "Переиграть", statement: "Утверждение", question: "Вопрос", answer: "Ответ", oral: "Произнесите ответ вслух", submit: "Ответить", polyHead: "ПОЛИГРАФ", zoneNormal: "НОРМА", zoneStress: "СТРЕСС", orderHint: "Нажимайте по порядку" },
  en: { name: "English", start: "PLAY", lie: "LIE!", accuse: "REFUTE", next: "NEXT", check: "CHECK", time: "TIME", lives: "LIVES", truth: "TRUE", false: "FALSE", correct: "Correct!", wrong: "Wrong!", over: "Game Over", win: "You Win!", rebuttal: "Choose refutation:", restart: "Replay", statement: "Statement", question: "Question", answer: "Answer", oral: "Speak aloud", submit: "Submit", polyHead: "POLYGRAPH", zoneNormal: "NORMAL", zoneStress: "STRESS", orderHint: "Click in order" },
  ko: { name: "한국어", start: "시작", lie: "거짓!", accuse: "반박", next: "다음", check: "확인", time: "시간", lives: "생명", truth: "참", false: "거짓", correct: "정답!", wrong: "오답!", over: "종료", win: "승리!", rebuttal: "반박 선택:", restart: "재시작", statement: "진술", question: "질문", answer: "답", oral: "말하기", submit: "제출", polyHead: "폴리그래프", zoneNormal: "정상", zoneStress: "스트레스", orderHint: "순서대로 클릭" },
  kk: { name: "Қазақша", start: "БАСТАУ", lie: "ӨТІРІК!", accuse: "ТЕРІСТЕУ", next: "КЕЛЕСІ", check: "ТЕКСЕРУ", time: "УАҚЫТ", lives: "ӨМІР", truth: "ШЫНДЫҚ", false: "ӨТІРІК", correct: "Дұрыс!", wrong: "Қате!", over: "Ойын аяқталды", win: "Жеңіс!", rebuttal: "Дұрыс терістеуді таңдаңыз:", restart: "Қайта ойнау", titleStart: "Сұрақ алуды бастау", statement: "Мәлімдеме", question: "Сұрақ", answer: "Жауап", oral: "Дауыстап айту", submit: "Жауап беру", polyHead: "ПОЛИГРАФ / ЖҮРЕК СОҒЫСЫ", zoneNormal: "ҚАЛЫПТЫ", zoneStress: "КҮЙЗЕЛІС", orderHint: "Дұрыс ретпен басыңыз" },
  de: { name: "Deutsch", start: "START", lie: "LÜGE!", accuse: "WIDERLEGEN", next: "WEITER", check: "PRÜFEN", time: "ZEIT", lives: "LEBEN", truth: "WAHR", false: "FALSCH", correct: "Richtig!", wrong: "Falsch!", over: "Spiel vorbei", win: "Gewonnen!", rebuttal: "Wähle Widerlegung:", restart: "Nochmal", titleStart: "Verhör starten", statement: "Aussage", question: "Frage", answer: "Antwort", oral: "Laut sagen", submit: "Antworten", polyHead: "POLYGRAPH / HERZ", zoneNormal: "NORMAL", zoneStress: "STRESS", orderHint: "In richtiger Reihenfolge klicken" },
  fr: { name: "Français", start: "DÉMARRER", lie: "MENSONGE !", accuse: "RÉFUTER", next: "SUIVANT", check: "VÉRIFIER", time: "TEMPS", lives: "VIES", truth: "VRAI", false: "FAUX", correct: "Correct !", wrong: "Incorrect !", over: "Fin du jeu", win: "Bravo !", rebuttal: "Choisissez la réfutation :", restart: "Rejouer", titleStart: "Commencer", statement: "Affirmation", question: "Question", answer: "Réponse", oral: "Dire à voix haute", submit: "Répondre", polyHead: "POLYGRAPHE / RYTHME", zoneNormal: "NORMAL", zoneStress: "STRESS", orderHint: "Cliquez dans le bon ordre" },
  es: { name: "Español", start: "INICIAR", lie: "¡MENTIRA!", accuse: "REFUTAR", next: "SIGUIENTE", check: "COMPROBAR", time: "TIEMPO", lives: "VIDAS", truth: "VERDAD", false: "FALSO", correct: "¡Correcto!", wrong: "¡Incorrecto!", over: "Fin del juego", win: "¡Ganaste!", rebuttal: "Elige la refutación:", restart: "Jugar de nuevo", titleStart: "Iniciar", statement: "Afirmación", question: "Pregunta", answer: "Respuesta", oral: "Di tu respuesta", submit: "Responder", polyHead: "POLÍGRAFO / RITMO", zoneNormal: "NORMAL", zoneStress: "ESTRÉS", orderHint: "Haz clic en orden correcto" }
};

// Shared, offline-safe project model. Legacy projects use their original zero-based keys.
const FONTS = Object.freeze({
  Inter:'Inter, Arial, sans-serif', Montserrat:'Montserrat, Arial, sans-serif', Roboto:'Roboto, Arial, sans-serif',
  'PT Sans':'"PT Sans", Arial, sans-serif', 'PT Serif':'"PT Serif", Georgia, serif', Rubik:'Rubik, Arial, sans-serif',
  Nunito:'Nunito, Arial, sans-serif', Oswald:'Oswald, "Arial Narrow", sans-serif', Ubuntu:'Ubuntu, Arial, sans-serif',
  Comfortaa:'Comfortaa, "Trebuchet MS", sans-serif', Caveat:'Caveat, "Comic Sans MS", cursive', Lobster:'Lobster, cursive',
  Manrope:'Manrope, Arial, sans-serif', Orbitron:'Orbitron, Arial, sans-serif', 'Space Grotesk':'"Space Grotesk", Arial, sans-serif',
  Arial:'Arial, sans-serif', 'Arial Black':'"Arial Black", Arial, sans-serif', 'Arial Narrow':'"Arial Narrow", Arial, sans-serif',
  'Comic Sans MS':'"Comic Sans MS", "Comic Sans", cursive', 'Times New Roman':'"Times New Roman", Times, serif',
  Georgia:'Georgia, serif', Verdana:'Verdana, sans-serif', Tahoma:'Tahoma, sans-serif', 'Trebuchet MS':'"Trebuchet MS", sans-serif',
  'Courier New':'"Courier New", Courier, monospace', 'Palatino Linotype':'"Palatino Linotype", Palatino, serif',
  Cambria:'Cambria, Georgia, serif', Calibri:'Calibri, Arial, sans-serif', 'Segoe UI':'"Segoe UI", Arial, sans-serif',
  Candara:'Candara, Arial, sans-serif', Consolas:'Consolas, "Courier New", monospace', 'Lucida Console':'"Lucida Console", monospace',
  'Lucida Sans Unicode':'"Lucida Sans Unicode", Arial, sans-serif', 'Century Gothic':'"Century Gothic", Arial, sans-serif',
  'Franklin Gothic Medium':'"Franklin Gothic Medium", Arial, sans-serif', Impact:'Impact, "Arial Black", sans-serif',
  'Book Antiqua':'"Book Antiqua", Palatino, serif', 'Gill Sans':'"Gill Sans", Arial, sans-serif', Garamond:'Garamond, Georgia, serif',
  Baskerville:'Baskerville, Georgia, serif', Menlo:'Menlo, "Courier New", monospace', Monaco:'Monaco, Menlo, monospace',
  'DejaVu Sans':'"DejaVu Sans", sans-serif', 'DejaVu Serif':'"DejaVu Serif", serif', 'Liberation Sans':'"Liberation Sans", sans-serif',
  'Liberation Serif':'"Liberation Serif", serif', 'Noto Sans':'"Noto Sans", Arial, sans-serif', 'Noto Serif':'"Noto Serif", Georgia, serif',
  Custom:'DoprosCustom, Arial, sans-serif'
});
const defaults = {
  format: 'dopros-project', version: 2,
  title:'Детектор лжи', subtitle:'Раскрой правду', lang:'ru', font:'Inter', titlePage:true, titleMode:'constructor', titleButtonMode:'auto',
  texts:{start:'Играть',replay:'Переиграть'}, sizes:{title:54,question:30,answer:17,radius:18},
  suspect:{name:'',role:''}, bg:'', suspectImg:'',correctImg:'',wrongImg:'',rebuttalImg:'',suspects:[],
  anim:{idle:'breathe',correct:'jump',wrong:'shake'},
  winScreen:{title:'Победа!',text:'Вы раскрыли дело!',img:'',bg:''},
  loseScreen:{title:'Поражение',text:'Преступник ушел.',img:'',bg:''},
  theme:{titleColor:'#d95cff',question:'#ffffff',answer:'#d8d9ff',button:'#9a43ff',buttonText:'#ffffff',gameBg:'#050713',panel:'#0d1126',panelOpacity:91,accent:'#39dacd',polyGreen:'#31e6a2',polyRed:'#ff4d78',polyNeedle:'#ffffff'},
  assets:{titleImg:'',titleBg:'',startBtnImg:'',polyImg:'',fontData:'',fontName:''},
  layout:{hero:{x:3,y:17,w:36,h:45},poly:{x:3,y:64,w:36,h:28},task:{x:41,y:17,w:56,h:75},title:{x:20,y:19,w:60,h:64},startButton:{x:12,y:64,w:22,h:12}},
  settings:{lives:3,timer:0,interval:1.5,polygraph:true,randomize:false,mode:'classic',retry:false,timerMode:'question',passPercent:60,points:10,hints:0,showHint:false,sound:true,volume:70,culpritId:'',finalQuestion:''},
  questions:[
    {id:1,type:'single',text:'Чему равен $\\sqrt{144}$?',options:['10','11','12','14'],correct:[2],explanation:'$12^2=144$'},
    {id:2,type:'multi',text:'Простые числа:',options:['2','4','7','9'],correct:[0,2],explanation:''},
    {id:3,type:'text',text:'Решите: $2x+5=15$, $x=$?',options:[],correct:['5'],explanation:''},
    {id:4,type:'oral',text:'Объясните гравитацию',options:[],correct:[''],explanation:'Гравитация — взаимное притяжение тел, обладающих массой.'},
    {id:5,type:'order',text:'Этапы решения',options:['Чтение','План','Решение','Проверка'],correct:[0,1,2,3],explanation:''}
  ]
};
const DOPROS_TASK_TYPES = Object.freeze(['single','multi','text','oral','order','lie','match','group','cloze','correction']);
const modelOwn = (o,k) => Object.prototype.hasOwnProperty.call(o,k);
const modelObject = v => !!v && typeof v === 'object' && !Array.isArray(v);
const modelString = (v, fallback='') => typeof v === 'string' ? v : (v == null ? fallback : typeof v==='number' ? String(v) : fallback);
const modelNum = (v, fallback, min, max) => {if(v==null||v==='')return Math.min(max,Math.max(min,fallback));const n=Number(v);return Number.isFinite(n)?Math.min(max,Math.max(min,n)):Math.min(max,Math.max(min,fallback))};
const modelBool = (v, fallback) => typeof v === 'boolean' ? v : v===0||v===1 ? !!v : fallback;
const modelEnum = (v, values, fallback) => values.includes(v)?v:fallback;
const modelColor = (v,fallback) => typeof v==='string' && /^#[\da-f]{6}$/i.test(v)?v:fallback;
const modelStrings = (v,split=false) => Array.isArray(v)?v.map(x=>modelString(x)):split&&typeof v==='string'?v.split('|').map(x=>x.trim()):[];
const modelMedia = v => {
  if(typeof v!=='string'||!v||v.length>80000000)return '';
  if(/^data:image\/(?:png|jpe?g|gif|webp|avif|bmp|x-icon|vnd\.microsoft\.icon|apng|svg\+xml);base64,[A-Za-z0-9+/=\r\n]+$/i.test(v))return v.replace(/[\r\n]/g,'');
  if(/^data:image\/svg\+xml(?:;charset=[\w-]+)?,[A-Za-z0-9%+,.:;_~()!$&*-]+$/i.test(v))return v;
  // Legacy external image URLs are kept only when safe in HTML and CSS contexts.
  if(/^https:\/\/[^\s"'<>\\()]+$/i.test(v))return v;
  return '';
};
const modelFontMedia = v => typeof v==='string'&&v.length<16000000&&/^data:(?:font\/(?:woff2?|ttf|otf)|application\/(?:font-woff2?|octet-stream|x-font-ttf|x-font-opentype));base64,[\w+/=\r\n]+$/i.test(v)?v.replace(/[\r\n]/g,''):'';
function modelUniqueId(value,prefix,used) {
  let id = (typeof value==='number'&&Number.isSafeInteger(value)) || (typeof value==='string'&&value.length<=150&&value.trim()) ? value : `${prefix}-${used.size+1}`;
  if(!used.has(String(id))){used.add(String(id));return id}
  let n=used.size+1;while(used.has(`${prefix}-${n}`))n++;id=`${prefix}-${n}`;used.add(id);return id;
}
function modelLayout(value,base){value=modelObject(value)?value:{};const w=modelNum(value.w,base.w,5,100),h=modelNum(value.h,base.h,5,100);return {x:modelNum(value.x,base.x,0,100-w),y:modelNum(value.y,base.y,0,100-h),w,h}}
function modelQuestion(raw,used){
  if(!modelObject(raw))throw new Error('В списке заданий найден некорректный элемент.');
  const type=modelString(raw.type);if(!DOPROS_TASK_TYPES.includes(type))throw new Error('Неизвестный тип задания: '+type);
  let correct = Array.isArray(raw.correct)?raw.correct.slice():typeof raw.correct==='string'?[raw.correct]:[];
  if(['single','multi','order'].includes(type))correct=correct.map(x=>x!==null&&x!==''&&Number.isInteger(Number(x))?Number(x):-1);
  else correct=correct.map(x=>modelString(x));
  const clue=modelObject(raw.clue)?raw.clue:{};
  const q = {id:modelUniqueId(raw.id,'q',used),type,text:modelString(raw.text),options:modelStrings(raw.options),correct,explanation:modelString(raw.explanation),truth:modelBool(raw.truth,false),rebuttals:modelStrings(raw.rebuttals),correctRebuttal:Number.isInteger(Number(raw.correctRebuttal))&&raw.correctRebuttal!==null&&raw.correctRebuttal!==''?Number(raw.correctRebuttal):0,
    hint:modelString(raw.hint),img:modelMedia(raw.img||raw.image),suspectId:modelString(raw.suspectId),clue:{name:modelString(clue.name),img:modelMedia(clue.img)},
    pairs:(Array.isArray(raw.pairs)?raw.pairs:[]).filter(modelObject).map(p=>({left:modelString(p.left),right:modelString(p.right)})),
    blanks:(Array.isArray(raw.blanks)?raw.blanks:[]).filter(modelObject).map(p=>({prompt:modelString(p.prompt),answers:modelStrings(p.answers,true)})),
    tolerance:modelNum(raw.tolerance,0,0,1e12)
  };
  if(typeof raw.numeric==='boolean')q.numeric=raw.numeric;
  if(typeof raw.shuffleOptions==='boolean')q.shuffleOptions=raw.shuffleOptions;
  return q;
}
function normalizeProject(raw){
  if(!modelObject(raw)||!Array.isArray(raw.questions))throw new Error('Это не проект редактора «Детектор лжи»: отсутствует список заданий.');
  if(raw.questions.length>5000)throw new Error('В одном проекте не более 5000 заданий.');
  if(raw.format&&raw.format!=='dopros-project')throw new Error('Этот файл относится к другому редактору.');
  const d=defaults, settings=modelObject(raw.settings)?raw.settings:{}, theme=modelObject(raw.theme)?raw.theme:{}, sizes=modelObject(raw.sizes)?raw.sizes:{}, texts=modelObject(raw.texts)?raw.texts:{}, assets=modelObject(raw.assets)?raw.assets:{}, anim=modelObject(raw.anim)?raw.anim:{}, layout=modelObject(raw.layout)?raw.layout:{}, legacyHero=modelObject(raw.suspect)?raw.suspect:{};
  const fallbackScreen=(o,b)=>{o=modelObject(o)?o:{};return {title:modelString(o.title,b.title),text:modelString(o.text,b.text),img:modelMedia(o.img),bg:modelMedia(o.bg)}};
  const usedQ=new Set(),usedS=new Set();
  const suspects=(Array.isArray(raw.suspects)?raw.suspects:[]).filter(modelObject).map(s=>({id:modelUniqueId(s.id,'suspect',usedS),name:modelString(s.name),role:modelString(s.role),img:modelMedia(s.img),correctImg:modelMedia(s.correctImg),wrongImg:modelMedia(s.wrongImg),rebuttalImg:modelMedia(s.rebuttalImg),reply:modelString(s.reply)}));
  let font=modelOwn(FONTS,raw.font)?raw.font:d.font;
  const out={format:d.format,version:d.version,title:modelString(raw.title,d.title),subtitle:modelString(raw.subtitle,d.subtitle),lang:modelOwn(LANGS,raw.lang)?raw.lang:d.lang,font,titlePage:modelBool(raw.titlePage,d.titlePage),titleMode:modelEnum(raw.titleMode,['constructor','cover'],d.titleMode),titleButtonMode:modelEnum(raw.titleButtonMode,['auto','hotspot'],d.titleButtonMode),
    texts:{start:modelString(texts.start,d.texts.start),replay:modelString(texts.replay,d.texts.replay)},
    sizes:{title:modelNum(sizes.title,d.sizes.title,10,140),question:modelNum(sizes.question,d.sizes.question,8,90),answer:modelNum(sizes.answer,d.sizes.answer,8,64),radius:modelNum(sizes.radius,d.sizes.radius,0,50)},
    suspect:{name:modelString(legacyHero.name),role:modelString(legacyHero.role)},bg:modelMedia(raw.bg),suspectImg:modelMedia(raw.suspectImg||legacyHero.img),correctImg:modelMedia(raw.correctImg),wrongImg:modelMedia(raw.wrongImg),rebuttalImg:modelMedia(raw.rebuttalImg),suspects,
    anim:{idle:modelEnum(anim.idle,['none','breathe','float','pulse','sway','glitch','shadow'],d.anim.idle),correct:modelEnum(anim.correct,['none','jump','glow','spin','bounce','flash','grow','confetti'],d.anim.correct),wrong:modelEnum(anim.wrong,['none','shake','fade','tilt','shrink','blur','invert','fall'],d.anim.wrong)},
    winScreen:fallbackScreen(raw.winScreen,d.winScreen),loseScreen:fallbackScreen(raw.loseScreen,d.loseScreen),
    theme:Object.fromEntries(Object.keys(d.theme).map(k=>[k,k==='panelOpacity'?modelNum(theme[k],d.theme[k],0,100):modelColor(theme[k]||(k==='polyGreen'?theme.polyNormal:k==='polyRed'?theme.polyStress:undefined),d.theme[k])])),
    assets:{titleImg:modelMedia(assets.titleImg),titleBg:modelMedia(assets.titleBg),startBtnImg:modelMedia(assets.startBtnImg),polyImg:modelMedia(assets.polyImg),fontData:modelFontMedia(assets.fontData),fontName:modelString(assets.fontName)},
    layout:Object.fromEntries(Object.entries(d.layout).map(([k,b])=>[k,modelLayout(layout[k],b)])),
    settings:{lives:Math.round(modelNum(settings.lives,d.settings.lives,0,99)),timer:Math.round(modelNum(settings.timer,d.settings.timer,0,86400)),interval:modelNum(settings.interval,d.settings.interval,0,60),polygraph:modelBool(settings.polygraph,d.settings.polygraph),randomize:modelBool(settings.randomize,d.settings.randomize),mode:modelEnum(settings.mode,['classic','truth','refute','case'],d.settings.mode),retry:modelBool(settings.retry,d.settings.retry),timerMode:modelEnum(settings.timerMode,['question','game'],d.settings.timerMode),passPercent:modelNum(settings.passPercent,raw.version===2?d.settings.passPercent:raw.questions.length?Math.floor((Math.floor(raw.questions.length/2)+1)*1000000/raw.questions.length)/10000:d.settings.passPercent,0,100),points:modelNum(settings.points,d.settings.points,0,10000),hints:Math.round(modelNum(settings.hints,d.settings.hints,0,99)),showHint:modelBool(settings.showHint,d.settings.showHint),sound:modelBool(settings.sound,d.settings.sound),volume:modelNum(settings.volume,d.settings.volume,0,100),culpritId:modelString(settings.culpritId),finalQuestion:modelString(settings.finalQuestion)},
    questions:raw.questions.map(q=>modelQuestion(q,usedQ))
  };
  if(out.font==='Custom'&&!out.assets.fontData)out.font=d.font;
  return out;
}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// Delimiter scanner, supports inline/display MathJax syntax and preserves literal punctuation.
function renderMath(value){
  const s=String(value??'');let result='',cursor=0;
  const rx=/(\$\$|\$(?!\$)|\\\(|\\\[)/g;
  const escapedAt=(i)=>{let n=0;while(i>0&&s[--i]==='\\')n++;return !!(n%2)};
  let m;
  while((m=rx.exec(s))){
    if(escapedAt(m.index))continue;
    const opener=m[0], closer=opener==='\\('? '\\)':opener==='\\['?'\\]':opener;
    let end=s.indexOf(closer,rx.lastIndex);
    while(end>=0&&(escapedAt(end)||(closer==='$'&&(s[end+1]==='$'||s[end-1]==='$'))))end=s.indexOf(closer,end+closer.length);
    if(end<0||end===rx.lastIndex)continue;
    result+=esc(s.slice(cursor,m.index)).replace(/\\\$/g,'$');
    const latex=s.slice(rx.lastIndex,end), source=s.slice(m.index,end+closer.length),display=opener==='$$'||opener==='\\[';
    try{
      const k=typeof globalThis!=='undefined'?globalThis.katex:null;
      if(!k||typeof k.renderToString!=='function')throw new Error('math renderer unavailable');
      result+=k.renderToString(latex,{throwOnError:true,displayMode:display,trust:false,strict:'ignore',output:'htmlAndMathml',maxExpand:1000,maxSize:30});
    }catch(e){result+='<span class="math-source" title="Часть формулы не распознана">'+esc(source)+'</span>'}
    cursor=end+closer.length;rx.lastIndex=cursor;
  }
  return result+esc(s.slice(cursor)).replace(/\\\$/g,'$');
}
const modelTextKey = x => String(x??'').normalize('NFC').trim().toLocaleLowerCase().replace(/\s+/gu,' ').replace(/\u00a0/g,' ');
function modelNumeric(v){
  let s=String(v??'').normalize('NFKC').trim().replace(/^\$+|\$+$/g,'').trim().replace(/[−–—]/g,'-').replace(/,/g,'.');
  // Optional whitespace around operators, not silently between digits.
  s=s.replace(/^\\\((.*)\\\)$/,'$1').replace(/^\\\[(.*)\\\]$/,'$1').trim();
  const n='[+-]?(?:\\d+(?:\\.\\d*)?|\\.\\d+)(?:[eE][+-]?\\d+)?';
  let m=s.match(new RegExp('^('+n+')$'));if(m){const x=Number(m[1]);return Number.isFinite(x)?x:null}
  m=s.match(new RegExp('^('+n+')\\s*[/⁄]\\s*('+n+')$'))||s.match(new RegExp('^\\\\(?:dfrac|tfrac|frac)\\s*\\{\\s*('+n+')\\s*\\}\\s*\\{\\s*('+n+')\\s*\\}$'));
  if(m){const den=Number(m[2]),x=Number(m[1])/den;return den!==0&&Number.isFinite(x)?x:null}
  m=s.match(new RegExp('^([+-]?\\d+)\\s+('+n+')\\s*[/⁄]\\s*('+n+')$'));
  if(m){const whole=Number(m[1]),den=Number(m[3]),num=Number(m[2]);if(den>0&&num>=0){const x=(m[1][0]==='-'?-1:1)*(Math.abs(whole)+num/den);return Number.isFinite(x)?x:null}}
  return null;
}
function answerMatches(input,expectedList,q={}){
  const a=modelTextKey(input);if(!a)return false;
  const expected=(Array.isArray(expectedList)?expectedList:[expectedList]).flatMap(v=>String(v??'').split('|')).map(v=>v.trim()).filter(Boolean);
  const actualNumber=q.numeric===false?null:modelNumeric(input);
  return expected.some(v=>{
    if(a===modelTextKey(v))return true;
    if(actualNumber===null)return false;
    const target=modelNumeric(v);if(target===null)return false;
    const tol=modelNum(q.tolerance,0,0,1e12);
    const eps=Math.max(Math.abs(actualNumber),Math.abs(target),Number.MIN_VALUE)*Number.EPSILON*4;
    return Math.abs(actualNumber-target)<=tol+eps;
  });
}
// Alias exported for runtime/embedding; normalization never interprets user text as executable code.
const normalizeAnswer = modelTextKey;
function validateProject(cfg){
  const errors=[];const err=m=>errors.push(m);
  if(!modelObject(cfg)||!Array.isArray(cfg.questions))return ['Некорректный файл проекта.'];
  if(!cfg.questions.length)err('Добавьте хотя бы одно задание.');
  const mode=cfg.settings?.mode||'classic';
  const sid=new Set((cfg.suspects||[]).map(s=>String(s.id)));
  if(mode==='case'){
    if((cfg.suspects||[]).length<2)err('Для расследования добавьте как минимум двух подозреваемых.');
    if(!(cfg.settings?.culpritId&&sid.has(String(cfg.settings.culpritId))))err('Выберите виновника для финального обвинения.');
    (cfg.suspects||[]).forEach((s,i)=>{if(!modelTextKey(s.name))err('Подозреваемый '+(i+1)+': укажите имя.');});
  }
  const qids=new Set();
  const duplicate=list=>{const keys=list.map(modelTextKey);return new Set(keys).size!==keys.length};
  cfg.questions.forEach((q,i)=>{
    const label='Задание '+(i+1)+': ', bad=m=>err(label+m);
    if(!modelObject(q)){bad('некорректные данные.');return}
    if(!DOPROS_TASK_TYPES.includes(q.type)){bad('неизвестный тип.');return}
    if(qids.has(String(q.id)))bad('повторяющийся идентификатор.');qids.add(String(q.id));
    if(!modelTextKey(q.text))bad('введите формулировку.');
    if(q.suspectId&&!sid.has(String(q.suspectId)))bad('выбранный подозреваемый удалён; укажите другого.');
    const options=Array.isArray(q.options)?q.options:[],correct=Array.isArray(q.correct)?q.correct:[];
    if(['single','multi','order'].includes(q.type)){
      if(options.length<2)bad('добавьте не менее двух вариантов.');
      if(options.some(v=>!modelTextKey(v)))bad('варианты не могут быть пустыми.');
      if(duplicate(options))bad('варианты ответов совпадают.');
      if(!correct.length)bad('укажите правильный ответ.');
      if(correct.some(v=>!Number.isInteger(v)||v<0||v>=options.length))bad('номер правильного ответа вне списка вариантов.');
      if(new Set(correct).size!==correct.length)bad('повторяющийся номер правильного ответа.');
      if(q.type==='single'&&correct.length!==1)bad('выберите один правильный ответ.');
      if(q.type==='order'&&correct.length!==options.length)bad('задайте последовательность всех вариантов.');
    }
    if(['text','correction'].includes(q.type)&&!correct.some(v=>String(v).split('|').some(x=>modelTextKey(x))))bad('укажите хотя бы один непустой правильный ответ.');
    if(q.type==='lie'&&!q.truth){
      const rebuttals=Array.isArray(q.rebuttals)?q.rebuttals:[];
      if(['refute','case'].includes(mode)&&rebuttals.length<2)bad('добавьте не менее двух вариантов опровержения.');
      if(rebuttals.length){if(rebuttals.some(v=>!modelTextKey(v)))bad('пустой вариант опровержения.');if(duplicate(rebuttals))bad('варианты опровержения совпадают.');if(!Number.isInteger(q.correctRebuttal)||q.correctRebuttal<0||q.correctRebuttal>=rebuttals.length)bad('укажите правильное опровержение.');}
    }
    if(['match','group'].includes(q.type)){
      const pairs=Array.isArray(q.pairs)?q.pairs:[];if(pairs.length<2)bad('добавьте минимум две пары.');
      if(pairs.some(p=>!modelTextKey(p?.left)||!modelTextKey(p?.right)))bad('в каждой паре заполните обе части.');
      if(duplicate(pairs.map(p=>p?.left)))bad('названия элементов повторяются.');
      if(q.type==='match'&&duplicate(pairs.map(p=>p?.right)))bad('для сопоставления правые части должны быть уникальными.');
      if(q.type==='group'&&new Set(pairs.map(p=>modelTextKey(p?.right))).size<2)bad('укажите хотя бы две группы.');
    }
    if(q.type==='cloze'){
      const blanks=Array.isArray(q.blanks)?q.blanks:[];
      if(!blanks.length)bad('добавьте пропуски.');
      if(blanks.some(b=>!modelTextKey(b?.prompt)||!Array.isArray(b?.answers)||!b.answers.some(a=>modelTextKey(a))))bad('для каждого пропуска укажите текст и правильный ответ.');
    }
  });
  return errors;
}
