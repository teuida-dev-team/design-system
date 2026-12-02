/* TEUIDA 시안 키트 — 화면마다 "부품표"를 자동으로 붙인다.
   data-ds가 달린 요소를 읽어 [부품 · 배리언트 · 글자]를 표로 보여주고,
   피그마로 옮길 때 쓰는 JSON을 window.teuidaMockup() 으로 돌려준다. */
(function () {
  function text(el) {
    var t = (el.getAttribute('data-text') || el.innerText || '').replace(/\s+/g, ' ').trim();
    return t.length > 40 ? t.slice(0, 40) + '…' : t;
  }
  function collect(screen) {
    var rows = [];
    screen.querySelectorAll('[data-ds]').forEach(function (el) {
      rows.push({
        ds: el.getAttribute('data-ds'),
        variant: el.getAttribute('data-variant') || '',
        text: el.hasAttribute('data-no-text') ? '' : text(el),
        isNew: el.getAttribute('data-ds').indexOf('NEW:') === 0
      });
    });
    return rows;
  }
  function table(rows) {
    var t = document.createElement('table');
    t.className = 't-parts';
    t.innerHTML = '<thead><tr><th>부품</th><th>배리언트</th><th>글자</th></tr></thead>';
    var b = document.createElement('tbody');
    rows.forEach(function (r) {
      var tr = document.createElement('tr');
      if (r.isNew) tr.className = 't-parts-new';
      [r.ds, r.variant, r.text].forEach(function (v) { var td = document.createElement('td'); td.textContent = v; tr.appendChild(td); });
      b.appendChild(tr);
    });
    t.appendChild(b);
    return t;
  }
  var css = '.t-parts{width:375px;table-layout:fixed;border-collapse:collapse;font:400 12px/17px "Noto Sans","Noto Sans KR",sans-serif;background:#fff;border-radius:8px;overflow:hidden}' +
    '.t-parts th:nth-child(1){width:34%}.t-parts th:nth-child(2){width:33%}.t-parts th{background:#3F3F3F;color:#fff;text-align:left;padding:6px 8px;font-weight:700}' +
    '.t-parts td{padding:5px 8px;border-top:1px solid #eee;vertical-align:top;color:#3F3F3F;word-break:keep-all;overflow-wrap:anywhere}' +
    '.t-parts td:first-child{font-weight:700}.t-parts-new td{background:#FFF4F7;color:#C2365C}';
  function init() {
    var s = document.createElement('style'); s.textContent = css; document.head.appendChild(s);
    document.querySelectorAll('.t-board-item').forEach(function (item) {
      var screen = item.querySelector('.t-screen');
      if (!screen || item.querySelector('.t-parts') || item.hasAttribute('data-no-parts')) return;
      item.appendChild(table(collect(screen)));
    });
  }
  window.teuidaMockup = function () {
    return Array.prototype.map.call(document.querySelectorAll('.t-board-item'), function (item) {
      var label = item.querySelector('.t-board-label');
      var screen = item.querySelector('.t-screen');
      return { screen: label ? label.textContent.trim() : '', background: screen && screen.classList.contains('t-white') ? 'background-secondary' : 'background-primary', parts: screen ? collect(screen) : [] };
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
