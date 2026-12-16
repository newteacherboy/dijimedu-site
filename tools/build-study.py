from pathlib import Path
from html import escape
import json, re, textwrap, unicodedata, hashlib

import xml.etree.ElementTree as ET
ROOT=Path(__file__).resolve().parents[1]
ASSETS=ROOT/'assets'; BLOG=ROOT/'blog'; INDEX=BLOG/'akilli-tahta-sunumlari'
BASE='https://dijimedu.com'; APP='https://app.dijimedu.com/ingilizce/'
catalog=json.loads((ASSETS/'public-board-catalog.json').read_text())
date=catalog['revision']; rows=catalog['decks']
def e(s): return escape(str(s), quote=True)
def slug(s):
    s=str(s).lower().replace('ı','i').replace('ş','s').replace('ğ','g').replace('ç','c').replace('ö','o').replace('ü','u')
    s=unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode()
    return re.sub(r'[^a-z0-9]+','-',s).strip('-')
def unitkind(d):return 'Ünite' if d['book'] in ['4','7','8','11','12'] else 'Tema'
def full(d):return f"{d['grade']}. Sınıf İngilizce {d['unit']}. {unitkind(d)} {d['title']}"
def key(d): return f"{d['book']}-{d['unit']}"
def path(d):
    if d['book']=='5' and d['unit']==1:return '/blog/ingilizce-5-sinif-1-unite-akilli-tahta-sunumu/'
    return f"/blog/{d['grade']}-sinif-ingilizce-{d['unit']}-{slug(unitkind(d))}-{slug(d['title'])}-akilli-tahta-sunumu/"
def gradeurl(grade):return f'/blog/akilli-tahta-sunumlari/{grade}-sinif/'
def coverpath(d):return f'/assets/smartboard-covers/{key(d)}-{slug(d["title"])}.webp'
def save(url,content):
    p=ROOT/url.strip('/')/'index.html'; p.parent.mkdir(parents=True,exist_ok=True);p.write_text(content,encoding='utf-8')
def jsontext(x):return json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
def bread(items):
    return '<nav class="dm-crumb" aria-label="Konum">'+' › '.join(f'<a href="{e(url)}">{e(name)}</a>' if url else e(name) for name,url in items)+'</nav>'
def shell(title,desc,url,content,kind='CollectionPage',image='/papi-head.png',crumbs=(),schema_extra=None):
    schema={"@context":"https://schema.org","@type":kind,"name":title,"description":desc,"url":BASE+url,"inLanguage":"tr-TR","image":image}
    if schema_extra:schema.update(schema_extra)
    breadcrumbs={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":name,"item":BASE+(href or url)} for i,(name,href) in enumerate(crumbs)]}
    return f'''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} | DijiMedu</title><meta name="description" content="{e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{BASE+url}"><link rel="icon" href="/papi-head.png"><meta property="og:type" content="{'article' if kind=='Article' else 'website'}"><meta property="og:site_name" content="DijiMedu"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{BASE+url}"><meta property="og:image" content="{image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{image}"><link rel="stylesheet" href="/assets/public-board.css?v=20261216b"><script defer src="/assets/study-blog.js?v=1"></script><script type="application/ld+json">{jsontext(schema)}</script><script type="application/ld+json">{jsontext(breadcrumbs)}</script><link rel="stylesheet" href="/assets/study-blog.css?v=1"></head><body><header class="dm-top"><div class="dm-wrap dm-nav"><a class="dm-brand" href="/"><img src="/papi-head.png" alt="" width="36" height="36">DijiMedu</a><a href="/blog/">Blog</a><a href="/blog/akilli-tahta-sunumlari/">Akıllı Tahta Sunumları</a><a href="/blog/ingilizce-oyunlari/">İngilizce Oyunları</a><a href="/blog/ingilizce-konu-anlatimi/">Konu Anlatımları</a><a href="/etkinlikler/">PDF Etkinlikler</a><a href="/yillik-planlar/">Yıllık Planlar</a><a href="{APP}?ogretmenGiris=1">Öğretmen paneli</a></div></header><main class="dm-wrap dm-main">{bread(crumbs)}{content}</main><footer class="dm-wrap dm-foot"><a href="/hakkimizda/">Hakkımızda</a><a href="/yayin-ilkeleri/">Yayın ilkeleri</a><a href="/gizlilik/">Gizlilik</a><a href="/iletisim/">İletişim</a><p>© DijiMedu · Özgün İngilizce ders materyalleri</p></footer></body></html>'''
hub='/blog/ingilizce-konu-anlatimi/'
cats={'grammar':'Dil Bilgisi','vocab':'Kelimeler','comm':'İletişim','pron':'Telaffuz'}
levels={'A1':'Başlangıç','A2':'Temel','B1':'Orta','B2':'Orta Üstü'}
rows=json.loads(Path('lessons.json').read_text())
rows.sort(key=lambda d:(d['level'],list(cats).index(d['category']),d['sort_no'] or 0,d['topic_name']))
def levelurl(l):return hub+l.lower()+'/'
def english(d):return d['topic_name'].split(' — ')[0]
def turkish(d):return d['topic_name'].split(' — ')[1]
def uid(d):return d['level'].lower()+'-'+d['category']+'-'+slug(english(d))
def addr(d):return levelurl(d['level'])+slug(english(d))+'/'
def art(d):return '/assets/topic-art/'+uid(d)+'.webp'
def tile(d):
    return f'<a class="dm-card" data-topic="{d["level"]} {cats[d["category"]]}" href="{addr(d)}"><img loading="lazy" width="960" height="540" src="{art(d)}" alt="{e(d["topic_name"])}"><small>{d["level"]} · {cats[d["category"]]}</small><strong lang="en">{e(english(d))}</strong><span>{e(turkish(d))}</span></a>'
crumb=[('DijiMedu','/'),('Blog','/blog/'),('Konu Anlatımları',hub)]
posts=[]
assert len({addr(d) for d in rows})==len(rows)
def publish(url,title,desc,body,trail,d,article=False):
    meta={'headline':title,'author':{'@type':'Organization','name':'DijiMedu'},'datePublished':date,'dateModified':date,'educationalLevel':d['level'],'mainEntityOfPage':BASE+url,'about':d['topic_name']} if article else None
    assert (ROOT/art(d)[1:]).is_file(),art(d)
    save(url,shell(title,desc,url,body,'Article' if article else 'CollectionPage',BASE+art(d),trail,meta))
    posts.append(dict(u=url,t=title,d=desc,c='konu-anlatimi'))
def practice(content,k,label):
    items=content[k]
    h=f'<section class="dm-section" id="{k}" data-set="{k}"><h2>{e(label)}</h2><p class="score" data-score aria-live="polite"></p>'
    for i,q in enumerate(items,1):
        prompt=q.get('soru') or q['sors']
        tr='<p>'+e(q['tr'])+'</p>' if q.get('tr') else ''
        h+=f'<fieldset><legend>{i}. {e(prompt)}</legend>{tr}<div class="choices"></div><button class="check dm-btn">Kontrol et</button><output aria-live="polite"></output></fieldset>'
    return h+'<button data-reset>Tekrar çöz</button></section>'
for d in rows:
    l=d['level'];c=cats[d['category']];content=d['content'];en=english(d);tr=turkish(d)
    title=f'{l} {en} Konu Anlatımı ve Testi'
    desc=f'{l} İngilizce {tr} ({en}) konu anlatımı, Türkçe karşılıklı 10 örnek cümle, 3 alıştırma ve açıklamalı 10 soruluk test.'
    text=content['anlatimHTML']
    assert not re.search(r'<(?!/?(?:td|b|i|tr|li|h3|p|th|ul|table|br)>)',text)
    text=text.replace('<table>','<div class="scroll"><table>').replace('</table>','</table></div>')
    examples=''.join(f'<div class="example"><b lang="en">{e(x["en"])}</b><button data-speak aria-label="{i}. örneği dinle">Dinle</button><span>{e(x["tr"])}</span></div>' for i,x in enumerate(content['ornekler'],1))
    dictionary=''.join(f'<div><dt lang="en">{e(k)}</dt><dd>{e(v["tr"])}'+(f' · {e(v["alt"])}' if v.get("alt") else '')+'</dd></div>' for k,v in content['kelimeSozlugu'].items())
    group=[x for x in rows if x['level']==l and x['category']==d['category']]
    ix=group.index(d)
    related=''.join(tile(x) for x in (group[ix+1:]+group[:ix])[:3])
    data=jsontext({k:content[k] for k in ('uygulama','test')})
    body=f'''<article><div class="dm-hero"><div><div class="dm-eyebrow">{l} İngilizce · {c}</div><h1>{e(d["topic_name"])}</h1><p>{e(desc)}</p><a class="dm-btn" href="#test">Testi çöz ↓</a></div><img class="cover" src="{art(d)}" width="960" height="540" alt="{e(d["topic_name"])} · {l} İngilizce"></div>
<div class="reading"><nav class="study-menu" aria-label="Ders bölümleri"><a href="#konu">Konu anlatımı</a><a href="#ornek">Örnek cümleler</a><a href="#sozluk">Sözlük</a><a href="#uygulama">Alıştırmalar</a><a href="#test">Test</a></nav>
<section id="konu" class="dm-section lesson"><h2>{e(tr)} konu anlatımı</h2>{text}</section>
<section id="ornek" class="dm-section"><h2>{e(en)} örnek cümleleri ve Türkçe anlamları</h2>{examples}</section>
<section id="sozluk" class="dm-section"><h2>Ders sözlüğü</h2><dl>{dictionary}</dl></section>
<noscript>Testi yanıtlamak için JavaScript’i etkinleştirin.</noscript>
{practice(content,'uygulama',tr+' alıştırmaları')}{practice(content,'test',en+' testi')}
<script type="application/json" id="questions">{data}</script>
<p><a href="{APP}">DijiMedu’da Ders Çalış bölümüne git →</a></p></div>
<section class="dm-section"><h2>Diğer {l} İngilizce konuları</h2><div class="dm-grid">{related}</div><p><a href="{levelurl(l)}">Tüm {l} dersleri →</a></p></section></article>'''
    publish(addr(d),title,desc,body,crumb+[(l,levelurl(l)),(en,None)],d,True)
nav='<nav class="study-menu">'+''.join(f'<a href="{levelurl(l)}">{l} · {v}</a>' for l,v in levels.items())+'</nav>'
for l in [None,*levels]:
    ds=[d for d in rows if not l or d['level']==l]
    title=(l or 'A1–B2')+' İngilizce Konu Anlatımları ve Testleri'
    desc=f"{l or 'A1–B2'} düzeyinde {len(ds)} İngilizce dersini dil bilgisi, kelimeler, iletişim ve telaffuz başlıklarında keşfet. Türkçe açıklamalar, örnek cümleler ve cevaplı testlerle çalış."
    h=f'<div class="dm-section"><h1>{title}</h1><p>{desc}</p>{nav}<input data-query class="dm-search" type="search" aria-label="Konu ara" placeholder="İngilizce veya Türkçe konu ara"><p role="status" data-results></p></div>'
    for lvl in levels:
        for cat,label in cats.items():
            group=[x for x in ds if x['category']==cat and x['level']==lvl]
            if group:h+=f'<section data-group class="dm-section"><h2>{lvl} İngilizce · {label}</h2><div class="dm-grid">'+''.join(map(tile,group))+'</div></section>'
    publish(levelurl(l) if l else hub,title,desc,h,crumb+([(l,None)] if l else []),ds[0])
index=ASSETS/'blog-index.json'
data=json.loads(index.read_text())
data['categories']=[x for x in data['categories'] if x['id']!='konu-anlatimi']+[dict(id='konu-anlatimi',name='Konu Anlatımları')]
data['posts']=[x for x in data['posts'] if x['c']!='konu-anlatimi']+posts
index.write_text(jsontext(data))
sm=ROOT/'sitemap.xml';tree=ET.parse(sm);r=tree.getroot()
ns='{http://www.sitemaps.org/schemas/sitemap/0.9}';ET.register_namespace('',ns[1:-1])
for node in list(r):
    if node.findtext(ns+'loc','').startswith(BASE+hub):r.remove(node)
for p in posts:
    n=ET.SubElement(r,ns+'url');ET.SubElement(n,ns+'loc').text=BASE+p['u'];ET.SubElement(n,ns+'lastmod').text=date
tree.write(sm,encoding='UTF-8',xml_declaration=True)
blog=BLOG/'index.html';s=blog.read_text()
s=re.sub('<!--study-start-->.*?<!--study-end-->','',s,flags=re.S)
s=s.replace('İngilizce Blogu – Akıllı Tahta Sunumları, Kelimeler ve PDF Etkinlikleri','İngilizce Blogu – A1–B2 Konu Anlatımları, Testler ve Akıllı Tahta')
if '>Konu Anlatımları</button>' not in s:s=s.replace('<button aria-pressed="true">Tümü</button>','<button aria-pressed="true">Tümü</button><button aria-pressed="false">Konu Anlatımları</button>')
banner=f'<section style="display:flex;flex-wrap:wrap;gap:20px;align-items:center;background:#eff5ff;border-radius:22px;padding:22px;margin:16px 0"><div style="flex:1;min-width:min(240px,100%)"><h2 style="margin:0">A1–B2 İngilizce konu anlatımları</h2><p>183 konu, Türkçe karşılıklı örnek cümleler ve açıklamalı testler</p><a class="start" style="display:inline-block" href="{hub}">Dersleri keşfet →</a></div><img style="width:min(270px,100%);border-radius:16px" src="{art(rows[0])}" alt="{e(english(rows[0]))}"></section>'
s=s.replace('<!--games-start-->','<!--study-start-->'+banner+'<!--study-end--><!--games-start-->',1)
cards=''.join(f'<article data-cat="Konu Anlatımları" data-tags="{e(" ".join(x["topic_name"] for x in rows if x["level"]==l))}"><span class="tag">{l} · {v}</span><h3><a href="{levelurl(l)}">{l} İngilizce Konu Anlatımları ve Testleri</a></h3><p>{sum(x["level"]==l for x in rows)} konu · Örnek cümleler, alıştırmalar ve testler</p></article>' for l,v in levels.items())
s=s.replace('<section class="group"><h2>Günlük hayatta İngilizce','<!--study-start--><section class="group"><h2>Konu Anlatımları</h2><div class="cards">'+cards+'</div></section><!--study-end--><section class="group"><h2>Günlük hayatta İngilizce',1)
assert s.count('<!--study-start-->')==2
blog.write_text(s)
print(len(posts),len(r))
