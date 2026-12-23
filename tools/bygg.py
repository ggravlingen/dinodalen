"""Sätter ihop index.html, css/ och js/ till en enda sida, som publiceras.

Med en enda fil kan telefonen aldrig få en ny sida med gamla banor ur cachen.
Kör från repots rot: python3 tools/bygg.py _site/index.html
Avbryter med fel om en fil saknas, eller finns utan att vara med i index.html.
"""
import re
import sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
used = []


def read(name):
    if name in used:
        sys.exit(f'{name} står två gånger i index.html')
    if not (root / name).is_file():
        sys.exit(f'{name} står i index.html men finns inte')
    used.append(name)
    return (root / name).read_text(encoding='utf-8')


def css(m):
    return f'<style>\n{read(m[1])}</style>'


def js(m):
    code = read(m[1])
    if '</script' in code.lower():
        sys.exit(f'{m[1]} innehåller "</script", vilket skulle avsluta skriptet för tidigt')
    return f'<script>\n{code}</script>'


html = (root / 'index.html').read_text(encoding='utf-8')
html = re.sub(r'<link href="(css/[^"]+)" rel="stylesheet">', css, html)
html = re.sub(r'<script src="(js/[^"]+)"></script>', js, html)

if re.search(r'(src|href)="(\./)?(js|css)/', html):
    sys.exit('En rad i index.html för css/ eller js/ har fel format')
files = {p.relative_to(root).as_posix() for d in ('css', 'js') for p in (root / d).rglob('*') if p.is_file()}
extra = sorted(files - set(used))
if extra:
    sys.exit('Inte med i index.html: ' + ', '.join(extra))

out = Path(sys.argv[1])
out.write_text(html, encoding='utf-8')
print(f'{len(used)} filer hopsatta till {out}')
