/* Shared DijiMedu blog navigation, independent of analytics consent. */
(function(){
  'use strict';
  const path=location.pathname.replace(/\/index\.html$/,'/');
  if(!path.startsWith('/blog/') || path==='/blog/') return;
  function init(){
    if(document.querySelector('.dm-blog-left')) return;
    const css=document.createElement('link');css.rel='stylesheet';css.href='/assets/blog-shell.css?v=20261229-1';document.head.append(css);
    const routes={
      explore:['Keşfet','/blog/','explore'],
      board:['Akıllı Tahta Sunumları','/blog/akilli-tahta-sunumlari/','board'],
      plans:['Yıllık Planlar','/blog/ingilizce-yillik-planlar/','plans'],
      sheets:['Çalışma Kâğıtları','/blog/ingilizce-calisma-kagitlari/','sheets'],
      games:['Oyunlar','/blog/ingilizce-oyunlari/','games'],
      study:['Konu Anlatımları','/blog/ingilizce-konu-anlatimi/','study'],
      help:['Yardım','https://app.dijimedu.com/yardim/','help'],
      exams:['Yazılılar','/blog/hazir-ingilizce-yazililari/','exams'],
      more:['Diğer','','more']
    };
    const examLinks=[
      ['Okuma-Yazma Yazılıları','/blog/hazir-ingilizce-yazililari/?program=standart'],
      ['Dinleme Sınavları','/blog/ingilizce-sinavlari/?tur=dinleme'],
      ['Konuşma Sınavları','/blog/ingilizce-sinavlari/?tur=konusma'],
      ['BEP Yazılıları','/blog/hazir-ingilizce-yazililari/?program=bep'],
      ['Çoklu Yabancı Dil','/blog/hazir-ingilizce-yazililari/?program=cyd'],
      ['Seçmeli İngilizce Yazılıları','/blog/hazir-ingilizce-yazililari/?program=secmeli'],
      ['Tüm Yazılılar','/blog/hazir-ingilizce-yazililari/']
    ];
    const studyLinks=['a1','a2','b1','b2'].map(l=>[l.toUpperCase()+' Konu Anlatımları','/blog/ingilizce-konu-anlatimi/'+l+'/']);
    studyLinks.push(['Tüm Konu Anlatımları',routes.study[1]]);
    let active='explore';
    if(/yillik-plan/.test(path)) active='plans';
    else if(/calisma-kagidi|calisma-kagitlari/.test(path)) active='sheets';
    else if(/akilli-tahta/.test(path)) active='board';
    else if(/ingilizce-oyunlari/.test(path)) active='games';
    else if(/ingilizce-konu-anlatimi/.test(path)) active='study';
    else if(/sinav|yazili/.test(path)) active='exams';
    const current=path+location.search;
    const icon=k=>'<span class="dm-blog-icon dm-blog-icon-'+k+'" aria-hidden="true">'+(k==='help'?'?':k==='more'?'···':'')+'</span>';
    const link=(item,selected=false,plain=false)=>{
      const exact=item[1]===current;
      return '<a class="dm-blog-item'+(selected||exact?' dm-blog-active':'')+(plain?' dm-blog-subitem':'')+'" href="'+item[1]+'"'+(exact?' aria-current="page"':'')+'>'+(plain?'':icon(item[2]))+'<span>'+item[0]+'</span></a>';
    };
    const group=(k,links)=>'<details class="dm-blog-group"'+(active===k?' open':'')+'><summary class="dm-blog-item'+(active===k?' dm-blog-active':'')+'">'+icon(k)+'<span>'+routes[k][0]+'</span><span class="dm-blog-arrow" aria-hidden="true">⌄</span></summary><div class="dm-blog-submenu">'+links.map(i=>link(i,false,true)).join('')+'</div></details>';
    const sidebar=document.createElement('div');sidebar.className='dm-blog-left';sidebar.setAttribute('role','navigation');sidebar.setAttribute('aria-label','Blog yan menüsü');
    sidebar.innerHTML=link(routes.explore,active==='explore')+link(routes.board,active==='board')+group('exams',examLinks)+link(routes.plans,active==='plans')+link(routes.sheets,active==='sheets')+link(routes.games,active==='games')+group('study',studyLinks)+link(routes.help);
    const bottom=document.createElement('div');bottom.className='dm-blog-bottom';bottom.setAttribute('role','navigation');bottom.setAttribute('aria-label','Blog alt menüsü');
    const button=(k,on)=>'<button type="button" class="dm-blog-item'+(on?' dm-blog-active':'')+'" data-dm-sheet="'+k+'" aria-haspopup="dialog" aria-expanded="false">'+icon(k)+'<span>'+routes[k][0]+'</span></button>';
    bottom.innerHTML=link(routes.explore,active==='explore')+link(routes.plans,active==='plans')+button('exams',active==='exams')+link(routes.sheets,active==='sheets')+button('more',['board','games','study'].includes(active));
    const sheet=document.createElement('dialog');sheet.className='dm-blog-sheet';sheet.setAttribute('aria-labelledby','dm-blog-sheet-title');
    sheet.innerHTML='<div class="dm-blog-sheet-head"><strong id="dm-blog-sheet-title"></strong><button type="button" class="dm-blog-close" aria-label="Menüyü kapat">×</button></div><div class="dm-blog-sheet-links"></div>';
    let opener=null;
    function show(k,control){
      if(control){opener=control;opener.setAttribute('aria-expanded','true');}
      sheet.querySelector('#dm-blog-sheet-title').textContent=routes[k][0];
      sheet.querySelector('.dm-blog-sheet-links').innerHTML=k==='exams'?examLinks.map(i=>link(i,false,true)).join(''):k==='study'?studyLinks.map(i=>link(i,false,true)).join(''):link(routes.board,active==='board')+button('study',active==='study')+link(routes.games,active==='games')+link(['Tüm Blog','/blog/','explore'])+link(routes.help);
      if(!sheet.open){if(typeof sheet.showModal==='function')sheet.showModal();else sheet.setAttribute('open','');}
      sheet.querySelector('.dm-blog-close').focus();
    }
    function close(){if(sheet.open){if(typeof sheet.close==='function')sheet.close();else{sheet.removeAttribute('open');reset();}}}
    function reset(){if(opener){opener.setAttribute('aria-expanded','false');opener.focus();opener=null;}}
    bottom.addEventListener('click',e=>{const b=e.target.closest('[data-dm-sheet]');if(b)show(b.dataset.dmSheet,b);});
    sheet.addEventListener('click',e=>{if(e.target===sheet||e.target.closest('.dm-blog-close'))close();else{const b=e.target.closest('[data-dm-sheet]');if(b)show(b.dataset.dmSheet);}});
    sheet.addEventListener('close',reset);
    const mq=matchMedia('(max-width: 760px)');
    if(mq.addEventListener)mq.addEventListener('change',e=>{if(!e.matches)close();});
    document.body.append(sidebar,bottom,sheet);
    document.documentElement.classList.add('dm-blog-shell-enabled');
    function full(){const on=!!(document.fullscreenElement||document.webkitFullscreenElement);document.documentElement.classList.toggle('dm-blog-shell-fullscreen',on);if(on)close();}
    document.addEventListener('fullscreenchange',full);document.addEventListener('webkitfullscreenchange',full);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();