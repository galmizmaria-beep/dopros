/* Generic linked player. Project data is decoded exclusively in the visitor's browser from the URL fragment. */
(async()=>{
 const loader=document.querySelector('#loading');
 const loadScript=src=>new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=src;s.onload=resolve;s.onerror=()=>reject(Error('Не удалось загрузить ресурсы плеера'));document.head.appendChild(s)});
 try{
  const hash=location.hash.slice(1);
  if(!hash.startsWith('v2.')||hash.length>DOPROS_HOSTED_URL_LIMIT+3)throw Error('Откройте полную ссылку игры, созданную редактором.');
  const project=normalizeProject(JSON.parse(new TextDecoder().decode(await geniallyGunzip(geniallyURLBytes(hash.slice(3)),12*1024*1024))));
  const errors=validateProject(project);if(errors.length)throw Error('Проект содержит ошибки: '+errors[0]);
  const fontFiles={Inter:'inter',Montserrat:'montserrat',Roboto:'roboto','PT Sans':'pt-sans','PT Serif':'pt-serif',Rubik:'rubik',Nunito:'nunito',Oswald:'oswald',Ubuntu:'ubuntu',Comfortaa:'comfortaa',Caveat:'caveat',Lobster:'lobster',Manrope:'manrope'};
  let css='',mathJS='';
  if(fontFiles[project.font]){await loadScript('font-resources.js?v=3');await loadScript('fonts/'+fontFiles[project.font]+'.js?v=3');css+=FONT_CSS[project.font]||''}
  if(project.font==='Custom'&&project.assets.fontData)css+='@font-face{font-family:DoprosCustom;src:url("'+project.assets.fontData+'");font-display:swap;}';
  const hasMath=/\$[^$]+\$|\\[([]/.test(JSON.stringify([project.title,project.subtitle,project.questions,project.winScreen.title,project.winScreen.text,project.loseScreen.title,project.loseScreen.text,project.suspects.map(s=>[s.name,s.reply])]));
  if(hasMath){await loadScript('vendor-math.js?v=3');await loadScript('vendor-math-css.js?v=3');css+=MATH_CSS;mathJS=MATH_JS+'\n'}
  const source=JSON.stringify(project).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
  // The model has already been loaded in this browsing context. Re-declaring it
  // with document.write() would collide with its global lexical declarations.
  document.title=project.title||'Детектор лжи · Игра';
  document.documentElement.lang=project.lang;
  const splashStyle=document.head.querySelector('style');if(splashStyle)splashStyle.remove();
  const style=document.createElement('style');style.textContent=css+GAME_CSS;document.head.appendChild(style);
  const main=document.createElement('main');main.id='root';document.body.replaceChildren(main);
  const script=document.createElement('script');script.textContent=mathJS+'\nconst CFG='+source+';\n'+GAME_RUNTIME;document.body.appendChild(script);
 }catch(e){loader.textContent='Не удалось открыть игру: '+(e.message||'неизвестная ошибка')+'.'}
})();
