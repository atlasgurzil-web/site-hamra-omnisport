"""Test public crawler access via ordinary HTTP. Does not prove indexing."""
import concurrent.futures, json, subprocess, urllib.robotparser
from pathlib import Path
from xml.etree import ElementTree as ET
root=Path(__file__).resolve().parent.parent
domain='https://hamra.atlasforge.space'
agents=['OAI-SearchBot','ChatGPT-User','Claude-SearchBot','PerplexityBot','Googlebot']
def get(url,agent):
    content=subprocess.check_output(['curl','-fsS','--retry','2','--max-time','15','--retry-all-errors','-A',agent+' (HAMRA public access check)',url])
    assert content,url
    return content
rules=urllib.robotparser.RobotFileParser()
rules.parse(get(domain+'/robots.txt',agents[0]).decode().splitlines())
assert domain+'/sitemap.xml' in rules.site_maps()
pages=[node.text for node in ET.fromstring(get(domain+'/sitemap.xml',agents[0])).findall('.//{*}loc')]
assert len(set(pages))==25
data=json.loads((root/'sections.js').read_text().split('=',1)[1])
for agent in agents:
    assert all(rules.can_fetch(agent,u) for u in pages+[domain+'/llms.txt',domain+'/llms-full.txt']),agent
def compare(pair):
    agent,url=pair
    name=url[len(domain)+1:]
    if url.endswith('/'):name+='index.html'
    assert get(url,agent)==(root/name).read_bytes(),pair
checks=[(a,domain+path) for a in agents for path in ['/','/robots.txt','/sitemap.xml','/llms.txt','/llms-full.txt','/sections/','/sections/football/']]
checks.extend((agents[0],url) for url in pages if (agents[0],url) not in checks)
with concurrent.futures.ThreadPoolExecutor(4) as pool:list(pool.map(compare,checks))
for s in data:
    assert all(x in (root/'llms-full.txt').read_text() for x in [s['ar'],s['name'],s['person']])
print(len(checks),'HTTP comparisons OK;',len(pages),'HTML pages accessible without JS;',len(agents),'simulated user agents. No indexing claim.')
