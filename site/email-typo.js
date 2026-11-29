/* [투두투] email-typo.js · 2026-11-29 · 원본 apps/page/사이트코드/이메일오타확인.html · 고치려면 원본에서 · 이 파일 직접 수정 금지 */
(function(){if(document.getElementById("td-email-typo"))return;var s=document.createElement('style');s.id="td-email-typo";s.textContent=".tdet{position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(14,14,16,.55);font-family:'Pretendard Variable',Pretendard,-apple-system,sans-serif;letter-spacing:-0.02em;word-break:keep-all;}\n.tdet__b{width:100%;max-width:360px;padding:26px 22px 20px;border-radius:4px;background:#fff;color:#111;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.25);}\n.tdet__b p{margin:0;font-size:16px;font-weight:600;line-height:1.55;color:#111;}\n.tdet__b p b{font-weight:800;color:#111;}\n.tdet__b button{display:block;width:100%;margin-top:10px;padding:14px;border:0;border-radius:4px;font-family:inherit;font-size:15px;font-weight:800;cursor:pointer;}\n.tdet__b .tdet__fix{margin-top:20px;background:#000CFE;color:#fff;}\n.tdet__b .tdet__keep{background:#F1F2F4;color:#111;}";(document.head||document.documentElement).appendChild(s);})();
(function(){
	if (window.__tdEmailTypo) return; window.__tdEmailTypo = 1;
	var KNOWN = ['naver.com', 'gmail.com', 'daum.net', 'hanmail.net', 'kakao.com', 'nate.com', 'icloud.com', 'hotmail.com', 'outlook.com'];
	function dist(a, b){
		var d = [], i, j;
		for (i = 0; i <= a.length; i++) { d[i] = [i]; }
		for (j = 0; j <= b.length; j++) d[0][j] = j;
		for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
			var c = a[i - 1] === b[j - 1] ? 0 : 1;
			d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
			if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
		}
		return d[a.length][b.length];
	}
	function suggest(dom){
		dom = (dom || '').toLowerCase().trim();
		if (!dom || KNOWN.indexOf(dom) > -1) return '';
		var label = dom.split('.')[0];
		for (var i = 0; i < KNOWN.length; i++) if (KNOWN[i].split('.')[0] === label) return KNOWN[i];
		var best = '', bd = 3;
		KNOWN.forEach(function(k){ var x = dist(dom, k); if (x < bd) { bd = x; best = k; } });
		return best;
	}
	function ask(typed, fix, done){
		var w = document.createElement('div');
		w.className = 'tdet'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-modal', 'true');
		w.innerHTML = '<div class="tdet__b"><p>입력하신 이메일이 <b></b>이에요.<br><b></b>이 맞나요?</p><button type="button" class="tdet__fix"></button><button type="button" class="tdet__keep">입력한 대로 보내기</button></div>';
		var bs = w.querySelectorAll('p b'); bs[0].textContent = typed; bs[1].textContent = fix;
		w.querySelector('.tdet__fix').textContent = fix + '으로 고치기';
		var end = function(ok){ document.body.removeChild(w); done(ok); };
		w.querySelector('.tdet__fix').addEventListener('click', function(){ end(true); });
		w.querySelector('.tdet__keep').addEventListener('click', function(){ end(false); });
		document.body.appendChild(w); w.querySelector('.tdet__fix').focus();
	}
	document.addEventListener('submit', function(e){
		var f = e.target; if (!f || f.tagName !== 'FORM') return;
		if (f.__tdOk) { f.__tdOk = 0; return; }
		var el = f.querySelector('input[type=email]'); if (!el) return;
		var v = el.value.trim(), at = v.lastIndexOf('@'); if (at < 1) return;
		var dom = v.slice(at + 1), fix = suggest(dom); if (!fix) return;
		e.preventDefault(); e.stopImmediatePropagation();
		ask(dom, fix, function(ok){
			if (ok) { el.value = v.slice(0, at + 1) + fix; el.dispatchEvent(new Event('input', { bubbles:true })); }
			f.__tdOk = 1;
			if (f.requestSubmit) f.requestSubmit(); else f.dispatchEvent(new Event('submit', { bubbles:true, cancelable:true }));
		});
	}, true);
	window.__tdEmailSuggest = suggest;
})();
