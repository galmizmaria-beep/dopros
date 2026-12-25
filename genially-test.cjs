const fs=require('node:fs');const path=require('node:path');const assert=require('node:assert/strict');const {chromium}=require('playwright');
const URL=process.env.EDITOR_URL||'http://127.0.0.1:8961/';
const projectPath=process.env.ALIBI_JSON||path.join(__dirname,'..','alibi','Алиби под вопросом.json');
const project=JSON.parse(fs.readFileSync(projectPath,'utf8'));
const escape=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fullHost=(snippet)=>'<!doctype html><meta charset="utf-8"><style>html,body{width:100%;height:100%;margin:0}iframe{display:block;width:100%;height:100%;border:0}</style><iframe id="slide" sandbox="allow-scripts allow-forms" allow="autoplay" srcdoc="'+escape('<!doctype html><meta charset="utf-8"><style>html,body{width:100%;height:100%;margin:0}</style>'+snippet)+'"></iframe>';
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
 const ctx=await browser.newContext({viewport:{width:1600,height:900},permissions:['clipboard-read','clipboard-write'],acceptDownloads:true});
 const page=await ctx.newPage();let editorErrors=[];page.on('pageerror',e=>editorErrors.push(e.message));await page.goto(URL);await page.locator('#preview').waitFor();
 await page.waitForFunction(()=>typeof prepareCompact==='function'&&typeof geniallyGzip==='function');
 // Load the actual media-rich Alibi project via JSON import, then a short feedback interval for the automated run.
 await page.locator('#loadInput').setInputFiles(projectPath);await page.waitForFunction(()=>state.title==='Алиби под вопросом');
 const info=await page.evaluate(async()=>{state.settings.interval=.05;state.settings.sound=false;const p=await prepareCompact();return {html:p.html,original:p.original,bytes:p.bytes,compressed:p.compressed,hostedURL:p.hostedURL,clues:p.cfg.questions.filter(q=>q.clue?.img).length,sourceLength:p.sourceHTML.length}});
 assert(info.html.startsWith('<iframe '));assert(info.html.includes('srcdoc='));assert.equal(info.clues,15);assert.equal(info.bytes,Buffer.byteLength(info.html));assert(info.bytes<info.original);assert(info.compressed);assert.equal(info.hostedURL,'');console.log('MEDIA-RICH SNIPPET',JSON.stringify({...info,html:'(omitted)'}));
 // Open pasted content inside a sandboxed slide; no network allowed on self-contained path.
 const host=await browser.newPage({viewport:{width:1600,height:900}}),errors=[],requests=[];host.on('pageerror',e=>errors.push(e.message));host.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())});
 await host.route(/^https?:/,r=>r.abort());await host.setContent(fullHost(info.html),{timeout:60000});
 const f=host.frameLocator('#slide').frameLocator('iframe');await f.locator('#playBtn').waitFor({timeout:30000});await f.locator('#playBtn').click();await f.locator('.suspect-card').first().waitFor();
 let n=0;for(const s of project.suspects){
  await f.locator('.suspect-card[data-suspect="'+s.id+'"]').click();
  for(const q of project.questions.filter(q=>q.suspectId===s.id)){
   await f.locator('.question').waitFor();assert.equal((await f.locator('.question').innerText()).trim(),q.text.trim());
   if(['single','multi','order'].includes(q.type)){for(const i of q.correct)await f.locator('.option').nth(i).click();await f.locator('#checkBtn').click()}
   else if(q.type==='lie'){await f.locator(q.truth?'#truthBtn':'#lieBtn').click();if(!q.truth)await f.locator('.option').nth(q.correctRebuttal).click()}
   else if(['text','correction'].includes(q.type)){await f.locator('#textAnswer').fill(String(q.correct[0]).split('|')[0]);await f.locator('#checkBtn').click()}
   else if(q.type==='oral')await f.locator('#oralYes').click();
   else if(q.type==='cloze'){for(let j=0;j<q.blanks.length;j++)await f.locator('#blank'+j).fill(String(q.blanks[j].answers[0]));await f.locator('#checkBtn').click()}
   else if(['match','group'].includes(q.type)){for(let j=0;j<q.pairs.length;j++)await f.locator('.pair-choice[data-row="'+j+'"]').filter({hasText:q.pairs[j].right}).first().click();await f.locator('#checkBtn').click()}
   else throw Error(q.type);
   n++;
   if(n===3){await f.locator('#dossierBtn').click();assert.equal(await f.locator('.evidence-card').count(),3);await f.locator('#closeDossier').click()}
   // Browser progression should still happen on all cards; the next wait verifies exact task.
   await f.locator('.question').filter({hasText:q.text}).waitFor({state:'detached',timeout:15000}).catch(()=>{});
  }
 }
 await f.locator('.suspect-card[data-suspect="victor"]').click();await f.locator('.victory').waitFor();assert((await f.locator('.result-stats').innerText()).includes('15 / 15'));assert.deepEqual(errors,[]);assert.deepEqual(requests,[]);console.log('PASS entire 15-task, all media game in sandboxed srcdoc; offline, no network/errors');
 await host.close();
 // Older browser path: deliberately remove DecompressionStream and CompressionStream.
 const minimal=await page.evaluate(async()=>{
  Object.defineProperty(globalThis,'CompressionStream',{value:undefined,configurable:true});Object.defineProperty(globalThis,'DecompressionStream',{value:undefined,configurable:true});
  const p=normalizeProject({...structuredClone(defaults),title:'Генилли тест <&>',titlePage:false,settings:{...defaults.settings,lives:1,interval:.01,mode:'classic',sound:false},questions:[{id:1,type:'single',text:'$\\frac{x^2}{\\sqrt{y}}$',options:['A','B'],correct:[0]}]});
  const html=buildGameHTML(p);const packed=await geniallyCompactSnippet(html,p.title);const url=await geniallyHostedURL(p);return {packed,url,hosted:geniallyIframe({url,title:p.title})};
 });
 assert(minimal.packed.compressed);assert(minimal.url.includes('#v2.'));console.log('SMALL MATH SNIPPET',minimal.packed.bytes,'HOSTED URL',minimal.url.length);
 const old=await browser.newPage();await old.addInitScript(()=>{Object.defineProperty(globalThis,'DecompressionStream',{value:undefined,configurable:true})});await old.setContent(fullHost(minimal.packed.html));
 const of=old.frameLocator('#slide').frameLocator('iframe');await of.locator('.question .katex').waitFor({timeout:30000});await of.locator('.option').first().click();await of.locator('#checkBtn').click();await of.locator('.victory').waitFor();console.log('PASS cross-browser software gzip fallback, KaTeX, escaped title');await old.close();
 const hp=await browser.newPage();let linkedReq=[];hp.on('request',r=>linkedReq.push(r.url()));await hp.setContent(fullHost(minimal.hosted));
 const hf=hp.frameLocator('#slide').frameLocator('iframe');await hf.locator('.question .katex').waitFor({timeout:30000});assert(!linkedReq.some(u=>u.includes('#v2.')),'fragment is not transmitted in HTTP requests');await hf.locator('.option').first().click();await hf.locator('#checkBtn').click();await hf.locator('.victory').waitFor();console.log('PASS generic hosted player (local HTTP fixture, fragment not requested by server)');await hp.close();
 // Real clipboard write and size reporting; use cached rich project snippet.
 await page.bringToFront();await page.locator('#copyBtn').click();
 let clipboard='';for(let i=0;i<20;i++){clipboard=await page.evaluate(()=>navigator.clipboard.readText());if(clipboard.startsWith('<iframe'))break;await page.waitForTimeout(100)}
 assert.equal(clipboard,info.html);console.log('PASS clipboard contains exact iframe snippet');
 // Denied clipboard and execCommand: download exact snippet in TXT without false-success claim.
 await page.evaluate(()=>{Object.defineProperty(navigator,'clipboard',{value:{writeText:async()=>{throw Error('denied')}},configurable:true});document.execCommand=()=>false});
 const downloadPromise=page.waitForEvent('download');await page.locator('#copyBtn').click();const download=await downloadPromise;assert(download.suggestedFilename().endsWith('-Genially.txt'));assert.equal(fs.readFileSync(await download.path(),'utf8'),info.html);console.log('PASS denied clipboard downloads exact .txt iframe code');
 assert.deepEqual(editorErrors,[]);await browser.close();console.log('ALL GENIALLY TESTS PASSED');
})().catch(e=>{console.error(e);process.exit(1)});
