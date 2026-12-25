/* ==========================================================================
   互动演练 · 站点入口带（#gameband）
   —— 位置：全文读完之后（尾声 #epilogue 之后、资料 #sources 之前），
      「先学后练」：三幕 + 尾声收束完，再上机。
   —— 只搭壳（标题区 + .gb-side 卡位），两张入口卡由 rt.js（#gbRT）与
      dp.js（#gbDP）追加。
   ========================================================================== */
(function () {
  "use strict";

  var BAND = {
    kicker: "互动演练 · SHIFT SIM",
    titleHead: "读完三幕，上机练一练：",
    titleEm: "排图与调度",
    sub: "三条线在尾声收束，接下来把概念落到手上：在《列车运行图小挑战》里拨发车时刻，避开追踪、交会与到发线冲突；再到成昆线青澜站的《行车调度台》，当一班车站值班员，接车、排股道、办发车。",
    items: [
      ["01", "列车运行图小挑战"],
      ["02", "青澜站 行车调度台"]
    ]
  };

  function build() {
    var host = document.getElementById("sources");
    if (!host || !host.parentNode) { setTimeout(build, 200); return; }
    if (document.getElementById("gameband")) return;

    var sec = document.createElement("section");
    sec.id = "gameband";
    sec.className = "gb";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("aria-label", "互动演练：列车运行图小挑战与青澜站行车调度台");
    sec.innerHTML =
      '<div class="wrap gb-in">' +
        '<div class="gb-copy">' +
          '<p class="gb-kicker">' + BAND.kicker + '</p>' +
          '<h2 class="gb-title">' + BAND.titleHead + '<em>' + BAND.titleEm + '</em></h2>' +
          '<p class="gb-sub">' + BAND.sub + '</p>' +
          '<ol class="gb-route">' +
            BAND.items.map(function (it) {
              return '<li><b>' + it[0] + '</b>' + it[1] + '</li>';
            }).join('') +
          '</ol>' +
        '</div>' +
        '<div class="gb-side"></div>' +
      '</div>';
    host.parentNode.insertBefore(sec, host);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build);
  else build();
})();
