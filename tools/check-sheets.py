from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
from pathlib import Path
from docx import Document
import fitz,zipfile
with sync_playwright() as pw:
 b=pw.chromium.launch(args=['--no-sandbox'])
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
 for i,path in enumerate(['2-sinif-ingilizce/1-tema-school-life-gorselli-kelime-testi','2-sinif-ingilizce/1-tema-school-life-kelime-quizi','5-sinif-ingilizce/1-tema-school-life-cumlede-bosluk-doldurma','6-sinif-cyd-ingilizce/2-tema-classroom-life-learning-kelime-quizi']):
  page.goto('https://dijimedu.com/blog/ingilizce-calisma-kagitlari/'+path+'/',wait_until='domcontentloaded')
  page.wait_for_selector('#pdf:enabled')
  assert page.evaluate('document.body.scrollWidth')<=390
  status=page.inner_text('#state')
  print(path,status)
  assert status.startswith('50 soru · ') and int(status.split(' · ')[1].split()[0])>=4
  if i==1:
   page.locator('#sheet summary').click()
   page.check('input[name=unit][value="3"]')
   page.check('input[name=kind][value="picture"]')
   page.check('input[name=kind][value="enTr"]')
   page.click('#make')
   page.wait_for_selector('#pdf:enabled')
   print(page.inner_text('#state'))
  for id in ('doc','pdf'):
   with page.expect_download() as dl:page.click('#'+id)
   dl.value.save_as('/tmp/test.'+id)
  doc=Document('/tmp/test.doc')
  pdf=fitz.open('/tmp/test.pdf')
  import re
  questions=[int(m.group(1)) for p in doc.paragraphs[3:] if (m:=re.match(r'^(\d+)\. ',p.text))][:50]
  assert questions==list(range(1,51)),questions
  assert len(re.findall(r'\d+\. [A-D]\b',' '.join(p.text for p in doc.paragraphs[-10:])))==50
  print(len(doc.inline_shapes),len(doc.paragraphs),len(pdf),pdf.is_repaired)
  assert not zipfile.ZipFile('/tmp/test.doc').testzip() and not pdf.is_repaired
  for j,p in enumerate(pdf):p.get_pixmap()
  assert len(doc.inline_shapes)>0 and len(pdf)>=2
