// 試作版だけの表示：写真の場所に通し番号を付ける（差し替えの連絡をしやすくするため）
// 本番公開時は、このファイルと、各ページの読み込み行を削除する
(function () {
  var css = document.createElement('style');
  css.textContent =
    '.photo-no{position:absolute;top:8px;left:8px;z-index:5;background:rgba(90,74,60,.85);color:#fff;' +
    'font-size:13px;font-weight:700;line-height:1;padding:5px 9px;border-radius:999px;pointer-events:none;' +
    'font-family:"Zen Maru Gothic",sans-serif;letter-spacing:.05em}';
  document.head.appendChild(css);

  // ページ番号：メニューの順（トップ=1、当院について=2、お産について=3、産後ケア・母乳外来=4、クラス・イベント=5）
  var PAGES = ['index.html', 'about.html', 'birth.html', 'care.html', 'class.html'];
  var file = location.pathname.split('/').pop() || 'index.html';
  var pageNo = PAGES.indexOf(file) + 1 || 1;

  var spots = document.querySelectorAll('.hero-slide, .page-hero, main img, main .noimage');
  var shared = []; // 1つの枠に写真が何枚も並ぶ場合（ギャラリーなど）
  var n = 0;
  spots.forEach(function (el) {
    var host = el, img = null;
    if (el.tagName === 'IMG') {
      if (/\.svg(\?|$)/i.test(el.getAttribute('src') || '')) return; // QRコードなどは写真ではない
      host = el.parentElement; img = el;
    }
    n += 1;
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var b = document.createElement('span');
    b.className = 'photo-no';
    b.textContent = '写真' + pageNo + '-' + n;
    host.appendChild(b);
    if (img && host.querySelectorAll('img').length > 1) shared.push([b, img]);
  });

  // 枠を共有している写真は、それぞれの写真の左上に番号を置く
  function place() {
    shared.forEach(function (p) {
      p[0].style.left = (p[1].offsetLeft + 8) + 'px';
      p[0].style.top = (p[1].offsetTop + 8) + 'px';
    });
  }
  place();
  window.addEventListener('load', place);
  window.addEventListener('resize', place);
})();
