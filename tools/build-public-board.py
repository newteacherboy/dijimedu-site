"""Generate static, crawlable smartboard articles from the reviewed original deck catalogue.
No textbook scans, protected book audio, API keys or teacher session data are exported.
Run from repository root: python tools/build-public-board.py
"""
from pathlib import Path
from html import escape
import json, re, textwrap, unicodedata, hashlib
from urllib.parse import urlencode
from board_pdf import pdf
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
    schema={"@context":"https://schema.org","@type":kind,"name":title,"description":desc,"url":BASE+url,"inLanguage":"tr-TR","image":BASE+image}
    if schema_extra:schema.update(schema_extra)
    breadcrumbs={"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":i+1,"name":name,"item":BASE+(href or url)} for i,(name,href) in enumerate(crumbs)]}
    return f'''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} | DijiMedu</title><meta name="description" content="{e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{BASE+url}"><link rel="icon" href="/papi-head.png"><meta property="og:type" content="{'article' if kind=='Article' else 'website'}"><meta property="og:site_name" content="DijiMedu"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{BASE+url}"><meta property="og:image" content="{BASE+image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{BASE+image}"><link rel="stylesheet" href="/assets/public-board.css?v=20261216b"><script defer src="/assets/public-board.js?v=20261216b"></script><script type="application/ld+json">{jsontext(schema)}</script><script type="application/ld+json">{jsontext(breadcrumbs)}</script></head><body><header class="dm-top"><div class="dm-wrap dm-nav"><a class="dm-brand" href="/"><img src="/papi-head.png" alt="" width="36" height="36">DijiMedu</a><a href="/blog/">Blog</a><a href="/blog/akilli-tahta-sunumlari/">Akıllı Tahta Sunumları</a><a href="/yillik-planlar/">Yıllık Planlar</a><a href="{APP}?ogretmenGiris=1">Öğretmen paneli</a></div></header><main class="dm-wrap dm-main">{bread(crumbs)}{content}</main><footer class="dm-wrap dm-foot"><a href="/hakkimizda/">Hakkımızda</a><a href="/yayin-ilkeleri/">Yayın ilkeleri</a><a href="/gizlilik/">Gizlilik</a><a href="/iletisim/">İletişim</a><p>© DijiMedu · Özgün İngilizce ders materyalleri</p></footer></body></html>'''






































# Same content with a closely related alternative edition is not a separate indexable URL.
aliases={}
for d in rows:
    if d['book']=='6c':aliases.setdefault(d['unit'],[]).append(d)
active=[d for d in rows if d['book']!='6c']
assert len({path(d) for d in active})==len(active)
assert set(d['grade'] for d in active)==set(range(2,13))
assert all(len(d['words'])>=4 and all(len(w)==2 and all(w) for w in d['words']) for d in active)
basecrumb=[('DijiMedu','/'),('Blog','/blog/'),('Akıllı Tahta Sunumları','/blog/akilli-tahta-sunumlari/')]
entries=[];urls={}
def card(d):
    return f'<a class="dm-card" data-board-card href="{path(d)}"><img src="{coverpath(d)}" width="1200" height="630" loading="lazy" alt="{e(full(d))} sunum kapağı"><small>{d["grade"]}. sınıf · {d["unit"]}. {unitkind(d)}{" · ÇYD" if d["book"]=="7c" else ""}</small><strong>{e(d["title"])}</strong><span>{e(d["topic"])}</span></a>'
def teacherlink(book,unit):return APP+'?'+urlencode({'ogretmenGiris':1,'board':book,'boardUnit':unit})
bank=json.loads((ASSETS/'board-words.json').read_text())
for d in active:
    grade,unit,title=d['grade'],d['unit'],d['title'];label=unitkind(d);heading=full(d)+' Akıllı Tahta Sunumu';url=path(d);img=coverpath(d)
    urls[url]=date
    words=bank[key(d)]+(d['words'] if grade>=11 else [])
    source='DijiMedu İngilizce kelime havuzu' if grade<11 else 'DijiMedu ek çalışma listesi'
    pdfurl='/assets/board-pdf/'+key(d)+'.pdf'
    pdf(ROOT/pdfurl[1:],full(d),words,source,BASE+url)
    links=[(d['book'],'Öğretmen panelinde ders kitabı sunumu')]
    if d['book']=='4':links=[('4m','MEB kitabı'),('4','Pasifik Yayınları')]
    if d['book']=='7':links=[('7','Bilim ve Kültür Yayınları'),('7m','MEB kitabı')]
    if d['book']=='8':links=[('8','Bilim ve Kültür Yayınları'),('8m','MEB kitabı')]
    if d['book']=='11':links=[('11','Spice Up · MEB'),('11y','Yıldırım Yayınları')]
    if d['book']=='6':links.append(('6c','ÇYD kitabı: '+aliases[unit][0]['title']))
    if d['book']=='12':links=[('12','Notifier')]
    protected=''.join(f'<a class="dm-btn secondary" href="{e(teacherlink(b,unit))}">{e(name)} →</a>' for b,name in links)
    related=[x for x in active if x['grade']==grade and x['book']==d['book'] and x['unit']!=unit]
    related=sorted(related,key=lambda x:abs(x['unit']-unit))[:3]
    intro=f"{full(d)} akıllı tahta sunumu ile {d['topic']} üzerine çalışabilirsiniz. Bu sayfada ders öncesi hazırlık için {len(words)} İngilizce kelime ve ifade, Türkçe karşılıkları ve sınıfta uygulayabileceğiniz bir konuşma görevi bulacaksınız."
    desc=f"{full(d)} akıllı tahta sunumuna ücretsiz öğretmen hesabınızla ulaşın. {len(words)} kelime ve ifade, yazdırılabilir PDF ve örnek ders etkinliği."
    focus=[w for w in words if w[0].casefold() in {v[0].casefold() for v in d['words']}]
    short=[w for w in words if len(w[0])>3 and len(w[0])<24 and not w[0].endswith(('.','?','!'))]
    chosen=list(dict.fromkeys(x[0] for x in focus+short+words))[:4]
    a,b,c,f=map(e,chosen)
    task=('Bir öğrenci kelimeyi söylesin, diğeri onu bir çizim ya da hareketle anlatsın. Sınıf doğru tahmini yaptıktan sonra roller değişsin.' if grade<=4 else 'İkili gruplarda bir öğrenci seçtiği ifadeyi adını söylemeden anlatsın. Arkadaşı doğru ifadeyi bulup yeni bir cümlede kullansın.' if grade<=8 else 'Öğrencilerden önce bireysel cevap yazmalarını, sonra bir arkadaşlarının cevabıyla karşılaştırmalarını isteyin. Ortak bir fikir ve bir görüş ayrılığı bulup İngilizce açıklasınlar.')
    chunks=''.join('<div class="pair"><b lang="en">'+e(x)+'</b><span>'+e(y)+'</span></div>' for x,y in words)
    sample=next(((x,y) for x,y in words if x.endswith(('.','?','!')) and len(x)>14 and x!=d['example']),None)
    more=f'<blockquote lang="en">{e(sample[0])}<small lang="tr">{e(sample[1])}</small></blockquote>' if sample else ''
    register=APP+'?rol=ogretmen'
    h=f'''<article><div class="dm-hero"><div><div class="dm-eyebrow">{grade}. Sınıf · {unit}. {label}{" · ÇYD" if d['book']=="7c" else ""}</div><h1>{e(heading)}</h1><p>{e(intro)}</p><a href="#kelimeler">Kelime listesi ve PDF ↓</a></div>
    <div class="board" id="sunum"><div class="bar">DijiMedu <span>Akıllı Tahta</span><span>⛶</span></div><div class="screen"><img class="cover" width="1200" height="630" src="{img}" alt="{e(full(d))} akıllı tahta sunumu kapağı"><button class="dm-btn start" data-join>▶ &nbsp; Başla</button></div><div class="tools">✎ Kalem　 ▰ Vurgu　 ◇ Silgi　 ↶ Geri al</div></div></div>
    <dialog aria-labelledby="join-title"><button aria-label="Kapat" class="close">×</button><img src="/papi-head.png" width="92" height="92" alt="Papi"><h2 id="join-title">Derse hazır mısın öğretmenim?</h2><p>Hemen ücretsiz üye ol, tüm akıllı tahta sunumlarını yıl boyunca ücretsiz kullan!</p><strong>{grade}. sınıf · {e(title)}</strong><a class="dm-btn" href="{register}">Ücretsiz öğretmen hesabı aç →</a><small>E-postanı doğrulayıp öğretmen erişimin onaylandığında sunumları açabilirsin.</small><hr><b>Hesabın var mı? Kodunla giriş yap</b><div class="choices">{protected}</div></dialog>
    <noscript><a href="{register}">Ücretsiz öğretmen kaydı</a> {protected}</noscript>
    <section class="dm-section"><h2>{e(title)} konusuna nasıl giriş yapılır?</h2><p>Tahtaya <b>{a}</b> ve <b>{b}</b> yazın. Öğrencilerden bu iki ifadenin “{e(title)}” başlığıyla ilişkisini tahmin etmelerini isteyin. Ardından şu örneği okuyun ve öğrencilerin tanıdığı ifadeleri işaretleyin.</p><div class="quotes"><blockquote lang="en">{e(d['example'])}<small lang="tr">{e(d['translation'])}</small></blockquote>{more}</div>
    <h3>{e(title)} konuşma etkinliği</h3><p class="prompt" lang="en">{e(d['prompt'])}</p><p>{task}</p><p><b>Çıkış sorusu</b> · “{c}” ve “{f}” ifadelerinden birini seç. Türkçe anlamını yaz ve {e(d['topic'])} konusuyla ilgili bir İngilizce cümlede kullan.</p></section>
    <section class="dm-section" id="kelimeler"><div class="dm-eyebrow">{e(source)} · {len(words)} kelime ve ifade</div><h2>{e(full(d))} kelimeleri ve Türkçe anlamları</h2><div class="dm-actions"><a class="dm-btn" href="{pdfurl}" target="_blank" rel="noopener">PDF aç ve yazdır ↗</a><a class="dm-btn secondary" href="{pdfurl}" download="DijiMedu-{slug(full(d))}.pdf">PDF indir ↓</a><button class="toggle dm-btn secondary" aria-pressed="false">Türkçeleri gizle</button></div>
    <p>İlk turda Türkçe karşılıkları gizleyin. Öğrenciler anlamını hatırlayamadıkları kelimeleri PDF üzerinde işaretlesin. İkinci turda sadece işaretli kelimeleri tekrar edin.</p><div class="pairs">{chunks}</div></section>
    <section class="dm-section"><h2>{e(full(d))} ders kitabı sunumuna nasıl ulaşırım?</h2><p>Başla düğmesiyle ücretsiz öğretmen kaydını açın. Hesabınız varsa öğretmen kodunuzla giriş yapın. Öğretmen panelinde <b>Akıllı Tahta Sunumları</b> bölümünden {grade}. sınıf kitabınızı ve {unit}. {label.lower()} olan <b>{e(title)}</b> bölümünü seçin.</p><p>Kitap sayfası üzerinde kalemle not alın, önemli ifadeleri vurgulayın. Dinleme kaydı veya cevap desteği olan etkinliklerde ilgili aracı açın. PDF kelime listesini üyelik gerekmeden indirebilirsiniz.</p><button class="dm-btn" data-join>Sunuma başla →</button></section>
<section class="dm-section"><h2>Diğer {grade}. sınıf İngilizce akıllı tahta sunumları</h2><div class="dm-grid">{''.join(card(x) for x in related)}</div><p><a href="{gradeurl(grade)}">{grade}. sınıf tüm İngilizce tema ve ünite sunuları →</a></p></section></article>'''
    save(url,shell(heading,desc,url,h,'Article',img,basecrumb+[(f'{grade}. Sınıf',gradeurl(grade)),(title,None)],{'headline':heading,'datePublished':date,'dateModified':date,'author':{'@type':'Organization','name':'DijiMedu'},'publisher':{'@type':'Organization','name':'DijiMedu'},'mainEntityOfPage':BASE+url}))
    entries.append({'u':url,'t':heading,'d':desc,'c':'akilli-tahta','g':grade,'n':unit})
grades=sorted(set(d['grade'] for d in active))
for grade in grades:
    data=[d for d in active if d['grade']==grade]
    url=gradeurl(grade);urls[url]=date
    title=f'{grade}. Sınıf İngilizce Akıllı Tahta Sunumları'
    desc=f'{grade}. sınıf İngilizce tema ve ünite bazlı ücretsiz akıllı tahta sunuları: '+', '.join(d['title'] for d in data[:3])+' ve diğer konular.'
    groups={}
    for d in data:groups.setdefault('ÇYD / farklı program' if d['book']=='7c' else 'Tema ve üniteler',[]).append(d)
    sections=''.join(f'<section class="dm-section"><h2>{e(group)}</h2><div class="dm-grid">{"".join(card(d) for d in ds)}</div></section>' for group,ds in groups.items())
    html=f'<div class="dm-hero"><div><span class="dm-eyebrow">İngilizce öğretmen materyalleri</span><h1>{title}</h1><p>{e(desc)} Kelime PDF’lerini indirin veya ücretsiz öğretmen hesabınızla sunumlara erişin.</p><a href="/blog/akilli-tahta-sunumlari/" class="dm-btn secondary">Tüm sınıflar</a></div><figure><img class="cover" src="{coverpath(data[0])}" width="1200" height="630" alt="{title}"></figure></div><label for="grade-search" class="dm-heading" style="display:block;margin-top:24px">Ünite veya tema ara</label><input class="dm-search" id="grade-search" data-board-search placeholder="Örnek: {e(data[0]["title"])}"><p data-search-status role="status"></p>{sections}'
    if grade==5:html+='<section class="dm-section"><h2>5. Sınıf ÇYD kitapları</h2><p>ÇYD kitaplarının tam tema listesi öğretmen panelinde bulunur. </p><a class="dm-btn secondary" href="'+e(APP+'?ogretmenGiris=1')+'">Öğretmen panelinde ÇYD kitaplarını aç →</a></section>'
    save(url,shell(title,desc,url,html,image=coverpath(data[0]),crumbs=basecrumb+[(f'{grade}. Sınıf',None)]))
    entries.append({'u':url,'t':title,'d':desc,'c':'akilli-tahta','g':grade})
hub='/blog/akilli-tahta-sunumlari/';urls[hub]=date
title='İngilizce Akıllı Tahta Sunumları – 2–12. Sınıf İngilizce Sunuları'
desc='2–12. sınıf İngilizce dersleri için ücretsiz interaktif akıllı tahta sunumları. Sınıf, tema, ünite ve uygun ders kitabı seçenekleri; kelimeler, örnek cümleler ve cevaplı etkinlikler.'
gradecards=''.join(f'<a class="dm-grade-button" data-grade="{g}" href="{gradeurl(g)}" aria-label="{g}. sınıf İngilizce sunumları, {sum(x["grade"]==g for x in active)} tema / ünite rehberi"><span class="dm-grade-number">{g}<span class="dm-grade-dot">.</span></span><span class="dm-grade-label">SINIF</span><span class="dm-grade-arrow" aria-hidden="true">›</span></a>' for g in grades)
allcards=''.join(card(d) for d in active)
hero=f'<div class="dm-hero"><div><span class="dm-eyebrow">İngilizce öğretmenleri için</span><h1>{title}</h1><p>{desc}</p><a class="dm-btn" href="#siniflar">Sınıfını seç ↓</a></div><figure><img class="cover" src="{coverpath(active[0])}" width="1200" height="630" alt="DijiMedu İngilizce akıllı tahta ders sunumu kapağı"></figure></div>'
save(hub,shell(title,desc,hub,hero+f'<section class="dm-section" id="siniflar"><h2>Sınıfına göre İngilizce ders sunuları</h2><div class="dm-grade-grid">{gradecards}</div></section><section class="dm-section"><h2>Tüm İngilizce tema ve ünite akıllı tahta sunumları</h2><label for="board-search">Sınıf, ünite, tema veya konu ara</label><input id="board-search" class="dm-search" data-board-search placeholder="Örnek: 8. sınıf Friendship"><p role="status" data-search-status></p><div class="dm-grid">{allcards}</div></section><section class="dm-section"><h2>Akıllı tahta sunusunu nasıl kullanırım?</h2><p>Sınıf ve üniteyi seçin. Başla düğmesiyle ücretsiz öğretmen kaydına veya kodla girişe geçin. Kitap sunumları DijiMedu öğretmen panelinde açılır. Kelime PDF’lerini doğrudan indirebilirsiniz.</p></section>',image=coverpath(active[0]),crumbs=basecrumb).replace('</head>', '<link rel="stylesheet" href="/assets/grade-buttons-3d.css?v=1"></head>'))
entries.append({'u':hub,'t':title,'d':desc,'c':'akilli-tahta'})
# Preserve existing articles and sitemap entries; remove only paths previously managed by this generator.
managed=ASSETS/'public-board-generated.json'
previous=json.loads(managed.read_text()) if managed.exists() else {'urls':[]}
old=set(previous['urls']) | set(urls)
for url in set(previous['urls'])-set(urls):
    p=ROOT/url.strip('/')/'index.html'
    if p.is_file():p.unlink()
index=ASSETS/'blog-index.json';data=json.loads(index.read_text());data['categories']=[x for x in data['categories'] if x['id']!='akilli-tahta']+[{'id':'akilli-tahta','name':'Akıllı Tahta Sunumları'}]
data['posts']=[x for x in data['posts'] if x['u'] not in old and x['c']!='akilli-tahta']+entries
index.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')),encoding='utf-8')
sitemap=ROOT/'sitemap.xml';tree=ET.parse(sitemap);xmlroot=tree.getroot();ns='{http://www.sitemaps.org/schemas/sitemap/0.9}';ET.register_namespace('',ns[1:-1])
for node in list(xmlroot):
    loc=node.find(ns+'loc')
    if loc is not None and loc.text and loc.text.removeprefix(BASE) in old:xmlroot.remove(node)
for url,day in sorted(urls.items()):
    node=ET.SubElement(xmlroot,ns+'url');ET.SubElement(node,ns+'loc').text=BASE+url;ET.SubElement(node,ns+'lastmod').text=day
tree.write(sitemap,encoding='UTF-8',xml_declaration=True)
public_paths={key(d):path(d) for d in active}
for prefix,base in [('4m','4'),('6c','6'),('7m','7'),('8m','8'),('11y','11')]:
    for d in active:
        if d['book']==base:public_paths[f"{prefix}-{d['unit']}"]=path(d)
managed.write_text(json.dumps({'urls':sorted(urls),'decks':len(active),'grades':grades,'paths':public_paths},ensure_ascii=False,indent=2),encoding='utf-8')
print(f'{len(active)} unit pages, {len(grades)} grade pages, {len(urls)} total SEO URLs.')

save('/blog/akilli-tahta-sunumlari/ac/', '''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>DijiMedu akıllı tahta rehberi</title><link rel="stylesheet" href="/assets/public-board.css"><script defer src="/assets/public-board-open.js"></script></head><body><main class="dm-wrap"><section class="dm-section"><h1>Akıllı tahta rehberi</h1><p id="dm-open-status" role="status">Sunum aranıyor…</p><a class="dm-btn" href="/blog/akilli-tahta-sunumlari/">Tüm sunumları aç</a></section></main></body></html>''')