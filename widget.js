/* KodoChat embeddable chat widget. Usage:
   <script src="https://YOUR-DOMAIN/widget.js" async data-site-id="OWNER_UID" data-name="Shop" data-pay="01XXXXXXXXX"></script> */
(function () {
  var s = document.currentScript;
  if (!s || !s.dataset.siteId || window.__kodoWidget) return;
  window.__kodoWidget = 1;
  var d = s.dataset, url = new URL('widget.html', s.src), q = url.searchParams;
  q.set('siteId', d.siteId); q.set('embed', '1');
  if (d.name) q.set('name', d.name);
  if (d.pay) q.set('pay', d.pay);
  var col = d.color || '#14b88f';
  function mount() {
    var host = document.createElement('div');
    document.body.appendChild(host);
    var r = host.attachShadow({ mode: 'open' });
    r.innerHTML = '<style>' +
      '.b{position:fixed;right:18px;bottom:calc(18px + env(safe-area-inset-bottom,0px));width:58px;height:58px;border:0;border-radius:50%;cursor:pointer;color:#fff;background:linear-gradient(135deg,' + col + ',#6366f1);box-shadow:0 8px 24px rgba(0,0,0,.25);z-index:2147483000;display:flex;align-items:center;justify-content:center;transition:transform .25s}' +
      '.b:hover{transform:scale(1.07)}.b svg{width:28px;height:28px;fill:none;stroke:#fff;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}' +
      '.p{position:fixed;right:18px;bottom:calc(88px + env(safe-area-inset-bottom,0px));width:380px;height:min(620px,calc(100vh - 110px));border-radius:20px;overflow:hidden;background:#fff;box-shadow:0 14px 44px rgba(0,0,0,.3);z-index:2147483001;opacity:0;transform:translateY(16px) scale(.97);pointer-events:none;transition:.25s}' +
      '.p.o{opacity:1;transform:none;pointer-events:auto}iframe{width:100%;height:100%;border:0;display:block}' +
      '@media(max-width:480px){.p{inset:0;width:100%;height:100%;border-radius:0}.b.o{display:none}}' +
      '</style><div class="p"></div><button class="b" aria-label="Chat"><svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg></button>';
    var p = r.querySelector('.p'), b = r.querySelector('.b'), f;
    function toggle(open) {
      if (open && !f) { f = document.createElement('iframe'); f.src = url.href; f.allow = 'clipboard-write'; f.title = 'Chat'; p.appendChild(f); }
      p.classList.toggle('o', open); b.classList.toggle('o', open);
    }
    b.onclick = function () { toggle(!p.classList.contains('o')); };
    window.addEventListener('message', function (e) {
      if (e.origin === url.origin && e.data && e.data.kodochat === 'close') toggle(false);
    });
  }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
