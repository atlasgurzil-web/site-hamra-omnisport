"""Usage from site root: python3 tools/export.py /path/to/delivery"""
import base64, json, mimetypes, re, sys, zipfile
from pathlib import Path
from subprocess import run
root=Path(__file__).resolve().parent.parent
dest=Path(sys.argv[1]).resolve()
assert not dest.is_relative_to(root)
dest.mkdir(parents=True,exist_ok=True)
run([sys.executable,'tools/build.py'],cwd=root,check=True)
run([sys.executable,'tools/check.py'],cwd=root,check=True)
def data(path):
    f=root/path.lstrip('/')
    return 'data:'+mimetypes.guess_type(f)[0]+';base64,'+base64.b64encode(f.read_bytes()).decode()
def read(path):return (root/path).read_text(encoding='utf-8')
s=read('index.html').replace('<body id="accueil">','<body id="accueil" data-offline>')
s=re.sub('<link [^>]+>', '',s)
s=re.sub(r'<img src="/assets/([^"]+).webp"',r'<img data-id="\1" src="/assets/\1.webp"',s)
s=s.replace('src="/accessibilite.js"','src="accessibilite.js"')
s=re.sub(r'src="(/[^"]+)"',lambda m:'src="'+data(m[1])+'"',s)
s=s.replace('href="/sections/"','href="#sections"').replace('href="/informations/"','href="https://hamra.atlasforge.space/informations/"')
s=re.sub('href="/sections/[^"]+/"','href="#sections"',s)
css=re.sub(r'url\(([^)]+)\)',lambda m:'url('+data(m[1])+')',read('style.css'))
s=s.replace('</head>','<style>'+css+'</style><!-- '+read('OFL.txt')+' --></head>')
for n in ('sections','echecs','app','accessibilite'):
    code=read(n+'.js')
    if n=='app':
        code=code.replace("const photo=id=>", """const photo=id=>'<img src="'+sportLinks.get(id).querySelector('img').src+'" alt="">'
// """)
    s=s.replace(f'<script defer src="{n}.js"></script>','').replace('</body>','<script>'+code+'</script></body>')
assert 'src="/' not in s
(dest/'Hamra-Annaba.html').write_text(s,encoding='utf-8')
with zipfile.ZipFile(dest/'Hamra-Annaba-sources.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in sorted(root.rglob('*')):
        if f.is_file() and not any(x in f.parts for x in ['.git','.openai','.vercel','node_modules','__pycache__']) and not f.name.startswith('.env'):
            z.write(f,f.relative_to(root))
