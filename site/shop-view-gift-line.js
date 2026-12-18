/* [투두투] shop-view-gift-line.js · 2026-12-18 · 원본 apps/page/사이트코드/상세_사은품줄.html · 고치려면 원본에서 · 이 파일 직접 수정 금지 */
(function(){if(document.getElementById("td-shop-view-gift-line"))return;var s=document.createElement('style');s.id="td-shop-view-gift-line";s.textContent=".tdgx{display:block;width:100%;box-sizing:border-box;margin:24px 0 4px;line-height:1.35;text-align:left}\n.tdgx .lb{display:block;font-size:13px !important;font-weight:700;letter-spacing:.06em;line-height:1.4 !important;color:#000CFE}\n.tdgx .h{margin:4px 0 10px;font-size:16px !important;font-weight:800;line-height:1.45 !important;color:#15161A}\n.tdgx .ls{display:flex;align-items:center;gap:10px}\n.tdcpx{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;box-sizing:border-box;margin:12px 0 4px;padding:20px 22px;border-radius:4px;background:#F4F5F7;text-decoration:none !important;text-align:left}\n.tdcpx b{display:block;font-size:17px;font-weight:800;letter-spacing:-.02em;line-height:1.4;color:#111}\n.tdcpx span.n{display:block;margin-top:3px;font-size:15px;font-weight:600;line-height:1.4;color:#111}\n.tdcpx span.go{flex:none;display:inline-flex;align-items:center;gap:5px;padding:0;background:none;color:#0E0E10 !important;font-size:15px;font-weight:800;white-space:nowrap;text-decoration:underline;text-underline-offset:4px;text-decoration-thickness:2px}\n.tdcpx span.go svg path{stroke:#0E0E10}\n.tdcpx svg{display:block;width:13px;height:13px}\n.tdcps{position:relative;overflow:hidden;background:radial-gradient(120% 140% at 50% 135%,#FF5A1F 0%,#FF7A2E 28%,rgba(255,138,61,.55) 48%,rgba(255,160,90,0) 70%),linear-gradient(180deg,#8FC4F2 0%,#B5D3F0 45%,#EFDCCB 85%,#F8DCC2 100%) !important}\n.tdcps::before{content:\"\";position:absolute;inset:0;pointer-events:none;opacity:.22;mix-blend-mode:soft-light;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")}\n.tdcps>span{position:relative}\n.tdcps b{font-family:\"Clash Display\",\"Pretendard Variable\",Pretendard,sans-serif !important;font-weight:700 !important;font-size:20px !important;letter-spacing:-.01em !important;word-spacing:.22em;color:#0E0E10 !important}\n.tdcps span.n{color:#0E0E10 !important;font-size:12px !important;font-weight:600 !important;margin-top:2px}\n.tdgx img{display:block;flex:0 0 auto;width:auto !important;height:17px !important;margin:0 !important;transform:translateY(-1px)}\n.tdgx img.sh{height:16px !important;transform:translateY(-2px)}\n.tdgx b{min-width:0;font-size:14px;font-weight:600;color:#15181E}\n.tdrw-sub{display:block;margin-top:2px;font-size:12.5px;color:#8A8D94}\n.tdrw-sub em{font-style:normal;font-weight:700;color:#000CFE}\n@media (max-width:640px){.tdgx{margin:16px 0 0}.tdgx .h{margin:2px 0 6px}.tdgx .ls{cursor:pointer}.tdcpx{padding:16px 18px;margin-top:10px}.tdcpx b{font-size:16px}.tdcpx span.n{font-size:14px}.tdcpx span.go{font-size:14px}}\n.prod-detail-section--fund{background:#F2F4FF;border-radius:10px;margin:8px 0 14px !important;   padding:14px 12px !important;border:0 !important}\n.prod-detail-section--fund .prod-detail-section__title{display:flex;align-items:center;gap:6px;color:#000CFE !important;font-weight:700}\n.tdfd{display:flex;align-items:flex-end;justify-content:space-between;gap:10px;flex-wrap:wrap;line-height:1.5}\n.tdfd span{color:#6B6E76}.tdfd b{color:#15181E;font-weight:700}\n.tdfd a{flex:0 0 auto;color:#000CFE !important;font-weight:700;text-decoration:none !important;white-space:nowrap}\n.tdbl{display:inline-flex;transform-origin:50% 10%;animation:tdRing 1.6s ease-in-out infinite}\n@keyframes tdRing{0%,40%,100%{transform:rotate(0) scale(1)}48%{transform:rotate(24deg) scale(1.15)}56%{transform:rotate(-22deg) scale(1.15)}64%{transform:rotate(16deg) scale(1.1)}72%{transform:rotate(-10deg)}80%{transform:rotate(4deg)}}\n@media (prefers-reduced-motion:reduce){.tdbl{animation:none}}";(document.head||document.documentElement).appendChild(s);})();
(function(){
  if (!/shop_view/.test(location.pathname)) return;
  var idx = ((location.search.match(/[?&]idx=(\d+)/) || [])[1]) || '';
  var ICON = { notion:['https://cdn.imweb.me/upload/S202312213f075e1a6dec0/505c30dd99e6e.png', ''], sheets:['data:image/webp;base64,UklGRrICAABXRUJQVlA4WAoAAAAQAAAAIwAALwAAQUxQSKQAAAABcGJr26J8DXd3l8ge2A8kNkEksQSy2wLcHSJnEm2EBmd85v//Q6NExATAT7XGkzpTBn2ZxoN5c9rfbaeeMsWj7Dm1ZZ482p5TU5NHPXBpeSHjBy4NX3T8wKX2wcAP3STwQzcJ/MhNAj/2kMCPPSTwEy8JfIuINRHzv4UFAIWvD1DHVwEInXGtnABQ2uNZFEHuqS3oN4f0TU+rDlA1xZOI4wb4sVZQOCDoAQAAMAoAnQEqJAAwAD4xEoZCoiEONScAEAGCWoArlWN2b2VYkBnAP0a/uXmAazB6AHlc+yf+2fpFPFX2Rpwt5DM0D/Pn1WIZEORzOv7Kxj8XRXTY4/NIed0Ewa+gAP7yqR+BpTBFzLv96W28/eWSr/OgbfP/f4j9w5HvBv/9E1/9JWaEULRNDj3NguYJLEK049o8xbo4Xm8F1ADLfx7adzF/+Xo3Jxl6vm4iQAMVVuYxZ8Ts/++Nn//9XaxPHr75Imt9+U/QR6MXH/Pvbz9cew+P2q7g0S+zVY+HzDV9+/FMhc4gkXVjPv6k//o8//jf4gUnnPff3u/tDMTiYMEUQf55+sX7mgYtZi0/CHN+ZvQnSZijq49vcFfu7PFiU6AddEuHVlSb5petKWKtpbEUBEdAsWufeVXmXP0v9iaqtplmq383NmcuUAxwQAvr92J6Yo9DnOu13T7RcU9WpS+HeMvSTdiceXy/wI0hnTRc1Gk4j+VxcarGU3gZs6RUs92zwzXV+E096f+jCMD8vWR6cZRclx2Eo8PM8CvRtT64QnyE8aBep+/+o82Pk3OiHbt/GnoD3JxaLDqRZcxW3qfSvvv88Qk1+YCfGUIYYpkz6vGmBxv/3p6MJ+kq8q47o7IVPk7t/xwbPfSdAAA=', 'sh'] };
  var esc = function(s){ return String(s).replace(/[&<>"]/g, function(c){ return { '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' }[c]; }); };
  var num = function(s){ var m = String(s || '').replace(/[^\d]/g, ''); return m ? Number(m) : 0; };
  function gifts(){
    var G = window.TD_GIFTS; if (!G || !G.tool) return null;
    var tool = G.tool[idx]; if (!tool) return null;
    var today = new Date().toISOString().slice(0, 10), ok = function(x){ return !x.until || x.until >= today; };
    var all = ((G.common || {})[tool] || []).concat((G.items || {})[idx] || []).filter(ok);
    return { tool:tool, plain:all.filter(function(x){ return !x.cond; }), cond:all.filter(function(x){ return x.cond; }) };
  }
  function joinBox(anchor){
    var S = window.TD_SETUP, t = Date.now();
    if (S && (/[?&]tdsetup=1/.test(location.search) || (t >= +new Date(S.start) && t <= +new Date(S.end)))) {
      var hs = document.querySelector('.tdcpx');
      if (hs) { if (hs.previousSibling !== anchor) anchor.parentNode.insertBefore(hs, anchor.nextSibling); return hs; }
      if (S.except.indexOf(+idx) >= 0 || !num((document.querySelector('.real_price') || {}).innerText)) return null;
      if (!document.getElementById('td-clash')) { var lk = document.createElement('link'); lk.id = 'td-clash'; lk.rel = 'stylesheet'; lk.href = 'https://api.fontshare.com/v2/css?f[]=clash-display@600,700&display=swap'; document.head.appendChild(lk); }
      var s = document.createElement('a'); s.className = 'tdcpx tdcps'; s.setAttribute('data-ev', 'detail_setup_coupon'); s.href = S.url;
      s.innerHTML = '<span><b>' + esc(S.title) + '</b><span class="n">' + esc(S.sub) + '</span></span><span class="go">' + esc(S.go) + ' <svg viewBox="0 0 24 24" fill="none" stroke="#0E0E10" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></span>';
      anchor.parentNode.insertBefore(s, anchor.nextSibling);
      return s;
    }
    var W = window.TD_WELCOME; if (!W || !(W.on || /[?&]tdwelcome=1/.test(location.search))) return null;
    var have = document.querySelector('.tdcpx');
    if (have) { if (have.previousSibling !== anchor) anchor.parentNode.insertBefore(have, anchor.nextSibling); return have; }
    if (W.except.indexOf(+idx) >= 0 || !num((document.querySelector('.real_price') || {}).innerText)) return null;
    if (/로그아웃|MY\b/.test(((document.querySelector('header') || document.body).innerText || '').slice(0, 2000))) return null;
    var a = document.createElement('a'); a.className = 'tdcpx'; a.setAttribute('data-ev', 'detail_join_coupon');
    a.href = W.join + '?back_url=' + encodeURIComponent(btoa(location.pathname + location.search));
    a.innerHTML = '<span><b>' + esc(W.pct) + '</b><span class="n">' + esc(W.name) + '</span></span><span class="go">가입하고 받기 <svg viewBox="0 0 24 24" fill="none" stroke="#0E0E10" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v13M6 11l6 6 6-6M5 21h14"/></svg></span>';
    anchor.parentNode.insertBefore(a, anchor.nextSibling);
    return a;
  }
  function giftLine(g){
    var el = document.querySelector('.real_price'); if (!el) return false;
    var anchor = null, have = document.querySelector('.tdgx');
    var all = document.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) { var e = all[i]; if (e.shadowRoot && /내 예상 최저가/.test(e.shadowRoot.textContent || '')) { anchor = e; break; } }
    if (!anchor) anchor = document.querySelector('.rv-inst');
    if (!anchor) { anchor = el; for (var k = 0; k < 6 && anchor.parentNode; k++) { var cs = getComputedStyle(anchor.parentNode); if (!(/flex/.test(cs.display) && !/column/.test(cs.flexDirection))) break; anchor = anchor.parentNode; } }
    var jb = joinBox(anchor); if (jb) anchor = jb;
    if (!g || !g.plain.length) return !!anchor.shadowRoot || !window.TD_WELCOME;
    if (have) { if (have.previousSibling !== anchor) anchor.parentNode.insertBefore(have, anchor.nextSibling); return !!document.querySelector('.rv-inst-low, .prod-detail-section--point') && tries > 10; }
    var ic = ICON[g.tool] || ICON.sheets;
    var d = document.createElement('div'); d.className = 'tdgx';
    d.innerHTML = '<span class="lb">Gift</span><div class="h">사은품' + (g.plain.length > 1 ? ' ' + g.plain.length + '종' : '') + '을 함께 드려요</div><div class="ls"><img src="' + ic[0] + '" alt=""' + (ic[1] ? ' class="' + ic[1] + '"' : '') + '><b>' + g.plain.map(function(x){ return esc(x.name.replace(/\s*\([^)]*\)\s*$/, '')); }).join(' + ')    + '</b></div>';
    var gb = d.querySelector('b'), gf = gb ? gb.innerHTML : '', gp = gf.split(' + ');
    if (gp.length > 1 && window.matchMedia('(max-width:640px)').matches) { var gs = gp[0] + ' 외 ' + (gp.length - 1) + '종'; gb.innerHTML = gs; d.addEventListener('click', function(){ gb.innerHTML = gb.innerHTML === gs ? gf : gs; }); }
    anchor.parentNode.insertBefore(d, anchor.nextSibling);
    return false;
  }
  function reviewRow(g){
    if (document.querySelector('.prod-detail-section--review')) return true;
    var pt = document.querySelector('.prod-detail-section--point'); if (!pt) return false;
    var price = num((document.querySelector('.real_price') || {}).innerText); if (!price) return true;
    var sub = g && g.cond.length ? g.cond.map(function(x){ return '<span class="tdrw-sub">' + esc(x.cond.replace(/\s*받아요$/, '')) + ' <em>' + esc(x.name) + '</em>도 드려요</span>'; }).join('') : '';
    var r = document.createElement('div'); r.className = 'prod-detail-section prod-detail-section--review';
    r.innerHTML = '<div class="prod-detail-section__title">후기적립</div><div class="prod-detail-section__content"><p class="prod-detail-section__item">포토 후기 쓰면 <span class="text-bold">1,000원</span> 추가 적립' + sub + '</p></div>';
    pt.parentNode.insertBefore(r, pt.nextSibling);
    return true;
  }
  var TIMELOG = ['하루 종일 바빴는데 뭐 했지?', '원클릭 타임로그 텀블벅 펀딩', 'https://tum.bg/ZsIa9A', '']
  var FUND = { 95:TIMELOG, 97:TIMELOG, 102:TIMELOG, 89:TIMELOG, 6:TIMELOG };
  var BELL = '<span class="tdbl"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2.8a6 6 0 0 1 6 6v4.2l1.7 2.7a1 1 0 0 1-.8 1.6H5.1a1 1 0 0 1-.8-1.6L6 13V8.8a6 6 0 0 1 6-6z" fill="#000CFE"/><circle cx="12" cy="20.2" r="2.1" fill="#000CFE"/></svg></span>';
  function fundRow(){
    var f = FUND[idx]; if (!f) return true;
    if (f[3] && f[3] < new Date().toISOString().slice(0, 10)) return true;
    var pt = document.querySelector('.prod-detail-section--point'); if (!pt) return false;
    var last = document.querySelector('.prod-detail-section--review') || pt;
    var row = document.querySelector('.prod-detail-section--fund');
    if (row) { if (last.nextSibling !== row) last.parentNode.insertBefore(row, last.nextSibling); return true; }
    row = document.createElement('div'); row.className = 'prod-detail-section prod-detail-section--fund';
    row.innerHTML = '<div class="prod-detail-section__title">' + BELL + '펀딩</div><div class="prod-detail-section__content"><p class="prod-detail-section__item tdfd"><span><b>' + esc(f[0]) + '</b><br>' + esc(f[1]) + '</span><a href="' + esc(f[2]) + '" target="_blank" rel="noopener">펀딩 바로가기 ↗</a></p></div>';
    last.parentNode.insertBefore(row, last.nextSibling);
    return true;
  }
  var tries = 0, done = function(){ var g = gifts(); return giftLine(g) & reviewRow(g) & fundRow(); };
  var iv = setInterval(function(){ if (done() || ++tries > 75) clearInterval(iv); }, 400);
  if ('MutationObserver' in window) { var t = null; new MutationObserver(function(){ clearTimeout(t); t = setTimeout(done, 200); }).observe(document.documentElement, { childList:true, subtree:true }); }
})();
