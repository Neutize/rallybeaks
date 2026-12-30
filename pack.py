"""Create a portable, offline game with no package dependencies."""
import base64
from pathlib import Path
root=Path(__file__).resolve().parent
page=(root/'web/arena.html').read_text()
for key,font in [('cond','BarlowCondensed900'),('bold','Barlow700'),('heavy','Barlow800')]:
    page=page.replace('@@'+key+'@@','data:font/woff2;base64,'+base64.b64encode((root/'art'/(font+'.woff2')).read_bytes()).decode())
js=';\n'.join((root/'web'/(k+'.js')).read_text() for k in ('Rallybeaks','ink','field','marquee','arena','board','league','driver'))
assert '</script' not in js.lower() and str(root) not in js
page=page.replace('@@source@@',js)
paths = ['LICENSE','legal/Barlow-OFL.txt','legal/Kotlin-Apache-2.0.txt','legal/Kotlin-NOTICE.txt']
licenses = '\n\n'.join((root/name).read_text() for name in paths)
assert '</script' not in licenses.lower()
notice='<script type="text/plain" id="licenses">\n'+licenses+'\n</script>'
page=page.replace('</body>',notice+'\n</body>')
assert '@@' not in page
(root/'index.html').write_text(page)
print('index.html',len(page.encode()))

