// スマホで来た人向けの案内（2026-12-15、H207）。
// 検索で来る人の85%はスマホ。拡張機能（Chrome／Edge）と Pro はパソコン用なので、
// スマホでは「拡張機能を入れる」の代わりに「このページで使える／パソコン用に自分へ送る」を出す。
// どこにも送信しない。共有は端末の共有メニュー（navigator.share）、無ければ URL をコピー。
(function () {
  if (!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) return;
  var URL_PC = "https://micoficial.github.io/ai-fuseji/?from=sp";
  function makeBtn() {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "btn sp-send";
    b.textContent = "パソコン用に自分へ送る";
    b.onclick = function () {
      var data = {
        title: "AI伏せ字（パソコンで開く）",
        text: "AIに貼る前に個人情報を伏せ字にする無料ツール。パソコンの Chrome／Edge で開く",
        url: URL_PC,
      };
      if (navigator.share) {
        navigator.share(data).catch(function () {});
      } else if (navigator.clipboard) {
        navigator.clipboard.writeText(URL_PC).then(function () {
          b.textContent = "URLをコピーしました（メールやLINEで自分に送ってください）";
        });
      } else {
        location.href = "mailto:?subject=" + encodeURIComponent(data.title) + "&body=" + encodeURIComponent(data.text + "\n" + URL_PC);
      }
    };
    return b;
  }
  function fill(p, lead) {
    p.textContent = "";
    p.appendChild(document.createTextNode(lead + "拡張機能（Chrome／Edge）はパソコン用です。会社や家のパソコンでも使うなら、このページを自分に送っておけます。"));
    p.appendChild(document.createElement("br"));
    p.appendChild(makeBtn());
    p.appendChild(document.createElement("br"));
    var s = document.createElement("span");
    s.className = "small";
    s.textContent = "いつも伏せる言葉（社名・取引先名など）を5語より多く登録できる Pro版（買い切り ¥1,480＋消費税）も、パソコンの拡張機能で使います。";
    p.appendChild(s);
  }
  var after = document.getElementById("tryafter");
  if (after) fill(after, "スマホでは、このページでそのまま伏せ字にできます（無料・送信しません）。");
  // 記事の締めの「毎日使うなら…Chrome拡張／Edgeアドオン」の段も、スマホ向けに差し替える
  var ps = document.querySelectorAll("main > .cta:last-of-type p");
  for (var i = 0; i < ps.length; i++) {
    if (ps[i].querySelector('a[href*="chromewebstore.google.com"]')) {
      fill(ps[i], "スマホでは、上の「無料で試してみる」のページでそのまま使えます。");
    }
  }
})();
