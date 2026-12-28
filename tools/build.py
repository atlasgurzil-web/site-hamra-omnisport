"""Regenerate the static site with Python 3, no network or packages required."""
import json, os, re, unicodedata
from pathlib import Path
from html import escape as h
from urllib.parse import urlparse

os.chdir(Path(__file__).resolve().parent.parent)
base = 'https://hamra.atlasforge.space'
def read(name): return Path(name).read_text(encoding='utf8')
def write(name,text):
    file=Path(name)
    file.parent.mkdir(parents=True,exist_ok=True)
    file.write_text(text,encoding='utf8')
def data(name): return json.loads(read(name+'.js').split('=',1)[1])
sections=data('sections')
events=data('echecs')
def slug(s):
    name={'petanque':'petanque','plongee':'plongee-sous-marine'}.get(s['id'],s['name'])
    return unicodedata.normalize('NFKD',name).encode('ascii','ignore').decode().lower().replace(' ','-')
def path(s): return '/sections/'+slug(s)+'/'
def label(s):return {'petanque':'Pétanque','plongee':'Plongée sous-marine'}.get(s['id'],s['name'])
def ar(t):return '<bdi lang="ar" dir="rtl">'+h(t)+'</bdi>'
def link(url,text):
    assert urlparse(url).scheme=='https'
    return f'<a href="{h(url)}" target="_blank" rel="noopener noreferrer">{h(text)}</a>'
def jsonld(obj):
    return '<script type="application/ld+json">'+json.dumps({'@context':'https://schema.org',**obj},ensure_ascii=False).replace('<','\\u003c')+'</script>'
def head(url,title,desc,image='/assets/partage.jpg',extra='',index=True):
    meta=f'''<title>{h(title)}</title>
<meta name="description" content="{h(desc)}">
<meta name="theme-color" content="#e10610">
<link rel="icon" sizes="48x48" href="/assets/icon-48.png">
<link rel="icon" sizes="96x96" href="/assets/icon-96.png">
<link rel="apple-touch-icon" href="/assets/icon-180.png">
<link rel="alternate" type="text/plain" title="Guide du club pour les assistants IA" href="/llms.txt">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/barlow.ttf" as="font" type="font/ttf" crossorigin>
<link rel="stylesheet" href="/style.css">'''
    if not index:return meta+'\n<meta name="robots" content="noindex,follow">'
    return meta+f'''
<link rel="canonical" href="{base+url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:site_name" content="HAMRA Annaba">
<meta property="og:locale" content="fr_DZ">
<meta property="og:type" content="website">
<meta property="og:url" content="{base+url}">
<meta property="og:title" content="{h(title)}">
<meta property="og:description" content="{h(desc)}">
<meta property="og:image" content="{base+image}">
<meta property="og:image:alt" content="Illustration · {h(title)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{h(title)}">
<meta name="twitter:description" content="{h(desc)}">
<meta name="twitter:image" content="{base+image}">
{extra}'''
brand='<a class="brand" href="/"><img width="59" height="59" src="/assets/icon-180.png" alt=""><span>Hamra Annaba<small>Club omnisports</small></span></a>'
skip='<a class="skip" href="#contenu">Aller au contenu</a>'
access=read('tools/access.html')
def sponsor_strip(prefix):
    return f'<a class="sponsor-strip" href="{prefix}#partenaires"><strong>Partenaires du club</strong><span class="logos"><img src="/assets/atlasforge.svg" width="365" height="76" alt="AtlasForge"><i aria-hidden="true"></i><img src="/assets/nearcraft.svg" width="320" height="76" alt="Nearcraft"></span></a>'
def page(meta,body):
    return f'''<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
{meta}</head><body class="inner">{skip}{access}
<header><div class="wrap bar">{brand}<a class="red" href="/sections/">Nos 23 sections</a></div></header>
<main class="wrap block" id="contenu" tabindex="-1">{body}</main>
{sponsor_strip('/')}
<footer><div class="wrap row">{brand}<a href="/#club">Le club</a><a href="/sections/">Annuaire</a><a href="/informations/">Informations et confidentialité</a></div></footer>
</body></html>'''
def card(s):
    return f'''<a class="card" data-sport="{s['id']}" href="{path(s)}"><img src="/assets/{s['id']}.webp" loading="lazy" decoding="async" alt=""><b>{h(label(s))}</b>{ar(s['ar'])}<span aria-hidden="true">+</span></a>'''
def crumbs(s):
    parts=[('Accueil','/'),('Sections','/sections/'),(s['name'],path(s))]
    return jsonld({'@type':'BreadcrumbList','itemListElement':[{'@type':'ListItem','position':i,'name':n,'item':base+u} for i,(n,u) in enumerate(parts,1)]})
def chess():
    out='''<section class="results"><h2>École d’échecs</h2>
<p>Les séances ont lieu le mardi à 17 h et le samedi à 10 h au Tennis Club d’Annaba, salle Set &amp; Match, face au Consulat de France. Le tarif est de 2 000 DA par mois sans engagement. Apportez un extrait de naissance et des photos d’identité.</p>
<p>Pour les inscriptions, contactez M. Bentboula au <a href="tel:+213669546680">0669 54 66 80</a> ou <a href="sms:+213669546680">par SMS</a>. <a href="https://maps.google.com/?q=Tennis+Club+Annaba">Voir la salle sur Google Maps</a></p>
<h2>Les 29 tournois</h2><label hidden id="mode">Afficher les tournois<select id="filter"><option>Tous</option><option>En salle</option><option>En ligne</option></select></label>'''
    for e in events:
        out+=f'<details data-mode="{2 if e["online"] else 1}"><summary>{h(e["date"])} · {h(e["name"])}</summary><p>{h(e["place"])} · {e["n"]} joueurs · {h(e["fmt"])}</p><p>{h(e["result"])}</p>'
        if e['rank']:out+='<ol>'+''.join(f'<li>{h(n)} · {h(str(p))} pts</li>' for n,p in e['rank'])+'</ol>'
        if e['url']:out+=link(e['url'],'Résultats complets')
        out+='</details>\n'
    return out+'</section><script defer src="/filtre.js"></script>'
org={'@type':'SportsOrganization','@id':base+'/#club','name':'HAMRA Annaba','alternateName':'حمراء عنابة','url':base+'/','logo':base+'/assets/icon-512.png','foundingDate':'1944-09-26','location':{'@type':'City','name':'Annaba','containedInPlace':{'@type':'Country','name':'Algérie'}},'sport':[s['name'] for s in sections]}
home=read('tools/home.html')
meta=head('/','HAMRA Annaba | Club omnisports et 23 sections à Annaba','Découvrez les 23 sections du HAMRA Annaba, leurs responsables, les inscriptions, les résultats et l’histoire du club omnisports algérien fondé en 1944.',extra=jsonld(org)+jsonld({'@type':'WebSite','name':'HAMRA Annaba','url':base+'/','inLanguage':'fr-DZ'}))
meta+='''<link rel="preload" as="image" href="/assets/hero-960.webp" media="(max-width:700px)" fetchpriority="high">
<link rel="preload" as="image" href="/assets/hero-1920.webp" media="(min-width:701px)" fetchpriority="high">'''
home=home[:home.index('<title>')]+meta+'\n'+home[home.index('<script defer'):]
home=home.replace('<header>',skip+access+'<header>').replace('<main>','<main id="contenu" tabindex="-1">').replace('src="logo.png"','src="/assets/icon-180.png" width="59" height="59"').replace('src="/assets/icon-180.png" width="59" height="59" alt="Blason','src="/logo.png" width="325" height="325" loading="lazy" alt="Blason')
home=home.replace('<div id="cards"></div>','<div id="cards">\n'+'\n'.join(map(card,sections))+'\n</div>')
home=home.replace('<button id="credits">','<a href="/sections/">Annuaire</a><a href="/informations/">Confidentialité</a><button id="credits">')
home=home.replace('<div id="cards">','<noscript><p><a class="link" href="/sections/">Voir l’annuaire des 23 sections</a></p></noscript><div id="cards">')
home=home.replace('<nav id="nav">','<nav id="nav" aria-label="Navigation principale">')
home=home.replace('<!-- partenaires -->',sponsor_strip(''))
write('index.html',home)
directory='<div class="tag">HAMRA Annaba</div><h1>Nos 23 sections</h1><p>Retrouvez chaque discipline et son responsable. Ouvrez la fiche pour consulter les informations de la section.</p><div class="listing">'
for i,s in enumerate(sections):
    name,person,id=s['name'],s['person'],s['id']
    directory+=f'<a class="item" href="{path(s)}"><img src="/assets/{id}.webp" alt="" loading="lazy"><div><strong>{h(name)}</strong> {ar(s["ar"])}<small>Responsable · {ar(person)}</small></div></a>\n'
    image='/sports/'+id+'.jpg'
    desc=f'{name} au HAMRA Annaba ({s["ar"]}). Responsable de section · {person}. '+(s.get('title') or 'Découvrez la discipline et les autres sections du club.')
    meta=head(path(s),name+' à Annaba | HAMRA Annaba',desc,image,crumbs(s))
    body=f'''<div class="crumb"><a href="/">Accueil</a> / <a href="/sections/">Sections</a> / {h(name)}</div>
<article class="profile"><img class="feature" src="{image}" fetchpriority="high" alt="Illustration de la discipline · {h(name)}">
<div><h1>{h(name)}</h1><div class="arabic">{ar(s['ar'])}</div><div class="person"><span>Responsable de section</span>{ar(person)}</div>'''
    if s.get('title'):body+='<h2>'+h(s['title'])+'</h2>'
    body+='<p>'+h(s['p'])+'</p>'
    if s.get('q'):body+='<p>'+h(s['q'])+'</p>'
    if s.get('url'):body+='<p>'+link(s['url'],s['ref'])+'</p>'
    body+='<small>Photo d’illustration · '+link(s['photo'],'Pexels')+'</small></div></article>'
    if id=='echecs':body+=chess()
    nxt=sections[(i+1)%len(sections)]
    body+=f'<div class="adjacent"><a href="/sections/">Toutes les sections</a><a href="{path(nxt)}">À découvrir · {label(nxt)}</a></div>'
    write(path(s)[1:]+'index.html',page(meta,body))
write('sections/index.html',page(head('/sections/','Annuaire des 23 sections sportives | HAMRA Annaba','Football, natation, karaté, échecs, voile et autres disciplines du HAMRA Annaba. Consultez les noms des responsables en arabe et les fiches de chaque section.'),directory+'</div>'))
info='''<div class="results"><h1>Informations et confidentialité</h1>
<h2>Le site</h2><p>Ce site présente les activités du HAMRA Annaba, club omnisports d’Annaba en Algérie. Il est hébergé sur Vercel. Le club a communiqué les noms des responsables, les intitulés des sections et les résultats d’échecs.</p>
<h2>Vos données</h2><p>Le site ne propose ni compte ni formulaire de collecte. La recherche dans l’annuaire s’effectue sur votre appareil. Si vous changez les réglages d’accessibilité, vos préférences restent dans le stockage local de ce navigateur. Le bouton Réinitialiser rétablit les réglages de départ. Le site n’intègre aucun outil publicitaire ou de mesure d’audience. L’hébergeur peut traiter des informations techniques de connexion, dont l’adresse IP, pour servir et protéger le site. Consultez la <a href="https://vercel.com/legal/privacy-policy">politique de Vercel</a>.</p>
<p>Les liens externes ouvrent des services tiers qui appliquent leurs propres règles. Les appels et SMS sont envoyés depuis votre téléphone. Pour corriger une information sur une section, adressez-vous au responsable désigné dans <a href="/sections/">l’annuaire du club</a>.</p>
<h2>Images et typographie</h2><p>Le visuel d’accueil est une création par IA avec des sportifs fictifs. Les photos illustrent chaque discipline sous <a href="https://www.pexels.com/license/">licence Pexels</a>. Chaque fiche renvoie à la photographie d’origine. Le blason est celui du club. Police Barlow Condensed de Jeremy Tribby sous <a href="/OFL.txt">licence SIL Open Font License</a>.</p></div>'''
write('informations/index.html',page(head('/informations/','Informations et confidentialité | HAMRA Annaba','',index=False),info))
write('404.html',page(head('','Page introuvable | HAMRA Annaba','',index=False),'<div class="tag">Erreur 404</div><h1>Page introuvable</h1><p>Retrouvez le club et les 23 disciplines dans l’annuaire.</p><div class="buttons"><a class="red" href="/">Accueil</a><a class="link" href="/sections/">Voir les sections</a></div>'))
urls=['/','/sections/']+[path(s) for s in sections]
assert len(set(urls))==25
write('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+''.join('  <url><loc>'+base+u+'</loc></url>\n' for u in urls)+'</urlset>\n')
write('robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+base+'/sitemap.xml\n')

# Only reuse information already rendered on public pages.
intro = """# HAMRA Annaba — Club omnisports

> Club omnisports fondé le 26 septembre 1944 à Annaba, en Algérie. Le HAMRA compte 23 sections. Les noms des responsables sont en arabe. Les horaires, tarifs et contacts de l’école d’échecs concernent uniquement cette école.

## Repères

- [Accueil](https://hamra.atlasforge.space/): histoire et palmarès du club.
- [Partenaires](https://hamra.atlasforge.space/#partenaires): AtlasForge et Nearcraft.
- [Annuaire](https://hamra.atlasforge.space/sections/): noms des 23 disciplines et de leurs responsables.
- [Texte complet](https://hamra.atlasforge.space/llms-full.txt): synthèse du club, fiches des sections et résultats des tournois.
- [Plan du site](https://hamra.atlasforge.space/sitemap.xml): adresses canoniques.

## Disciplines
"""
write('llms.txt',intro+'\n'+''.join(f'- [{s["name"]} · {s["ar"]}]({base+path(s)})\n' for s in sections))
full = intro.split('## Repères')[0]+"""## Histoire et palmarès

Source : https://hamra.atlasforge.space/

Fondé sous le nom d’Union sportive musulmane de Bône, le club devient USM Annaba après l’indépendance et adopte le nom de HAMRA Annaba en 1969.

- 1964, football. Champion d’Algérie face au NA Hussein Dey (1–0).
- 1968, handball. Doublé en championnat et Coupe d’Algérie.
- 1972, football. Coupe d’Algérie face à l’USM Alger (2–0 après prolongation).

## Partenaires

- AtlasForge — création de sites web, solutions d’intelligence artificielle et automatisation des tâches.
- Nearcraft — externalisation de services pour les entreprises (outsourcing).

## Sections et responsables
"""
for s in sections:
    full+=f'\n### {s["name"]} · {s["ar"]}\n\nSource : {base+path(s)}\n\nResponsable de section : {s["person"]}\n\n{s["p"]} {s.get("q","")}'.rstrip()+'\n'
    if s['id']=='echecs':
        full+='\nÉcole d’échecs uniquement. Contact pour les cours : M. Bentboula, 0669 54 66 80. Mardi à 17 h et samedi à 10 h, Tennis Club d’Annaba, salle Set & Match. 2 000 DA par mois sans engagement. Prévoir un extrait de naissance et des photos d’identité.\n'
full+='\n## Échecs · Résultats des 29 tournois\n\nSource : '+base+'/sections/echecs/\n\n'
for e in events:
    full+=f'- {e["date"]} · {e["name"]} · {e["place"]} · {e["n"]} joueurs · {e["result"]}\n'
write('llms-full.txt',full)
