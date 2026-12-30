(function(){
  var root = document.documentElement;
  var langBtn = document.getElementById('langToggle');
  var menuBtn = document.getElementById('menuToggle');
  var nav = document.getElementById('navLinks');
  function setLang(lang){
    root.setAttribute('lang', lang);
    try { localStorage.setItem('siteLang', lang); } catch(e){}
    if (langBtn) langBtn.textContent = (lang === 'en') ? '中文' : 'EN';
  }
  var param = '';
  try { param = new URLSearchParams(location.search).get('lang') || ''; } catch(e){}
  var saved = '';
  try { saved = localStorage.getItem('siteLang') || ''; } catch(e){}
  setLang(param === 'zh' ? 'zh' : (param === 'en' ? 'en' : (saved || 'en')));
  if (langBtn) langBtn.addEventListener('click', function(){
    setLang(root.getAttribute('lang') === 'en' ? 'zh' : 'en');
  });
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function(){
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click', function(){ nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false'); });
    });
  }
  document.querySelectorAll('a[href^="#"]').forEach(function(link){
    link.addEventListener('click', function(e){
      var t = document.querySelector(link.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior:'smooth' }); }
    });
  });
  document.addEventListener('error', function(e){
    var img = e.target;
    if (!img || img.tagName !== 'IMG') return;
    var n = parseInt(img.getAttribute('data-retry') || '0', 10);
    if (n >= 2) return;
    img.setAttribute('data-retry', String(n + 1));
    var base = (img.getAttribute('src') || '').split('?')[0];
    if (!base) return;
    setTimeout(function(){ img.src = base + '?r=' + (n + 1) + '-' + Date.now(); }, 700 * (n + 1));
  }, true);
  var chips = document.querySelectorAll('.chip');
  if (chips.length) {
    chips.forEach(function(btn){
      btn.addEventListener('click', function(){
        var cat = btn.getAttribute('data-cat');
        chips.forEach(function(x){ x.classList.remove('is-on'); });
        btn.classList.add('is-on');
        document.querySelectorAll('.product-card').forEach(function(card){
          var show = (cat === '__all') || (card.getAttribute('data-cat') === cat);
          card.style.display = show ? '' : 'none';
        });
      });
    });
  }
  var dataEl = document.getElementById('productData');
  var modal = document.getElementById('pModal');
  var PDATA = [];
  try { PDATA = JSON.parse(dataEl ? dataEl.textContent : '[]'); } catch(e){ PDATA = []; }
  function lang(){ return root.getAttribute('lang') === 'zh' ? 'zh' : 'en'; }
  function bi(el, en, cn){
    if (!el) return;
    el.innerHTML = '';
    var a = document.createElement('span'); a.className = 'en'; a.textContent = en || '';
    var b = document.createElement('span'); b.className = 'cn'; b.textContent = cn || '';
    el.appendChild(a); el.appendChild(b);
  }
  function rows(text){
    return String(text || '').split('\n').map(function(l){ return l.trim(); }).filter(Boolean).map(function(line){
      var i = Math.min.apply(null, [line.indexOf(':'), line.indexOf('：')].filter(function(n){ return n > -1; }).concat([1e9]));
      if (i === 1e9) return { k:'', v: line };
      return { k: line.slice(0, i).trim(), v: line.slice(i + 1).trim() };
    });
  }
  function fillModal(idx){
    var p = PDATA[idx]; if (!p) return;
    var zh = lang() === 'zh';
    var name = zh ? p.nameCn : p.nameEn;
    var media = document.getElementById('pModalMedia');
    if (media) {
      media.innerHTML = '';
      if (p.img) {
        var im = document.createElement('img'); im.src = p.img; im.alt = name; media.appendChild(im);
      } else {
        var ph = document.createElement('span'); ph.className = 'pmodal-ph'; ph.textContent = (name || 'P').charAt(0); media.appendChild(ph);
      }
    }
    bi(document.getElementById('pModalCat'), p.catEn, p.catCn);
    bi(document.getElementById('pModalTitle'), p.nameEn, p.nameCn);
    bi(document.getElementById('pModalSpec'), p.specEn, p.specCn);
    var tbody = document.getElementById('pModalTable');
    if (tbody) {
      tbody.innerHTML = '';
      var list = [];
      if (p.model) list.push({ k: zh ? '型号' : 'Model', v: p.model });
      if (p.catEn || p.catCn) list.push({ k: zh ? '品类' : 'Category', v: zh ? p.catCn : p.catEn });
      if (p.moq) list.push({ k: zh ? '起订量' : 'MOQ', v: p.moq });
      rows(zh ? p.detailCn : p.detailEn).forEach(function(r){ list.push(r); });
      list.forEach(function(r){
        var tr = document.createElement('tr');
        var th = document.createElement('th'); th.scope = 'row'; th.textContent = r.k;
        var td = document.createElement('td'); td.textContent = r.v;
        tr.appendChild(th); tr.appendChild(td); tbody.appendChild(tr);
      });
    }
    if (modal) modal.setAttribute('data-idx', String(idx));
  }
  var lastFocus = null;
  function openModal(idx){
    if (!modal) return;
    lastFocus = document.activeElement;
    fillModal(idx);
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var x = modal.querySelector('.pmodal-x'); if (x) x.focus();
  }
  function closeModal(){
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (modal) {
    document.querySelectorAll('.product-card').forEach(function(card){
      card.addEventListener('click', function(){ openModal(Number(card.getAttribute('data-idx'))); });
      card.addEventListener('keydown', function(e){
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(Number(card.getAttribute('data-idx'))); }
      });
    });
    modal.querySelectorAll('[data-close]').forEach(function(el){ el.addEventListener('click', closeModal); });
    document.addEventListener('keydown', function(e){ if (e.key === 'Escape') closeModal(); });
    var cta = modal.querySelector('.pmodal-cta');
    if (cta) cta.addEventListener('click', function(){
      var p = PDATA[Number(modal.getAttribute('data-idx'))] || {};
      var zh = lang() === 'zh';
      var line = zh
        ? '你好，我对【' + (p.nameCn || p.nameEn) + '】感兴趣' + (p.model ? '（型号：' + p.model + '）' : '') + '，请发报价、起订量和交期。参考 MOQ：' + (p.moq || '') + '。'
        : 'Hi, I am interested in ' + (p.nameEn || p.nameCn) + (p.model ? ' (Model: ' + p.model + ')' : '') + '. Please send unit price, MOQ and lead time. Reference MOQ: ' + (p.moq || '') + '.';
      closeModal();
      var sec = document.getElementById('contact');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
      var box = document.querySelector('#inquiryForm textarea[name=message]');
      if (box) setTimeout(function(){
        var oldVal = box.value.trim();
        box.value = oldVal ? oldVal + '\n' + line : line;
        box.focus();
        box.classList.remove('is-prefilled');
        void box.offsetWidth;
        box.classList.add('is-prefilled');
      }, 420);
    });
    if (langBtn) langBtn.addEventListener('click', function(){
      if (!modal.hidden) fillModal(Number(modal.getAttribute('data-idx')));
    });
  }
  var form = document.getElementById('inquiryForm');
  if (form) {
    var msg = document.getElementById('formMessage');
    var web3 = "70b6ba91-0ac5-48dc-b4da-2b9feb5ff917";
    var waNum = "8619875327696";
    var mailTo = "elaine@szyunkun.com";
    var waBox = document.getElementById('formAlt');
    function inquiryText(src){
      return 'Name: ' + (src.name || '') + '\nEmail: ' + (src.email || '') + '\nCompany: ' + (src.company || '') + '\nCountry: ' + (src.country || '') + '\n\n' + (src.message || '');
    }
    form.addEventListener('submit', function(e){
      e.preventDefault();
      var data = {};
      new FormData(form).forEach(function(v,k){ data[k] = v; });
      if (!web3) {
        if (mailTo) {
          var subj = 'Inquiry from ' + (data.name || 'website') + (data.company ? ' / ' + data.company : '');
          location.href = 'mailto:' + mailTo + '?subject=' + encodeURIComponent(subj) + '&body=' + encodeURIComponent(inquiryText(data));
          msg.textContent = 'Your mail app should open with the message already filled in. If nothing happens, tap Send via WhatsApp below. / 已调起你的邮件程序并填好内容，若没有反应，请点下面的 WhatsApp 按钮。';
        } else {
          msg.textContent = 'Our mailbox is not connected yet. Please send your requirement on WhatsApp (button below) or email us directly. / 网站邮箱还没接好，请点下方 WhatsApp 按钮直接发送，或直接发邮件给我们。';
        }
        if (waBox) waBox.hidden = false;
        return;
      }
      msg.textContent = 'Sending... / 发送中…';
      data.access_key = web3;
      data.subject = 'New inquiry from Shenzhen Yunkun Technology Co., Ltd.';
      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      }).then(function(r){ return r.json(); }).then(function(j){
        if (j.success) {
          msg.textContent = 'Sent. We will contact you soon. / 已发送，我们会尽快联系你。';
          form.reset();
        } else {
          msg.textContent = 'Sending failed. Please tap Send via WhatsApp below or email us directly. / 发送失败，请点下面的 WhatsApp 按钮或直接发邮件。';
          if (waBox) waBox.hidden = false;
        }
      }).catch(function(){
        msg.textContent = 'Network error. Please tap Send via WhatsApp below or email us. / 网络异常，请点下面的 WhatsApp 按钮或直接发邮件。';
        if (waBox) waBox.hidden = false;
      });
    });
    var waBtn = document.getElementById('waSend');
    if (waBtn && waNum) waBtn.addEventListener('click', function(){
      var cur = {};
      new FormData(form).forEach(function(v,k){ cur[k] = v; });
      var txt = 'Inquiry to Shenzhen Yunkun Technology Co., Ltd.' +
        '\n' + inquiryText(cur);
      window.open('https://wa.me/' + waNum + '?text=' + encodeURIComponent(txt), '_blank');
    });
  }
})();
