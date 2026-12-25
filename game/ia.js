/* ==========================================================================
   逻辑顺序修正层（增量，不改原文件一行）
   1) 第一幕重排：谱系长卷 #lineup 原本插在 #history 与 #steam 之间（还没读五个时代，
      先刷 28 台车），挪到五个时代之后、五个时代速览 #overview 之前：
      开场 → 蒸汽 → 内燃 → 直流电力 → 和谐 → 复兴 → 谱系长卷 → 速览/车型库 → 收口
   2) 首屏学习路径补「第零章 认识车」卡片：页面第一块正文是第零章，路径卡却从第一幕开始；
      补上之后首屏四张卡 = 第零章 → 第一幕 → 第二幕 → 第三幕，与页面顺序一致
   3) 顶部导航 / 每幕章末导航补「演练」入口（指向 #gameband），探针落在入口带时高亮「演练」
   ========================================================================== */
(function () {
  "use strict";

  var HINT = '点一张照片进入那一代，或从第零章往下读：认识车 → 三幕 <span class="arrow">↓</span>';

  /* ---------- 1. 第一幕重排 ---------- */
  function fixOrder() {
    var lineup = document.getElementById("lineup");
    var overview = document.getElementById("overview");
    if (!lineup || !overview) return false;
    if (lineup.nextElementSibling === overview) return true;
    overview.parentNode.insertBefore(lineup, overview);
    return true;
  }

  /* ---------- 2. 首屏路径补第零章 ---------- */
  function patchHero() {
    var box = document.querySelector("#intro .hero-acts");
    if (box && !box.querySelector('[data-jump="parts"]')) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "ha ha-pre";
      b.setAttribute("data-jump", "parts");
      b.innerHTML =
        '<span class="ha-top">' +
          '<span class="ha-no">第零章</span>' +
          '<span class="ha-name">认识车</span>' +
          '<span class="ha-share">6 组部位</span>' +
        '</span>' +
        '<span class="ha-q">一台车，先拆成哪六组？</span>';
      box.insertBefore(b, box.firstChild);
      box.classList.add("has-pre");
    }
    var hint = document.querySelector("#intro .tl-hint");
    if (hint && !hint.getAttribute("data-ia")) {
      hint.innerHTML = HINT;
      hint.setAttribute("data-ia", "1");
    }
  }

  /* ---------- 3. 导航补「演练」 ---------- */
  function patchNav() {
    var cap = document.getElementById("navCapsule");
    if (cap && !cap.querySelector('[data-nav="games"]')) {
      var a = document.createElement("a");
      a.href = "#gameband";
      a.setAttribute("data-nav", "games");
      a.textContent = "演练";
      var src = cap.querySelector('[data-nav="sources"]');
      if (src) cap.insertBefore(a, src); else cap.appendChild(a);
    }
    var bars = document.querySelectorAll(".chapbar ul");
    for (var i = 0; i < bars.length; i++) {
      var ul = bars[i];
      if (ul.querySelector('a[href="#gameband"]')) continue;
      var li = document.createElement("li");
      li.innerHTML = '<a href="#gameband">演练</a>';
      var last = ul.lastElementChild;
      if (last) ul.insertBefore(li, last); else ul.appendChild(li);
    }
  }

  /* ---------- 4. 顶部导航「演练」点亮 ----------
     站内滚动联动只认 data-act 的六个章节；入口带不属于任何一幕，落在「尾声之后、资料之前」，
     所以单独把探针落在入口带里的那些帧，把高亮从「资料 / 新技术」改到「演练」上。 */
  function syncGameLink() {
    var band = document.getElementById("gameband");
    var link = document.querySelector('#navCapsule a[data-nav="games"]');
    if (!band || !link) return;
    var r = band.getBoundingClientRect();
    var probe = window.innerHeight * 0.38;
    /* 入口带较矮（约 240px）：探针落进去，或它顶到导航下方就算“在演练里” */
    if (r.bottom > 90 && r.top < probe) {
      var links = document.querySelectorAll("#navCapsule a");
      for (var i = 0; i < links.length; i++) links[i].classList.toggle("is-active", links[i] === link);
      var st = document.getElementById("navStateText");
      if (st && st.textContent !== "演练") st.textContent = "演练";
    }
  }
  window.addEventListener("scroll", function () { window.requestAnimationFrame(syncGameLink); }, { passive: true });
  window.addEventListener("resize", function () { window.requestAnimationFrame(syncGameLink); });

  /* 重排会让被挪动的区块位置变化：若打开页面时带的正是 #lineup / #gameband，重新对齐一次 */
  function resyncHash() {
    var h = (location.hash || "").slice(1);
    if (h !== "lineup" && h !== "gameband") return;
    var el = document.getElementById(h);
    if (!el) return;
    var y = el.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - 76;
    try { window.scrollTo({ top: Math.max(0, y), behavior: "instant" }); } catch (e) { window.scrollTo(0, Math.max(0, y)); }
  }

  function apply() {
    var moved = fixOrder();
    patchHero();
    patchNav();
    syncGameLink();
    if (moved) resyncHash();
  }

  function boot() {
    apply();
    /* #lineup 由原页面自己的 DOMContentLoaded 计时器挂载，可能晚于本层执行：补几次重试 */
    [120, 360, 800, 1500, 2600].forEach(function (t) { setTimeout(apply, t); });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
