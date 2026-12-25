/* Media, autosave, project I/O and portable HTML. */
let state=structuredClone(defaults);
const DRAFT_KEY='dopros.draft.v2', DB_NAME='dopros-drafts-v2';
let lastSave=0, saveGeneration=0, dbPromise=null, compactCache=null;
function notify(message,kind='info'){if(typeof dToast==='function'){dToast(message);return}
 let el=document.querySelector('#toast');if(!el){el=document.createElement('div');el.id='toast';el.setAttribute('role','status');el.style.cssText='position:fixed;bottom:24px;right:24px;max-width:min(470px,90vw);padding:14px 20px;border-radius:12px;background:#193944;color:#f1fdfa;box-shadow:0 10px 35px #0007;border:1px solid #5ecfb8;z-index:9999;white-space:pre-line';document.body.appendChild(el)}el.textContent=message;el.dataset.kind=kind;el.hidden=false;clearTimeout(notify.timeout);notify.timeout=setTimeout(()=>el.hidden=true,5500);
}
function injectStyle(css){let n=document.createElement('style');n.textContent=css;document.head.appendChild(n)}
function injectScript(js){let n=document.createElement('script');n.textContent=js;document.head.appendChild(n)}
injectStyle(MATH_CSS);injectStyle(Object.values(FONT_CSS).join('\n'));injectScript(MATH_JS);

function openDraftDB(){
 if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{if(!window.indexedDB){reject(new Error('IndexedDB disabled'));return}const r=indexedDB.open(DB_NAME,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains('draft'))r.result.createObjectStore('draft')};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(new Error('Database blocked'))});
 return dbPromise;
}
function statusDraft(text,err=false){let el=document.querySelector('#saveStatus')||document.querySelector('#draftStatus')||document.querySelector('[data-draft-status]');if(el){el.textContent=text;el.dataset.error=String(err)}}
function saveDraft(cfg=state){
 const stamp=Math.max(Date.now(),lastSave+1);lastSave=stamp;const seq=++saveGeneration;const rec={stamp,project:structuredClone(cfg)};compactCache=null;
 let localSaved=false;
 try{const json=JSON.stringify(rec);if(json.length<3500000){localStorage.setItem(DRAFT_KEY,json);localSaved=true}}catch(_){}
 statusDraft('Сохранение…');
 const write=openDraftDB().then(db=>new Promise((resolve,reject)=>{const tx=db.transaction('draft','readwrite');tx.objectStore('draft').put(rec,'current');tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)}));
 write.then(()=>{if(seq===saveGeneration)statusDraft('● Черновик сохранён')}).catch(()=>{if(seq===saveGeneration){statusDraft(localSaved?'● Черновик сохранён':'Не удалось сохранить черновик',!localSaved);if(!localSaved)notify('Автосохранение недоступно. Сохраните JSON вручную.','error')}});
 return write.catch(()=>localSaved);
}
async function loadDraft(){
 let local=null,remote=null;
 try{local=JSON.parse(localStorage.getItem(DRAFT_KEY)||'null')}catch(_){}
 try{const db=await openDraftDB();remote=await new Promise((resolve,reject)=>{const req=db.transaction('draft','readonly').objectStore('draft').get('current');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})}catch(_){}
 for(const rec of [local,remote].filter(Boolean).sort((a,b)=>(b.stamp||0)-(a.stamp||0))){try{const cfg=normalizeProject(rec.project);lastSave=rec.stamp||0;return cfg}catch(_){}}
 return null;
}
window.addEventListener('pagehide',()=>{try{saveDraft(state)}catch(_){}});
function readData(file){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(String(r.result));r.onerror=()=>reject(new Error('Не удалось прочитать файл'));r.readAsDataURL(file)})}
function decodeImage(src){return new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(new Error('Изображение повреждено или формат не поддерживается'));im.src=src})}
function isAnimated(src,bytes){
 const type=src.slice(0,100).toLowerCase();if(type.includes('image/gif'))return true;
 if(type.includes('image/webp'))return bytes.includes('ANIM')||bytes.includes('ANMF');
 if(type.includes('image/png'))return bytes.includes('acTL');return type.includes('image/svg+xml');
}
async function bytesString(blob){let a=new Uint8Array(await blob.arrayBuffer());let res='';for(let i=0;i<a.length;i+=65536)res+=String.fromCharCode(...a.subarray(i,i+65536));return res}
async function compressStatic(src,max=1600,quality=.9,force=false){
 const image=await decodeImage(src);const scale=Math.min(1,max/Math.max(image.naturalWidth,image.naturalHeight));
 if(scale===1&&!force)return src;
 const c=document.createElement('canvas');c.width=Math.max(1,Math.round(image.naturalWidth*scale));c.height=Math.max(1,Math.round(image.naturalHeight*scale));const ctx=c.getContext('2d');ctx.drawImage(image,0,0,c.width,c.height);let result=c.toDataURL('image/webp',quality);if(!result.startsWith('data:image/webp'))result=c.toDataURL('image/png');return result.length<src.length?result:src;
}
async function uploadMedia(file,opts={}){
 if(!file||file.size===0)throw new Error('Пустой файл');if(file.size>35*1024*1024)throw new Error('Изображение превышает 35 МБ');
 if(!/^image\/(?:png|jpe?g|gif|webp|svg\+xml|avif|bmp|x-icon)$/i.test(file.type||'')&&!/\.(?:png|jpe?g|gif|webp|svg|avif|bmp)$/i.test(file.name))throw new Error('Выберите PNG, JPG, GIF, WebP или SVG.');
 let src=await readData(file);const bytes=await bytesString(file);
 if(!file.type||file.type==="application/octet-stream"){const ext=file.name.split('.').pop().toLowerCase();src=src.replace(/^data:[^;]*/, 'data:image/'+({jpg:'jpeg',svg:'svg+xml'}[ext]||ext))}
 if(src.startsWith('data:image/svg+xml')){const doc=new DOMParser().parseFromString(await file.text(),'image/svg+xml');if(doc.querySelector('parsererror,script,foreignObject'))throw new Error('SVG содержит недопустимые элементы');for(const el of doc.querySelectorAll('*'))for(const attr of [...el.attributes])if(/^on/i.test(attr.name)||(/href$/i.test(attr.name)&&!/^#/.test(attr.value)))throw new Error('SVG содержит внешнее содержимое');}
 await decodeImage(src);
 // Validate image signature; the decoder cannot verify a fake or truncated animation on its own.
 if(!/^data:image\/svg\+xml/i.test(src)&&!(/^GIF8[79]a/.test(bytes)||bytes.startsWith('\x89PNG\r\n\x1a\n')||bytes.startsWith('\xff\xd8')||(bytes.startsWith('RIFF')&&bytes.slice(8,12)==='WEBP')||bytes.slice(4,8)==='ftyp'||bytes.startsWith('BM')))throw new Error('Файл не является поддерживаемым изображением');
 const animation=isAnimated(src,bytes);if(animation)return src;
 return compressStatic(src,typeof opts==='number'?opts:(opts.maxSize||1800),typeof opts==='object'?(opts.quality||.92):.92,true);
}
async function uploadFont(file){
 if(!file||!file.size||file.size>7*1024*1024)throw new Error('Выберите шрифт TTF, OTF, WOFF или WOFF2 до 7 МБ.');
 const ext=file.name.split('.').pop().toLowerCase();if(!['ttf','otf','woff','woff2'].includes(ext))throw new Error('Неподдерживаемый формат шрифта');
 let src=await readData(file);src=src.replace(/^data:[^;]*/, 'data:font/'+ext);
 const ff=new FontFace('DoprosCustom','url("'+src+'")');await ff.load();document.fonts.add(ff);return src;
}
function exportSafeJSON(value){return JSON.stringify(value).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')}
function fontStyles(cfg){return (FONT_CSS[cfg.font]||'')+(cfg.font==='Custom'&&cfg.assets?.fontData?'@font-face{font-family:DoprosCustom;src:url("'+cfg.assets.fontData+'");font-display:swap;}':'')}
function hasMath(cfg){return /\$[^$]+\$|\\[([]/.test(JSON.stringify([cfg.title,cfg.subtitle,cfg.questions,cfg.winScreen.title,cfg.winScreen.text,cfg.loseScreen.title,cfg.loseScreen.text,cfg.suspects.map(s=>[s.name,s.reply])]))}
function buildGameHTML(cfg=state){
 const project=normalizeProject(cfg), math=hasMath(project);
 const scripts=(math?MATH_JS+'\n':'')+'\n'+GAME_MODEL+'\nconst CFG='+exportSafeJSON(project)+';\n'+GAME_RUNTIME;
 return '<!doctype html><html lang="'+esc(project.lang)+'"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="dopros-player" content="2"><title>'+esc(project.title)+'</title><style>'+fontStyles(project)+(math?MATH_CSS:'')+GAME_CSS+'</style></head><body><main id="root"></main><script>'+scripts.replace(/<\/script/gi,'<\\/script')+'</script></body></html>';
}
function outputFile(text,type,name){const blob=new Blob([text],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),3000)}
function fileTitle(){return (state.title||'Детектор-лжи').replace(/[<>:"/\\|?*\x00-\x1f]+/g,'_').trim().slice(0,100)||'Детектор-лжи'}
function exportProject(){outputFile(JSON.stringify(state,null,2),'application/json',fileTitle()+'.json');notify('Проект JSON сохранён.')}
async function importProject(file){if(!file||file.size>100*1024*1024)throw new Error('Файл отсутствует или слишком велик');let raw;try{raw=JSON.parse(await file.text())}catch(_){throw new Error('Некорректный JSON. Текущий проект не изменён.')}return normalizeProject(raw)}
function checkExport(cfg){const errors=validateProject(cfg);if(errors.length){notify('Проверьте проект:\n'+errors.slice(0,6).join('\n'),'error');return false}return true}
function downloadGame(){if(!checkExport(state))return;outputFile(buildGameHTML(state),'text/html;charset=utf-8',fileTitle()+'.html');notify('Автономная HTML-игра сохранена.')}
async function optimizeProject(cfg,adaptive=false){
 const p=structuredClone(cfg), usages=new Map();
 // One conversion per distinct image, respecting its largest intended display size.
 function scan(o,path=[]){
  if(!o||typeof o!=='object')return;
  for(const key of Object.keys(o)){
   const v=o[key];
   if(typeof v==='string'&&v.startsWith('data:image/')){
    let target=key==='bg'||key==='titleBg'||key==='titleImg'?1280:950;
    if(adaptive){
     target=key==='bg'||key==='titleBg'||key==='titleImg'?1120:key==='startBtnImg'?420:path.includes('clue')?256:(path.includes('suspects')||['suspectImg','correctImg','wrongImg','rebuttalImg'].includes(key)||path.includes('winScreen')||path.includes('loseScreen'))?520:800;
    }
    const old=usages.get(v);if(old)old.max=Math.max(old.max,target);else usages.set(v,{max:target,refs:[]});
    usages.get(v).refs.push([o,key]);
   }else if(v&&typeof v==='object')scan(v,[...path,key]);
  }
 }
 scan(p);
 for(const [src,{max,refs}] of usages){
  let out=src;
  try{
   // Preserve GIF/APNG/animated WebP/vector sources byte-for-byte, and avoid re-encoding
   // already compact assets just to save a few bytes.
   if(src.length>(adaptive?8000:131072)){
    const raw=atob(src.split(',')[1]||'');
    if(!isAnimated(src,raw)){
     const image=await decodeImage(src);
     if(Math.max(image.naturalWidth,image.naturalHeight)>max||src.length>524288){
      const candidate=await compressStatic(src,max,adaptive?.82:.88,true);
      if(candidate.length<src.length*.88)out=candidate;
     }
    }
   }
  }catch(_){}
  for(const [o,key] of refs)o[key]=out;
 }
 return p;
}
async function prepareCompact(){
 const snapshot=JSON.stringify(state);
 if(compactCache?.snapshot===snapshot)return compactCache;
 const base=normalizeProject(JSON.parse(snapshot)), cfg=await optimizeProject(base);
 const plain=buildGameHTML(base),light=buildGameHTML(cfg);
 let selected=light.length<plain.length?cfg:base;
 let sourceHTML=selected===cfg?light:plain;
 let packed=await geniallyCompactSnippet(sourceHTML,selected.title);
 // Packing the unchanged project may sometimes be smaller than re-encoded media.
 if(selected===cfg){
  const before=await geniallyCompactSnippet(plain,base.title);
  if(before.bytes<=packed.bytes){selected=base;sourceHTML=plain;packed=before}
 }
 let adapted=false;
 if(packed.bytes>1200000){
  // A second pass for exceptionally large snippets only, using the actual size
  // of each visual on the stage. Re-encode from the original once, never the first pass.
  const lean=await optimizeProject(base,true), leanHTML=buildGameHTML(lean);
  const leanPacked=await geniallyCompactSnippet(leanHTML,lean.title);
  if(leanPacked.bytes<packed.bytes){selected=lean;sourceHTML=leanHTML;packed=leanPacked;adapted=true}
 }
 const hostedURL=await geniallyHostedURL(selected);
 if(snapshot!==JSON.stringify(state))throw Error('Проект изменился во время подготовки. Нажмите кнопку ещё раз.');
 compactCache={snapshot,cfg:selected,sourceHTML,html:packed.html,plainSnippet:packed.plainSnippet,
  original:geniallyByteLength(geniallyIframe({html:plain,title:base.title})),bytes:packed.bytes,
  compressed:packed.compressed,adapted,hostedURL,hostedSnippet:hostedURL?geniallyIframe({url:hostedURL,title:selected.title}):''};
 return compactCache;
}
function sizeText(n){return n>=1048576?(n/1048576).toFixed(2)+' МБ':(n/1024).toFixed(1)+' КБ'}
function geniallySizeNotice(p){
 const diff=p.original>0?Math.max(0,Math.round((1-p.bytes/p.original)*100)):0;
 return 'Код iframe: '+sizeText(p.original)+' → '+sizeText(p.bytes)+(diff?' (−'+diff+'%)':'')+'. '+(p.compressed?'Код упакован без потери данных. ':'')+(p.adapted?'Для вставки уменьшены только статические картинки с учётом их размеров на экране. ':'')+'GIF сохранены. '+(p.bytes>1048576?'Для крупной игры проверьте, что Genially принял код полностью. ':'');
}
async function optimizeGame(){
 if(!checkExport(state))return;notify('Оптимизация кода…');
 try{const p=await prepareCompact();notify(geniallySizeNotice(p)+'Готов к копированию. Исходный проект не изменён.');return p.html}
 catch(e){notify('Не удалось облегчить код: '+e.message,'error')}
}
async function writeGeniallyClipboard(html){
 let ok=false;
 try{await navigator.clipboard.writeText(html);ok=true}catch(_){
  const ta=document.createElement('textarea');ta.value=html;ta.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0';document.body.appendChild(ta);
  try{ta.focus();ta.select();ok=document.execCommand('copy')===true}catch(_){ok=false}finally{ta.remove()}
 }
 if(!ok){outputFile(html,'text/plain;charset=utf-8',fileTitle()+'-Genially.txt');notify('Буфер обмена недоступен. Код сохранён в TXT: откройте файл, скопируйте всё и вставьте в Genially.','error')}
 return ok;
}
async function copyGenially(){
 if(!checkExport(state))return;
 try{const p=await prepareCompact();const ok=await writeGeniallyClipboard(p.html);if(ok)notify('Код iframe для Genially скопирован ('+sizeText(p.bytes)+'). '+(p.bytes>1048576?'Проверьте, что объёмный код вставлен полностью.':'Вставьте его как внешний контент / HTML.'));return p.html}
 catch(e){notify('Ошибка экспорта: '+e.message,'error')}
}
async function copyGeniallyHosted(){
 if(!checkExport(state))return;
 try{const p=await prepareCompact();if(!p.hostedSnippet){notify('Проект слишком велик для надёжной ссылки. Используйте автономный код iframe или скачайте HTML.','error');return}
  const ok=await writeGeniallyClipboard(p.hostedSnippet);if(ok)notify('Код со ссылкой на плеер скопирован. Данные игры находятся только во фрагменте ссылки; больше ничего публиковать не требуется.');return p.hostedSnippet
 }catch(e){notify('Ошибка экспорта: '+e.message,'error')}
}
async function copyGeniallySimple(){
 if(!checkExport(state))return;
 try{const p=await prepareCompact();const ok=await writeGeniallyClipboard(p.plainSnippet);if(ok)notify('Несжатый код iframe скопирован ('+sizeText(geniallyByteLength(p.plainSnippet))+').');return p.plainSnippet}
 catch(e){notify('Ошибка экспорта: '+e.message,'error')}
}
async function bootDopros(){
 const draft=await loadDraft();
 const initial=draft||normalizeProject(presetProject('Детектив',structuredClone(defaults)));
 state=initial;
 if(typeof initEditor==='function')initEditor(initial);
 statusDraft(draft?'● Черновик восстановлен':'● Новый проект');
}
window.addEventListener('DOMContentLoaded',bootDopros);
