/* Shared blog navigation (not dependent on analytics consent). */
;(function(){if(typeof document==='undefined'||typeof location==='undefined'||!/^\/blog\/(?!$|index\.html$)/.test(location.pathname)||document.querySelector('script[data-dm-blog-shell]'))return;var s=document.createElement('script');s.setAttribute('data-dm-blog-shell','1');s.src='/assets/blog-shell.js?v=20261229-1';document.head.appendChild(s);})();
(() => {
  const picker = document.querySelector('.grade-picker');
  if (picker?.dataset.home !== undefined) {
    const results = picker.querySelector('.grade-results');
    const buttons = [...picker.querySelectorAll('button')];
    function showGrade() {
      const active = buttons.find(b => '#sinif-' + b.value === location.hash);
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === active)));
      results.replaceChildren();
      if (!active) return;
      const n = Number(active.value);
      const heading = document.createElement('strong');
      heading.textContent = n + '. sınıf materyalleri';
      const row = document.createElement('div');
      row.className = 'grade-row';
      const add = (label, path) => {
        const link = document.createElement('a');
        link.href = '/blog/' + path;
        link.textContent = label;
        row.append(link);
      };
      add('Çalışma kâğıtları', 'ingilizce-calisma-kagitlari/' + n + '-sinif-ingilizce/');
      if ([6,7].includes(n)) add('ÇYD çalışma kâğıtları', 'ingilizce-calisma-kagitlari/' + n + '-sinif-cyd-ingilizce/');
      if (n >= 5) {
        add('Hazır yazılılar', 'hazir-ingilizce-yazililari/#sinif-' + n);
        add('Sınavlar', 'ingilizce-sinavlari/#g' + n);
      }
      add('Oyunlar', 'ingilizce-oyunlari/' + n + '-sinif/');
      if (n >= 2) {
        add('Akıllı tahta', 'akilli-tahta-sunumlari/' + n + '-sinif/');
        add('Yıllık planlar', 'ingilizce-yillik-planlar/#sinif-' + n);
      }
      results.append(heading, row);
    }
    buttons.forEach(b => b.onclick = () => {
      history.pushState(null, '', b.getAttribute('aria-pressed') === 'true' ? location.pathname + location.search : '#sinif-' + b.value);
      showGrade();
    });
    window.addEventListener('hashchange', showGrade);
    picker.hidden = false;
    showGrade();
  }

  const tools = picker?.querySelector('.sheet-tools');
  if (tools) {
    const [scope, kind] = tools.querySelectorAll('select');
    const search = tools.querySelector('input');
    const normalize = s => s.toLocaleLowerCase('tr').normalize('NFD').replace(/\p{M}/gu,'').replaceAll('ı','i').replaceAll('.','');
    const tiles = [...document.querySelectorAll('.grid .tile')].map(a => ({
      a, url:a.href, title:a.textContent, terms:normalize(a.textContent), review:a.href.includes('genel-tekrar')
    }));
    function filter() {
      const words = normalize(search.value).trim().split(/\s+/);
      const label = kind.selectedOptions[0].textContent;
      let count = 0;
      for (const {a, url, title, terms, review} of tiles) {
        const matches = (!scope.value || review === (scope.value === 'review')) &&
          words.every(w => terms.includes(w)) && a.dataset.types.split(',').includes(kind.selectedOptions[0].dataset.type);
        a.hidden = !matches;
        if (!matches) continue;
        count++;
        a.href = url.replace(/karisik-calisma-kagidi\/$/, kind.value + '/');
        a.lastChild.textContent = title + ' · ' + label;
      }
      picker.querySelector('[role=status]').textContent = count ? count + ' çalışma kâğıdı' : 'Sonuç bulunamadı. Filtreleri temizleyip tekrar deneyin.';
    }
    tools.oninput = filter;
    tools.querySelector('button').onclick = () => {
      scope.selectedIndex = kind.selectedIndex = 0;
      search.value = '';
      filter();
    };
    tools.hidden = false;
    window.addEventListener('pageshow', filter);
    filter();
  }

  // Keep existing anchors usable without JS and combine them with the exam type.
  const sections = [...document.querySelectorAll('section[id^="sinif-"],section.archive[id^="g"]')].filter(s => /^(sinif-|g)\d+$/.test(s.id) && !s.hidden);
  if (!sections.length) return;
  const links = [...document.querySelectorAll('.grade-links a, #siniflar.archive a, #sinif nav a')].filter(a => !a.hidden);
  if (!links.length) return;
  const all = links[0].cloneNode(false);
  all.textContent = 'Tümü';
  all.removeAttribute('aria-label');
  if (all.classList.contains('dm-grade-button')) {
    all.className = 'dm-grade-all';
    all.removeAttribute('data-grade');
  }
  all.href = '#' + (links[0].closest('.grade-links') ? 'programlar' : links[0].closest('section,article').id);
  if (all.hash === '#programlar') links[0].parentElement.id = 'programlar';
  links[0].before(all);
  function update() {
    const current = sections.find(s => '#' + s.id === location.hash);
    sections.forEach(s => s.hidden = !!current && s !== current);
    for (const a of [all,...links]) a.setAttribute('aria-current', String(current ? a.hash === location.hash : a === all));
    for (const a of document.querySelectorAll('.program-filter a,#exam-types a')) {
      a.hash = current && !(a.search === '?program=cyd' && Number(current.id.slice(6)) > 8) ? current.id : '';
    }
  }
  window.addEventListener('hashchange', update);
  update();
})();

/* Shared public-page analytics loader (consent is managed by site-analytics.js). */
(()=>{if(window.dmSiteAnalytics||document.querySelector('script[data-dm-site-analytics]'))return;const s=document.createElement('script');s.dataset.dmSiteAnalytics='1';s.src='/assets/site-analytics.js?v=1';document.head.append(s);})();
