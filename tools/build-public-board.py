"""Generate static, crawlable smartboard articles from the reviewed original deck catalogue.
No textbook scans, protected book audio, API keys or teacher session data are exported.
Run from repository root: python tools/build-public-board.py
"""
from pathlib import Path
from html import escape
import json, re, textwrap, unicodedata, hashlib
from urllib.parse import urlencode
from PIL import Image, ImageDraw, ImageFont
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
    return f'''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{e(title)} | DijiMedu</title><meta name="description" content="{e(desc)}"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="{BASE+url}"><link rel="icon" href="/papi-head.png"><meta property="og:type" content="{'article' if kind=='Article' else 'website'}"><meta property="og:site_name" content="DijiMedu"><meta property="og:title" content="{e(title)}"><meta property="og:description" content="{e(desc)}"><meta property="og:url" content="{BASE+url}"><meta property="og:image" content="{BASE+image}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{e(title)}"><meta name="twitter:description" content="{e(desc)}"><meta name="twitter:image" content="{BASE+image}"><link rel="stylesheet" href="/assets/public-board.css?v=1"><script defer src="/assets/public-board.js?v=1"></script><script type="application/ld+json">{jsontext(schema)}</script><script type="application/ld+json">{jsontext(breadcrumbs)}</script></head><body><header class="dm-top"><div class="dm-wrap dm-nav"><a class="dm-brand" href="/"><img src="/papi-head.png" alt="" width="36" height="36">DijiMedu</a><a href="/blog/">Blog</a><a href="/blog/akilli-tahta-sunumlari/">Akıllı Tahta Sunumları</a><a href="/etkinlikler/">PDF Etkinlikler</a><a href="/yillik-planlar/">Yıllık Planlar</a><a href="{APP}?ogretmenGiris=1">Öğretmen paneli</a></div></header><main class="dm-wrap dm-main">{bread(crumbs)}{content}</main><footer class="dm-wrap dm-foot"><a href="/hakkimizda/">Hakkımızda</a><a href="/yayin-ilkeleri/">Yayın ilkeleri</a><a href="/gizlilik/">Gizlilik</a><a href="/iletisim/">İletişim</a><p>© DijiMedu · Özgün İngilizce ders materyalleri</p></footer></body></html>'''
def font(size,bold=False):
    names=['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf']
    return ImageFont.truetype(next(x for x in names if Path(x).exists()),size)
def wrap(draw,s,f,width):
    result=[];line=''
    for word in s.split():
        trial=(line+' '+word).strip()
        if draw.textlength(trial,font=f)>width and line:result.append(line);line=word
        else:line=trial
    return result+[line]
def makecover(d):
    p=ROOT/coverpath(d).lstrip('/');p.parent.mkdir(parents=True,exist_ok=True)
    # Deterministic custom editorial cover: title + relevant pictogram + original Papi head.
    img=Image.new('RGB',(1200,630),'#fdf1ed'); a=ImageDraw.Draw(img)
    shades=['#ecf2ff','#ffede9','#e9f9f4','#f3edff','#fff4da']; color=shades[(d['grade']+d['unit'])%len(shades)]
    a.rectangle((0,0,1200,630),fill=color);a.ellipse((790,-135,1400,470),fill='#ffffff');a.rounded_rectangle((795,158,1150,534),radius=46,fill='#fff')
    a.rounded_rectangle((48,40,1152,113),radius=27,fill='#fff');a.text((80,58),'DijiMedu  ·  AKILLI TAHTA',font=font(29,True),fill='#d44751')
    a.text((79,155),f"{d['grade']}. SINIF  /  {d['unit']}. {unitkind(d).upper()}",font=font(31,True),fill='#6a3941')
    f=font(58,True)
    lines=wrap(a,d['title'],f,695)
    while len(lines)>3:
        f=font(f.size-4,True);lines=wrap(a,d['title'],f,695)
    y=220
    for line in lines:a.text((77,y),line,font=f,fill='#172337');y+=f.size+12
    a.text((80,500),'İngilizce ders sunumu',font=font(31,True),fill='#34435d')
    a.text((80,548),'Kelime • örnek cümle • etkinlik',font=font(26),fill='#415269')
    try:
        emoji_font=ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109)
        symbol=Image.new('RGBA',(170,160),(0,0,0,0)); dr=ImageDraw.Draw(symbol);dr.text((10,5),d['emoji'],font=emoji_font,embedded_color=True)
        box=symbol.getbbox()
        if box:symbol=symbol.crop(box);symbol.thumbnail((230,230));symbol=symbol.resize((int(symbol.width*1.65),int(symbol.height*1.65)),Image.Resampling.LANCZOS);img.paste(symbol,(973-symbol.width//2,318-symbol.height//2),symbol)
    except (OSError,ValueError):
        a.text((846,276),f"{d['grade']}.{d['unit']}",font=font(70,True),fill='#e74750')
    try:
        papi=Image.open(ROOT/'papi-head.png').convert('RGBA');papi.thumbnail((115,115));img.paste(papi,(1025,425),papi)
    except OSError:pass
    img.save(p,'WEBP',quality=83,method=5)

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
for d in active:
    grade,unit,title=d['grade'],d['unit'],d['title'];label=unitkind(d);heading=full(d)+' Akıllı Tahta Sunumu';url=path(d);img=coverpath(d)
    makecover(d);urls[url]=date
    desc=f"{full(d)}: {d['topic']}. Ücretsiz etkileşimli ders sunusu, sesli kelime kartları, örnek cümle ve cevaplı mini test."
    pairs=''.join(f'<tr><td lang="en">{e(en)}</td><td>{e(tr)}</td></tr>' for en,tr in d['words'])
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
    intro=f"{full(d)} için hazırlanan bu ücretsiz akıllı tahta sunusu; {d['topic']} konusunu sınıfta uygulamak isteyen öğretmenlere özgün kelime, örnek cümle ve anlam seçme etkinlikleri sunar."
    deck={'title':title,'words':d['words'],'example':d['example'],'translation':d['translation'],'prompt':d['prompt']}
    h=f'''<article><div class="dm-hero"><div><div class="dm-eyebrow">{grade}. Sınıf · {unit}. {label}{" · ÇYD" if d["book"]=="7c" else ""} · Ücretsiz</div><h1>{e(heading)}</h1><p>{e(intro)}</p><a class="dm-btn" data-start href="#sunum">Akıllı tahta sunumunu aç ↓</a><p style="margin-top:10px;font-size:14px">Üyelik gerektirmez · Tarayıcıda çalışır</p></div><figure><img class="cover" src="{img}" width="1200" height="630" alt="{e(full(d))} için {e(d['topic'])} konulu DijiMedu kapak görseli" fetchpriority="high"></figure></div>
<section id="sunum" class="dm-section"><h2>{e(title)} İngilizce etkileşimli ders sunusu</h2><p>Öğrenciler önce İngilizce ifadeyi görsün veya dinlesin, sonra anlamı tahmin etsin. Cevabı göster düğmesiyle anlamı sırayla açın. Sağ ve sol oklarla sayfaları değiştirin.</p>
<div class="dm-player" data-board-player tabindex="0" aria-label="{e(title)} sunum oynatıcısı"><div class="dm-toolbar"><span class="dm-progress" data-counter aria-live="polite">1</span><span>{e(str(grade)+'. Sınıf · '+title)}</span><button type="button" data-full>Tam ekran ⛶</button></div><div class="dm-stage"><span class="dm-slide-kicker" data-kicker>Hazırlık</span><h3 class="dm-slide-title" data-slide-title lang="en">{e(title)}</h3><p class="dm-slide-body" data-slide-body lang="en">Let’s learn together!</p><div data-options class="dm-options"></div><p class="dm-answer" data-answer hidden></p><p class="dm-status" data-status aria-live="polite"></p></div><div class="dm-controls"><button class="dm-control secondary" data-prev type="button">← Önceki</button><button class="dm-control secondary" data-listen type="button">🔊 Dinle</button><button class="dm-control secondary" data-reveal type="button" hidden>Cevabı göster</button><button class="dm-control" data-next type="button">Sonraki →</button></div></div><script type="application/json" id="dm-deck-data">{jsontext(deck)}</script><noscript><p>Sunum kontrolleri için JavaScript'i etkinleştirin. Aşağıdaki kelime tablosu ve örnek cümle çevrim içi oynatıcı olmadan da okunabilir.</p></noscript></section>
<section class="dm-section"><h2>{e(full(d))} kelimeleri</h2><p>Bu çalışmada odaklanılan konu: {e(d["topic"])}. Kelimeleri önce resim veya bağlam üzerinden düşündürüp anlamlarını aşağıdaki tabloyla kontrol edebilirsiniz.</p><table class="dm-word-table"><thead><tr><th scope="col">English</th><th scope="col">Türkçe</th></tr></thead><tbody>{pairs}</tbody></table><h3>{e(title)} örnek cümle</h3><p lang="en"><strong>{e(d["example"])}</strong></p><p>{e(d["translation"])}</p><h3>Konuşma etkinliği</h3><p lang="en"><strong>{e(d["prompt"])}</strong></p><p>Öğrenciler örnek cümleyi model alıp kendi cevaplarını oluşturabilir. Bir doğru cevapla sınırlı olmayan bu görev için farklı uygun cevapları kabul edin.</p></section>
<section class="dm-section"><h2>{e(title)} için sınıfta kısa ders akışı</h2><ol class="dm-lesson-list"><li>Giriş (3 dk): Kapak görselinden ve başlıktan hareketle öğrencilerin konuyu tahmin etmesini isteyin.</li><li>Kelime çalışması (6 dk): İngilizce kelimeyi sesli okuyun, anlamını öğrencilerden alın ve sonra cevabı açın.</li><li>Örnek cümle (4 dk): “{e(d["example"])}” ifadesini birlikte okuyun ve uygun bir kelimeyi değiştirerek yeni cümle kurun.</li><li>Konuşma (5 dk): “{e(d["prompt"])}” sorusu veya yönergesiyle eşli çalışma yaptırın.</li><li>Değerlendirme (5 dk): Sunudaki çoktan seçmeli anlam sorularını çözün. Ders sonunda her öğrenci yeni bir ifade kullansın.</li></ol><p>Özgün bu ders akışı bir ders kitabının cevap anahtarı veya birebir sayfa kopyası değildir. Cihazın yerleşik seslendirmesini kullanır; ses desteği tarayıcıya göre değişebilir.</p><div class="dm-actions"><button class="dm-btn secondary" type="button" onclick="window.print()">Kelime tablosunu yazdır</button><a class="dm-btn secondary" href="/etkinlikler/">Diğer PDF etkinlikleri →</a></div></section>
<section class="dm-section"><h2>{e(full(d))} ders kitabı sunumları</h2><p>Kitap sayfaları, uygun dinleme kayıtları ve kitap etkinliği cevapları öğretmen panelinin mevcut erişim kurallarına tabidir. Yukarıdaki özgün sunu ise ücretsizdir.</p><div class="dm-actions">{protected}</div>{'<p class="dm-muted">ÇYD kitabının teması farklı bir ad taşıyabilir; kitap seçimini panelde kontrol edin.</p>' if d['book']=='6' else ''}</section>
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
    html=f'<div class="dm-hero"><div><span class="dm-eyebrow">İngilizce öğretmen materyalleri</span><h1>{title}</h1><p>{e(desc)} Sınıfa göre hazırlanmış gerçek etkileşimli sunuları açın.</p><a href="/blog/akilli-tahta-sunumlari/" class="dm-btn secondary">Tüm sınıflar</a></div><figure><img class="cover" src="{coverpath(data[0])}" width="1200" height="630" alt="{title}"></figure></div><label for="grade-search" class="dm-heading" style="display:block;margin-top:24px">Ünite veya tema ara</label><input class="dm-search" id="grade-search" data-board-search placeholder="Örnek: {e(data[0]["title"])}"><p data-search-status role="status"></p>{sections}'
    if grade==5:html+='<section class="dm-section"><h2>5. Sınıf ÇYD kitapları</h2><p>ÇYD kitaplarının tam tema listesi öğretmen panelinde bulunur. Özgün web sunuları yukarıdaki tema serisine göre hazırlanmıştır.</p><a class="dm-btn secondary" href="'+e(APP+'?ogretmenGiris=1')+'">Öğretmen panelinde ÇYD kitaplarını aç →</a></section>'
    save(url,shell(title,desc,url,html,image=coverpath(data[0]),crumbs=basecrumb+[(f'{grade}. Sınıf',None)]))
    entries.append({'u':url,'t':title,'d':desc,'c':'akilli-tahta','g':grade})
hub='/blog/akilli-tahta-sunumlari/';urls[hub]=date
title='İngilizce Akıllı Tahta Sunumları – 2–12. Sınıf İngilizce Sunuları'
desc='2–12. sınıf İngilizce dersleri için ücretsiz interaktif akıllı tahta sunumları. Sınıf, tema, ünite ve uygun ders kitabı seçenekleri; kelimeler, örnek cümleler ve cevaplı etkinlikler.'
gradecards=''.join(f'<a class="dm-card" href="{gradeurl(g)}"><span class="n">{g}. sınıf</span><strong>İngilizce sunumları</strong><small>{sum(x["grade"]==g for x in active)} özgün tema / ünite sunusu</small></a>' for g in grades)
allcards=''.join(card(d) for d in active)
hero=f'<div class="dm-hero"><div><span class="dm-eyebrow">İngilizce öğretmenleri için</span><h1>{title}</h1><p>{desc}</p><a class="dm-btn" href="#siniflar">Sınıfını seç ↓</a></div><figure><img class="cover" src="{coverpath(active[0])}" width="1200" height="630" alt="DijiMedu İngilizce akıllı tahta ders sunumu kapağı"></figure></div>'
save(hub,shell(title,desc,hub,hero+f'<section class="dm-section" id="siniflar"><h2>Sınıfına göre İngilizce ders sunuları</h2><div class="dm-grid dm-grades">{gradecards}</div></section><section class="dm-section"><h2>Tüm İngilizce tema ve ünite akıllı tahta sunumları</h2><label for="board-search">Sınıf, ünite, tema veya konu ara</label><input id="board-search" class="dm-search" data-board-search placeholder="Örnek: 8. sınıf Friendship"><p role="status" data-search-status></p><div class="dm-grid">{allcards}</div></section><section class="dm-section"><h2>Akıllı tahta sunusunu nasıl kullanırım?</h2><p>Sınıf ve üniteyi seçin, açılan sayfada sunumu başlatın. Tam ekran, kelime seslendirme ve aşamalı cevap gösterme araçlarını kullanın. Kitap temelli öğretmen sunumları için ilgili sayfanın öğretmen paneli bağlantısını izleyin.</p></section>',image=coverpath(active[0]),crumbs=basecrumb))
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

save('/blog/akilli-tahta-sunumlari/ac/', '''<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><title>DijiMedu özgün akıllı tahta sunusu</title><link rel="stylesheet" href="/assets/public-board.css"><script defer src="/assets/public-board-open.js"></script></head><body><main class="dm-wrap"><section class="dm-section"><h1>Özgün akıllı tahta sunusu</h1><p id="dm-open-status" role="status">Sunum aranıyor…</p><a class="dm-btn" href="/blog/akilli-tahta-sunumlari/">Tüm sunumları aç</a></section></main></body></html>''')
