
/* ==========================================================================
   中国机车 · app.js
   负责三件事：把 data.js 渲染成页面、接管九个交互、维护导航与阅读进度。
   不写死任何正文；所有文案与数字来自 window.SITE。
   ========================================================================== */

(function () {
  "use strict";

  var S = window.SITE;
  if (!S) return;

  var main = document.getElementById("main");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var BEHAVIOR = reduceMotion ? "auto" : "smooth";

  /* ---------------------------------------------------------- 小工具 */
  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function scrollToSel(sel) {
    var el = $(sel);
    if (!el) return;
    el.scrollIntoView({ behavior: BEHAVIOR, block: "start" });
  }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function fleetCount() {
    return S.eras.reduce(function (n, e) { return n + e.models.length; }, 0);
  }
  function countUnique(list) {
    var seen = {};
    list.forEach(function (v) { seen[v] = 1; });
    return Object.keys(seen).length;
  }
  function techDirCount() {
    return countUnique(S.techs.map(function (t) { return t.dir; }));
  }
  function actMetric(a) {
    if (a.id === "history") return S.eras.length + " 个时代";
    if (a.id === "faults") return S.faultSystems.length + " 类故障";
    return S.techs.length + " 项技术";
  }
  function techById(id) {
    return S.techs.filter(function (t) { return t.id === id; })[0] || null;
  }
  function bgFigure(url, pos) {
    if (!url) return "";
    return '<figure class="sec-bg" aria-hidden="true"><img src="' + url + '" alt="" loading="lazy" style="object-position:' + (pos || "50% 50%") + '"></figure>';
  }

  /* 照片与代表车型 */
  var ERA_REP = { steam: "jf", diesel: "df4b", "dc-electric": "ss4", harmony: "hxd1", fuxing: "shen24" };
  function photoOf(m) {
    if (!m || !m.photo || !S.photos) return null;
    return S.photos[m.photo] || null;
  }
  function photoUrl(m) {
    var p = photoOf(m);
    return p ? p.url : "";
  }
  function photoCredit(m) {
    var p = photoOf(m);
    return p ? p.credit : "";
  }
  function repPhoto(e) {
    var key = ERA_REP[e.id];
    var m = e.models.filter(function (x) { return x.photo === key; })[0] || e.models[0];
    return photoUrl(m);
  }
  function repModel(e) {
    var key = ERA_REP[e.id];
    return e.models.filter(function (x) { return x.photo === key; })[0] || e.models[0];
  }
  function modelForDrawer(e, m) {
    return {
      name: m.name, year: m.year, spec: m.spec, note: m.note, drive: m.drive, use: m.use,
      eraId: e.id, eraName: e.name, eraNo: e.no, accent: e.accent, tone: e.theme,
      photo: m.photo
    };
  }

  /* ---------------------------------------------------------- 导航 */
  function renderNav() {
    var box = document.getElementById("navCapsule");
    box.innerHTML = S.meta.nav.map(function (n) {
      return '<a href="' + esc(n.href) + '" data-nav="' + esc(n.href.slice(1)) + '">' + esc(n.label) + "</a>";
    }).join("");
    var foot = document.getElementById("footUpdated");
    if (foot) foot.textContent = S.meta.updated;
  }

  var CHAPS = [
    { id: "intro", label: "序" },
    { id: "parts", label: "认识车" },
    { id: "history", label: "发展史" },
    { id: "faults", label: "常见故障" },
    { id: "tech", label: "新技术" },
    { id: "sources", label: "资料" }
  ];

  function renderRail() {
    var rail = document.getElementById("eraRail");
    rail.innerHTML =
      '<div class="rail-chaps">' +
        CHAPS.map(function (c) {
          return '<a class="rail-chap" href="#' + esc(c.id) + '" data-chap="' + esc(c.id) + '">' +
            '<span class="rail-name">' + esc(c.label) + '</span><span class="rail-line"></span>' +
          "</a>";
        }).join("") +
      "</div>" +
      '<div class="rail-eras"><span class="rail-k">时代</span>' +
        S.eras.map(function (e) {
          return '<button type="button" data-era="' + esc(e.id) + '" aria-label="跳到' + esc(e.name) + '">' +
            '<span class="rail-year">' + esc(e.years.split("—")[0]) + "</span>" +
            '<span class="rail-line"></span>' +
            '<span class="rail-name">' + esc(e.name) + "</span>" +
          "</button>";
        }).join("") +
      "</div>";
    rail.addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-era]");
      var a = ev.target.closest("a[data-chap]");
      if (b) { scrollToSel("#" + b.getAttribute("data-era")); return; }
      if (a) {
        ev.preventDefault();
        var cid = a.getAttribute("data-chap");
        scrollToSel("#" + cid);
        if (history.replaceState) history.replaceState(null, "", "#" + cid);
      }
    });
  }

  /* ---------------------------------------------------------- 首屏 */
  function renderHero() {
    var nodes = S.eras.map(function (e) {
      var m = repModel(e);
      return '<button type="button" class="tl-node" data-jump="' + esc(e.id) + '">' +
        '<span class="tl-photo"><img src="' + photoUrl(m) + '" alt="' + esc(m.name) + '" loading="eager"></span>' +
        '<span class="tl-meta">' +
          '<span class="tl-year">' + esc(e.years.split("—")[0]) + "</span>" +
          '<span class="tl-name">' + esc(e.name.replace("时代", "").replace("与智能", "")) + "</span>" +
        "</span>" +
        '<span class="tl-years">' + esc(e.years) + "</span>" +
        "</button>";
    }).join("");

    var hero = document.createElement("section");
    hero.id = "intro";
    hero.className = "hero s-paper a-copper";
    hero.setAttribute("data-tone", "paper");
    hero.setAttribute("data-act", "intro");
    hero.setAttribute("aria-labelledby", "siteTitle");
    hero.innerHTML =
      '<div class="wrap hero-inner">' +
        '<div class="hero-top">' +
          '<div class="hero-title">' +
            '<p class="hero-kicker">1952 — 2026　动力革命 / 故障迁移 / 技术回应</p>' +
            '<h1 id="siteTitle">五个时代，<span class="thin h1-line">五次换动力</span></h1>' +
            '<p class="hero-sub"><span>中国机车 1952—2026</span><i class="hero-dot">·</i><span>' + esc(S.meta.subtitle) + "</span></p>" +
          "</div>" +
          '<aside class="hero-meta" aria-label="档案信息">' +
            '<div class="hero-meta-row"><span>档案</span><b>CN-LOC / 001</b></div>' +
            '<div class="hero-meta-row"><span>车型</span><b>' + fleetCount() + " 台 / " + S.eras.length + " 代</b></div>" +
            '<div class="hero-meta-row"><span>结构</span><b>' + S.acts.length + " 幕</b></div>" +
            '<div class="hero-meta-row"><span>版本</span><b>' + esc(S.meta.updated) + "</b></div>" +
            '<p class="hero-meta-note">五个时代，五种样子。点任意一张照片，进入那一代。</p>' +
          "</aside>" +
        "</div>" +
        '<div class="hero-acts">' +
          S.acts.map(function (a) {
            return '<button type="button" class="ha" data-jump="' + esc(a.id) + '">' +
              '<span class="ha-top">' +
                '<span class="ha-no">' + esc(a.no) + "</span>" +
                '<span class="ha-name">' + esc(a.name) + "</span>" +
                '<span class="ha-share">' + esc(actMetric(a)) + "</span>" +
              "</span>" +
              '<span class="ha-q">' + esc(a.question) + "</span>" +
            "</button>";
          }).join("") +
        "</div>" +
        '<div class="hero-timeline">' +
          '<p class="tl-kicker">五个时代 · 五张实拍</p>' +
          '<nav class="tl" aria-label="时代时间轴">' + nodes + "</nav>" +
          '<p class="tl-hint">点一张照片进入那一代，或继续向下读三幕 <span class="arrow">↓</span></p>' +
        "</div>" +
      "</div>";

    main.appendChild(hero);
    hero.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-jump]");
      if (b) scrollToSel("#" + b.getAttribute("data-jump"));
    });
  }

  /* ---------------------------------------------------------- 幕首 */
  function actHeadHtml(act, aside, stats, num, trace) {
    var claim = esc(act.claim);
    if (act.breakAtComma) claim = claim.replace("，", "，<br>");
    var rows = (stats || []).map(function (s) {
      return '<div class="aq-row"><b>' + esc(String(s[0])) + "</b><span>" + esc(s[1]) + "</span></div>";
    }).join("");
    var traceHtml = (trace && trace.length)
      ? '<div class="act-trace"><span>本幕一条线</span><div class="at-flow">' +
        trace.map(function (t) { return "<b>" + esc(t) + "</b>"; }).join('<i aria-hidden="true">→</i>') +
        "</div></div>"
      : "";
    return '<div class="act-head">' +
      '<div class="wrap">' +
        '<p class="act-kicker">' + esc(act.no) + "　" + esc(act.name) + "　—　" + esc(act.question) + "</p>" +
        '<h2 class="act-claim">' + claim + "</h2>" +
        '<p class="act-sub">' + esc(act.sub) + "</p>" +
        '<div class="act-intro"><div class="act-lead"><p>' + esc(act.paras[0]) + "</p>" + traceHtml + '</div><aside class="q">' +
          '<span class="aq-no">' + esc(num || "01") + "</span>" +
          '<span class="aq-kicker">' + aside + "</span>" +
          '<div class="aq-stats">' + rows + "</div>" +
        "</aside></div>" +
      "</div>" +
    "</div>";
  }

  /* ---------------------------------------------------------- 数据表 */
  function dtable(cols, rows, rowClass, rowAttrs) {
    var tpl = cols.map(function (c) { return c.width; }).join(" ");
    var head = '<div class="dtable-head" style="grid-template-columns:' + tpl + '">' +
      cols.map(function (c) { return "<span>" + esc(c.label) + "</span>"; }).join("") + "</div>";
    var body = rows.map(function (r, ri) {
      return '<div class="dtable-row' + (rowClass ? " " + rowClass : "") + '"' + (rowAttrs && rowAttrs[ri] ? rowAttrs[ri] : "") + ' style="grid-template-columns:' + tpl + '">' +
        r.map(function (cell, i) {
          return '<div class="dcell" data-label="' + esc(cols[i].label) + '"><span>' + cell + "</span></div>";
        }).join("") + "</div>";
    }).join("");
    return '<div class="dtable">' + head + body + "</div>";
  }

  /* ---------------------------------------------------------- 时代相册 */
  function eraGallery(e) {
    var rep = repModel(e);
    var repIdx = e.models.indexOf(rep);
    var thumbs = e.models.map(function (m, i) {
      if (!photoUrl(m)) return "";
      return '<button type="button" class="eg-thumb' + (i === repIdx ? " is-active" : "") + '" data-era="' + esc(e.id) + '" data-idx="' + i + '" aria-pressed="' + (i === repIdx) + '" aria-label="查看' + esc(m.name) + '">' +
        '<img src="' + photoUrl(m) + '" alt="" loading="lazy" decoding="async">' +
        '<span>' + esc(m.name.replace(/型 /, "")) + "</span>" +
      "</button>";
    }).join("");
    return '<figure class="era-gallery reveal" data-gallery="' + esc(e.id) + '">' +
      '<div class="eg-main">' +
        '<button type="button" class="eg-stage" data-era="' + esc(e.id) + '" data-idx="' + repIdx + '" aria-label="放大查看' + esc(rep.name) + '">' +
          '<img class="eg-img" src="' + photoUrl(rep) + '" alt="' + esc(rep.name) + ' 实拍照片" loading="lazy">' +
          '<span class="eg-hint">点击放大 · 可拖动 / 缩放</span>' +
        "</button>" +
        '<div class="eg-side">' +
          '<figcaption class="eg-cap">' +
            '<span class="eg-kicker">代表车型 <em class="eg-seq">' + pad2(repIdx + 1) + " / " + pad2(e.models.length) + "</em></span>" +
            '<p class="eg-name">' + esc(rep.name) + "</p>" +
            '<p class="eg-meta">' + esc(rep.year) + "　·　" + esc(rep.spec) + "</p>" +
            '<p class="eg-note">' + esc(rep.note) + "</p>" +
            '<p class="eg-credit">摄影：' + esc(photoCredit(rep)) + "</p>" +
          "</figcaption>" +
          '<div class="eg-thumbs' + (e.models.length > 4 ? " is-five" : "") + '" role="group" aria-label="本时代车型照片">' + thumbs + "</div>" +
        "</div>" +
      "</div>" +
    "</figure>";
  }

  /* ---------------------------------------------------------- 时代章 */
  function eraHtml(e) {
    var first = e.paras[0] ? "<p>" + esc(e.paras[0]) + "</p>" : "";
    var rest = e.paras.slice(1);
    var wide = window.matchMedia && window.matchMedia("(min-width: 901px)").matches;
    var paras = first + (rest.length ?
      '<details class="read-more"' + (wide ? " open" : "") + '><summary>这一代的完整叙述 <em>' + rest.length + " 段</em></summary>" +
        rest.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") +
      "</details>" : "");

    var ledger = '<dl class="ledger">' +
      '<div class="ledger-row"><dt>为什么换</dt><dd>' + esc(e.ledger.why) + "</dd></div>" +
      '<div class="ledger-row"><dt>换完变了什么</dt><dd><span class="ledger-change">' +
        e.ledger.change.map(function (c) {
          var idx = c.indexOf("：");
          if (idx < 0) return "<span>" + esc(c) + "</span>";
          return "<span><em>" + esc(c.slice(0, idx)) + "</em>" + esc(c.slice(idx)) + "</span>";
        }).join("") +
      "</span></dd></div>" +
      '<div class="ledger-row"><dt>留下什么</dt><dd>' + esc(e.ledger.legacy) + "</dd></div>" +
    "</dl>";

    var chain = e.chain.map(function (n, i) {
      return (i ? '<span class="chain-link" aria-hidden="true"></span>' : "") +
        '<span class="chain-node"><i>' + pad2(i + 1) + "</i>" + esc(n) + "</span>";
    }).join("");

    var kpis = e.kpis.map(function (k) {
      var m = String(k.value).match(/^([0-9]+(?:\.[0-9]+)?)(.*)$/);
      var num = m ? m[1] : "0";
      var suffix = m ? m[2] : "";
      var dec = /\./.test(num) ? 1 : 0;
      return '<div class="kpi"><span class="kpi-num"><b class="num" data-num="' + num + '" data-dec="' + dec + '">0</b><em>' + esc(suffix) + "</em></span>" +
        '<span class="kpi-label">' + esc(k.label) + "</span></div>";
    }).join("");

    var rows = e.models.map(function (m) {
      var thumb = photoUrl(m)
        ? '<img class="dt-thumb" src="' + photoUrl(m) + '" alt="" loading="lazy" decoding="async">'
        : "";
      return [
        '<span class="dt-model">' + thumb + "<b>" + esc(m.name) + "</b><i class=\"dt-go\">看大图 ↗</i></span>",
        "<em>" + esc(m.year) + "</em>",
        esc(m.spec),
        esc(m.note)
      ];
    });
    var rowAttrs = e.models.map(function (m, mi) {
      return ' role="button" tabindex="0" data-era-id="' + esc(e.id) + '" data-midx="' + mi + '"' +
        ' aria-label="查看' + esc(m.name) + '的照片与档案"';
    });
    var table = dtable(
      [{ label: "车型", width: "1.5fr" }, { label: "年份", width: ".9fr" }, { label: "关键参数", width: "1.4fr" }, { label: "一句话", width: "1.9fr" }],
      rows, "is-clickable", rowAttrs
    );

    return '<section class="era s-' + esc(e.theme) + " a-" + esc(e.accent) + '" id="' + esc(e.id) + '" data-tone="' + esc(e.theme) + '" data-act="history" data-era="' + esc(e.id) + '">' +
      '<div class="wrap">' +
        '<span class="era-marker" aria-hidden="true"></span>' +
        '<div class="era-head">' +
          '<div class="era-head-main">' +
            '<p class="era-no">' + esc(e.no) + "<em>" + esc(e.years) + "</em></p>" +
            "<h2>" + esc(e.name) + "</h2>" +
            '<p class="era-title">' + esc(e.title) + "</p>" +
            '<p class="era-oneline reveal">' + esc(e.oneline) + "</p>" +
          "</div>" +
          '<div class="era-yrs" aria-hidden="true">' + esc(e.years.replace(/ 年代/g, "").replace(/ /g, String.fromCharCode(160))) + "</div>" +
        "</div>" +
        eraGallery(e) +
        '<div class="era-body">' +
          '<div class="era-text reveal">' + paras + "</div>" +
          ledger +
        "</div>" +
        '<figure class="chain reveal">' +
          '<figcaption class="chain-label">动力链 / 传动方式</figcaption>' +
          '<div class="chain-flow">' + chain + "</div>" +
          '<p class="chain-note">' + esc(e.chainNote) + "</p>" +
        "</figure>" +
        '<div class="kpis reveal">' + kpis + "</div>" +
        '<div class="reveal">' + table + "</div>" +
        '<p class="transition reveal"><span class="arr">→</span>' + esc(e.transition) + "</p>" +
      "</div>" +
    "</section>";
  }

  /* ---------------------------------------------------------- 时代速览 + 车型explorer */
  function renderOverview() {
    var cards = S.eraTable.map(function (t, i) {
      var era = S.eras[i];
      return '<button type="button" class="era-card a-' + esc(era.accent) + '" data-jump="' + esc(era.id) + '">' +
        '<span class="ec-photo"><img src="' + repPhoto(era) + '" alt="' + esc(repModel(era).name) + '" loading="lazy"></span>' +
        '<span class="ec-no">' + esc(era.no) + " / " + esc(t.keys) + "</span>" +
        '<span class="ec-name">' + esc(t.name) + "</span>" +
        '<span class="ec-years">' + esc(t.years) + "</span>" +
        '<span class="ec-power">' + esc(t.power) + "</span>" +
        '<span class="ec-models">' + esc(t.models) + "</span>" +
      "</button>";
    }).join("");

    var sec = document.createElement("section");
    sec.className = "overview s-dark a-signal";
    sec.id = "overview";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "history");
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="section-rule"><span>01 / 发展史　五个时代速览</span><i></i></div>' +
        '<div class="ov-head"><h3>五个时代，五种样子。</h3>' +
          "<p>先看车，再进库。每台车都能点开看大图、参数，还能拉两台并排对比。</p></div>" +
        '<div class="era-cards">' + cards + "</div>" +
        '<p class="scroll-hint" aria-hidden="true">横向滑动查看五个时代 →</p>' +
        '<div class="wall-head"><span>' + fleetCount() + ' 台机车 · 横向看车</span><p>点任意一张，直接翻它的档案。</p></div>' +
        '<div class="model-wall" id="modelWall"></div>' +
        '<div class="explorer">' +
          '<div class="exp-bar">' +
            '<span class="exp-title">车型谱系</span>' +
            '<div class="chip-group" data-group="era" role="group" aria-label="按时代筛选"></div>' +
            '<div class="chip-group" data-group="drive" role="group" aria-label="按动力筛选"></div>' +
            '<div class="chip-group" data-group="use" role="group" aria-label="按用途筛选"></div>' +
            '<label class="exp-search"><span>搜索</span><input type="search" id="modelSearch" placeholder="车型 / 参数 / 一句话" aria-label="搜索车型"></label>' +
            '<label class="exp-sort"><span>排序</span><select id="modelSort" aria-label="车型排序">' +
              '<option value="year-asc">年代 · 早到晚</option>' +
              '<option value="year-desc">年代 · 晚到早</option>' +
              '<option value="name">名称 · A→Z</option>' +
            "</select></label>" +
          "</div>" +
          '<p class="exp-count" id="modelCount"></p>' +
          '<div class="exp-grid" id="modelTable"></div>' +
          '<div class="cmp-tray" id="cmpTray" aria-live="polite">' +
            '<span class="ct-label">对比</span>' +
            '<div class="ct-items" id="ctItems"></div>' +
            '<button type="button" class="ct-clear" id="ctClear">清空</button>' +
            '<button type="button" class="ct-go" id="ctGo" disabled>对比 2 台</button>' +
          "</div>" +
        "</div>" +
      "</div>";
    main.appendChild(sec);

    sec.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-jump]");
      if (b) scrollToSel("#" + b.getAttribute("data-jump"));
    });

    initExplorer(sec);
  }

  var explorerState = { era: "all", drive: "all", use: "all", q: "", sort: "year-asc" };
  var allModels = [];
  var modelIndex = 0;
  var compareIdx = [];

  function initExplorer(root) {
    allModels = [];
    S.eras.forEach(function (e) {
      e.models.forEach(function (m) {
        allModels.push({
          idx: modelIndex++,
          name: m.name,
          year: m.year,
          spec: m.spec,
          note: m.note,
          drive: m.drive,
          use: m.use,
          eraId: e.id,
          eraName: e.name,
          eraNo: e.no,
          accent: e.accent,
          tone: e.theme,
          photo: m.photo
        });
      });
    });

    var wall = root.querySelector("#modelWall");
    if (wall) {
      wall.innerHTML = allModels.map(function (m) {
        var p = m.photo && S.photos ? S.photos[m.photo] : null;
        return '<button type="button" class="mw-card" data-idx="' + m.idx + '" aria-label="查看' + esc(m.name) + '">' +
          '<span class="mw-photo">' + (p ? '<img src="' + p.url + '" alt="" loading="lazy" decoding="async">' : "") + "</span>" +
          '<span class="mw-meta"><b>' + esc(m.name) + "</b><em>" + esc(m.year) + "</em></span>" +
        "</button>";
      }).join("");
      wall.addEventListener("click", function (ev) {
        var b = ev.target.closest(".mw-card");
        if (b) openDrawer(allModels[parseInt(b.getAttribute("data-idx"), 10)]);
      });
    }

    function counts(key, value) {
      return allModels.filter(function (m) {
        if (key === "era") return m.eraId === value;
        if (key === "drive") return m.drive === value;
        return m.use.indexOf(value) > -1;
      }).length;
    }

    var eraChips = [{ v: "all", l: "全部" }].concat(S.eras.map(function (e) { return { v: e.id, l: e.name.replace("与智能", "") }; }));
    var driveChips = [{ v: "all", l: "全部动力" }, { v: "蒸汽", l: "蒸汽" }, { v: "内燃", l: "内燃" }, { v: "电力", l: "电力" }];
    var useChips = [{ v: "all", l: "全部用途" }, { v: "货运", l: "货运" }, { v: "客运", l: "客运" }, { v: "通用", l: "通用" }];

    [["era", eraChips], ["drive", driveChips], ["use", useChips]].forEach(function (pair) {
      var key = pair[0], chips = pair[1];
      root.querySelector('[data-group="' + key + '"]').innerHTML = chips.map(function (c) {
        var n = c.v === "all"
          ? (key === "era" ? S.eras.length : key === "drive" ? 3 : 3)
          : counts(key, c.v);
        return '<button type="button" class="chip" data-key="' + key + '" data-value="' + c.v + '" aria-pressed="' + (c.v === "all") + '">' +
          esc(c.l) + (c.v === "all" ? "" : '<span class="n">' + n + "</span>") + "</button>";
      }).join("");
    });

    root.querySelector(".chip-group[data-group='era']").addEventListener("click", onChip);
    root.querySelector(".chip-group[data-group='drive']").addEventListener("click", onChip);
    root.querySelector(".chip-group[data-group='use']").addEventListener("click", onChip);

    function onChip(ev) {
      var b = ev.target.closest(".chip");
      if (!b) return;
      var key = b.getAttribute("data-key");
      explorerState[key] = b.getAttribute("data-value");
      $all('.chip[data-key="' + key + '"]', root).forEach(function (c) {
        c.setAttribute("aria-pressed", c === b ? "true" : "false");
      });
      drawModels(root);
    }

    var input = root.querySelector("#modelSearch");
    input.addEventListener("input", function () {
      explorerState.q = input.value.trim();
      drawModels(root);
    });

    var sortSel = root.querySelector("#modelSort");
    if (sortSel) {
      sortSel.addEventListener("change", function () {
        explorerState.sort = sortSel.value;
        drawModels(root);
      });
    }

    var grid = root.querySelector("#modelTable");
    grid.addEventListener("click", function (ev) {
      var open = ev.target.closest("[data-open]");
      if (open) {
        var mm = allModels[parseInt(open.getAttribute("data-open"), 10)];
        if (mm) openDrawer(mm);
        return;
      }
      var cmp = ev.target.closest("[data-cmp]");
      if (cmp) {
        var mc = allModels[parseInt(cmp.getAttribute("data-cmp"), 10)];
        if (mc) toggleCompare(mc);
      }
    });

    root.querySelector("#ctClear").addEventListener("click", function () {
      compareIdx = [];
      updateCompareUI();
    });
    root.querySelector("#ctGo").addEventListener("click", openCompare);
    root.querySelector("#ctItems").addEventListener("click", function (ev) {
      var rm = ev.target.closest("[data-rm]");
      if (!rm) return;
      compareIdx = compareIdx.filter(function (i) { return i !== parseInt(rm.getAttribute("data-rm"), 10); });
      updateCompareUI();
    });

    drawModels(root);
  }

  function modelYear(m) {
    var hit = String(m.year).match(/(?:18|19|20)\d{2}/);
    return hit ? parseInt(hit[0], 10) : 9999;
  }

  function modelCardHtml(m) {
    var p = m.photo && S.photos ? S.photos[m.photo] : null;
    var on = compareIdx.indexOf(m.idx) > -1;
    var era = m.eraName.replace("时代", "").replace("与智能", "");
    return '<article class="mg-card" data-card="' + m.idx + '">' +
      '<button type="button" class="mg-open" data-open="' + m.idx + '" aria-label="打开 ' + esc(m.name) + ' 的档案">' +
        '<span class="mg-photo">' +
          (p ? '<img src="' + p.url + '" alt="' + esc(m.name) + ' 实拍" loading="lazy">' : '<span class="mg-noimg">暂无实拍</span>') +
          '<span class="mg-era">' + esc(era) + "</span>" +
          '<span class="mg-view">点开档案 ↗</span>' +
        "</span>" +
        '<span class="mg-body">' +
          '<span class="mg-name">' + esc(m.name) + "</span>" +
          '<span class="mg-year">' + esc(m.year) + "</span>" +
          '<span class="mg-spec">' + esc(m.spec) + "</span>" +
          '<span class="mg-note">' + esc(m.note) + "</span>" +
        "</span>" +
      "</button>" +
      '<button type="button" class="mg-cmp' + (on ? " is-on" : "") + '" data-cmp="' + m.idx + '" aria-pressed="' + on + '" aria-label="' + (on ? "从对比中移出" : "加入对比") + '">' + (on ? "✓ 已选" : "＋ 对比") + "</button>" +
    "</article>";
  }

  function drawModels(root) {
    var q = explorerState.q;
    var list = allModels.filter(function (m) {
      if (explorerState.era !== "all" && m.eraId !== explorerState.era) return false;
      if (explorerState.drive !== "all" && m.drive !== explorerState.drive) return false;
      if (explorerState.use !== "all" && m.use.indexOf(explorerState.use) < 0) return false;
      if (q) {
        var hay = (m.name + m.year + m.spec + m.note + m.eraName).toLowerCase();
        if (hay.indexOf(q.toLowerCase()) < 0) return false;
      }
      return true;
    });

    list = list.slice().sort(function (a, b) {
      if (explorerState.sort === "name") return a.name.localeCompare(b.name, "zh-Hans-CN");
      var d = modelYear(a) - modelYear(b);
      return explorerState.sort === "year-desc" ? -d : d;
    });

    var count = root.querySelector("#modelCount");
    count.textContent = "共 " + list.length + " 台　/　全部 " + allModels.length + " 台" +
      (list.length === allModels.length ? "" : "　·　已筛选");

    var table = root.querySelector("#modelTable");
    var n = list.length;
    var cols = n <= 3 ? Math.max(1, n) : (n <= 6 ? 3 : 4);
    table.className = "exp-grid cols-" + cols;
    if (!list.length) {
      table.innerHTML = '<p class="exp-empty">没有匹配的车型。把筛选放宽，或换一个关键词。</p>';
      updateCompareUI();
      return;
    }

    table.innerHTML = list.map(modelCardHtml).join("");
    updateCompareUI();
  }

  /* ---------------------------------------------------------- 对比 */
  var compareEl = null;
  var toastTimer = null;
  function showToast(msg) {
    var t = document.getElementById("jToast");
    if (!t) {
      t = document.createElement("div");
      t.id = "jToast";
      t.className = "j-toast";
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("is-on"); }, 2200);
  }

  function toggleCompare(m) {
    if (!m || m.idx == null) return;
    var pos = compareIdx.indexOf(m.idx);
    if (pos > -1) {
      compareIdx.splice(pos, 1);
    } else {
      if (compareIdx.length >= 2) {
        showToast("最多并排两台，先移出一台再选。");
        return;
      }
      compareIdx.push(m.idx);
    }
    updateCompareUI();
    if (compareEl && compareEl.classList.contains("is-open")) openCompare();
  }

  function updateCompareUI() {
    var tray = document.getElementById("cmpTray");
    if (tray) {
      var items = compareIdx.map(function (i) { return allModels[i]; }).filter(Boolean);
      tray.classList.toggle("is-on", items.length > 0);
      document.getElementById("ctItems").innerHTML = items.map(function (m) {
        return '<span class="ct-item">' + esc(m.name) +
          '<button type="button" data-rm="' + m.idx + '" aria-label="移出' + esc(m.name) + '">✕</button></span>';
      }).join("");
      var go = document.getElementById("ctGo");
      go.disabled = items.length < 2;
      go.textContent = items.length < 2 ? "再选 1 台" : "对比这 2 台";
    }
    $all(".mg-cmp", document).forEach(function (b) {
      var i = parseInt(b.getAttribute("data-cmp"), 10);
      var on = compareIdx.indexOf(i) > -1;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      b.setAttribute("aria-label", on ? "从对比中移出" : "加入对比");
      b.textContent = on ? "✓ 已选" : "＋ 对比";
    });
    syncDrawerCompare();
  }

  function cmpHero(m) {
    var p = m.photo && S.photos ? S.photos[m.photo] : null;
    return '<div class="cmp-hero">' +
      '<figure>' + (p ? '<img src="' + p.url + '" alt="' + esc(m.name) + '" loading="lazy" decoding="async">' : "") + "</figure>" +
      "<h4>" + esc(m.name) + "</h4>" +
      '<p>' + esc(m.year) + "　/　" + esc(m.eraName) + "</p>" +
    "</div>";
  }

  function buildCompareModal() {
    if (compareEl) return;
    compareEl = document.createElement("div");
    compareEl.className = "cmp-modal";
    compareEl.id = "cmpModal";
    compareEl.innerHTML =
      '<div class="cmp-backdrop" data-cclose></div>' +
      '<div class="cmp-panel" role="dialog" aria-modal="true" aria-labelledby="cmpTitle">' +
        '<div class="cmp-head">' +
          '<div><p class="cmp-kicker">并排看 / 两台之间</p><h3 id="cmpTitle"></h3></div>' +
          '<div class="cmp-head-act">' +
            '<button type="button" class="cmp-swap" id="cmpSwap">交换左右</button>' +
            '<button type="button" class="cmp-close" data-cclose aria-label="关闭对比">✕</button>' +
          "</div>" +
        "</div>" +
        '<div id="cmpBody"></div>' +
        '<p class="cmp-foot">对比只取本页谱系表字段；照片为公开资料实拍，同族车型可能共用一张代表图。</p>' +
      "</div>";
    document.body.appendChild(compareEl);
    compareEl.addEventListener("click", function (ev) {
      if (ev.target.hasAttribute("data-cclose")) closeCompare();
    });
    compareEl.querySelector("#cmpSwap").addEventListener("click", function () {
      if (compareIdx.length === 2) {
        compareIdx.reverse();
        openCompare();
      }
    });
  }

  function openCompare() {
    if (compareIdx.length < 2) return;
    buildCompareModal();
    var a = allModels[compareIdx[0]];
    var b = allModels[compareIdx[1]];
    if (!a || !b) return;
    $("#cmpTitle", compareEl).textContent = a.name + " × " + b.name;
    function row(label, va, vb) {
      return '<div class="cmp-row"><span class="cmp-label">' + label + "</span><span>" + esc(va) + "</span><span>" + esc(vb) + "</span></div>";
    }
    $("#cmpBody", compareEl).innerHTML =
      '<div class="cmp-heroes">' + cmpHero(a) + cmpHero(b) + "</div>" +
      '<div class="cmp-table">' +
        row("时代", a.eraName, b.eraName) +
        row("年份 / 来源", a.year, b.year) +
        row("动力", a.drive, b.drive) +
        row("用途", a.use.join(" / "), b.use.join(" / ")) +
        row("关键参数", a.spec, b.spec) +
        row("一句话", a.note, b.note) +
      "</div>";
    compareEl.classList.add("is-open");
    document.body.style.overflow = "hidden";
    compareEl.querySelector(".cmp-close").focus();
  }

  function closeCompare() {
    if (!compareEl) return;
    compareEl.classList.remove("is-open");
    if (!drawerEl || !drawerEl.classList.contains("is-open")) document.body.style.overflow = "";
  }

  /* ---------------------------------------------------------- 车型抽屉 */
  var drawerEl = null;
  var lastFocus = null;
  var currentModel = null;
  var currentIdx = -1;
  var view = { x: 0, y: 0, s: 1 };
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function applyView() {
    var img = $("#dpImg", drawerEl);
    var frame = $("#dpFrame", drawerEl);
    if (!img || !frame) return;
    img.style.transform = "translate(" + view.x + "px," + view.y + "px) scale(" + view.s + ")";
    frame.classList.toggle("is-zoomed", view.s > 1);
  }
  function resetView() {
    view.x = 0; view.y = 0; view.s = 1;
    applyView();
  }
  function buildDrawer() {
    drawerEl = document.createElement("div");
    drawerEl.className = "drawer";
    drawerEl.id = "drawer";
    drawerEl.innerHTML =
      '<div class="drawer-backdrop" data-close></div>' +
      '<div class="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawerTitle">' +
        '<button type="button" class="drawer-close" data-close aria-label="关闭">✕</button>' +
        '<div class="drawer-top"><p class="drawer-kicker" id="drawerKicker"></p></div>' +
        '<figure class="drawer-photo" id="drawerPhoto">' +
          '<div class="dp-frame" id="dpFrame"><img id="dpImg" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt=""></div>' +
          '<button type="button" class="dp-arrow dp-prev" id="drawerPrev" aria-label="上一台">←</button>' +
          '<button type="button" class="dp-arrow dp-next" id="drawerNext" aria-label="下一台">→</button>' +
          '<figcaption class="dp-cap"><span id="dpCredit"></span><span class="dp-hint">拖动查看 · 滚轮缩放 · 双击复位</span><span id="drawerPos"></span></figcaption>' +
        "</figure>" +
        '<h3 class="drawer-title" id="drawerTitle"></h3>' +
        '<p class="drawer-note" id="drawerNote"></p>' +
        '<dl class="drawer-data" id="drawerData"></dl>' +
        '<div class="drawer-actions">' +
          '<button type="button" class="da-main" id="drawerCmp">＋ 加入对比</button>' +
          '<button type="button" class="da-ghost" id="drawerEra">看这一代 →</button>' +
        "</div>" +
        '<div class="drawer-related">' +
          '<p class="dr-label">同代车型 <em id="drawerEraCount"></em></p>' +
          '<div class="dr-strip" id="drawerRelated"></div>' +
        "</div>" +
        '<p class="drawer-foot" id="drawerFoot"></p>' +
      "</div>";
    document.body.appendChild(drawerEl);
    drawerEl.addEventListener("click", function (ev) {
      if (ev.target.hasAttribute("data-close")) closeDrawer();
    });
    drawerEl.querySelector("#drawerPrev").addEventListener("click", function (ev) {
      ev.stopPropagation(); navDrawer(-1);
    });
    drawerEl.querySelector("#drawerNext").addEventListener("click", function (ev) {
      ev.stopPropagation(); navDrawer(1);
    });
    drawerEl.querySelector("#drawerCmp").addEventListener("click", function () {
      if (currentModel) toggleCompare(currentModel);
    });
    drawerEl.querySelector("#drawerEra").addEventListener("click", function () {
      if (!currentModel) return;
      var eraId = currentModel.eraId;
      closeDrawer();
      setTimeout(function () { scrollToSel("#" + eraId); }, 160);
    });
    drawerEl.querySelector("#drawerRelated").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-rel]");
      if (!b) return;
      var i = parseInt(b.getAttribute("data-rel"), 10);
      if (allModels[i]) openDrawer(allModels[i]);
    });
    document.addEventListener("keydown", function (ev) {
      if (compareEl && compareEl.classList.contains("is-open")) {
        if (ev.key === "Escape") closeCompare();
        return;
      }
      if (!drawerEl.classList.contains("is-open")) return;
      if (ev.key === "Escape") { closeDrawer(); return; }
      if (ev.key === "ArrowLeft") { ev.preventDefault(); navDrawer(-1); }
      if (ev.key === "ArrowRight") { ev.preventDefault(); navDrawer(1); }
    });

    var frame = $("#dpFrame", drawerEl);
    var img = $("#dpImg", drawerEl);
    var drag = false, px = 0, py = 0;
    frame.addEventListener("pointerdown", function (ev) {
      if (!img.getAttribute("src")) return;
      drag = true; px = ev.clientX; py = ev.clientY;
      frame.classList.add("is-drag");
      frame.setPointerCapture(ev.pointerId);
    });
    frame.addEventListener("pointermove", function (ev) {
      if (!drag) return;
      var maxX = (view.s - 1) * frame.clientWidth / 2 + 12;
      var maxY = (view.s - 1) * frame.clientHeight / 2 + 12;
      view.x = clamp(view.x + (ev.clientX - px), -maxX, maxX);
      view.y = clamp(view.y + (ev.clientY - py), -maxY, maxY);
      px = ev.clientX; py = ev.clientY;
      applyView();
    });
    function endDrag() { drag = false; frame.classList.remove("is-drag"); }
    frame.addEventListener("pointerup", endDrag);
    frame.addEventListener("pointercancel", endDrag);
    frame.addEventListener("wheel", function (ev) {
      if (!img.getAttribute("src")) return;
      ev.preventDefault();
      var ns = clamp(view.s * (ev.deltaY < 0 ? 1.16 : 0.86), 1, 2.8);
      if (ns === 1) { view.x = 0; view.y = 0; }
      view.s = ns;
      applyView();
    }, { passive: false });
    frame.addEventListener("dblclick", resetView);
  }
  function openDrawer(m) {
    var wasOpen = drawerEl.classList.contains("is-open");
    if (!wasOpen) lastFocus = document.activeElement;
    var pos = m.idx != null ? m.idx : allModels.findIndex(function (x) {
      return x.eraId === m.eraId && x.name === m.name;
    });
    currentIdx = pos;
    currentModel = pos > -1 ? allModels[pos] : m;
    if (currentModel && currentModel.idx == null && pos > -1) currentModel.idx = pos;

    drawerEl.classList.add("is-open");
    $("#drawerKicker", drawerEl).textContent = (m.eraNo ? m.eraNo + " " : "") + m.eraName + " / 车型档案";
    $("#drawerTitle", drawerEl).textContent = m.name;
    $("#drawerNote", drawerEl).textContent = m.note;
    $("#drawerData", drawerEl).innerHTML =
      "<div><dt>年份 / 来源</dt><dd>" + esc(m.year) + "</dd></div>" +
      "<div><dt>关键参数</dt><dd>" + esc(m.spec) + "</dd></div>" +
      "<div><dt>动力</dt><dd>" + esc(m.drive) + "</dd></div>" +
      "<div><dt>用途</dt><dd>" + esc(m.use.join(" / ")) + "</dd></div>" +
      "<div><dt>所在时代</dt><dd>" + esc(m.eraName) + "</dd></div>";
    $("#drawerPos", drawerEl).textContent = currentIdx > -1
      ? pad2(currentIdx + 1) + " / " + pad2(allModels.length)
      : "";

    var era = S.eras.filter(function (e) { return e.id === currentModel.eraId; })[0];
    if (era) {
      $("#drawerEraCount", drawerEl).textContent = era.models.length + " 台";
      $("#drawerRelated", drawerEl).innerHTML = era.models.map(function (em) {
        var gi = allModels.findIndex(function (x) { return x.eraId === era.id && x.name === em.name; });
        var pp = em.photo && S.photos ? S.photos[em.photo] : null;
        return '<button type="button" class="dr-item' + (gi === currentIdx ? " is-on" : "") + '" data-rel="' + gi + '" aria-label="查看' + esc(em.name) + '">' +
          '<span class="dr-img">' + (pp ? '<img src="' + pp.url + '" alt="" loading="lazy" decoding="async">' : "") + "</span>" +
          '<span class="dr-name">' + esc(em.name) + "</span>" +
        "</button>";
      }).join("");
    } else {
      $("#drawerEraCount", drawerEl).textContent = "";
      $("#drawerRelated", drawerEl).innerHTML = "";
    }

    $("#drawerFoot", drawerEl).textContent = "外观为公开资料实拍，同族车型可能共用一张代表图；参数来自本页谱系表。";
    var p = m.photo && S.photos ? S.photos[m.photo] : null;
    var fig = $("#drawerPhoto", drawerEl);
    var img = $("#dpImg", drawerEl);
    if (p) {
      fig.style.display = "";
      img.src = p.url;
      img.alt = m.name + " 实拍照片";
      $("#dpCredit", drawerEl).textContent = "摄影：" + p.credit;
      resetView();
    } else {
      fig.style.display = "none";
      img.removeAttribute("src");
    }
    syncDrawerCompare();
    drawerEl.querySelector(".drawer-panel").scrollTop = 0;
    if (!wasOpen) drawerEl.querySelector(".drawer-close").focus();
    document.body.style.overflow = "hidden";
  }

  function navDrawer(dir) {
    if (!allModels.length || currentIdx < 0) return;
    var next = (currentIdx + dir + allModels.length) % allModels.length;
    openDrawer(allModels[next]);
  }

  function syncDrawerCompare() {
    var b = document.getElementById("drawerCmp");
    if (!b || !currentModel) return;
    var on = currentModel.idx != null && compareIdx.indexOf(currentModel.idx) > -1;
    b.classList.toggle("is-on", on);
    b.textContent = on ? "✓ 已加入对比" : "＋ 加入对比";
    b.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function closeDrawer() {
    if (!drawerEl || !drawerEl.classList.contains("is-open")) return;
    drawerEl.classList.remove("is-open");
    if (!compareEl || !compareEl.classList.contains("is-open")) document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  /* ---------------------------------------------------------- 相册交互 */
  function initGalleries() {
    function eraById(id) {
      return S.eras.filter(function (e) { return e.id === id; })[0];
    }
    main.addEventListener("click", function (ev) {
      var thumb = ev.target.closest(".eg-thumb");
      if (thumb) {
        var e1 = eraById(thumb.getAttribute("data-era"));
        var i1 = parseInt(thumb.getAttribute("data-idx"), 10);
        var m1 = e1 && e1.models[i1];
        if (!m1) return;
        var fig = thumb.closest("[data-gallery]");
        var img = fig.querySelector(".eg-img");
        if (img) { img.src = photoUrl(m1); img.alt = m1.name + " 实拍照片"; }
        fig.querySelector(".eg-name").textContent = m1.name;
        fig.querySelector(".eg-meta").textContent = m1.year + "　·　" + m1.spec;
        fig.querySelector(".eg-note").textContent = m1.note;
        fig.querySelector(".eg-credit").textContent = "摄影：" + photoCredit(m1);
        fig.querySelector(".eg-seq").textContent = pad2(i1 + 1) + " / " + pad2(e1.models.length);
        $all(".eg-thumb", fig).forEach(function (b) {
          var on = b === thumb;
          b.classList.toggle("is-active", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
        var stage = fig.querySelector(".eg-stage");
        stage.setAttribute("data-idx", i1);
        stage.setAttribute("aria-label", "放大查看" + m1.name);
        return;
      }
      var stage2 = ev.target.closest(".eg-stage");
      if (stage2) {
        var e2 = eraById(stage2.getAttribute("data-era"));
        var i2 = parseInt(stage2.getAttribute("data-idx"), 10);
        var m2 = e2 && e2.models[i2];
        if (m2) openDrawer(modelForDrawer(e2, m2));
      }
    });
  }

  /* ---------------------------------------------------------- 第一幕收口 / 幕间 */
  function renderActOneClose() {
    var sec = document.createElement("section");
    sec.className = "thesis s-dark a-copper";
    sec.id = "act1-close";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "history");
    sec.innerHTML =
      bgFigure(repPhoto(S.eras[0]), "50% 42%") +
      '<div class="thesis-inner">' +
        '<p class="th-kicker">第一幕收口　/　01 → 02</p>' +
        '<blockquote>' + esc(S.acts[0].closing) + "</blockquote>" +
        '<p class="th-sub">接口变了，故障自然就变了。</p>' +
      "</div>";
    main.appendChild(sec);
  }

  function renderInterlude(id, kicker, text, nextSel, nextLabel, actKey, bgUrl, bgPos) {
    var sec = document.createElement("section");
    sec.className = "interlude";
    sec.id = id;
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", actKey);
    sec.innerHTML =
      bgFigure(bgUrl, bgPos) +
      '<div class="interlude-inner">' +
        '<p class="il-kicker">' + esc(kicker) + "</p>" +
        "<p>" + esc(text) + "</p>" +
        '<button type="button" class="il-next" data-next="' + nextSel + '">' + esc(nextLabel) + ' <span aria-hidden="true">↓</span></button>' +
      "</div>";
    main.appendChild(sec);
    sec.querySelector(".il-next").addEventListener("click", function () { scrollToSel(nextSel); });
  }

  /* ---------------------------------------------------------- 第二幕 */
  function techChipsHtml(card) {
    var ids = card.techIds || [];
    if (!ids.length) return "";
    return '<div class="fcard-tech"><span>被这些技术回应</span><div class="fcard-tech-chips">' +
      ids.map(function (id) {
        var t = techById(id);
        return t ? '<button type="button" class="tech-chip" data-fault-tech="' + esc(id) + '">' + esc(t.name) + " ↗</button>" : "";
      }).join("") + "</div></div>";
  }

  function renderFaults() {
    var act = S.acts[1];
    var sec = document.createElement("section");
    sec.id = "faults";
    sec.className = "s-dark a-signal";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "faults");

    var sources = S.faultSources.map(function (f) {
      return '<div class="fsrc"><span class="fsrc-no">' + esc(f.no) + "</span>" +
        '<span class="fsrc-name">' + esc(f.name) + "</span>" +
        '<p class="fsrc-text">' + esc(f.text) + "</p></div>";
    }).join("");

    var faultShots = S.faultSystems.map(function (s, i) {
      var p = photoOf(s);
      if (!p) return "";
      return '<button type="button" class="fs-shot" data-sys-open="' + i + '" aria-label="展开' + esc(s.name) + '">' +
        '<span class="fs-shot-img"><img src="' + p.url + '" alt="' + esc(p.cap || s.name) + '" loading="lazy"></span>' +
        '<span class="fs-shot-txt"><em>' + pad2(i + 1) + "</em><b>" + esc(s.name) + "</b></span>" +
      "</button>";
    }).join("");

    var sysRows = S.faultSystems.map(function (s, i) {
      var card = S.faultCards.filter(function (c) { return c.id === s.cardId; })[0];
      var p = photoOf(s);
      var shot = p
        ? '<figure class="sys-photo"><img src="' + p.url + '" alt="' + esc(p.cap || s.name) + '" loading="lazy">' +
          '<figcaption><span>' + esc(p.cap || "") + "</span><em>" + esc(p.credit || "") + "</em></figcaption></figure>"
        : "";
      var panel = card
        ? '<div class="sys-panel" id="sys-panel-' + i + '">' +
            shot +
            '<div class="sys-body">' +
              '<p class="fcard-sub">' + esc(card.title) + "</p>" +
              '<dl class="fcard">' +
                '<div class="fcard-row"><dt>现象</dt><dd>' + esc(card.symptom) + "</dd></div>" +
                '<div class="fcard-row"><dt>诱因</dt><dd>' + esc(card.cause) + "</dd></div>" +
                '<div class="fcard-row"><dt>处置</dt><dd>' + esc(card.action) + "</dd></div>" +
                '<div class="fcard-row"><dt>预防</dt><dd>' + esc(card.prevent) + "</dd></div>" +
              "</dl>" +
              techChipsHtml(card) +
            "</div>" +
          "</div>"
        : "";

      return '<div class="sys" data-sys="' + i + '" data-card-id="' + esc(card ? card.id : "") + '">' +
        '<button type="button" class="sys-row" aria-expanded="false" aria-controls="sys-panel-' + i + '">' +
          '<span class="sys-idx">' + pad2(i + 1) + "</span>" +
          '<span class="sys-name">' + esc(s.name) + "</span>" +
          '<span class="sys-typical">' + esc(s.typical) + "</span>" +
          '<span class="sys-gen">' + esc(s.gen) + "</span>" +
          '<span class="sys-level" data-level="' + esc(s.level) + '">' + esc(s.level) + "</span>" +
          '<span class="sys-toggle" aria-hidden="true"></span>' +
        "</button>" +
        panel +
      "</div>";
    }).join("");

    var scale = [1950, 1970, 1990, 2010, 2025].map(function (y) {
      var pos = (y - 1950) / 75 * 100;
      return '<span style="left:' + pos + '%">' + y + "</span>";
    }).join("");

    var bands = S.spectrum.map(function (b) {
      return '<button type="button" data-year="' + b.from + '">' + esc(b.short) + " " + esc(String(b.from)) + "—" + esc(b.to === 2030 ? "至今" : String(b.to)) + "</button>";
    }).join("");

    var pr = S.principles.map(function (p) {
      return '<div class="pr"><span class="pr-name">' + esc(p.name) + "</span>" +
        '<p class="pr-text">' + esc(p.text) + "</p></div>";
    }).join("");

    var techAside = S.faultSources.length + " 个源头 · " + S.faultSystems.length + " 类系统 · 1 条迁移线 · 1 个诊断器";

    sec.innerHTML =
      actHeadHtml(act, "本幕 02 / 03 · 故障幕", [
        [S.faultSources.length, "个物理源头"],
        [S.faultSystems.length, "类系统"],
        [1, "条故障迁移线"]
      ], "02", ["人的体力", "机械磨损", "数据与算法"]) +
      '<div class="wrap">' +
        /* 五个物理源头 */
        '<div class="block">' +
          '<div class="section-rule"><span>02.1 / 五个物理源头</span><i></i></div>' +
          '<h3 class="sub-h">故障从哪来：先拆成物理原因</h3>' +
          '<p class="sub-p">五个源头不是分类学，是五种不同的“坏法”，后面五类系统都能挂在这五条上。</p>' +
          '<div class="fault-sources">' + sources + "</div>" +
        "</div>" +
        /* 五类系统 */
        '<div class="block">' +
          '<div class="section-rule"><span>02.2 / 五类系统与风险等级</span><i></i></div>' +
          '<h3 class="sub-h">按系统分，比按车型分更适合网页</h3>' +
          '<p class="sub-p">用户想知道的是“我这台车现在哪儿不舒服”，不是“这是哪一年的车”。点开任何一行，看到一张“现象—诱因—处置—预防”卡。</p>' +
          '<div class="fault-shots">' + faultShots + "</div>" +
          '<p class="fs-note">部位资料图，用来认出“坏在哪”，不代表某一起具体故障。</p>' +
          '<div class="sys-list">' + sysRows + "</div>" +
        "</div>" +
        /* 故障谱 */
        '<div class="block spectrum">' +
          '<div class="section-rule"><span>02.3 / 故障谱迁移</span><i></i></div>' +
          '<h3 class="sub-h">拖动年份，看这一代最怕什么</h3>' +
          '<div class="spec-panel">' +
            '<div class="spec-top">' +
              '<div class="spec-year"><span id="specYear">1952</span><small>年</small></div>' +
              '<div class="spec-era"><strong id="specEra">蒸汽时代</strong><span id="specEraYears">1952—1988</span></div>' +
            "</div>" +
            '<div class="spec-track">' +
              '<input type="range" id="specRangeInput" min="1950" max="2025" step="1" value="1952" aria-label="拖动年份查看故障谱，1950 到 2025">' +
              '<div class="spec-scale" aria-hidden="true">' + scale + "</div>" +
              '<div class="spec-bands" aria-hidden="true">' + bands + "</div>" +
            "</div>" +
            '<div class="spec-out">' +
              '<div class="spec-top3"><p class="spec-h">主导故障 TOP 3</p><ol id="specTop3"></ol></div>' +
              '<div class="spec-side">' +
                '<div><p class="spec-h">这一代最怕什么</p><p class="spec-worst" id="specWorst"></p></div>' +
                '<p class="spec-risk"><b>新引入的风险</b><br><span id="specRisk"></span></p>' +
                '<p class="spec-coexist" id="specCoexist"></p>' +
              "</div>" +
            "</div>" +
          "</div>" +
        "</div>" +
        /* 原则与红线 */
        '<div class="block principles">' +
          '<div class="section-rule"><span>02.4 / 三条原则与一条红线</span><i></i></div>' +
          '<h3 class="sub-h">故障幕不能只讲“会坏”，还要讲“坏了怎么办”</h3>' +
          '<div class="pr-grid">' + pr + "</div>" +
          '<dl class="redline"><dt>红线</dt><dd>' + esc(S.redline) + '</dd></dl>' +
          '<p class="fault-disc">' + esc(S.meta.disclaimer) + '。现场处置以本局规程与随车技术文件为准。</p>' +
        "</div>" +
        /* 诊断器 */
        '<div class="block diagnose">' +
          '<div class="section-rule"><span>02.5 / 三步故障诊断器</span><i></i></div>' +
          '<h3 class="sub-h">三步判断，先看现象</h3>' +
          '<p class="sub-p">' + esc(S.diagnose.sub) + "</p>" +
          '<div class="diag" id="diag"></div>' +
        "</div>" +
      "</div>";

    main.appendChild(sec);

    // 系统行展开
    sec.addEventListener("click", function (ev) {
      var techChip = ev.target.closest("[data-fault-tech]");
      if (techChip) {
        jumpTechCard(techChip.getAttribute("data-fault-tech"));
        return;
      }
      var shot = ev.target.closest(".fs-shot");
      if (shot) {
        var idx = shot.getAttribute("data-sys-open");
        var target = sec.querySelector('.sys[data-sys="' + idx + '"]');
        if (target) {
          var row = target.querySelector(".sys-row");
          if (!target.classList.contains("is-open")) row.click();
          target.scrollIntoView({ behavior: BEHAVIOR, block: "center" });
        }
        return;
      }
      var btn = ev.target.closest(".sys-row");
      if (!btn) return;
      var wrap = btn.parentNode;
      var open = !wrap.classList.contains("is-open");
      $all(".sys").forEach(function (s) {
        s.classList.remove("is-open");
        var b = s.querySelector(".sys-row");
        b.setAttribute("aria-expanded", "false");
      });
      if (open) {
        wrap.classList.add("is-open");
        btn.setAttribute("aria-expanded", "true");
      }
    });

    initSpectrum();
    initDiagnose();

    var firstSys = sec.querySelector(".sys");
    if (firstSys) {
      firstSys.classList.add("is-open");
      firstSys.querySelector(".sys-row").setAttribute("aria-expanded", "true");
    }
  }

  function flashEl(el) {
    if (!el) return;
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
    setTimeout(function () { el.classList.remove("is-flash"); }, 2000);
  }

  function openFaultCard(id) {
    var card = S.faultCards.filter(function (c) { return c.id === id; })[0];
    if (!card) return;
    var idx = S.faultSystems.findIndex(function (s) { return s.id === card.systemId; });
    if (idx < 0) return;
    var sec = document.getElementById("faults");
    var wrap = sec && sec.querySelector('.sys[data-sys="' + idx + '"]');
    if (!wrap) return;
    $all(".sys", sec).forEach(function (s) {
      s.classList.remove("is-open");
      var row = s.querySelector(".sys-row");
      if (row) row.setAttribute("aria-expanded", "false");
    });
    wrap.classList.add("is-open");
    wrap.querySelector(".sys-row").setAttribute("aria-expanded", "true");
    var panel = wrap.querySelector(".sys-panel");
    setTimeout(function () {
      if (panel) panel.scrollIntoView({ behavior: BEHAVIOR, block: "center" });
      flashEl(panel);
    }, 120);
  }

  function setTechOpen(el, open) {
    if (!el) return;
    el.classList.toggle("is-mini", !open);
    var sw = el.querySelector("[data-tech-toggle]");
    if (sw) {
      sw.setAttribute("aria-expanded", open ? "true" : "false");
      var label = sw.querySelector("span");
      if (label) label.textContent = open ? "收起 ↑" : "展开 ↓";
    }
  }

  function jumpTechCard(id) {
    var el = document.querySelector('.tcard[data-tech-id="' + id + '"]');
    if (!el) return;
    setTechOpen(el, true);
    el.scrollIntoView({ behavior: BEHAVIOR, block: "center" });
    setTimeout(function () { flashEl(el); }, 160);
  }

  /* ---------------------------------------------------------- 故障谱滑块 */
  function initSpectrum() {
    var input = $("#specRangeInput");
    var yearEl = $("#specYear");
    var eraEl = $("#specEra");
    var yearsEl = $("#specEraYears");
    var top3El = $("#specTop3");
    var riskEl = $("#specRisk");
    var worstEl = $("#specWorst");
    var coEl = $("#specCoexist");

    function activeFor(year) {
      var covering = S.spectrum.filter(function (b) { return year >= b.from && year <= b.to; });
      if (!covering.length) return { primary: S.spectrum[0], others: [] };
      covering.sort(function (a, b) { return a.from - b.from; });
      var primary = covering[covering.length - 1];
      return { primary: primary, others: covering.filter(function (b) { return b !== primary; }) };
    }

    function update() {
      var y = parseInt(input.value, 10);
      var res = activeFor(y);
      var p = res.primary;
      yearEl.textContent = y;
      eraEl.textContent = p.short;
      yearsEl.textContent = p.from + "—" + (p.to === 2030 ? "至今" : p.to);
      top3El.innerHTML = p.top.map(function (t, i) {
        return "<li><i>" + pad2(i + 1) + "</i><span>" + esc(t) + "</span></li>";
      }).join("");
      riskEl.textContent = p.risk;
      worstEl.textContent = p.worst;
      if (res.others.length) {
        coEl.textContent = "同期仍在运用：" + res.others.map(function (b) { return b.short; }).join("、") +
          "。图中显示的，是这一年最新的那一代。";
      } else {
        coEl.textContent = "";
      }
      var chips = document.querySelectorAll(".spec-bands button");
      for (var i = 0; i < chips.length; i++) {
        chips[i].classList.toggle("is-on", parseInt(chips[i].getAttribute("data-year"), 10) === y);
      }
    }

    input.addEventListener("input", update);

    var bandBox = document.querySelector(".spec-bands");
    if (bandBox) {
      bandBox.addEventListener("click", function (ev) {
        var b = ev.target.closest("button[data-year]");
        if (!b) return;
        input.value = b.getAttribute("data-year");
        update();
      });
    }
    update();
  }

  /* ---------------------------------------------------------- 诊断器 */
  var diag = { step: 1, sys: null, syms: new Set() };

  function initDiagnose() {
    var root = $("#diag");
    if (!root) return;

    root.innerHTML =
      '<div class="diag-steps" id="diagSteps"></div>' +
      '<div class="diag-body" id="diagBody"></div>' +
      '<p class="diag-disclaimer">' + esc(S.diagnose.disclaimer) + "</p>";

    $("#diagSteps").addEventListener("click", function (ev) {
      var b = ev.target.closest("button[data-step]");
      if (!b || b.disabled) return;
      var target = parseInt(b.getAttribute("data-step"), 10);
      if (target < diag.step) {
        diag.step = target;
        if (target === 1) { diag.sys = null; diag.syms = new Set(); }
        drawDiag();
      }
    });

    drawDiag();
  }

  function diagSystem() {
    return diag.sys == null ? null : S.diagnose.systems[diag.sys];
  }

  function drawDiag() {
    var root = $("#diag");
    if (!root) return;

    // 步骤条
    $("#diagSteps").innerHTML = S.diagnose.steps.map(function (label, i) {
      var n = i + 1;
      var cls = n === diag.step ? "is-current" : (n < diag.step ? "is-done" : "");
      var dis = n > diag.step || (n === 2 && diag.sys == null);
      return '<button type="button" data-step="' + n + '" class="' + cls + '"' + (dis ? " disabled" : "") + ">" +
        '<span class="st-no">' + n + "</span><span>" + esc(label) + "</span></button>";
    }).join("");

    var body = $("#diagBody");
    body.innerHTML = "";

    if (diag.step === 1) {
      var tiles = S.diagnose.systems.map(function (s, i) {
        return '<button type="button" class="sys-tile" data-sys="' + i + '" aria-pressed="' + (diag.sys === i) + '">' +
          '<span class="t-no">' + pad2(i + 1) + "</span>" +
          '<span class="t-name">' + esc(s.name) + "</span>" +
          '<span class="t-count">' + s.symptoms.length + " 个常见现象</span></button>";
      }).join("");
      body.innerHTML = '<div class="diag-q">第 1 步　选系统：单选，选中即进入第 2 步。</div>' +
        '<div class="sys-tiles">' + tiles + "</div>";
      $all(".sys-tile", body).forEach(function (b) {
        b.addEventListener("click", function () {
          diag.sys = parseInt(b.getAttribute("data-sys"), 10);
          diag.syms = new Set();
          diag.step = 2;
          drawDiag();
        });
      });
      return;
    }

    if (diag.step === 2) {
      var sys = diagSystem();
      var syms = sys.symptoms.map(function (s, i) {
        return '<button type="button" class="sym" data-sym="' + i + '" aria-pressed="' + diag.syms.has(i) + '">' +
          '<span class="box" aria-hidden="true"></span><span>' + esc(s.label) + "</span></button>";
      }).join("");
      body.innerHTML = '<div class="diag-q">第 2 步　' + esc(sys.name) + "：可多选，至少选 1 个；选的越多，结果越接近现场。</div>" +
        '<div class="sym-list">' + syms + "</div>" +
        '<div class="diag-actions">' +
          '<button type="button" class="diag-btn" data-act="back">上一步</button>' +
          '<button type="button" class="diag-btn primary" data-act="go" disabled>看结果</button>' +
          '<span class="diag-note">已选 <b id="symCount">0</b> / ' + sys.symptoms.length + "</span>" +
        "</div>";

      function sync() {
        $all(".sym", body).forEach(function (b) {
          b.setAttribute("aria-pressed", diag.syms.has(parseInt(b.getAttribute("data-sym"), 10)) ? "true" : "false");
        });
        body.querySelector("#symCount").textContent = diag.syms.size;
        body.querySelector('[data-act="go"]').disabled = diag.syms.size === 0;
      }

      $all(".sym", body).forEach(function (b) {
        b.addEventListener("click", function () {
          var i = parseInt(b.getAttribute("data-sym"), 10);
          if (diag.syms.has(i)) diag.syms.delete(i); else diag.syms.add(i);
          sync();
        });
      });
      body.querySelector('[data-act="back"]').addEventListener("click", function () {
        diag.step = 1;
        drawDiag();
      });
      body.querySelector('[data-act="go"]').addEventListener("click", function () {
        diag.step = 3;
        drawDiag();
      });
      sync();
      var first = body.querySelector(".sym");
      if (first) first.focus();
      return;
    }

    // 第 3 步：结果
    var sys2 = diagSystem();
    var picked = Array.from(diag.syms).sort(function (a, b) { return a - b; }).map(function (i) {
      return sys2.symptoms[i];
    });
    if (!picked.length) {
      body.innerHTML = '<div class="diag-q">还没有选现象。</div>' +
        '<div class="diag-actions"><button type="button" class="diag-btn primary" data-act="reset">重新开始</button></div>';
      body.querySelector('[data-act="reset"]').addEventListener("click", resetDiag);
      return;
    }

    var causes = [];
    picked.forEach(function (s) {
      s.causes.forEach(function (c) { if (causes.indexOf(c) < 0) causes.push(c); });
    });
    causes = causes.slice(0, 3);

    function rank(t) {
      if (/立即/.test(t)) return 3;
      if (/就地/.test(t)) return 2.2;
      if (/就近/.test(t)) return 2;
      if (/停车/.test(t)) return 1.8;
      return 0;
    }
    var hardest = picked.slice().sort(function (a, b) { return rank(b.stop) - rank(a.stop); })[0];
    var hard = rank(hardest.stop) >= 1.8;

    body.innerHTML =
      '<div class="result">' +
        '<div class="res-main">' +
          '<p class="res-h">最可能的三个原因</p>' +
          '<div class="res-causes">' + causes.map(function (c, i) {
            return "<div><i>" + pad2(i + 1) + "</i><span>" + esc(c) + "</span></div>";
          }).join("") + "</div>" +
          '<p class="res-h" style="margin-top:22px">先做什么</p>' +
          '<p class="res-first">' + esc(hardest.first) + "</p>" +
        "</div>" +
        '<div class="res-side">' +
          '<div><p class="res-h">要不要停车</p><span class="res-stop' + (hard ? " is-hard" : "") + '"><span class="dot" aria-hidden="true"></span>' + esc(hardest.stop) + "</span></div>" +
          '<div><p class="res-h">不处理会怎样</p><p class="res-risk">' + esc(sys2.risk || "风险会沿系统继续扩展，不能靠复位拖过去。") + "</p></div>" +
          '<div><p class="res-h">谁在解决它</p><div class="res-tech">' +
            (sys2.techIds || []).map(function (id) {
              var t = techById(id);
              return t ? '<button type="button" class="tech-chip" data-fault-tech="' + esc(id) + '">' + esc(t.name) + " ↗</button>" : "";
            }).join("") +
          "</div></div>" +
          '<div><p class="res-h">你选的现象</p><div class="res-selected">' +
            picked.map(function (s) { return "<span>" + esc(s.label) + "</span>"; }).join("") + "</div></div>" +
        "</div>" +
      "</div>" +
      '<div class="diag-actions">' +
        '<button type="button" class="diag-btn" data-act="back">返回现象</button>' +
        '<button type="button" class="diag-btn primary" data-act="reset">重新开始</button>' +
        '<span class="diag-note">结果只训练判断顺序，不替代规程。</span>' +
      "</div>";

    body.querySelector('[data-act="back"]').addEventListener("click", function () { diag.step = 2; drawDiag(); });
    body.querySelector('[data-act="reset"]').addEventListener("click", resetDiag);
  }

  function resetDiag() {
    diag = { step: 1, sys: null, syms: new Set() };
    drawDiag();
  }

  /* ---------------------------------------------------------- 第三幕 */
  function renderTech() {
    var act = S.acts[2];
    var sec = document.createElement("section");
    sec.id = "tech";
    sec.className = "s-dark a-steel";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "tech");

    function idOfName(name) {
      var t = S.techs.filter(function (x) { return x.name === name; })[0];
      return t ? t.id : "";
    }

    var tRows = S.techTable.map(function (t) {
      var id = idOfName(t.name);
      return [
        "<span>" + esc(t.dir) + "</span>",
        '<button type="button" class="tech-index-link" data-tech-jump="' + esc(id) + '">' + esc(t.name) + " <i>↗</i></button>",
        esc(t.target),
        '<span class="mat-chip" data-m="' + esc(t.maturity) + '">' + esc(t.maturity) + "</span>"
      ];
    });

    var table = dtable(
      [{ label: "方向", width: ".9fr" }, { label: "技术", width: "1.5fr" }, { label: "主要靶子", width: "1.6fr" }, { label: "成熟度", width: "1.2fr" }],
      tRows
    );

    var ordered = S.techs.filter(function (t) { return t.size === "main"; })
      .concat(S.techs.filter(function (t) { return t.size !== "main"; }));

    function metricHtml(f) {
      if (!f || !f.metrics) return "";
      return '<div class="tc-metrics">' + f.metrics.map(function (m) {
        return '<span class="tm"><b>' + esc(m[0]) + "</b>" + (m[1] ? "<i>" + esc(m[1]) + "</i>" : "") + "<em>" + esc(m[2]) + "</em></span>";
      }).join("") + "</div>";
    }

    function targetHtml(t) {
      var ids = t.faultIds || [];
      var links = ids.map(function (id) {
        var card = S.faultCards.filter(function (c) { return c.id === id; })[0];
        return card
          ? '<button type="button" class="fault-chip" data-fault="' + esc(id) + '">' + esc(card.title) + " ↗</button>"
          : "";
      }).join("");
      if (!links) {
        links = '<button type="button" class="fault-chip is-mx" data-mx-tech="' + esc(t.id) + '">看对冲表里怎么回应 ↗</button>';
      }
      return '<div class="tc-target">' +
        '<span class="tc-target-label">对应故障</span>' +
        '<span class="tc-target-text">' + esc(t.target) + "</span>" +
        '<div class="tc-target-links">' + links + "</div>" +
      "</div>";
    }

    function threeCols(t) {
      return '<div class="tc-cols">' +
        '<div class="tc-col"><h4>解决什么</h4><p>' + esc(t.solve) + "</p></div>" +
        '<div class="tc-col"><h4>中国到哪</h4><p>' + esc(t.china) + "</p></div>" +
        '<div class="tc-col stuck"><h4>卡在哪</h4><p>' + esc(t.stuck) + "</p></div>" +
      "</div>";
    }

    var cards = ordered.map(function (t, i) {
      var p = photoOf(t);
      var f = S.techFocus[t.id] || {};
      var shot = p
        ? '<figure class="tc-photo"><img src="' + p.url + '" alt="' + esc(p.cap || t.name) + '" loading="lazy">' +
          '<figcaption><span>' + esc(p.cap || "") + "</span><em>" + esc(p.credit || "") + "</em></figcaption></figure>"
        : "";
      var top = '<div class="tcard-top"><span class="tcard-dir">' + esc(t.dir) + "</span>" +
        '<span class="mat-chip" data-m="' + esc(t.maturity) + '">' + esc(t.maturity) + "</span></div>";
      var latest = f.latest ? '<p class="tc-latest"><span>最新</span>' + esc(f.latest) + "</p>" : "";
      var idx = '<span class="tc-index">' + pad2(i + 1) + "</span>";
      var main = t.size === "main";
      var toggle = '<button type="button" class="tcard-switch" data-tech-toggle aria-expanded="' + (main ? "true" : "false") + '" aria-label="' + (main ? "收起" : "展开") + esc(t.name) + '">' +
        "<span>" + (main ? "收起 ↑" : "展开 ↓") + "</span></button>";

      return '<article class="tcard ' + (main ? "main" : "sub wide is-mini") + ' a-' + esc(t.tone) + '" data-tech-id="' + esc(t.id) + '">' +
        shot +
        '<div class="' + (main ? "tc-main-body" : "tc-sub-body") + '">' +
          toggle + top + idx +
          "<h3>" + esc(t.name) + "</h3>" +
          '<p class="tc-oneline">' + esc(t.oneline) + "</p>" +
          metricHtml(f) +
          targetHtml(t) +
          threeCols(t) +
          latest +
        "</div>" +
      "</article>";
    }).join("");

    var questions = S.techQuestions.map(function (q, i) {
      return '<article class="tq">' +
        '<span class="tq-no">' + pad2(i + 1) + "</span>" +
        "<h4>" + esc(q.q) + "</h4>" +
        "<p>" + esc(q.note) + "</p>" +
        '<div class="tq-chips">' + q.ids.map(function (id) {
          var t = techById(id);
          return t ? '<button type="button" class="tech-chip" data-tech-jump="' + esc(id) + '">' + esc(t.name) + " ↗</button>" : "";
        }).join("") + "</div>" +
      "</article>";
    }).join("");

    var latestCards = S.latestFleet.map(function (m) {
      var p = S.photos && S.photos[m.photo];
      if (!p) return "";
      return '<article class="latest-card">' +
        '<figure class="lc-photo"><img src="' + p.url + '" alt="' + esc(m.name) + '" loading="lazy">' +
          '<figcaption>' + esc(m.meta) + "</figcaption></figure>" +
        '<div class="lc-body"><h4>' + esc(m.name) + "</h4><p>" + esc(m.note) + "</p></div>" +
      "</article>";
    }).join("");

    var mxRows = S.matrix.map(function (m, i) {
      return '<div class="mx-row" tabindex="0" data-mx="' + i + '" data-mx-tech="' + esc(m.id) + '" aria-label="' + esc(m.tech) + '：压制什么、引入什么">' +
        '<div class="mx-cell mx-tech"><i>' + pad2(i + 1) + "</i><span>" + esc(m.tech) + "</span>" +
          '<button type="button" class="mx-jump" data-tech-jump="' + esc(m.id) + '">看卡 ↗</button></div>' +
        '<div class="mx-cell mx-kill">' + esc(m.kills) + "</div>" +
        '<div class="mx-cell mx-risk">' + esc(m.risks) + "</div>" +
      "</div>";
    }).join("");

    var legend = ["示范运用", "装车验证", "批量运用", "常态化"];
    var legendText = {
      "示范运用": "单点示范或小批量试运营",
      "装车验证": "样机装车，边跑边验证",
      "批量运用": "多线路、多车型开始常用",
      "常态化": "已进入固定运营组织"
    };

    sec.innerHTML =
      actHeadHtml(act, "本幕 03 / 03 · 技术幕", [
        [techDirCount(), "个方向"],
        [S.techs.length, "项技术"],
        [S.matrix.length, "行对冲"]
      ], "03", ["故障", "技术", "对冲"]) +
      '<div class="wrap">' +
        '<div class="block tech-questions">' +
          '<div class="section-rule"><span>03.1 / 这一幕要回答什么</span><i></i></div>' +
          '<h3 class="sub-h">先给问题，再看技术。</h3>' +
          '<p class="sub-p">这一章不按时间，也不按先进程度排。只回答一个问题：每一类故障，最后由谁来接。</p>' +
          '<div class="tq-grid">' + questions + "</div>" +
        "</div>" +
        '<div class="block tech-index">' +
          '<div class="section-rule"><span>03.2 / 九项技术索引</span><i></i></div>' +
          '<div class="split-head">' +
            '<div><h3 class="sub-h">先看全表，再逐张对照。</h3>' +
            '<p class="sub-p">方向、技术、主要靶子、成熟度一眼对齐。点技术名，直接跳到下面那张卡。</p></div>' +
            '<aside class="read-note"><span>读表法</span><p>先看“方向”，定位它在动力链的哪一段；再看“靶子”，它压的是哪一类故障；成熟度只说明走到哪一步，不是优劣排序。</p></aside>' +
          "</div>" +
          '<div class="tech-table">' + table + "</div>" +
          '<div class="mat-legend"><span class="ml-label">成熟度四级</span>' +
            legend.map(function (m) {
              return '<span class="ml-item"><b class="mat-chip" data-m="' + m + '">' + m + "</b>" + legendText[m] + "</span>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<div class="block tech-cards-block">' +
          '<div class="section-rule"><span>03.3 / 三条主线 + 六项配套</span><i></i></div>' +
          '<h3 class="sub-h">九张卡，九条取舍。</h3>' +
          '<p class="sub-p">三条主线先展开，六项配套先收起。点单张或“展开全部”，再看细节。</p>' +
          '<div class="tech-cards-bar"><span>03 条主线 · 06 项配套</span><button type="button" class="tech-all-toggle" data-tech-all aria-expanded="false">展开全部 ↓</button></div>' +
          '<div class="tech-cards">' + cards + "</div>" +
        "</div>" +
        '<div class="block tech-compare">' +
          '<div class="section-rule"><span>03.4 / 技术对照台</span><i></i></div>' +
          '<h3 class="sub-h">三项并排，看同一组问题。</h3>' +
          '<p class="sub-p">选 2—3 项技术，按“方向 / 成熟度 / 靶子 / 卡点”并排。只比工程取舍，不比参数大小。</p>' +
          '<div class="tcc-controls">' +
            '<label>技术 A<select data-tc-slot="0" aria-label="对比技术 A"></select></label>' +
            '<label>技术 B<select data-tc-slot="1" aria-label="对比技术 B"></select></label>' +
            '<label>技术 C<select data-tc-slot="2" aria-label="对比技术 C，可不选"></select></label>' +
            '<button type="button" class="tcc-go" data-tc-go>并排看</button>' +
          "</div>" +
          '<div class="tcc-out" id="tccOut" aria-live="polite"></div>' +
        "</div>" +
        '<div class="block matrix">' +
          '<div class="section-rule"><span>03.5 / 技术—故障对冲</span><i></i></div>' +
          '<h3 class="sub-h">每消灭一类故障，就引入一类新风险</h3>' +
          '<p class="sub-p">九项技术逐行对齐：左边是它压住的故障，右边是它带进来的新风险。点“看卡”回到技术卡，点行本身看一句话判断。</p>' +
          '<div class="matrix-panel">' +
            '<div class="mx-head"><span>新技术</span><span>压制或消灭的故障</span><span>新引入的风险</span></div>' +
            mxRows +
          "</div>" +
          '<div class="mx-legend"><span class="g">▼ 压制</span><span class="y">▲ 引入</span><span><b>符号与颜色同时表意，不单独依赖颜色。</b></span></div>' +
          '<p class="mx-detail" id="mxDetail">把光标移到一行，或让它获得焦点：下方会给出这一行的一句话判断。</p>' +
          '<p class="mx-mobile-note">窄屏下表格退化为三列表：每行依次为技术、压制的故障、引入的风险。</p>' +
        "</div>" +
        '<div class="block tech-latest">' +
          '<div class="section-rule"><span>03.6 / 仍在变化</span><i></i></div>' +
          '<h3 class="sub-h">最后再看三台车。</h3>' +
          '<p class="sub-p">三条 2025 年的落地只作注脚：技术已经在某条线路、某个车场里开始跑。</p>' +
          '<div class="latest-fleet">' + latestCards + "</div>" +
        "</div>" +
      "</div>";

    main.appendChild(sec);

    sec.addEventListener("click", function (ev) {
      var tSwitch = ev.target.closest("[data-tech-toggle]");
      if (tSwitch) {
        var tCard = tSwitch.closest(".tcard");
        if (tCard) setTechOpen(tCard, tCard.classList.contains("is-mini"));
        return;
      }
      var tAll = ev.target.closest("[data-tech-all]");
      if (tAll) {
        var subs = $all(".tcard.sub", sec);
        var expand = subs.some(function (c) { return c.classList.contains("is-mini"); });
        subs.forEach(function (c) { setTechOpen(c, expand); });
        tAll.textContent = expand ? "收起配套 ↑" : "展开全部 ↓";
        tAll.setAttribute("aria-expanded", expand ? "true" : "false");
        return;
      }
      var jump = ev.target.closest("[data-tech-jump]");      if (jump) {
        ev.preventDefault();
        jumpTechCard(jump.getAttribute("data-tech-jump"));
        return;
      }
      var fault = ev.target.closest("[data-fault]");
      if (fault) {
        ev.preventDefault();
        openFaultCard(fault.getAttribute("data-fault"));
        return;
      }
      var mx = ev.target.closest("[data-mx-tech]");
      if (mx) {
        var row = sec.querySelector('.mx-row[data-mx-tech="' + mx.getAttribute("data-mx-tech") + '"]');
        if (row) {
          row.scrollIntoView({ behavior: BEHAVIOR, block: "center" });
          flashEl(row);
        }
      }
    });

    initTechCompare(sec);

    var detail = $("#mxDetail", sec);
    function showNote(i) {
      var m = S.matrix[i];
      if (m) detail.textContent = m.tech + "：" + m.note;
    }
    $all(".mx-row", sec).forEach(function (row) {
      var i = parseInt(row.getAttribute("data-mx"), 10);
      row.addEventListener("mouseenter", function () { showNote(i); });
      row.addEventListener("focus", function () { showNote(i); });
      row.addEventListener("click", function (ev) {
        if (ev.target.closest("[data-tech-jump]")) return;
        showNote(i);
      });
      row.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); showNote(i); }
      });
    });
  }

  function initTechCompare(sec) {
    var selects = $all("[data-tc-slot]", sec);
    var out = $("#tccOut", sec);
    if (!selects.length || !out) return;
    var defaults = ["pmsm", "hydrogen", "auto-drive"];
    var opts = '<option value="">— 不选 —</option>' + S.techs.map(function (t) {
      return '<option value="' + esc(t.id) + '">' + esc(t.name) + "</option>";
    }).join("");
    selects.forEach(function (sel, i) {
      sel.innerHTML = opts;
      sel.value = defaults[i] || "";
    });

    function draw() {
      var picked = selects.map(function (s) { return techById(s.value); }).filter(Boolean);
      if (!picked.length) {
        out.innerHTML = '<p class="tcc-empty">至少选一项技术。</p>';
        return;
      }
      var heads = picked.map(function (t) {
        return '<div class="tcc-head-cell"><b>' + esc(t.name) + "</b>" +
          '<button type="button" class="tech-chip" data-tech-jump="' + esc(t.id) + '">看整张卡 ↗</button></div>';
      }).join("");
      function row(label, fn) {
        return '<div class="tcc-row"><span class="tcc-label">' + label + "</span>" +
          picked.map(function (t) { return '<div class="tcc-cell">' + fn(t) + "</div>"; }).join("") + "</div>";
      }
      out.innerHTML = '<div class="tcc-table" style="grid-template-columns:110px repeat(' + picked.length + ',minmax(220px,1fr))">' +
        '<div class="tcc-row tcc-head"><span class="tcc-label">并排看</span>' + heads + "</div>" +
        row("方向", function (t) { return esc(t.dir); }) +
        row("成熟度", function (t) { return '<span class="mat-chip" data-m="' + esc(t.maturity) + '">' + esc(t.maturity) + "</span>"; }) +
        row("主要靶子", function (t) { return esc(t.target); }) +
        row("一句话", function (t) { return esc(t.oneline); }) +
        row("卡在哪", function (t) { return esc(t.stuck); }) +
      "</div>" +
      '<div class="tcc-mobile">' +
        picked.map(function (t) {
          function mrow(label, val) {
            return '<div class="tcm-row"><span>' + label + "</span><div>" + val + "</div></div>";
          }
          return '<article class="tcm-item">' +
            '<div class="tcm-head"><b>' + esc(t.name) + "</b>" +
              '<button type="button" class="tech-chip" data-tech-jump="' + esc(t.id) + '">看整张卡 ↗</button>' +
            "</div>" +
            mrow("方向", esc(t.dir)) +
            mrow("成熟度", '<span class="mat-chip" data-m="' + esc(t.maturity) + '">' + esc(t.maturity) + "</span>") +
            mrow("主要靶子", esc(t.target)) +
            mrow("一句话", esc(t.oneline)) +
            mrow("卡在哪", esc(t.stuck)) +
          "</article>";
        }).join("") +
      "</div>";
    }

    selects.forEach(function (s) { s.addEventListener("change", draw); });
    var go = sec.querySelector("[data-tc-go]");
    if (go) go.addEventListener("click", draw);
    draw();
  }

  function renderThesis() {
    var sec = document.createElement("section");
    sec.className = "thesis";
    sec.id = "thesis";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "tech");
    sec.innerHTML =
      bgFigure(S.photos["tech-autodrive"] && S.photos["tech-autodrive"].url, "50% 46%") +
      '<div class="thesis-inner">' +
        '<p class="th-kicker">第三幕收口　/　全站唯一的闭环</p>' +
        '<div class="th-rule" aria-hidden="true"></div>' +
        '<blockquote>' + esc(S.meta.thesis) + "</blockquote>" +
        '<p class="th-sub">' + esc(S.meta.thesisLine) + "</p>" +
      "</div>";
    main.appendChild(sec);
  }

  function renderEpilogue() {
    var sec = document.createElement("section");
    sec.className = "epilogue s-dark a-copper";
    sec.id = "epilogue";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "tech");
    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="section-rule"><span>尾声 / 三条线，一个判断</span><i></i></div>' +
        '<div class="epi-grid" style="margin-top:34px">' +
          '<div class="epi-text">' + S.epilogue.paras.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
          '<aside class="epi-cycle"><p class="ec-h">三条线合成一个环</p><ol class="cycle">' +
            S.epilogue.cycle.map(function (c, i) { return "<li><i>" + pad2(i + 1) + "</i><span>" + esc(c) + "</span></li>"; }).join("") +
          "</ol></aside>" +
        "</div>" +
      "</div>";
    main.appendChild(sec);
  }

  function renderSources() {
    var sec = document.createElement("section");
    sec.id = "sources";
    sec.className = "sources s-paper a-copper";
    sec.setAttribute("data-tone", "paper");
    sec.setAttribute("data-act", "sources");

    var rows = S.sources.map(function (s, i) {
      return '<div class="src-row">' +
        '<span class="src-no">' + pad2(i + 1) + "</span>" +
        '<span class="src-org">' + esc(s.org) + "</span>" +
        '<span class="src-title"><a href="' + esc(s.url) + '" target="_blank" rel="noopener noreferrer">' + esc(s.title) + "</a></span>" +
        '<span class="src-date">' + esc(s.date) + "</span>" +
      "</div>";
    }).join("");

    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="src-head"><h2>资料</h2>' +
        "<p>" + S.sources.length + " 条公开报道与官方发布，数字均出自此处；链接在新窗口打开。</p></div>" +
        '<div class="src-list">' + rows + "</div>" +
        '<div class="src-foot">' +
          "<p>本页文字与数据来自下列 " + S.sources.length + " 条公开资料；" + fleetCount() + " 台机车与全站故障、技术、最新车型配图来自下关站铁路摄影、rail.pictures、Flickr、维基共享资源及公开报道，版权归原作者，仅作识别与展示。" +
          "页面中的功率、年份、轴数沿用原文口径，未做任何四舍五入或改写。</p>" +
          '<p class="src-photo">照片说明：机车图每台一张，个别同族车型共用代表图（FXD1-J / FXD3-J、FXD 系列）；故障配图为部位资料图，用来认出“坏在哪”，不代表某一起具体故障。若权利人要求撤下，核实后可替换。</p>' +
          '<p class="disc"><b>免责声明</b>' + esc(S.meta.disclaimerFull) + "<br>故障卡与诊断器为科普演示，不构成维修依据；现场处置以本局规程与随车技术文件为准。</p>" +
        "</div>" +
      "</div>";
    main.appendChild(sec);
  }

  /* ---------------------------------------------------------- 滚动状态 */
  function initScrollState() {
    var navLinks = $all("#navCapsule a");
    var railBtns = $all("#eraRail button");
    var tlNodes = $all(".tl-node");
    var progress = document.getElementById("progressBar");
    var nav = document.getElementById("nav");
    var navState = document.getElementById("navStateText");
    var ticking = false;

    var navMap = { intro: "#intro", parts: "#parts", history: "#history", faults: "#faults", tech: "#tech", sources: "#sources" };
    var ACT_META = {
      intro: ["", "中国机车七十年：五个时代、28 台车型实拍、五类故障、九项新技术。从 1952 年的蒸汽机车讲到会自己判断故障的智能机车。"],
      parts: ["认识一台车", "按六分区拆解一台 HXD2B：车体、转向架、制动、牵引、辅助与司机室，点开图上序号就能看到部件名称、位置与检查要点。"],
      history: ["发展史", "蒸汽、内燃、直流电力、和谐、复兴五个动力时代，28 台代表车型实拍与关键参数，每台车都能点开看档案。"],
      faults: ["常见故障", "五类机车故障源与故障链：从现象、部位到处理思路，配合故障诊断小练习。"],
      tech: ["新技术", "九项新技术对照：永磁直驱、PHM、氢能、智能运维等，从原理讲到对司机岗位的影响。"],
      sources: ["资料", "本页引用的公开资料与图片来源，便于查证与延伸阅读。"]
    };
    var currentAct = "";
    var currentEra = "";

    function update() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset;
      var docH = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0) + "%";
      nav.classList.toggle("is-tight", y > 200);

      var probe = y + window.innerHeight * 0.38;
      var sections = $all("[data-tone]");
      var tone = "paper";
      var act = "intro";
      var era = "";
      for (var i = 0; i < sections.length; i++) {
        var s = sections[i];
        var top = s.getBoundingClientRect().top + y;
        if (top <= probe) {
          tone = s.getAttribute("data-tone") || tone;
          act = s.getAttribute("data-act") || act;
          era = s.getAttribute("data-era") || "";
        }
      }
      document.body.setAttribute("data-tone", tone);
      document.body.setAttribute("data-act", act);

      if (act !== currentAct) {
        currentAct = act;
        var map = navMap[act] || "#intro";
        var navLinks = $all("#navCapsule a");
        navLinks.forEach(function (a) {
          var on = a.getAttribute("data-nav") === map.slice(1);
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
        });
        var label = navLinks.filter(function (a) { return a.getAttribute("data-nav") === map.slice(1); })[0];
        navState.textContent = label ? label.textContent : "";
        $all(".rail-chap").forEach(function (a) {
          var on = a.getAttribute("data-chap") === map.slice(1);
          a.classList.toggle("is-active", on);
          if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
        });
        var actMeta = ACT_META[act];
        if (actMeta) {
          document.title = (actMeta[0] ? actMeta[0] + " · " : "") + "中国机车：从动力革命到技术换代";
          var md = document.querySelector('meta[name="description"]');
          if (md && actMeta[1]) md.setAttribute("content", actMeta[1]);
          var ogt = document.querySelector('meta[property="og:title"]');
          if (ogt && actMeta[0]) ogt.setAttribute("content", actMeta[0] + " · 中国机车：从动力革命到技术换代");
          var ogd = document.querySelector('meta[property="og:description"]');
          if (ogd && actMeta[1]) ogd.setAttribute("content", actMeta[1]);
        }
        if (history.replaceState) {
          var hash = era ? "#" + era : map;
          if (location.hash !== hash) history.replaceState(null, "", hash);
        }
      }

      if (era !== currentEra) {
        currentEra = era;
        railBtns.forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-era") === era);
        });
        tlNodes.forEach(function (b) {
          b.classList.toggle("is-active", b.getAttribute("data-jump") === era);
        });
        if (era && history.replaceState) {
          var eh = "#" + era;
          if (location.hash !== eh) history.replaceState(null, "", eh);
        }
      }
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    });
    update();

    window.addEventListener("hashchange", function () {
      var h = location.hash.slice(1);
      var el = h && document.getElementById(h);
      if (el) el.scrollIntoView({ behavior: BEHAVIOR, block: "start" });
    });
  }

  /* ---------------------------------------------------------- 章节导航条 */
  function renderChapterBar() {
    var chapters = [
      { label: "序", href: "#intro", act: "intro" },
      { label: "认识车", href: "#parts", act: "parts" },
      { label: "发展史", href: "#history", act: "history" },
      { label: "常见故障", href: "#faults", act: "faults" },
      { label: "新技术", href: "#tech", act: "tech" },
      { label: "资料", href: "#sources", act: "sources" }
    ];
    var sections = [].slice.call(document.querySelectorAll("main > section"));
    chapters.forEach(function (ch) {
      var last = null;
      sections.forEach(function (s) { if (s.getAttribute("data-act") === ch.act) last = s; });
      if (!last) last = document.getElementById(ch.href.slice(1));
      if (!last || last.querySelector(".chapbar")) return;
      var el = document.createElement("nav");
      el.className = "chapbar";
      el.setAttribute("aria-label", "章节导航");
      el.innerHTML = '<span class="cb-k">章节</span><ul>' + chapters.map(function (n) {
        var on = n.href === ch.href;
        return '<li><a href="' + esc(n.href) + '"' + (on ? ' class="is-on" aria-current="location"' : '') + '>' + esc(n.label) + '</a></li>';
      }).join("") + "</ul>";
      last.appendChild(el);
    });
  }
  /* ---------------------------------------------------------- 车型表：点行看大图 */
  function initEraTables() {
    function rowOf(t) { return t && t.closest ? t.closest(".dtable-row[data-midx]") : null; }
    function openRow(r) {
      var eid = r.getAttribute("data-era-id");
      var idx = parseInt(r.getAttribute("data-midx"), 10);
      var e = S.eras.filter(function (x) { return x.id === eid; })[0];
      if (!e || !e.models[idx]) return;
      openDrawer(modelForDrawer(e, e.models[idx]));
    }
    document.addEventListener("click", function (ev) {
      var r = rowOf(ev.target);
      if (r) openRow(r);
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key !== "Enter" && ev.key !== " " && ev.key !== "Spacebar") return;
      var r = rowOf(ev.target);
      if (!r) return;
      ev.preventDefault();
      openRow(r);
    });
  }

  /* ---------------------------------------------------------- 键盘：时代切换 */
  function initKeyboard() {
    document.addEventListener("keydown", function (ev) {
      var tag = (ev.target.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || ev.target.isContentEditable) return;
      if (ev.metaKey || ev.ctrlKey || ev.altKey) return;

      var idx = -1;
      S.eras.forEach(function (e, i) {
        var sec = document.getElementById(e.id);
        if (sec && sec.getBoundingClientRect().top <= 120 && sec.getBoundingClientRect().bottom > 120) idx = i;
      });
      var inHistory = document.getElementById("intro").getBoundingClientRect().bottom > 0 &&
        document.getElementById("overview").getBoundingClientRect().top > 0;
      if (idx < 0 && !inHistory) return;

      if (ev.key === "ArrowRight") {
        ev.preventDefault();
        var next = idx < 0 ? 0 : Math.min(S.eras.length - 1, idx + 1);
        scrollToSel("#" + S.eras[next].id);
      } else if (ev.key === "ArrowLeft") {
        ev.preventDefault();
        var prev = idx < 0 ? S.eras.length - 1 : Math.max(0, idx - 1);
        scrollToSel("#" + S.eras[prev].id);
      } else if (ev.key === "Home" && inHistory) {
        ev.preventDefault();
        scrollToSel("#intro");
      } else if (ev.key === "End" && inHistory) {
        ev.preventDefault();
        scrollToSel("#" + S.eras[S.eras.length - 1].id);
      }
    });
  }

  /* ---------------------------------------------------------- 数字滚动 + 入场 */
  function initNumbers() {
    var nums = $all(".kpi .num");
    if (!nums.length) return;
    if (reduceMotion) {
      nums.forEach(function (n) { n.textContent = formatNum(parseFloat(n.getAttribute("data-num")), parseInt(n.getAttribute("data-dec"), 10)); });
      return;
    }

    function formatNum(v, dec) {
      if (dec === 0) return String(Math.round(v));
      return v.toFixed(1);
    }

    function run(el) {
      var target = parseFloat(el.getAttribute("data-num"));
      var dec = parseInt(el.getAttribute("data-dec"), 10) || 0;
      var start = performance.now();
      var dur = 800;
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var e = 1 - Math.pow(1 - t, 3);
        el.textContent = formatNum(target * e, dec);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = formatNum(target, dec);
      }
      requestAnimationFrame(tick);
    }

    if (!("IntersectionObserver" in window)) {
      nums.forEach(function (n) { n.textContent = formatNum(parseFloat(n.getAttribute("data-num")), parseInt(n.getAttribute("data-dec"), 10)); });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          run(en.target);
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  function initReveal() {
    var items = $all(".reveal");
    if (!items.length || reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.04, rootMargin: "0px 0px -5% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  function initToTop() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "to-top";
    btn.setAttribute("aria-label", "回到顶部");
    btn.textContent = "↑";
    document.body.appendChild(btn);
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: BEHAVIOR });
    });
    function sync() {
      btn.classList.toggle("is-on", window.scrollY > window.innerHeight * 1.4);
    }
    window.addEventListener("scroll", sync, { passive: true });
    sync();
  }

  /* ---------------------------------------------------------- 登录页 */
  function initGate() {
    var gate = $("#gate");
    if (!gate) return;
    var body = document.body;
    var entered = false;
    var stage = $("#gateStage", gate);
    var slides = $all(".gate-slide", gate);
    slides.forEach(function (s) {
      var im = s.querySelector("img");
      if (im) s.style.setProperty("--shot", 'url("' + im.getAttribute("src") + '")');
    });
    var dotsBox = $("#gateDots", gate);
    var countEl = $("#gateCount", gate);
    var modelEl = $("#gateModel", gate);
    var eraEl = $("#gateEra", gate);
    var creditEl = $("#gateCredit", gate);
    var pauseBtn = $("#gatePause", gate);
    var pauseIcon = $("#gatePauseIcon", gate);
    var idx = 0;
    var playing = !reduceMotion;
    var timer = null;
    var pointer = null;

    if (dotsBox) {
      dotsBox.innerHTML = slides.map(function (s, i) {
        return '<button type="button" class="gate-dot" data-gate-dot="' + i + '" aria-label="第 ' + (i + 1) + ' 张封面"></button>';
      }).join("");
    }
    var dots = $all(".gate-dot", gate);
    var foot = stage ? stage.querySelector(".gate-stage-foot") : null;
    var indexBox = null;
    if (foot) {
      indexBox = document.createElement("div");
      indexBox.className = "gate-index";
      indexBox.id = "gateIndex";
      indexBox.setAttribute("aria-label", "按时代切换封面");
      indexBox.innerHTML = slides.map(function (s, i) {
        return '<button type="button" class="gi-row" data-gate-dot="' + i + '">' +
          "<i>" + esc(s.getAttribute("data-year") || "") + "</i>" +
          "<b>" + esc(s.getAttribute("data-ename") || "") + "</b>" +
          "<em>" + esc(s.getAttribute("data-model") || "") + "</em>" +
        "</button>";
      }).join("");
      foot.appendChild(indexBox);
    }

    function paint() {
      slides.forEach(function (s, i) { s.classList.toggle("is-on", i === idx); });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-on", i === idx);
        d.setAttribute("aria-current", i === idx ? "true" : "false");
      });
      var s = slides[idx];
      if (!s) return;
      if (countEl) countEl.textContent = pad2(idx + 1) + " / " + pad2(slides.length);
      if (modelEl) modelEl.textContent = s.getAttribute("data-model") || "";
      if (eraEl) eraEl.textContent = s.getAttribute("data-era") || "";
      if (creditEl) creditEl.textContent = "摄影 / " + (s.getAttribute("data-credit") || "");
      if (indexBox) {
        $all(".gi-row", indexBox).forEach(function (r, i) {
          r.classList.toggle("is-on", i === idx);
          r.setAttribute("aria-current", i === idx ? "true" : "false");
        });
      }
    }

    function clearTimer() {
      if (timer) { clearInterval(timer); timer = null; }
    }
    function schedule() {
      clearTimer();
      if (!playing) return;
      timer = setInterval(function () {
        if (!document.body.contains(gate)) { clearTimer(); return; }
        idx = (idx + 1) % slides.length;
        paint();
      }, 6500);
    }
    function go(n) {
      if (!slides.length) return;
      idx = (n + slides.length) % slides.length;
      paint();
      if (playing) schedule();
    }
    function setPlaying(v) {
      playing = v;
      gate.classList.toggle("is-paused", !v);
      if (pauseIcon) pauseIcon.textContent = v ? "Ⅱ" : "▶";
      if (pauseBtn) {
        pauseBtn.setAttribute("aria-label", v ? "暂停封面轮播" : "继续封面轮播");
        pauseBtn.setAttribute("aria-pressed", v ? "false" : "true");
      }
      if (v) schedule(); else clearTimer();
    }

    paint();
    setPlaying(playing);

    var prevBtn = $("#gatePrev", gate);
    var nextBtn = $("#gateNext", gate);
    if (prevBtn) prevBtn.addEventListener("click", function () { go(idx - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function () { go(idx + 1); });
    if (pauseBtn) pauseBtn.addEventListener("click", function () { setPlaying(!playing); });
    if (indexBox) {
      indexBox.addEventListener("click", function (ev) {
        var row = ev.target.closest("[data-gate-dot]");
        if (!row) return;
        go(parseInt(row.getAttribute("data-gate-dot"), 10));
      });
    }
    if (dotsBox) {
      dotsBox.addEventListener("click", function (ev) {
        var dot = ev.target.closest("[data-gate-dot]");
        if (!dot) return;
        go(parseInt(dot.getAttribute("data-gate-dot"), 10));
      });
    }

    function enter() {
      if (entered) return;
      entered = true;
      clearTimer();
      gate.classList.add("is-out");
      body.classList.remove("is-gated");
      setTimeout(function () { if (gate.parentNode) gate.parentNode.removeChild(gate); }, 760);
    }
    body.classList.add("is-gated");
    $("#gateEnter", gate).addEventListener("click", enter);

    document.addEventListener("keydown", function (ev) {
      if (!document.body.contains(gate)) return;
      if (ev.key === "ArrowLeft") { ev.preventDefault(); go(idx - 1); }
      else if (ev.key === "ArrowRight") { ev.preventDefault(); go(idx + 1); }
      else if (ev.key === "Enter" && !ev.target.closest("button,a,input,select,textarea")) enter();
      else if (ev.key === "Tab") {
        var focusables = $all("button,a,input,select,textarea", gate);
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (ev.shiftKey && document.activeElement === first) { ev.preventDefault(); last.focus(); }
        else if (!ev.shiftKey && document.activeElement === last) { ev.preventDefault(); first.focus(); }
      }
    });

    if (stage) {
      stage.addEventListener("pointerdown", function (ev) {
        if (ev.target.closest("button,a")) return;
        pointer = { x: ev.clientX, y: ev.clientY };
      });
      stage.addEventListener("pointerup", function (ev) {
        if (!pointer) return;
        var dx = ev.clientX - pointer.x;
        var dy = ev.clientY - pointer.y;
        pointer = null;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) go(idx + (dx < 0 ? 1 : -1));
      });
      stage.addEventListener("pointercancel", function () { pointer = null; });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) clearTimer();
      else if (playing && document.body.contains(gate)) schedule();
    });

    setTimeout(function () {
      var b = $("#gateEnter", gate);
      if (b) b.focus();
    }, 420);
    // 封面必须由读者自己点击进入，不再自动跳转，也不再记忆“已看过”
  }

  /* ---------------------------------------------------------- 背景声音 */
  function initAudio() {
    var audio = $("#bgm");
    var buttons = [$("#gateSound"), $("#navSound")].filter(Boolean);
    if (!audio || !buttons.length) return;
    var on = false;
    var fadeTimer = null;
    var userStopped = false;
    var targetVolume = 0.56;
    audio.volume = 0;
    audio.loop = true;
    try { audio.load(); } catch (err) { }

    function paint() {
      buttons.forEach(function (b) {
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
        b.setAttribute("aria-label", on ? "关闭背景声音" : "开启背景声音");
      });
    }
    function clearFade() { if (fadeTimer) { clearInterval(fadeTimer); fadeTimer = null; } }
    function fadeTo(to, done) {
      clearFade();
      var from = audio.volume;
      var step = 0;
      fadeTimer = setInterval(function () {
        step += 1;
        audio.volume = Math.max(0, Math.min(1, from + (to - from) * (step / 12)));
        if (step >= 12) {
          clearFade();
          audio.volume = to;
          if (done) done();
        }
      }, 26);
    }
    function toggle() {
      on = !on;
      if (on) {
        userStopped = false;
        audio.volume = 0;
        var p = audio.play();
        if (p && p.then) {
          p.then(function () { fadeTo(targetVolume); }).catch(function () {
            on = false; paint();
          });
        } else {
          fadeTo(targetVolume);
        }
      } else {
        userStopped = true;
        fadeTo(0, function () { audio.pause(); });
      }
      paint();
    }
    buttons.forEach(function (b) { b.addEventListener("click", toggle); });
    paint();

    /* 浏览器不允许无交互自动播放：读者第一次点击/按键时把背景声淡入，
       点声音按钮本身、或读者主动关过，就不再自动起 */
    function armAuto() {
      function tryStart(e) {
        if (on || userStopped) return;
        if (e && e.target && e.target.closest && e.target.closest("#gateSound,#navSound")) return;
        off();
        toggle();
      }
      function off() {
        document.removeEventListener("pointerdown", tryStart, true);
        document.removeEventListener("keydown", tryStart, true);
        document.removeEventListener("touchstart", tryStart, true);
      }
      document.addEventListener("pointerdown", tryStart, true);
      document.addEventListener("keydown", tryStart, true);
      document.addEventListener("touchstart", tryStart, true);
    }
    armAuto();
  }

  function formatNum(v, dec) {
    if (dec === 0) return String(Math.round(v));
    return v.toFixed(1);
  }

  /* ---------------------------------------------------------- 启动 */
  renderNav();
  renderRail();
  renderHero();
  main.appendChild((function () {
    var sec = document.createElement("section");
    sec.className = "s-paper a-copper";
    sec.id = "history";
    sec.setAttribute("data-tone", "paper");
    sec.setAttribute("data-act", "history");
    sec.innerHTML = actHeadHtml(S.acts[0], "本幕 01 / 03 · 发展史", [
      [S.eras.length, "个时代"],
      [fleetCount(), "台在册"],
      [Number(S.meta.updated.slice(0, 4)) - 1952, "年跨度"]
    ], "01", ["蒸汽", "内燃", "电力", "智能"]);
    return sec;
  })());
  S.eras.forEach(function (e) {
    var holder = document.createElement("div");
    holder.innerHTML = eraHtml(e);
    main.appendChild(holder.firstElementChild);
  });
  initGalleries();
  renderOverview();
  renderActOneClose();
  renderInterlude("interlude-1", "幕间　01 → 02", "第二幕　换完动力，车会坏在哪？", "#faults", "跳到常见故障", "faults", repPhoto(S.eras[1]), "50% 48%");
  renderFaults();
  renderInterlude("interlude-2", "幕间　02 → 03", "这些故障，正好是第三幕九项技术的靶子。", "#tech", "跳到新技术", "tech", S.photos["tech-pmsm"] && S.photos["tech-pmsm"].url, "50% 52%");
  renderTech();
  renderThesis();
  renderEpilogue();
  renderSources();
  buildDrawer();
  renderChapterBar();
  setTimeout(renderChapterBar, 600);
  initEraTables();
  initAudio();
  initGate();
  initToTop();

  initNumbers();
  initReveal();
  initScrollState();
  initKeyboard();

  // 深链接：带 #faults / #steam 打开时，等页面渲染完成再定位
  if (location.hash && location.hash.length > 1) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) {
      window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY - 76, behavior: "auto" });
    }
  }
})();


/* ==========================================================================
   启动页 · 入口卡 / 育人主线 / 说明面板
   ========================================================================== */
(function () {
  var S = (window.SITE || {}).start;
  if (!S) return;
  var gate = document.getElementById("gate");
  if (!gate) return;

  var ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 5.5c0-.8.6-1.5 1.4-1.5H12v15H5.4c-.8 0-1.4.6-1.4 1.4V5.5z"/><path d="M20 5.5c0-.8-.6-1.5-1.4-1.5H12v15h6.6c.8 0 1.4.6 1.4 1.4V5.5z"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="9" cy="8" r="2.6"/><path d="M4 19c0-2.6 2.2-4.4 5-4.4s5 1.8 5 4.4"/><circle cx="16.6" cy="8.6" r="2.1"/><path d="M15 14.4c2.3.2 4 1.9 4 4.2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="3.1"/><path d="M12 3.6v2.2M12 18.2v2.2M4.6 12H6.8M17.2 12h2.2M6.8 6.8l1.6 1.6M15.6 15.6l1.6 1.6M17.2 6.8l-1.6 1.6M8.4 15.6l-1.6 1.6"/></svg>',
    train: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="5" y="4" width="14" height="12" rx="2"/><path d="M5 11h14M9 16l-2 3M15 16l2 3M9 7.6h2M13 7.6h2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M4 19h16"/><rect x="6" y="11" width="3" height="7"/><rect x="11" y="7.5" width="3" height="10.5"/><rect x="16" y="13" width="3" height="5"/></svg>'
  };

  var nav = document.getElementById("gateNav");
  var cardsBox = document.getElementById("gsCards");
  var railBox = document.getElementById("gsRail");
  var actBox = document.getElementById("gsActions");
  var panel = document.getElementById("gatePanel");
  var panelBody = document.getElementById("gpBody");
  var panelTitle = document.getElementById("gpTitle");
  var panelKicker = document.getElementById("gpKicker");

  /* ---------------- 导航 ---------------- */
  if (nav) {
    nav.innerHTML = S.nav.map(function (n, i) {
      return '<a href="javascript:;" data-gnav="' + n.id + '"' + (i === 0 ? ' class="is-on"' : "") + ">" + n.label + "</a>";
    }).join("");
    nav.addEventListener("click", function (e) {
      var a = e.target.closest("[data-gnav]");
      if (!a) return;
      var id = a.getAttribute("data-gnav");
      Array.prototype.forEach.call(nav.querySelectorAll("a"), function (x) {
        x.classList.toggle("is-on", x === a);
      });
      if (id === "home") closePanel(); else openPanel(id);
    });
  }

  /* ---------------- 育人主线 ---------------- */
  if (railBox) {
    railBox.innerHTML =
      '<svg viewBox="0 0 1200 74" preserveAspectRatio="none" aria-hidden="true">' +
      '<path class="gs-rail-path2" d="M0 48 C 170 48 210 20 350 30 S 590 66 730 44 S 1010 14 1200 38"/>' +
      '<path class="gs-rail-path" d="M0 44 C 170 44 210 16 350 26 S 590 62 730 40 S 1010 10 1200 34"/>' +
      "</svg>" +
      '<div class="gs-rail-nodes">' +
      S.railNodes.map(function (n, i) {
        return '<button type="button" class="gs-node" data-gnode="' + i + '"><b>' + n.t + "</b><em>" + n.d + "</em></button>";
      }).join("") +
      "</div>";
    railBox.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gnode]");
      if (b) openPanel("design", parseInt(b.getAttribute("data-gnode"), 10));
    });
  }

  /* ---------------- 入口卡 ---------------- */
  if (cardsBox) {
    cardsBox.innerHTML = S.cards.map(function (c) {
      return '<button type="button" class="gs-card" data-gcard="' + c.id + '">' +
        (ICONS[c.icon] || ICONS.book) +
        "<b>" + c.cn + "</b><em>" + c.en + "</em><span>" + c.desc + "</span></button>";
    }).join("");
    cardsBox.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gcard]");
      if (b) openPanel(b.getAttribute("data-gcard"));
    });
  }

  /* ---------------- 动作按钮 ---------------- */
  if (actBox) {
    actBox.innerHTML = S.actions.map(function (a) {
      return '<button type="button" class="gs-btn gs-btn-' + a.kind + '" data-gact="' + a.id + '">' + a.label + "</button>";
    }).join("");
    actBox.addEventListener("click", function (e) {
      var b = e.target.closest("[data-gact]");
      if (!b) return;
      var id = b.getAttribute("data-gact");
      if (id === "enter") leaveGate(); else openPanel(id);
    });
  }

  /* ---------------- 面板 ---------------- */
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function panelHtml(id) {
    var P = S.panels[id];
    if (!P) return "";

    if (id === "course") {
      return '<p class="gp-lead">' + esc(P.lead) + "</p>" +
        '<dl class="gp-profile">' + P.profile.map(function (r) {
          return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
        }).join("") + "</dl>" +
        '<div class="gp-goals">' + P.goals.map(function (g, i) {
          return '<button type="button" class="gp-goal' + (i === 0 ? " is-on" : "") + '" data-goal="' + i + '">' + g.k + "</button>";
        }).join("") + "</div>" +
        '<div class="gp-goal-panes">' + P.goals.map(function (g, i) {
          return '<div class="gp-goal-pane' + (i === 0 ? " is-on" : "") + '" data-gpane="' + i + '">' +
            "<p>" + esc(g.lead) + "</p><ul>" + g.items.map(function (x) {
              return "<li>" + esc(x) + "</li>";
            }).join("") + "</ul></div>";
        }).join("") + "</div>" +
        '<div class="gp-block-cap">内容体系 · 六章递进</div>' +
        '<div class="gp-chapters">' + P.chapters.map(function (c) {
          return '<article class="gp-chap"><i>' + c[0] + "</i><b>" + esc(c[1]) + "</b><span>" + esc(c[2]) + "</span></article>";
        }).join("") + "</div>";
    }

    if (id === "team") {
      return '<p class="gp-lead">' + esc(P.lead) + "</p>" +
        '<div class="gp-team">' + P.members.map(function (m) {
          return '<article class="gp-member"><div class="gp-av">' + esc(m.av) + "</div><div>" +
            '<p class="gp-role">' + esc(m.role) + "</p><h3 class=\"gp-name\">" + esc(m.name) + "</h3>" +
            '<p class="gp-line">' + esc(m.line) + "</p><ul>" +
            m.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") +
            "</ul></div></article>";
        }).join("") + "</div>" +
        '<div class="gp-block-cap">建设路径 · 三步走</div>' +
        "<ul class=\"gp-path\">" + P.path.map(function (p) {
          return "<li><i>" + p[0] + "</i><strong>" + esc(p[1]) + "</strong><span>" + esc(p[2]) + "</span></li>";
        }).join("") + "</ul>";
    }

    if (id === "design") {
      return '<p class="gp-lead">' + esc(P.lead) + "</p>" +
        '<div class="gp-spine">' + P.spine.map(function (s, i) {
          return '<button type="button" class="gp-sp' + (i === focus ? " is-on" : "") + '" data-sp="' + i + '"><i>' + esc(s.tag) + "</i><b>" + esc(s.t) + "</b><em>" + esc(s.d) + "</em></button>";
        }).join("") + "</div>" +
        '<p class="gp-sp-note" id="gpSpNote">' + esc(P.spine[focus] ? P.spine[focus].t + "：" + P.spine[focus].d : "") + "</p>" +
        '<div class="gp-block-cap">思政映射 · 单元 → 元素 → 融入 → 落点</div>' +
        '<div class="gp-matrix">' +
        '<div class="gp-mrow gp-mhead"><span>教学单元</span><span>思政元素</span><span>融入方式</span><span>育人落点</span></div>' +
        P.matrix.map(function (r) {
          return '<div class="gp-mrow"><span>' + r[0] + " " + esc(r[1]) + "</span><span>" + esc(r[2]) + "</span><span>" + esc(r[3]) + "</span><span>" + esc(r[4]) + "</span></div>";
        }).join("") + "</div>" +
        '<p class="gp-note">' + esc(P.note) + "</p>";
    }

    if (id === "resources") {
      return '<p class="gp-lead">' + esc(P.lead) + "</p>" +
        '<div class="gp-list">' + P.items.map(function (it) {
          return '<article class="gp-item"><div><h4>' + esc(it[0]) + "</h4><p>" + esc(it[1]) + "</p></div>" +
            '<a class="gp-go" href="' + it[2] + '" data-gjump="' + it[2] + '">查看 →</a></article>';
        }).join("") + "</div>";
    }

    if (id === "works") {
      return '<p class="gp-lead">' + esc(P.lead) + "</p>" +
        '<div class="gp-list">' + P.items.map(function (it) {
          return '<article class="gp-item"><div><h4>' + esc(it[0]) + "</h4><p>" + esc(it[1]) + "</p></div>" +
            '<span class="gp-tag">' + esc(it[2]) + "</span></article>";
        }).join("") + "</div>" +
        '<div class="gp-block-cap">学生作品</div>' +
        '<div class="gp-list">' + P.student.map(function (it) {
          return '<article class="gp-item"><div><h4>' + esc(it[0]) + "</h4><p>" + esc(it[1]) + "</p></div><span class=\"gp-tag\">学生作业</span></article>";
        }).join("") + "</div>";
    }
    return "";
  }

  var focus = 0;
  var current = null;

  function openPanel(id, idx) {
    var P = S.panels[id];
    if (!P) return;
    current = id;
    focus = (typeof idx === "number" && idx >= 0) ? idx : 0;
    if (panelTitle) panelTitle.textContent = P.title;
    if (panelKicker) panelKicker.textContent = P.kicker;
    if (panelBody) {
      panelBody.innerHTML = panelHtml(id);
      panelBody.scrollTop = 0;
      panelBody.querySelectorAll("[data-goal]").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = b.getAttribute("data-goal");
          panelBody.querySelectorAll("[data-goal]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
          panelBody.querySelectorAll(".gp-goal-pane").forEach(function (x) {
            x.classList.toggle("is-on", x.getAttribute("data-gpane") === k);
          });
        });
      });
      panelBody.querySelectorAll("[data-sp]").forEach(function (b) {
        b.addEventListener("click", function () {
          var k = parseInt(b.getAttribute("data-sp"), 10);
          panelBody.querySelectorAll("[data-sp]").forEach(function (x) { x.classList.toggle("is-on", x === b); });
          var note = panelBody.querySelector("#gpSpNote");
          if (note && S.panels.design.spine[k]) note.textContent = S.panels.design.spine[k].t + "：" + S.panels.design.spine[k].d;
        });
      });
      panelBody.querySelectorAll("[data-gjump]").forEach(function (a) {
        a.addEventListener("click", function (ev) {
          ev.preventDefault();
          var href = a.getAttribute("data-gjump");
          closePanel();
          setTimeout(function () {
            leaveGate();
            setTimeout(function () {
              var t = document.querySelector(href);
              if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 700);
          }, 120);
        });
      });
    }
    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
  }

  function closePanel() {
    panel.classList.remove("is-open");
    panel.setAttribute("aria-hidden", "true");
    current = null;
    if (nav) {
      Array.prototype.forEach.call(nav.querySelectorAll("a"), function (x) {
        x.classList.toggle("is-on", x.getAttribute("data-gnav") === "home");
      });
    }
  }

  var back = document.getElementById("gpBack");
  if (back) back.addEventListener("click", closePanel);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && current) closePanel();
  });

  function leaveGate() {
    var btn = document.getElementById("gateEnter");
    if (btn) btn.click();
  }

  /* 无人机位：把面板里的“资源”链接在进入正页后自动定位 */
  window.__gateJump = function (href) {
    leaveGate();
    setTimeout(function () {
      var t = document.querySelector(href);
      if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 700);
  };
})();

/* ===== 育人主线：让五个圆点精确落在铁轨曲线上 ===== */
(function () {
  var box = document.getElementById("gsRail");
  if (!box) return;

  function fit() {
    var svg = box.querySelector("svg");
    var path = box.querySelector(".gs-rail-path");
    var nodes = box.querySelectorAll(".gs-node");
    if (!svg || !path || !nodes.length) return;
    var sr = svg.getBoundingClientRect();
    if (!sr.width || !sr.height) return;

    var vb = svg.viewBox && svg.viewBox.baseVal ? svg.viewBox.baseVal : null;
    var vbW = vb && vb.width ? vb.width : 1200;
    var vbH = vb && vb.height ? vb.height : 74;
    var scaleY = sr.height / vbH;

    var total = path.getTotalLength ? path.getTotalLength() : 0;
    if (!total) return;

    var N = 300, pts = [], i, p;
    for (i = 0; i <= N; i++) { pts.push(path.getPointAtLength(total * i / N)); }

    Array.prototype.forEach.call(nodes, function (n) {
      var nr = n.getBoundingClientRect();
      var tx = (nr.left - sr.left) / sr.width * vbW;
      var y = pts[pts.length - 1].y;
      for (var k = 1; k < pts.length; k++) {
        if (pts[k].x >= tx) {
          var a = pts[k - 1], b = pts[k];
          var t = b.x === a.x ? 0 : (tx - a.x) / (b.x - a.x);
          y = a.y + (b.y - a.y) * t;
          break;
        }
      }
      var dotY = (sr.top + y * scaleY) - nr.top;
      n.style.setProperty("--dot-y", dotY.toFixed(1) + "px");
    });
  }

  function schedule() {
    window.requestAnimationFrame(function () {
      fit();
      window.setTimeout(fit, 260);
    });
  }

  schedule();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener("load", fit);
  window.addEventListener("resize", fit);
  if (window.ResizeObserver) new ResizeObserver(fit).observe(box);
})();
/* extra.js —— 正页增补互动（随堂一问 + 课堂提问墙）
   不修改 app.js，只在渲染结果上追加节点。 */
(function () {
  "use strict";

  var QUIZ_KEY = "jiche_quiz_v2";
  var TALK_KEY = "jiche_talk_v2";

  var QUIZ = {
    steam: {
      no: "01",
      q: "蒸汽时代，乘务员在整备场上最怕的不是马力不够，而是下面哪一组？",
      opts: [
        { t: "汽水共腾、摇连杆瓦发热", ok: 1 },
        { t: "拉缸抱缸、增压器喘振", ok: 0 },
        { t: "IGBT 击穿、网络中断", ok: 0 }
      ],
      ok: "对。锅炉水位与蒸汽状态一乱，汽水共腾就把水带进汽缸；摇连杆瓦在高温高速下油膜变薄，先发热再咬死。这两件事都靠人听、人摸、人盯。",
      no2: "再想一步：这一代的动力来自锅炉里的火与水，故障也长在锅炉和连杆上。"
    },
    diesel: {
      no: "02",
      q: "内燃机车把锅炉换成了柴油机，故障集中到了哪里？",
      opts: [
        { t: "汽水共腾、火床结焦", ok: 0 },
        { t: "拉缸抱缸、增压器喘振", ok: 1 },
        { t: "踏面擦伤、轮缘磨耗", ok: 0 }
      ],
      ok: "对。柴油机的热负荷与爆压把问题推给缸套、活塞与增压器：拉缸抱缸是热与力的账，增压器喘振是气流与匹配的账。人从烧火转向看仪表、听声音。",
      no2: "提示：换掉的是锅炉，不是热。热负荷去了哪里，故障就跟着去哪里。"
    },
    "dc-electric": {
      no: "03",
      q: "直流电力时代，接触网供电之后，最典型的一类电气故障是？",
      opts: [
        { t: "牵引电机环火与换向火花、主变压器过热", ok: 1 },
        { t: "增压器喘振、中冷器漏水", ok: 0 },
        { t: "汽水共腾、烟箱漏气", ok: 0 }
      ],
      ok: "对。直流牵引电机靠换向器与电刷工作，电流大、转速高，环火与换向火花是最常见的「坏法」；主变压器长时间满载，过热与绝缘老化排在第二位。",
      no2: "提示：这一代把「火」换成了「电」，故障就从燃烧室搬到了换向器与变压器。"
    },
    harmony: {
      no: "04",
      q: "和谐型这类交流传动机车，故障又迁移到了哪里？",
      opts: [
        { t: "摇连杆瓦发热、火床结焦", ok: 0 },
        { t: "IGBT 击穿、网络与 TCMS 通信中断", ok: 1 },
        { t: "锅炉水位失控、汽缸漏气", ok: 0 }
      ],
      ok: "对。交流传动的核心是变流器与网络：IGBT 承受开关应力，一旦击穿就是整柜失效；TCMS 把全车传感器串成一张网，网断了，司机看到的是「一片红」。",
      no2: "提示：机械件变少、功率器件变多，怕的东西就从「磨损」变成「击穿」与「断链」。"
    },
    fuxing: {
      no: "05",
      q: "复兴型装上了 PHM（故障预测与健康管理），它真正的价值在哪？",
      opts: [
        { t: "坏得更晚一点报警", ok: 0 },
        { t: "更早预警、按状态修，把「定期换」变成「该换才换」", ok: 1 },
        { t: "把最高运行速度再提一档", ok: 0 }
      ],
      ok: "对。PHM 不是把报警提前几分钟，而是把维修逻辑从「按里程定期换」改成「按状态决定换」：趋势看得见，故障才有机会被拦在发生之前。",
      no2: "提示：预测的价值不在「知道它坏了」，而在「知道它快坏了」。"
    }
  };

  function keyOK() { try { return JSON.parse(localStorage.getItem(QUIZ_KEY) || "{}") || {}; } catch (e) { return {}; } }
  function saveOK(o) { try { localStorage.setItem(QUIZ_KEY, JSON.stringify(o)); } catch (e) {} }

  function scoreBadge() { /* 已移除右上角「答题 x/5」徽记，答题功能保留在正文随堂一问 */ }
  function paintScore() {
    var el = document.getElementById("navQuiz");
    if (!el) return;
    var o = keyOK(), done = 0;
    for (var k in QUIZ) if (o[k]) done++;
    el.textContent = "答题 " + done + "/5";
    el.style.color = done === 5 ? "#B3261E" : "";
  }

  function buildQuiz(id) {
    var q = QUIZ[id];
    if (!q) return null;
    var done = !!keyOK()[id];
    var box = document.createElement("div");
    box.className = "quiz";
    box.setAttribute("data-quiz", id);
    var opts = q.opts.map(function (o, i) {
      return '<button type="button" class="qz-opt" data-i="' + i + '" data-ok="' + (o.ok ? 1 : 0) + '">' +
        "<i>" + String.fromCharCode(65 + i) + "</i><span>" + o.t + "</span></button>";
    }).join("");
    box.innerHTML =
      '<div class="qz-head"><span class="qz-kicker">随堂一问 · QUIZ</span>' +
        '<span class="qz-tag" data-tag>' + (done ? "已答对" : "选一个，答错可以再选") + "</span></div>" +
      '<p class="qz-q">' + q.q + "</p>" +
      '<div class="qz-opts">' + opts + "</div>" +
      '<p class="qz-fb" data-fb></p>';

    var fb = box.querySelector("[data-fb]");
    var tag = box.querySelector("[data-tag]");

    if (done) {
      box.querySelectorAll(".qz-opt").forEach(function (b) {
        b.disabled = true;
        if (b.getAttribute("data-ok") === "1") b.classList.add("is-ok");
      });
      fb.innerHTML = "<b>已答对。</b>" + q.ok;
      fb.classList.add("is-on");
    }

    box.addEventListener("click", function (ev) {
      var b = ev.target.closest(".qz-opt");
      if (!b || b.disabled) return;
      var right = b.getAttribute("data-ok") === "1";
      if (right) {
        b.classList.add("is-ok");
        box.querySelectorAll(".qz-opt").forEach(function (x) { x.disabled = true; });
        fb.innerHTML = "<b>对。</b>" + q.ok;
        fb.classList.add("is-on");
        tag.textContent = "已答对";
        var o = keyOK(); o[id] = 1; saveOK(o);
        paintScore();
      } else {
        b.classList.add("is-no");
        b.disabled = true;
        fb.innerHTML = "<b>不对。</b>" + q.no2;
        fb.classList.add("is-on");
      }
    });
    return box;
  }

  var mounted = {};
  function mountQuizzes() {
    Object.keys(QUIZ).forEach(function (id) {
      if (mounted[id]) return;
      var sec = document.getElementById(id);
      if (!sec || !sec.classList.contains("era")) return;
      var wrap = sec.querySelector(".wrap");
      if (!wrap) return;
      var el = buildQuiz(id);
      if (!el) return;
      var tr = wrap.querySelector(".transition");
      if (tr) wrap.insertBefore(el, tr); else wrap.appendChild(el);
      mounted[id] = 1;
    });
  }

  /* ---------- 课堂提问墙 ---------- */
  function readTalk() {
    try {
      var a = JSON.parse(localStorage.getItem(TALK_KEY) || "null");
      if (Array.isArray(a)) return a;
    } catch (e) {}
    return [
      { n: "示例 · 同学", q: "轮缘磨耗到多少必须镟修？限度表里写的是厚度还是高度？", t: 0, demo: 1 },
      { n: "示例 · 同学", q: "PHM 预警之后，司机当场该做什么，还是等回段再说？", t: 0, demo: 1 }
    ];
  }
  function writeTalk(a) { try { localStorage.setItem(TALK_KEY, JSON.stringify(a)); } catch (e) {} }

  function paintWall() {
    var wall = document.getElementById("talkWall");
    if (!wall) return;
    var arr = readTalk();
    if (!arr.length) { wall.innerHTML = '<p class="talk-empty">还没有人提问。第一条留给你。</p>'; return; }
    wall.innerHTML = arr.map(function (it, i) {
      return '<article class="talk-card' + (it.demo ? " is-demo" : "") + '">' +
        '<p class="talk-q">' + esc(it.q) + "</p>" +
        '<div class="talk-meta"><span>' + esc(it.n || "同学") + "</span>" +
        '<span>·</span><span>' + (it.demo ? "示例" : "已贴在墙上") + "</span>" +
        (it.demo ? "" : '<button type="button" class="talk-del" data-del="' + i + '">删除</button>') +
        "</div></article>";
    }).join("");
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function mountTalk() {
    if (document.getElementById("talk")) return;
    var foot = document.getElementById("siteFoot");
    if (!foot) return;
    var sec = document.createElement("section");
    sec.id = "talk";
    sec.className = "talk s-paper a-copper";
    sec.setAttribute("data-tone", "paper");
    sec.innerHTML =
      '<div class="wrap">' +
        '<p class="talk-kicker">课堂互动 · TALK</p>' +
        '<h2 class="talk-title">有疑问，就贴在这面墙上。</h2>' +
        '<p class="talk-sub">读到不懂的地方——限度值、故障现象、技术取舍——写下来贴在墙上。提问保存在你自己的浏览器里，下次打开还在；同学之间可以直接对着问题讨论。</p>' +
        '<form class="talk-form" id="talkForm">' +
          '<input type="text" name="n" maxlength="16" placeholder="署名（可留空）" autocomplete="off">' +
          '<textarea name="q" maxlength="220" placeholder="写下你的问题，越具体越好"></textarea>' +
          '<button type="submit" class="talk-send">贴上墙</button>' +
        "</form>" +
        '<p class="talk-note">提示：只保存在本机浏览器 · 不联网、不上传</p>' +
        '<div class="talk-wall" id="talkWall"></div>' +
      "</div>";
    foot.parentNode.insertBefore(sec, foot);

    var form = document.getElementById("talkForm");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var q = form.q.value.trim();
      if (q.length < 4) { form.q.focus(); return; }
      var arr = readTalk();
      arr.push({ n: form.n.value.trim() || "同学", q: q, t: Date.now() });
      writeTalk(arr);
      form.q.value = "";
      paintWall();
    });
    document.getElementById("talkWall").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-del]");
      if (!b) return;
      var arr = readTalk();
      var i = parseInt(b.getAttribute("data-del"), 10);
      if (arr[i] && !arr[i].demo) { arr.splice(i, 1); writeTalk(arr); paintWall(); }
    });
    paintWall();
  }

  function mountChips() {
    if (document.querySelector(".hero-chips")) return;
    var t = document.querySelector(".hero-title");
    if (!t) return;
    var box = document.createElement("div");
    box.className = "hero-chips";
    box.innerHTML =
      "<span><b>64</b>学时 · 理实一体</span>" +
      "<span><b>05</b>个动力时代</span>" +
      "<span><b>23</b>台机车实拍</span>" +
      "<span><b>05</b>类系统故障</span>" +
      "<span><b>09</b>项新技术</span>";
    var sub = t.querySelector(".hero-sub");
    if (sub) sub.parentNode.insertBefore(box, sub.nextSibling); else t.appendChild(box);
  }

  function boot() {
    scoreBadge();
    mountChips();
    mountQuizzes();
    mountTalk();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 60); });
  } else {
    setTimeout(boot, 60);
  }

  var main = document.getElementById("main");
  if (main && window.MutationObserver) {
    var mo = new MutationObserver(function () {
      scoreBadge();
      mountQuizzes();
    });
    mo.observe(main, { childList: true });
    setTimeout(function () { mo.disconnect(); }, 6000);
  }
})();

/* parts.js —— 第零章「认识这台车」：分区图 + 序号热区 + 部件卡片 */
(function () {
  "use strict";

  var D = window.SITE && window.SITE.parts;
  if (!D) return;

  var sec = null, state = { zone: 0, spot: -1 };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- 车内布置示意图 ---------- */
  function layoutSvg() {
    var s = '<svg class="pz-layout" viewBox="0 0 1600 600" preserveAspectRatio="none" aria-hidden="true">';
    s += '<rect x="60" y="150" width="1480" height="270" fill="rgba(120,96,54,.10)" stroke="#2E2820" stroke-width="1.8"/>';
    /* 车头斜面 */
    s += '<path d="M60 150 L60 420 L92 420 L92 250 L150 210 L150 150 Z" fill="rgba(120,96,54,.10)" stroke="#2E2820" stroke-width="1.8"/>';
    s += '<path d="M1540 150 L1540 420 L1508 420 L1508 250 L1450 210 L1450 150 Z" fill="rgba(120,96,54,.10)" stroke="#2E2820" stroke-width="1.8"/>';
    /* 内部分隔 */
    [220, 470, 1030, 1240, 1380].forEach(function (x) {
      s += '<line x1="' + x + '" y1="150" x2="' + x + '" y2="420" stroke="#2E2820" stroke-width="1.1" opacity=".78"/>';
    });
    /* 受电弓 */
    s += '<g stroke="#B3261E" stroke-width="1.6" fill="none" opacity=".9">';
    s += '<path d="M840 150 L900 60 L960 150"/>';
    s += '<path d="M870 110 L930 110"/>';
    s += '<path d="M900 60 L900 40 M880 40 L920 40"/>';
    s += "</g>";
    /* 转向架 */
    [330, 1130].forEach(function (cx) {
      s += '<g stroke="#2E2820" stroke-width="1.4" fill="rgba(120,96,54,.10)">';
      s += '<rect x="' + (cx - 120) + '" y="430" width="240" height="46"/>';
      [-70, 0, 70].forEach(function (o) {
        s += '<circle cx="' + (cx + o) + '" cy="476" r="34" fill="rgba(179,38,30,.10)" stroke="#B3261E" stroke-width="1.1"/>';
      });
      s += "</g>";
    });
    /* 车顶高压主线 */
    s += '<line x1="200" y1="118" x2="1400" y2="118" stroke="#B3261E" stroke-width=".9" opacity=".45"/>';
    /* 标签 */
    s += '<g fill="#6B5B3C" font-size="30" font-family="DIN Alternate, Bahnschrift, monospace" letter-spacing="2">';
    s += '<text x="70" y="560">1 端</text>';
    s += '<text x="1480" y="560" text-anchor="end">2 端</text>';
    s += '<text x="800" y="560" text-anchor="middle">车体长度方向 / 1600 比例示意</text>';
    s += "</g>";
    s += "</svg>";
    return s;
  }

  /* ---------- 构建 DOM ---------- */
  function build() {
    sec = document.createElement("section");
    sec.id = "parts";
    sec.className = "parts s-paper a-copper";
    sec.setAttribute("data-tone", "paper");
    sec.setAttribute("data-act", "parts");
    sec.setAttribute("aria-labelledby", "partsTitle");

    var tabs = D.zones.map(function (z, i) {
      return '<button type="button" class="pz-tab' + (i === 0 ? " is-on" : "") + '" data-z="' + i + '" role="tab" aria-selected="' + (i === 0) + '">' +
        '<span class="pz-tab-no">' + String(i + 1).padStart(2, "0") + "</span>" +
        "<span>" + esc(z.name) + "</span>" +
        "</button>";
    }).join("");

    sec.innerHTML =
      '<div class="wrap">' +
        '<div class="pz-head">' +
          '<p class="pz-kicker">' + esc(D.kicker) + "</p>" +
          '<h2 class="pz-title" id="partsTitle">' + esc(D.title) + "</h2>" +
          '<p class="pz-lead">' + esc(D.lead) + "</p>" +
        "</div>" +
        '<div class="pz-tabs" role="tablist" aria-label="部件分区">' + tabs + "</div>" +
        '<div class="pz-body">' +
          '<div class="pz-stage-side">' +
            '<figure class="pz-figure">' +
              '<div class="pz-frame" id="pzFrame"></div>' +
              '<div class="pz-inline" id="pzInline" hidden aria-live="polite"></div>' +
              '<figcaption class="pz-cap"><span class="pz-cap-note" id="pzNote"></span><span class="pz-cap-credit">' + esc(D.credit) + "</span></figcaption>" +
            "</figure>" +
          "</div>" +
          '<aside class="pz-panel" id="pzPanel">' +
            '<p class="pz-hint" id="pzHint">' + esc(D.hint) + "</p>" +
            '<div class="pz-card" id="pzCard" aria-live="polite" aria-label="部件详情"></div>' +
            '<ol class="pz-list" id="pzList"></ol>' +
          "</aside>" +
        "</div>" +
      "</div>";

    var hist = document.getElementById("history");
    var main = document.getElementById("main");
    if (hist && hist.parentNode) hist.parentNode.insertBefore(sec, hist);
    else if (main) main.appendChild(sec);
    else return;

    sec.querySelector(".pz-tabs").addEventListener("click", function (ev) {
      var b = ev.target.closest(".pz-tab");
      if (!b) return;
      setZone(parseInt(b.getAttribute("data-z"), 10));
    });

    document.getElementById("pzFrame").addEventListener("click", function (ev) {
      var d = ev.target.closest(".pz-dot");
      if (d) setSpot(parseInt(d.getAttribute("data-i"), 10));
    });

    document.getElementById("pzList").addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-i]");
      if (b) setSpot(parseInt(b.getAttribute("data-i"), 10));
    });
    document.getElementById("pzList").addEventListener("keydown", function (ev) {
      var b = ev.target.closest("[data-i]");
      if (!b) return;
      var k = parseInt(b.getAttribute("data-i"), 10);
      var n = D.zones[state.zone].spots.length;
      if (ev.key === "Enter" || ev.key === " ") {
        ev.preventDefault(); setSpot(k);
      } else if (ev.key === "ArrowRight" || ev.key === "ArrowDown") {
        ev.preventDefault(); setSpot((k + 1) % n); focusSpot((k + 1) % n, "list");
      } else if (ev.key === "ArrowLeft" || ev.key === "ArrowUp") {
        ev.preventDefault(); setSpot(((k - 1) + n) % n); focusSpot(((k - 1) + n) % n, "list");
      }
    });

    var frameEl = document.getElementById("pzFrame");
    frameEl.addEventListener("keydown", function (ev) {
      var d = ev.target.closest ? ev.target.closest(".pz-dot") : null;
      if (!d) return;
      var k = parseInt(d.getAttribute("data-i"), 10);
      var n = D.zones[state.zone].spots.length;
      var next = ev.key === "ArrowRight" || ev.key === "ArrowDown" ? (k + 1) % n
        : ev.key === "ArrowLeft" || ev.key === "ArrowUp" ? ((k - 1) + n) % n : -1;
      if (next < 0) return;
      ev.preventDefault();
      setSpot(next);
      focusSpot(next, "dot");
    });

    /* 桌面端悬停，序号旁浮出部件名（不点也能认） */
    frameEl.addEventListener("pointerover", function (ev) {
      var d = ev.target.closest ? ev.target.closest(".pz-dot") : null;
      var tip = frameEl.querySelector(".pz-tip");
      if (!d || !tip) return;
      tip.textContent = d.getAttribute("aria-label") || "";
      tip.style.left = d.style.left;
      tip.style.top = d.style.top;
      tip.hidden = false;
    });
    frameEl.addEventListener("pointerout", function (ev) {
      var tip = frameEl.querySelector(".pz-tip");
      if (tip && ev.target.closest && ev.target.closest(".pz-dot")) tip.hidden = true;
    });

    setZone(0);
  }

  function setZone(i) {
    state.zone = i; state.spot = -1;
    var z = D.zones[i];
    var frame = document.getElementById("pzFrame");
    var dots = z.spots.map(function (s, k) {
      return '<button type="button" class="pz-dot" aria-controls="pzCard" data-i="' + k + '" style="left:' + s.x + "%;top:" + s.y + '%" aria-label="' + esc(s.t) + '">' + s.n + "</button>";
    }).join("");

    if (z.svg) {
      frame.style.aspectRatio = z.ratio;
      frame.innerHTML = layoutSvg() + dots;
    } else {
      frame.style.aspectRatio = z.ratio;
      var imgStyle = "";
      if (z.zoom) {
        var sc = z.zoom.scale * 100;
        imgStyle = "width:" + sc + "%;height:" + sc + "%;left:" + (50 - z.zoom.x * z.zoom.scale) + "%;top:" + (50 - z.zoom.y * z.zoom.scale) + "%;max-width:none;";
      }
      frame.innerHTML = '<div class="pz-shot" style="background-image:url(' + z.img + ')"></div>' + dots;
    }
    frame.setAttribute("data-zone", z.id);

    var tip = document.createElement("div");
    tip.className = "pz-tip";
    tip.hidden = true;
    frame.appendChild(tip);

    var noteEl = document.getElementById("pzNote");
    if (z.id === "coupler") {
      noteEl.innerHTML = esc(z.note || "") + ' <a class="pz-more" href="#hkBlock">↓ 下面是整副车钩的十八件</a>';
    } else {
      noteEl.textContent = z.note || "";
    }

    document.querySelectorAll(".pz-tab").forEach(function (b, k) {
      var on = k === i;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });

    var list = document.getElementById("pzList");
    list.innerHTML = z.spots.map(function (s, k) {
      return '<li><button type="button" data-i="' + k + '"><i>' + s.n + "</i><span>" + esc(s.t) + "</span><em>" + esc(s.en) + "</em></button></li>";
    }).join("");

    document.getElementById("pzCard").innerHTML = "";
    var inl = document.getElementById("pzInline");
    if (inl) { inl.innerHTML = ""; inl.hidden = true; }
    document.getElementById("pzHint").style.display = "";
  }

  function focusSpot(k, where) {
    var sel = where === "list" ? '#pzList button[data-i="' + k + '"]' : '.pz-dot[data-i="' + k + '"]';
    var el = document.querySelector(sel);
    if (el && el.focus) el.focus({ preventScroll: true });
  }

  function setSpot(k) {
    var z = D.zones[state.zone];
    var s = z.spots[k];
    if (!s) return;
    state.spot = k;

    document.querySelectorAll(".pz-dot").forEach(function (d) {
      d.classList.toggle("is-on", parseInt(d.getAttribute("data-i"), 10) === k);
    });
    document.querySelectorAll("#pzList button").forEach(function (b) {
      b.classList.toggle("is-on", parseInt(b.getAttribute("data-i"), 10) === k);
    });

    document.getElementById("pzHint").style.display = "none";
    var cardHtml =
      '<div class="pzc-head">' +
        '<span class="pzc-no">' + s.n + "</span>" +
        '<div class="pzc-name"><b>' + esc(s.t) + "</b><em>" + esc(s.en) + "</em></div>" +
      "</div>" +
      '<dl class="pzc-rows">' +
        '<div><dt>装在</dt><dd>' + esc(s.at) + "</dd></div>" +
        '<div><dt>干什么活</dt><dd>' + esc(s.role) + "</dd></div>" +
        '<div><dt>检查先看</dt><dd>' + esc(s.chk) + "</dd></div>" +
      "</dl>" +
      '<div class="pzc-nav">' +
        '<button type="button" class="pzc-btn" data-step="-1">← 上一个</button>' +
        '<span>' + (k + 1) + " / " + z.spots.length + "</span>" +
        '<button type="button" class="pzc-btn" data-step="1">下一个 →</button>' +
      "</div>";

    var card = document.getElementById("pzCard");
    var inline = document.getElementById("pzInline");
    var narrow = window.matchMedia("(max-width:900px)").matches;
    var host = narrow && inline ? inline : card;
    if (narrow && inline) { card.innerHTML = ""; inline.innerHTML = cardHtml; inline.hidden = false; }
    else { if (inline) { inline.innerHTML = ""; inline.hidden = true; } card.innerHTML = cardHtml; }

    var nav = host.querySelector(".pzc-nav");
    if (nav) nav.addEventListener("click", function (ev) {
      var b = ev.target.closest("[data-step]");
      if (!b) return;
      var n = z.spots.length;
      setSpot((k + parseInt(b.getAttribute("data-step"), 10) + n) % n);
    });

    var li = document.querySelector('#pzList button[data-i="' + k + '"].is-on');
    if (li && li.scrollIntoView) {
      var list = document.getElementById("pzList");
      var top = li.offsetTop, h = list.clientHeight;
      if (top < list.scrollTop || top > list.scrollTop + h - 44) {
        list.scrollTo({ top: top - h / 2 + 22, behavior: "smooth" });
      }
    }
  }

  function navItem() {
    var box = document.getElementById("navCapsule");
    if (!box || box.querySelector('[data-nav="parts"]')) return;
    var a = document.createElement("a");
    a.href = "#parts";
    a.setAttribute("data-nav", "parts");
    a.textContent = "认识车";
    var intro = box.querySelector('[data-nav="intro"]');
    if (intro && intro.nextSibling) box.insertBefore(a, intro.nextSibling);
    else box.appendChild(a);
  }

  function mountParts() {
    if (document.getElementById("parts")) return;
    if (!document.getElementById("main")) return;
    /* 预加载六张分区底图，切 tab 时不再黑屏等图 */
    D.zones.forEach(function (z) {
      if (z.img) { var im = new Image(); im.src = z.img; }
    });
    build();
    navItem();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(mountParts, 90); });
  } else {
    setTimeout(mountParts, 90);
  }

  var main = document.getElementById("main");
  if (main && window.MutationObserver) {
    var mo = new MutationObserver(function () { mountParts(); });
    mo.observe(main, { childList: true });
    setTimeout(function () { mo.disconnect(); }, 6000);
  }
})();

/* coupler.js —— 「认识这台车 · 前端与车钩」分区里的一段：整副车钩十八件（不单独成章） */
(function () {
  "use strict";

  var D = window.SITE && window.SITE.coupler;
  if (!D) return;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var SPOT = {};
  (D.figs || []).forEach(function (f, i) {
    (f.spots || []).forEach(function (s) { SPOT[s.n] = { f: i, n: s.n }; });
  });

  function groupsHtml() {
    return D.groups.map(function (g) {
      var items = g.items.map(function (it) {
        var sp = SPOT[it.n];
        return '<li class="hk-item' + (sp ? " is-link" : "") + '" data-n="' + it.n + '">' +
          '<span class="hk-no">' + it.n + "</span>" +
          "<div>" +
            '<div class="hk-name"><b>' + esc(it.t) + "</b><em>" + esc(it.en) + "</em>" +
              (sp ? '<i class="hk-look">看图上第 ' + sp.n + " 处 ↗</i>" : "") + "</div>" +
            '<dl class="hk-rows">' +
              "<div><dt>装在</dt><dd>" + esc(it.at) + "</dd></div>" +
              "<div><dt>干什么</dt><dd>" + esc(it.role) + "</dd></div>" +
              "<div><dt>先看</dt><dd>" + esc(it.chk) + "</dd></div>" +
            "</dl>" +
          "</div>" +
        "</li>";
      }).join("");
      return '<div class="hk-group">' +
        '<div class="hk-group-h"><b>' + esc(g.name) + "</b><em>" + esc(g.en) + "</em>" +
          "<span>" + String(g.items.length).padStart(2, "0") + "</span></div>" +
        '<p class="hk-group-note">' + esc(g.note) + "</p>" +
        '<ol style="margin:0;padding:0;list-style:none">' + items + "</ol>" +
      "</div>";
    });
  }

  function build() {
    if (document.getElementById("hkBlock")) return;
    var parts = document.getElementById("parts");
    if (!parts) return;
    var wrap = parts.querySelector(".wrap") || parts;

    var strip = D.figs.map(function (f, i) {
      return '<button type="button" class="hk-thumb" data-f="' + i + '" aria-label="放大看' + esc(f.label) + '">' +
        '<img src="' + esc(f.src) + '" alt="' + esc(f.label) + '"><i>' + esc(f.label) + "</i></button>";
    }).join("");

    var states = D.states.map(function (s) {
      return '<div class="hk-state"><b>' + esc(s.t) + "<i>" + esc(s.en) + "</i></b>" +
        "<p>" + esc(s.d) + "</p><em>" + esc(s.chk) + "</em></div>";
    }).join("");

    var steps = D.steps.map(function (s) {
      return '<div class="hk-step"><kbd>' + esc(s.k) + "</kbd><p>" + esc(s.d) + "</p></div>";
    }).join("");

    var GH = groupsHtml();

    var box = document.createElement("div");
    box.className = "hk-block";
    box.id = "hkBlock";
    box.hidden = true;
    box.innerHTML =
      '<div class="hk-block-head">' +
        '<p class="hk-kicker">' + esc(D.kicker) + "</p>" +
        '<h3 class="hk-h3" id="hkBlockTitle">' + esc(D.title) + "</h3>" +
        '<p class="hk-block-lead">' + esc(D.lead) + "</p>" +
      "</div>" +
      '<div class="hk-strip">' + strip + '</div><p class="hk-strip-note">' + esc(D.hint) + "</p>" +
      '<div class="hk-bg"><div class="hk-col">' + GH[0] + GH[1] + '</div><div class="hk-col">' + GH[2] + GH[3] + "</div></div>" +
      '<div class="hk-states">' +
        '<div class="hk-sub"><b>三种状态</b><em>COUPLER POSITIONS</em></div>' +
        '<div class="hk-stategrid">' + states + "</div>" +
      "</div>" +
      '<div class="hk-steps">' + steps + "</div>" +
      '<p class="hk-credit">' + esc(D.credit) + "</p>";

    wrap.appendChild(box);

    box.querySelector(".hk-strip").addEventListener("click", function (ev) {
      var b = ev.target.closest(".hk-thumb");
      if (b) zoom(parseInt(b.getAttribute("data-f"), 10));
    });

    box.addEventListener("click", function (ev) {
      var li = ev.target.closest(".hk-item.is-link");
      if (!li) return;
      var n = parseInt(li.getAttribute("data-n"), 10);
      if (SPOT[n]) zoom(SPOT[n].f, n);
    });

    var frame = document.getElementById("pzFrame");
    var sync = function () {
      box.hidden = !!frame && frame.getAttribute("data-zone") !== "coupler";
    };
    sync();
    if (frame && window.MutationObserver) {
      new MutationObserver(sync).observe(frame, { attributes: true, attributeFilter: ["data-zone"] });
    }
    var tabs = parts.querySelector(".pz-tabs");
    if (tabs) tabs.addEventListener("click", function () { setTimeout(sync, 30); });
  }

  function zoom(i, focusN) {
    var f = D.figs[i];
    if (!f) return;
    var W = f.w || 800, H = f.h || 600, r = W / H;
    var maxW = Math.max(280, window.innerWidth * 0.9), maxH = Math.max(260, window.innerHeight * 0.82);
    var w = r * maxH, h = maxH;
    if (w > maxW) { w = maxW; h = Math.round(maxW / r); }
    var spots = (f.spots || []).map(function (s) {
      return '<button type="button" class="hk-zspot' + (s.n === focusN ? " is-on" : "") + '" data-n="' + s.n +
        '" style="left:' + s.x + "%;top:" + s.y + '%" aria-label="第 ' + s.n + ' 件">' + s.n + "</button>";
    }).join("");

    var layer = document.createElement("div");
    layer.className = "hk-zoom";
    layer.setAttribute("data-fig", String(i));
    layer.innerHTML =
      '<figure class="hk-zoombox' + (spots ? " has-spots" : "") + '" style="width:' + w + "px;height:" + h + 'px">' +
        '<img src="' + esc(f.src) + '" alt="' + esc(f.label) + '">' + spots +
      "</figure>" +
      '<span>' + esc(f.label) + " · " + esc(f.cap) + "</span>";

    var close = function () {
      layer.remove();
      document.removeEventListener("keydown", onKey);
    };
    var jump = function (n) {
      close();
      var box = document.getElementById("hkBlock");
      if (!box) return;
      var li = box.querySelector('.hk-item[data-n="' + n + '"]');
      if (!li) return;
      li.scrollIntoView({ block: "center", behavior: "smooth" });
      box.querySelectorAll(".hk-item.is-on").forEach(function (x) { x.classList.remove("is-on"); });
      li.classList.add("is-on");
      setTimeout(function () { li.classList.remove("is-on"); }, 2800);
    };
    var onKey = function (ev) {
      if (ev.key === "Escape") close();
    };

    layer.addEventListener("click", function (ev) {
      var sp = ev.target.closest(".hk-zspot");
      if (sp) { ev.stopPropagation(); jump(parseInt(sp.getAttribute("data-n"), 10)); return; }
      close();
    });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(layer);
  }

  var tries = 0;
  var timer = setInterval(function () {
    tries += 1;
    if (document.getElementById("parts")) { clearInterval(timer); setTimeout(build, 60); }
    else if (tries > 70) clearInterval(timer);
  }, 120);
})();
/* 机车谱系长廊：按住拖动 / 左右箭头 / 键盘 ← → / 点图片，换一台车 */
(function () {
  var D = window.LINEUP || [];
  if (!D.length) return;
  var tries = 0;

  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function mount() {
    var anchor = document.getElementById("steam") || document.getElementById("history");
    var host = anchor || document.getElementById("parts") || document.getElementById("intro");
    if (!host) { if ((tries += 1) < 40) setTimeout(mount, 120); return; }
    if (document.getElementById("lineup")) return;

    var sec = document.createElement("section");
    sec.className = "lineup s-dark a-copper";
    sec.id = "lineup";
    sec.setAttribute("data-tone", "dark");
    sec.setAttribute("data-act", "history");
    sec.setAttribute("aria-labelledby", "luTitle");

    var cardsHtml = D.map(function (d, i) {
      return '<button type="button" class="lu-card' + (i === 0 ? " is-on" : "") + '" data-i="' + i + '"' +
        ' aria-label="第 ' + (i + 1) + ' 台，' + esc(d.y) + " 年 " + esc(d.n) + '，' + esc(d.en) + '">' +
        '<span class="lu-shot"><img src="' + esc(d.img) + '" alt="' + esc(d.y) + " 年 " + esc(d.n) + " " + esc(d.en) + ' 机车" decoding="async" fetchpriority="low"' + (i === 0 ? ' loading="eager"' : ' loading="lazy"') + "></span>" +
        '<span class="lu-cap"><span class="lu-y">' + esc(d.y) + '</span><span class="lu-n">' + esc(d.n) + '</span><span class="lu-en">' + esc(d.en) + "</span></span>" +
        '<span class="lu-spec">' + esc(d.spec) + "</span>" +
      "</button>";
    }).join("");

    sec.innerHTML =
      '<div class="wrap">' +
        '<p class="lu-kicker">机车谱系　/　1952 — 2024　·　' + D.length + ' 台中国机车</p>' +
        '<div class="lu-head-row">' +
          '<h2 class="lu-title" id="luTitle">一台一台推过去，<span class="thin">从蒸汽到复兴</span></h2>' +
          '<p class="lu-sub">按住卡片往左右拖，年份和车型就跟着换到中间那台。<b>点图片、按 ← → 也行。</b></p>' +
        "</div>" +
      "</div>" +
      '<div class="lu-rail-wrap">' +
        '<div class="lu-stage" id="luStage" tabindex="0" role="group" aria-label="机车谱系长廊，可左右拖动">' +
          '<div class="lu-track" id="luTrack">' + cardsHtml + "</div>" +
        "</div>" +
      "</div>" +
      '<div class="wrap">' +
        '<div class="lu-bar">' +
          '<p class="lu-note" id="luNote"></p>' +
          '<div class="lu-side">' +
            '<button type="button" class="lu-btn is-prev" data-lu="-1" aria-label="上一台机车">←</button>' +
            '<span class="lu-count" id="luCount"></span>' +
            '<button type="button" class="lu-btn is-next" data-lu="1" aria-label="下一台机车">→</button>' +
          "</div>" +
        "</div>" +
        '<div class="lu-dots" id="luDots" aria-hidden="true"></div>' +
      "</div>";

    host.parentNode.insertBefore(sec, host);

    var stage = sec.querySelector("#luStage");
    var track = sec.querySelector("#luTrack");
    var cards = [].slice.call(track.querySelectorAll(".lu-card"));
    var dotsBox = sec.querySelector("#luDots");
    var noteEl = sec.querySelector("#luNote");
    var countEl = sec.querySelector("#luCount");
    var prevBtn = sec.querySelector(".lu-btn.is-prev");
    var nextBtn = sec.querySelector(".lu-btn.is-next");

    dotsBox.innerHTML = D.map(function () { return "<i></i>"; }).join("");
    var dots = [].slice.call(dotsBox.children);

    var idx = 0, x = 0, drag = false, moved = false, startX = 0, baseX = 0, w = 0, step = 0, total = 0, locked = false;

    function measure() {
      w = cards[0].getBoundingClientRect().width;
      var cs = getComputedStyle(track);
      var gap = parseFloat(cs.columnGap || cs.gap) || 0;
      step = w + gap;
      total = D.length * step - gap;
    }
    function pad() { return stage.clientWidth > 900 ? 44 : 18; }
    function minX() { return pad(); }
    function maxX() { var m = stage.clientWidth - pad() - total; return Math.min(m, minX()); }
    function centerX(i) { return (stage.clientWidth - w) / 2 - i * step; }
    function xFor(i) {
      var c = centerX(i);
      return Math.max(maxX(), Math.min(minX(), c));
    }
    function idxFrom(v) { return Math.round(((stage.clientWidth - w) / 2 - v) / step); }
    function setX(v, anim) {
      track.style.transition = anim ? "transform .62s cubic-bezier(.2,.66,.3,1)" : "none";
      track.style.transform = "translate3d(" + v.toFixed(1) + "px,0,0)";
    }
    function paint() {
      cards.forEach(function (c, i) { c.classList.toggle("is-on", i === idx); });
      dots.forEach(function (dt, i) { dt.classList.toggle("is-on", i === idx); });
      var d = D[idx];
      noteEl.innerHTML = "<b>" + esc(d.y) + "　" + esc(d.n) + " " + esc(d.en) + "</b>　" + esc(d.note);
      countEl.textContent = pad2(idx + 1) + " / " + pad2(D.length);
      prevBtn.disabled = idx === 0;
      nextBtn.disabled = idx === D.length - 1;
    }
    var cache = {};
    function preload(i) {
      var lo = Math.max(0, i - 2), hi = Math.min(D.length - 1, i + 2);
      for (var k = lo; k <= hi; k++) {
        if (cache[k]) continue;
        var im = new Image(); im.src = D[k].img; cache[k] = im;
      }
    }
    function go(i, anim) {
      idx = Math.max(0, Math.min(D.length - 1, i));
      x = xFor(idx);
      setX(x, anim !== false);
      paint();
      preload(idx);
    }

    stage.addEventListener("pointerdown", function (e) {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      drag = true; moved = false; startX = e.clientX; baseX = x;
      stage.classList.add("is-drag");
      track.style.transition = "none";
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    });

    stage.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - startX;
      if (Math.abs(dx) > 5) moved = true;
      var v = baseX + dx;
      if (v > minX()) v = minX() + (v - minX()) * 0.3;
      if (v < maxX()) v = maxX() + (v - maxX()) * 0.3;
      x = v;
      setX(v, false);
    });

    function endDrag(e) {
      if (!drag) return;
      drag = false;
      stage.classList.remove("is-drag");
      if (!moved) {
        var c = e.target && e.target.closest ? e.target.closest(".lu-card") : null;
        go(c ? parseInt(c.getAttribute("data-i"), 10) : idx);
        return;
      }
      go(idxFrom(x));
    }
    stage.addEventListener("pointerup", endDrag);
    stage.addEventListener("pointercancel", endDrag);

    stage.addEventListener("wheel", function (e) {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      if (locked) return;
      locked = true;
      setTimeout(function () { locked = false; }, 340);
      go(idx + (e.deltaX > 0 ? 1 : -1));
    }, { passive: false });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(idx + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(idx - 1); }
    });

    sec.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("[data-lu]") : null;
      if (a) go(idx + parseInt(a.getAttribute("data-lu"), 10));
    });
    dotsBox.addEventListener("click", function (e) {
      var i = dots.indexOf(e.target);
      if (i > -1) go(i);
    });

    var rt = null;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () { measure(); go(idx, false); }, 150);
    });
    window.addEventListener("load", function () { measure(); go(idx, false); });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          document.body.classList.toggle("lu-in-view", en.isIntersecting && en.intersectionRatio > 0.25);
        });
      }, { threshold: [0, 0.25, 0.6] }).observe(sec);
    }

    measure();
    go(0, false);
    preload(0);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
