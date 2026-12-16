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
    return f'''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} | DijiMedu</title><meta name="description" content="{e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{BASE+url}"><link rel="icon" href="/papi-head.png"><meta property="og:type" content="{'article' if kind=='Article' else 'website'}"><meta property="og:site_name" content="DijiMedu"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{BASE+url}"><meta property="og:image" content="{image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{image}"><link rel="stylesheet" href="/assets/public-board.css?v=20261216b"><script defer src="/assets/class-games.js?v=1"></script><script type="application/ld+json">{jsontext(schema)}</script><script type="application/ld+json">{jsontext(breadcrumbs)}</script><link rel="stylesheet" href="/assets/class-games.css?v=1"></head><body><header class="dm-top"><div class="dm-wrap dm-nav"><a class="dm-brand" href="/"><img src="/papi-head.png" alt="" width="36" height="36">DijiMedu</a><a href="/blog/">Blog</a><a href="/blog/akilli-tahta-sunumlari/">Akıllı Tahta Sunumları</a><a href="/blog/ingilizce-oyunlari/">İngilizce Oyunları</a><a href="/etkinlikler/">PDF Etkinlikler</a><a href="/yillik-planlar/">Yıllık Planlar</a><a href="{APP}?ogretmenGiris=1">Öğretmen paneli</a></div></header><main class="dm-wrap dm-main">{bread(crumbs)}{content}</main><footer class="dm-wrap dm-foot"><a href="/hakkimizda/">Hakkımızda</a><a href="/yayin-ilkeleri/">Yayın ilkeleri</a><a href="/gizlilik/">Gizlilik</a><a href="/iletisim/">İletişim</a><p>© DijiMedu · Özgün İngilizce ders materyalleri</p></footer></body></html>'''
hub='/blog/ingilizce-oyunlari/'
arts=[APP+x for x in json.loads((ASSETS/'game-art.json').read_text())]
bank=json.loads((ASSETS/'board-words.json').read_text())
prep=json.loads((ASSETS/'game-prep.json').read_text())
for d,topic,prompt in zip(prep,['selamlaşma','isim ve duygular','renkler','sayılar','okul eşyaları','aile ve arkadaşlar','hayvanlar','günlük hareketler'],['Greet a friend and say goodbye.','Tell a friend your name and how you feel.','Find something blue.','Count the pencils.','Point to your bag.','Introduce a friend.','Act like a cat.','Show me how you jump.']):
    d.update(grade=1,book='1',topic=topic,prompt=prompt)
    bank[key(d)]=d['words']
units=prep+[d for d in rows if d['book']!='6c']
games=[
('Papi Kartopu Düellosu','45 saniye · 1–4 oyuncu','Ekrandaki kelimenin karşılığını seçerek kartopu at. Tur bitince en çok karıştırılan iki sözcüğü sınıfla tekrar et.'),
('Papi Dörtnala','2–4 oyuncu · 15 doğru','Doğru cevaplarla atını ilerlet. İlk 15 doğruya ulaşan yarışı kazanır. Sonraki turda yeni oyuncular seç.'),
('Kelime Golü','100 saniye · İlk 12 gol','Doğru anlamı seçerek gol at. Takımlar şut öncesinde kelimeyi sesli okusun, tur sonunda birer örnek cümle kursun.'),
('Halat Çekme','1’e 1 veya 2’ye 2','Üç seçenek arasından doğru karşılığı bul ve halatı kendi tarafına çek. Takım arkadaşları her soruda sırayla cevap versin.'),
('Kale Savaşları','100 saniye · İki takım','Kelimelerin anlamlarını bulup takımına puan kazandır. İlk maçta tek üniteyi, rövanşta önceki üniteleri de seçebilirsin.'),
('Papi Balıkçı','45 saniye · 1–3 oyuncu','İstenen kelimenin karşılığını taşıyan balığı yakala. Yanlış seçimde iki saniye beklersin. En çok doğru balığı yakalayan kazanır.')]
def href(d):return hub+str(d['grade'])+'-sinif/'+str(d['unit'])+'-'+slug(unitkind(d))+'-'+slug(d['title'])+'/'
def grade(g):return hub+str(g)+'-sinif/'
def name(d):return full(d)+(' · ÇYD' if d['book']=='7c' else '')
def pick(d):return (d['grade']*5+d['unit']-1)%6
def cover(d):return "/assets/topic-art/game-"+key(d)+".webp"
def tile(d):
    return f'<a class="dm-card" data-card href="{href(d)}"><img loading="lazy" src="{cover(d)}" alt="{e(name(d))} oyunları"><small>{d["grade"]}. sınıf · {d["unit"]}. {unitkind(d)}{" · ÇYD" if d["book"]=="7c" else ""}</small><strong>{e(d["title"])}</strong><span>{e(d["topic"])}</span></a>'
def grid(ds):return '<div class="dm-grid">'+''.join(map(tile,ds))+'</div>'
crumb=[('DijiMedu','/'),('Blog','/blog/'),('İngilizce Oyunları',hub)]
posts=[]
def publish(url,title,desc,body,trail,art,g=0,n=0):
    meta={'headline':title,'author':{'@type':'Organization','name':'DijiMedu'},'datePublished':date} if n else None
    save(url,shell(title,desc,url,body,'Article' if n else 'CollectionPage',BASE+art,trail,meta))
    posts.append(dict(u=url,t=title,d=desc,c='oyunlar',g=g,n=n))
for d in units:
    g,u=d['grade'],d['unit'];topic=e(d['topic']);title=e(d['title']);label=e(name(d));k=pick(d)
    heading= name(d)+' Oyunları'
    supplement=g>10 or d['book']=='7c'
    info=('Bu konu için aşağıdaki sınıf etkinliğini ve PDF’yi kullanabilirsiniz. Uygulamada bu programın birebir ünite seçimi doğrulanmadı. Oyun menüsünde mevcut sınıf ve üniteler gösterilir.' if supplement else ('1. sınıf içerikleri DijiMedu’nun hazırlık çalışmalarıdır.' if g==1 else 'Öğretmen panelinde Sınıf Oyunları’nı açın. Oyunu seçip '+str(g)+'. sınıf ve '+str(u)+'. üniteyi işaretleyin.'))
    desc=f"{name(d)} oyunları ile {d['topic']} konusunu pekiştirin. Akıllı tahta için oyun önerileri, kelime eşleştirme ve sınıf içi konuşma etkinliği."
    words=bank[key(d)]+(d['words'] if g>10 else [])
    short=[w for w in words if len(w[0])<23 and len(w[0])>2 and not w[0].endswith(('!','?','.'))]
    chosen=[]
    for w in sorted(short,key=lambda w:w not in d['words']):
        if w[1] not in [x[1] for x in chosen] and w[0] not in [x[0] for x in chosen]:chosen.append(w)
        if len(chosen)==4:break
    assert len(chosen)==4,key(d)
    options=[[1,3,0,2],[2,0,3,1],[3,2,0,1]][(g+u)%3]
    pairs=''.join(f'<li><b>{i+1}. {e(w[0])}</b><span>{chr(65+i)}. {e(chosen[options[i]][1])}</span></li>' for i,w in enumerate(chosen))
    answers=' · '.join(f'{i+1}–{chr(65+options.index(i))}' for i in range(4))
    def game(i):
        t,b,p=games[i]
        return f'<div class="dm-card play"><img src="{arts[i]}" loading="lazy" alt="{t} oyun kapağı"><small>{b}</small><h3>{t}</h3><p>{p}</p><button class="dm-btn" data-game="{t}" aria-label="{t} oyununa başla">▶ Başla</button></div>'
    cards=''.join(game((k+i)%6) for i in range(6))
    bonus=next((w for w in short if w not in chosen and len(w[0])>=4 and ' ' not in w[0]),short[-1])
    masked=' '.join(ch if j==0 or j==len(bonus[0])-1 or not ch.isalpha() else '_' for j,ch in enumerate(bonus[0]))
    resources=f'<p><a href="{path(d)}">{title} akıllı tahta sunumu</a> · <a href="/assets/board-pdf/{key(d)}.pdf">Kelime PDF’sini aç</a></p>' if g>1 else ''
    model=f'<blockquote lang="en">{e(d["example"])}<small lang="tr">{e(d["translation"])}</small></blockquote>' if g>1 else ''
    activity=('Öğretmen yönergeyi sesli okusun. Öğrenciler bir hareket, nesne veya kısa bir sözle karşılık versin.' if g<=4 else 'İki kişilik gruplar kurun. Her grup eşleştirmeden iki ifade seçsin ve aşağıdaki yönergeye göre kısa bir konuşma hazırlasın.' if g<=8 else 'Öğrenciler bir dakika hazırlansın. Her öğrenci görüşünü iki hedef kelimeyle açıklasın ve arkadaşına bir takip sorusu yöneltsin.')
    others=[x for x in units if x['book']==d['book'] and x!=d]
    others.sort(key=lambda x:abs(x['unit']-u))
    body=f'''<article><div class="dm-hero"><div><div class="dm-eyebrow">İngilizce · Sınıf oyunları</div><h1>{e(heading)}</h1><p>{label} oyunları için dersin odağı <strong>{topic}</strong>. Dört kelimeyi eşleştirin, ardından akıllı tahtada sınıfınızla oynayacağınız oyunu seçin.</p><a class="dm-btn" href="#oyunlar">Oyunları seç ↓</a> <a href="#etkinlik">Eşleştirmeye git</a></div><figure><img class="cover" src="{cover(d)}" alt="{label} İngilizce oyunları"><figcaption>{games[k][0]} · {games[k][1]}<br><button class="dm-btn" data-game="{games[k][0]}">▶ Başla</button></figcaption></figure></div>
<section id="oyunlar" class="dm-section"><h2>{title} için akıllı tahtada oyun önerileri</h2><p>{info}</p><div class="dm-grid">{cards}</div></section>
<section id="etkinlik" class="dm-section"><h2>{label} kelime eşleştirme oyunu</h2><p>Tahtadaki İngilizce ifadeleri Türkçe karşılıklarıyla eşleştirin. İki takım cevaplarını aynı anda göstersin. Her doğru eşleşme bir puan.</p><ol class="practice">{pairs}</ol><details><summary>Cevapları göster</summary><b>{answers}</b></details><h3>{title} için bonus soru</h3><p>“{e(bonus[1])}” anlamına gelen İngilizce kelimeyi bulabilir misin? İlk ve son harf ipucu olsun.</p><p class="prompt" lang="en">{e(masked)}</p><details><summary>Kelimeyi göster</summary><b lang="en">{e(bonus[0])}</b></details><h3>{title} konuşma turu</h3><p>{activity}</p><p class="prompt" lang="en">{e(d['prompt'])}</p>{model}{resources}</section>
<section class="dm-section"><h2>Diğer {g}. sınıf İngilizce oyunları</h2>{grid(others[:3])}<p><a href="{grade(g)}">Tüm {g}. sınıf oyun rehberleri →</a></p></section></article>
<dialog aria-labelledby="welcome"><button class="close" aria-label="Kapat">×</button><img width="92" height="92" src="/papi-head.png" alt="Papi"><h2 id="welcome">Oynamaya hazır mısın öğretmenim?</h2><strong id="choice"></strong><p>Ücretsiz öğretmen hesabını aç, sınıf oyunlarını yıl boyunca ücretsiz kullan!</p><a class="dm-btn" href="{APP}?rol=ogretmen">Hemen ücretsiz üye ol →</a><small>E-posta doğrulaması ve öğretmen onayından sonra Sınıf Oyunları’ndan oyunu seçebilirsin.</small><hr><a href="{APP}?ogretmenGiris=1">Hesabım var · Öğretmen girişi</a></dialog><noscript><a href="{APP}?rol=ogretmen">Ücretsiz öğretmen kaydı</a></noscript>'''
    publish(href(d),heading,desc,body,crumb+[(f'{g}. sınıf',grade(g)),(d['title'],None)],cover(d),g,u)
links=''
for g in range(1,13):
    ds=[x for x in units if x['grade']==g]
    t=f'{g}. Sınıf İngilizce Oyunları'
    desc=f'{g}. sınıf İngilizce akıllı tahta oyunları için '+', '.join(x['title'] for x in ds[:3])+' ve diğer konularda kelime yarışmaları, eşleştirme ve konuşma çalışmaları.'
    links+=f'<a class="dm-btn secondary" href="{grade(g)}">{g}. sınıf</a>'
    body=f'<div class="dm-section"><h1>{t}</h1><p>{e(desc)}</p><a href="{hub}">Tüm sınıflar →</a></div>'
    for b in dict.fromkeys(x['book'] for x in ds):
        group='Çoklu Yabancı Dil temaları' if b=='7c' else 'Hazırlık konuları' if b=='1' else 'Tema ve ünite oyunları'
        body+=f'<section class="dm-section"><h2>{group}</h2>'+grid([x for x in ds if x['book']==b])+'</section>'
    publish(grade(g),t,desc,body,crumb+[(t,None)],cover(ds[0]),g)
title='İngilizce Oyunları ve Akıllı Tahta Sınıf Oyunları'
desc='Sınıfına ve ünitenin adına göre İngilizce oyunları bul. Papi Balıkçı, Kartopu Düellosu, Kelime Golü ve takım oyunlarıyla kelimeleri tekrar et.'
body=f'<div class="dm-hero"><div><span class="dm-eyebrow">DijiMedu · Öğretmenler için</span><h1>{title}</h1><p>{desc}</p><div class="dm-actions">{links}</div></div><figure><img class="cover" src="/assets/topic-art/game-8-1.webp" alt="DijiMedu İngilizce oyunları"></figure></div><section class="dm-section"><h2>Ünite veya tema bul</h2><input type="search" class="dm-search" placeholder="Örnek: 8. sınıf Friendship" aria-label="Sınıf, tema veya ünite ara"><p role="status"></p>'+grid(units)+'</section>'
publish(hub,title,desc,body,crumb,cover(units[0]))
assert len(set(p['u'] for p in posts))==len(posts)
index=ASSETS/'blog-index.json'
data=json.loads(index.read_text())
data['categories']=[x for x in data['categories'] if x['id']!='oyunlar']+[dict(id='oyunlar',name='İngilizce Oyunları')]
data['posts']=[x for x in data['posts'] if x['c']!='oyunlar']+posts
index.write_text(jsontext(data))
ns='{http://www.sitemaps.org/schemas/sitemap/0.9}'
ET.register_namespace('',ns[1:-1])
sm=ROOT/'sitemap.xml'
tree=ET.parse(sm);r=tree.getroot()
for node in list(r):
    if node.findtext(ns+'loc','').startswith(BASE+hub):r.remove(node)
for p in posts:
    n=ET.SubElement(r,ns+'url');ET.SubElement(n,ns+'loc').text=BASE+p['u'];ET.SubElement(n,ns+'lastmod').text=date
tree.write(sm,encoding='UTF-8',xml_declaration=True)
blog=BLOG/'index.html';s=blog.read_text()
s=re.sub('<!--games-start-->.*?<!--games-end-->','',s,flags=re.S)
if '>İngilizce Oyunları</button>' not in s:s=s.replace('<button aria-pressed="true">Tümü</button>','<button aria-pressed="true">Tümü</button><button aria-pressed="false">İngilizce Oyunları</button>')
banner=f'<section style="display:flex;flex-wrap:wrap;align-items:center;background:#182843;color:white;margin:16px 0;padding:22px;border-radius:22px;gap:20px"><div style="flex:1;min-width:min(240px,100%)"><h2 style="color:white;margin:0">İngilizce sınıf oyunları</h2><p style="color:white">Üniteni seç, kelimeleri tekrar et ve akıllı tahtada sınıf yarışması başlat.</p><a class="start" style="display:inline-block;background:#cc3045;color:white" href="{hub}">Oyunlara göz at →</a></div><img src="{cover(units[0])}" style="width:min(210px,100%);border-radius:16px" alt="DijiMedu İngilizce oyunları"></section>'
s=s.replace('<section style="background:#fff;border:1px solid #f0c5c5','<!--games-start-->'+banner+'<!--games-end--><section style="background:#fff;border:1px solid #f0c5c5',1)
cards=''.join(f'<article data-cat="İngilizce Oyunları" data-tags="{e(" ".join(x["title"] for x in units if x["grade"]==p["g"]))}"><span class="tag">İngilizce Oyunları</span><h3><a href="{p["u"]}">{e(p["t"])}</a></h3><p>{e(p["d"])}</p></article>' for p in posts if not p['n'] and p['g'])
s=s.replace('<section class="group">','<!--games-start--><section class="group"><h2>İngilizce Oyunları</h2><div class="cards">'+cards+'</div></section><!--games-end--><section class="group">',1)
assert hub in s
blog.write_text(s)
