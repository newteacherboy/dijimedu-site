from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
from pathlib import Path
from docx import Document
import fitz,zipfile
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox'])
 import json
 covers=Path('assets/sheet-covers')
 covers.mkdir(exist_ok=True)
 cover=b.new_page(viewport={'width':960,'height':540})
 cover.goto(Path('tools/sheet-covers.html').resolve().as_uri())
 cover.evaluate("document.images[0].decode()")
 for catalog in Path('assets').glob('sheets-*.json'):
  for d in json.loads(catalog.read_text()):
   cover.evaluate('d=>update(d)',{k:d[k] for k in ('grade','book','unit','title')})
   cover.screenshot(path=covers/(d['book']+'-'+str(d['unit'])+'.jpg'),quality=89)
 cover.close()
 page=b.new_page(viewport={'width':390,'height':844})
 def serve(route):
  if urlparse(route.request.url).hostname!='dijimedu.com':return route.continue_()
  p=Path(urlparse(route.request.url).path.lstrip('/'))
  if p.is_dir():p=p/'index.html'
  assert p.exists(),p
  route.fulfill(path=p,headers={'Access-Control-Allow-Origin':'*'})
 page.route('**/*',serve)
 page.on('pageerror',lambda x:print('error',x))
 page.set_default_timeout(45000)
 for i,path in enumerate(['2-sinif-ingilizce/1-tema-school-life-gorselli-kelime-testi','2-sinif-ingilizce/1-tema-school-life-kelime-quizi','5-sinif-ingilizce/1-tema-school-life-cumlede-bosluk-doldurma']):
  page.goto('https://dijimedu.com/blog/ingilizce-calisma-kagitlari/'+path+'/',wait_until='domcontentloaded')
  page.wait_for_selector('#pdf:enabled')
  assert page.evaluate('document.body.scrollWidth')<=390
  if i==1:
   page.locator('#sheet summary').click()
   page.check('input[name=unit][value="3"]')
   page.check('input[name=kind][value="picture"]')
   page.fill('#count','15')
   page.click('#make')
   page.wait_for_selector('#pdf:enabled')
   print(page.inner_text('#state'))
  for id in ('doc','pdf'):
   with page.expect_download() as dl:page.click('#'+id)
   dl.value.save_as('/tmp/test.'+id)
  doc=Document('/tmp/test.doc')
  pdf=fitz.open('/tmp/test.pdf')
  print(len(doc.inline_shapes),len(doc.paragraphs),len(pdf),pdf.is_repaired)
  assert not zipfile.ZipFile('/tmp/test.doc').testzip() and not pdf.is_repaired
  for j,p in enumerate(pdf):p.get_pixmap()
  assert len(doc.inline_shapes)>0 and len(pdf)>=2
