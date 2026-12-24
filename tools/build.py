#!/usr/bin/env python3
"""Convierte los artboards de site/ en páginas web independientes.  Uso: python3 tools/build.py"""
import re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
PAGES = {  # ruta -> (artboard, título, tamaño fijo o None)
    'backdoor': ('05-backdoor.dc.html', 'Intelligence Layers', None),
    'backdoor2': ('06-backdoor2.dc.html', 'Intelligence Layers', None),
    'training-center': ('03-training-center.dc.html', 'Training Center · Intelligence Layers', (1440, 900)),
}
LINKS = {'TC-Lab-v2.dc.html': '../training-center/'}
for route, (src, title, size) in PAGES.items():
    s = (ROOT / 'site' / src).read_text()
    lang = re.search(r'<html lang="(\w+)"', s)[1]
    head = re.search(r'<helmet>(.*?)</helmet>', s, re.S)[1].strip()
    body = re.search(r'</helmet>(.*?)</x-dc>', s, re.S)[1].strip()
    js = re.search(r'<script type="text/x-dc"[^>]*?>\n?(class .*?)</script>', s, re.S)[1].strip()
    for a, b in LINKS.items():
        body = body.replace(f'href="{a}"', f'href="{b}"')
    fit = ''
    if size:  # lienzo de tamaño fijo: se escala para entrar entero en la ventana
        w, h = size
        head += ('\n<style>html,body{height:100%}body{background:#FAFBFC radial-gradient(rgba(18,26,32,.12) 1px,transparent 1.2px) 0 0/24px 24px}'
                 f'#fit{{position:fixed;inset:0;overflow:hidden}}#app{{position:absolute;left:0;top:0;width:{w}px;height:{h}px;transform-origin:0 0}}</style>')
        fit = (f"\nconst box = document.createElement('div'), app = document.getElementById('app'); box.id = 'fit'; app.replaceWith(box); box.append(app);\n"
               f"const fit = () => {{ const W = box.clientWidth, H = box.clientHeight, k = Math.min(W / {w}, H / {h}); "
               f"app.style.transform = `translate(${{(W - {w} * k) / 2}}px,${{W < H ? 0 : (H - {h} * k) / 2}}px) scale(${{k}})`; }};\naddEventListener('resize', fit); fit();")
    out = ROOT / route / 'index.html'
    out.parent.mkdir(exist_ok=True)
    out.write_text(f'''<!doctype html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
{head}
</head>
<body>
<template id="dc">
{body}
</template>
<script src="../lib/dc.js"></script>
<script>
{js}
mountDC(Component);{fit}
</script>
</body>
</html>
''')
    print('/' + route)
