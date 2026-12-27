"""Validate canonical pages, links and metadata. --live also checks production."""
from html.parser import HTMLParser
from urllib.parse import urljoin,urlsplit
from xml.etree import ElementTree
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import sys,json,os,subprocess
os.chdir(Path(__file__).resolve().parent.parent)
base='https://hamra.atlasforge.space'
urls=[x.text for x in ElementTree.parse('sitemap.xml').findall('.//{http://www.sitemaps.org/schemas/sitemap/0.9}loc')]
assert len(urls)==len(set(urls))==25 and all(u.startswith(base+'/') for u in urls)
assert 'Sitemap: '+base+'/sitemap.xml' in Path('robots.txt').read_text()
class Doc(HTMLParser):
    def __init__(self,html):
        super().__init__()
        self.tags=[]
        self.ld=False
        self.title=False
        self.name=''
        self.feed(html)
    def handle_starttag(self,t,attrs):
        a=dict(attrs)
        self.tags.append((t,a))
        if t=='img':assert 'alt' in a
        self.ld=t=='script' and a.get('type')=='application/ld+json'
        self.title=t=='title'
    def handle_data(self,d):
        if self.ld:json.loads(d)
        if self.title:self.name=d
    def handle_endtag(self,t):
        self.ld=self.title=False
docs={};targets={};links=set();titles=set()
for u in urls+[base+'/informations/',base+'/404.html']:
    file=u[len(base)+1:]+('index.html' if u.endswith('/') else '')
    doc=Doc(Path(file).read_text())
    docs[u]=doc
    assert len([t for t,a in doc.tags if t=='h1'])==1,u
    assert doc.name and doc.name not in titles,u
    titles.add(doc.name)
    if u in urls:
        assert [a['href'] for t,a in doc.tags if a.get('rel')=='canonical']==[u],u
        assert any(a.get('name')=='description' and a['content'] for t,a in doc.tags),u
        assert any(a.get('property')=='og:url' and a['content']==u for t,a in doc.tags)
        assert not any('noindex' in a.get('content','') for t,a in doc.tags)
    targets[u]=file
for u,doc in docs.items():
    for t,a in doc.tags:
        target=a.get('href') or a.get('src') or (a.get('content') if a.get('property')=='og:image' else None)
        if not target:continue
        full=urljoin(u,target)
        if not full.startswith(base+'/'):continue
        path,_,anchor=full.partition('#')
        if anchor:assert any(x.get('id')==anchor for _,x in docs[path].tags),(u,anchor)
        if path in docs:
            if u==base+'/' and t=='a':links.add(path)
        else:
            name=urlsplit(path).path[1:]
            assert Path(name).is_file(),path
            targets[path]=name
assert set(urls)-{base+'/'}<=links
for file in ['llms-full.txt','robots.txt','sitemap.xml','assets/icon-192.png','assets/icon-512.png','filtre.js']:
    targets[base+'/'+file]=file
for f in ['site.webmanifest','vercel.json']:json.loads(Path(f).read_text())
print(len(urls),'canonical pages;',len(targets),'local targets OK')
if '--live' in sys.argv:
    def check(pair):
        u,file=pair
        if file=='404.html':return
        data=subprocess.check_output(['curl','-fsS','--max-time','20','--retry','2','--retry-all-errors',u])
        assert data==Path(file).read_bytes(),u
    with ThreadPoolExecutor(5) as pool:list(pool.map(check,targets.items()))
    for address,code in [(base+'/adresse-inexistante-test-404','404'),(base.replace('https','http')+'/','308')]:
        got=subprocess.check_output(['curl','-sSL' if code=='404' else '-sS','-o','/dev/null','-w','%{http_code}',address],text=True)
        assert got==code,(address,got)
    print('Production matches local files. HTTPS redirect and 404 OK.')
