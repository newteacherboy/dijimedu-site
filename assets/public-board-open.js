(async()=>{
 const p=new URLSearchParams(location.search),book=p.get('book')||'',unit=p.get('unit')||'',status=document.getElementById('dm-open-status');
 try{
   if(!/^(?:[2-9]|1[012])(?:[mcyab])?$/.test(book)||!/^[1-9][0-9]?$/.test(unit))throw Error();
   const response=await fetch('/assets/public-board-generated.json');if(!response.ok)throw Error();
   const catalog=await response.json(),path=catalog.paths?.[book+'-'+unit];
   if(typeof path!=='string'||!/^\/blog\/[a-z0-9-]+\/$/.test(path))throw Error();
   location.replace(path);
 }catch{status.textContent='Bu kitap ve ünite için özgün web sunusu bulunamadı. Tüm sunuları inceleyebilirsiniz.';}
})();

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();
