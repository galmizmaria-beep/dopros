from pathlib import Path
import re, json, base64, shutil
root=Path(__file__).parent
dist=root/'node_modules/katex/dist'
def data(path,mime='font/woff2'):
    return 'data:'+mime+';base64,'+base64.b64encode(path.read_bytes()).decode()
css=(dist/'katex.min.css').read_text()
# KaTeX uses woff2, woff, ttf fallbacks. Modern browsers can load the embedded WOFF2 only.
css=re.sub(r'src:([^}]+)',lambda m:'src:'+re.search(r'url\(([^)]*\.woff2)\) format\("woff2"\)',m[1]).group(0) if re.search(r'url\(([^)]*\.woff2)\) format\("woff2"\)',m[1]) else m[0],css)
# More robust: remove redundant woff/ttf source entries before inlining.
css=re.sub(r',url\([^)]*\.(?:woff|ttf)\) format\("[^"]+"\)', '',css)
css=re.sub(r'url\(([^)]+\.woff2)\)',lambda m:'url("'+data(dist/m[1].strip('"\''))+'")',css)
mathjs=(dist/'katex.min.js').read_text().replace('//# sourceMappingURL=katex.min.js.map','')
(root/'vendor-math.js').write_text('const MATH_JS='+json.dumps(mathjs,ensure_ascii=False)+';\n',encoding='utf-8')
(root/'vendor-math-css.js').write_text('const MATH_CSS='+json.dumps(css,ensure_ascii=False)+';\n',encoding='utf-8')
families={'Inter':'inter','Montserrat':'montserrat','Roboto':'roboto','PT Sans':'pt-sans','PT Serif':'pt-serif','Rubik':'rubik','Nunito':'nunito','Oswald':'oswald','Ubuntu':'ubuntu','Comfortaa':'comfortaa','Caveat':'caveat','Lobster':'lobster','Manrope':'manrope'}
fontmap={}
for name,pkg in families.items():
    folder=root/'node_modules/@fontsource'/pkg
    csslist=[]
    # Inline licensed subset sheets, preserve unicode-range; use 400 and 700 where available.
    for wt in [400,700]:
        f=folder/f'{wt}.css'
        if not f.exists(): continue
        raw=f.read_text()
        blocks=re.findall(r'@font-face\s*\{[^}]+\}',raw)
        for block in blocks:
            urls=re.findall(r'url\(([^)]+\.woff2)\)',block)
            if not urls:continue
            pathname=urls[0].strip('"\'')
            if not re.search(r'-(?:latin|latin-ext|cyrillic|cyrillic-ext)-',pathname):continue
            if 'latin-ext-' in pathname or 'cyrillic-ext-' in pathname:continue
            rawfile=folder/pathname
            block=re.sub(r'src:[^;]+;', 'src:url("'+data(rawfile)+'") format("woff2");',block)
            csslist.append(block)
    fontmap[name]='\n'.join(csslist)
(root/'font-resources.js').write_text('const FONT_CSS={};\n')
fontdir=root/'fonts';fontdir.mkdir(exist_ok=True)
for name,pkg in families.items():
    (fontdir/(pkg+'.js')).write_text('FONT_CSS['+json.dumps(name)+']='+json.dumps(fontmap[name],ensure_ascii=False)+';\n')
# Keep licenses alongside distribution.
license_dir=root/'licenses';license_dir.mkdir(exist_ok=True)
for path in [root/'node_modules/katex/LICENSE',*[root/'node_modules/@fontsource'/pkg/'LICENSE' for pkg in families.values()]]:
    if path.exists(): shutil.copyfile(path,license_dir/(path.parent.name+'.txt'))
# Runtime source serialized for portable self-contained exports.
if all((root/n).exists() for n in ('model.js','runtime.js','runtime.css')):
    (root/'game-resources.js').write_text('const GAME_MODEL='+json.dumps((root/'model.js').read_text(),ensure_ascii=False)+';\nconst GAME_RUNTIME='+json.dumps((root/'runtime.js').read_text(),ensure_ascii=False)+';\nconst GAME_CSS='+json.dumps((root/'runtime.css').read_text(),ensure_ascii=False)+';\n')
if (root/'editor-shell.html').exists():
    shell=(root/'editor-shell.html').read_text()
    if '<html' not in shell.lower():
        shell='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Детектор лжи · Студия учебных игр</title><link rel="stylesheet" href="editor.css?v=2.1"></head><body>'+shell+'</body></html>'
    # Agent shell may include its own placeholders; if full HTML, use it verbatim except known markers.
    shell=shell.replace('<!--EDITOR_CSS-->', '<link rel="stylesheet" href="editor.css?v=2.1">').replace('<!--EDITOR_SCRIPTS-->', '')
    scripts='\n'.join(f'<script src="{s}?v=2.1"></script>' for s in ['vendor-math.js','vendor-math-css.js','font-resources.js',*['fonts/'+pkg+'.js' for pkg in families.values()],'game-resources.js','model.js','presets.js','genially.js','integration.js','editor.js'])
    # Remove any pre-existing local script tags then add ordered list.
    shell=re.sub(r'<script\s+src="[^"]+"\s*></script>', '',shell)
    if '<link' not in shell or 'editor.css' not in shell: shell=shell.replace('</head>','<link rel="stylesheet" href="editor.css?v=2.1"></head>')
    shell=shell.replace('</body>',scripts+'\n</body>')
    (root/'index.html').write_text(shell)
