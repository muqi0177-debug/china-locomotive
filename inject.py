import sys
root='.'
src = open('src/index.orig.html', encoding='utf-8').read()
css = open('game/band.css', encoding='utf-8').read() + '\n' + open('game/ia.css', encoding='utf-8').read() + '\n' + open('game/polish.css', encoding='utf-8').read() + '\n' + open('game/rt.css', encoding='utf-8').read() + '\n' + open('game/dp.css', encoding='utf-8').read()
js  = open('game/band.js', encoding='utf-8').read() + '\n' + open('game/ia.js', encoding='utf-8').read() + '\n' + open('game/rt.js', encoding='utf-8').read() + '\n' + open('game/dp.js', encoding='utf-8').read()
assert '</script' not in js
assert '</style' not in css
assert '</head>' in src and '</body>' in src
out = src.replace('</head>', '<style id="gm-css">\n' + css + '\n</style>\n</head>', 1)
out = out.replace('</body>', '<script id="gm-js">\n' + js + '\n</script>\n</body>', 1)
open('src/index.html','w',encoding='utf-8').write(out)
print('injected', len(out))
