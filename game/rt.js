/* ==========================================================================
   《列车运行图小挑战》· 铁道概论
   —— 独立游戏模块（站点入口带 #gameband 的第二张卡）
   数据：RT_DATA（JSON 常量：车站 / 区间时分 / 阈值 / 关卡 / 列车 / 规则）
   ========================================================================== */
(function () {
  "use strict";

  /* ============================================================
     一、JSON 常量配置（扩题只改这里）
     ============================================================ */
  var RT_DATA = {
    meta: {
      name: "列车运行图小挑战",
      subject: "铁道概论",
      brief: "调整发车间隔，避开追踪、交会与到发线冲突",
      notice: "教学模拟，仅用于学习运行图与调度概念"
    },
    /* 纵轴：三个车站（单线区段） */
    stations: [
      { id: "A", name: "甲站" },
      { id: "B", name: "乙站" },
      { id: "C", name: "丙站" }
    ],
    /* 通用运行参数（阈值） */
    gen: {
      run: 6,          // 每个区间运行时分（分钟）
      dwell: 2,        // 乙站停站时分（分钟）
      headway: 6,      // 最小追踪间隔（分钟）
      dwellCap: 1,     // 乙站到发线数（被 level.platformsB 覆盖）
      penalty: 25      // 每处冲突扣分
    },
    /* 关卡（3 关，难度递进） */
    levels: [
      {
        no: "01",
        name: "同向追踪",
        brief: "两列同方向列车，把追踪间隔拉开",
        rule: "区间运行 6 分钟、乙站停站 2 分钟；同一条区间不能同时走两列车。拖动「客运 5102」的发车时刻，让它和固定的「货运 3101」保持至少 6 分钟追踪间隔。",
        okText: "两列车先后出清区间、乙站错峰停站——追踪间隔与通过能力的作业做对了。",
        platformsB: 1,
        trains: [
          { id: "T1", name: "货运 3101", short: "3101", dir: "down", dep: 4, lock: true },
          { id: "T2", name: "客运 5102", short: "5102", dir: "down", dep: 6, min: 0, max: 24, step: 1 }
        ],
        knowledge: {
          title: "追踪间隔 · 通过能力",
          text: "同方向连续两列车进入同一区间的最小时间间隔叫追踪间隔，它由闭塞分区长度、制动距离和信号显示决定。追踪间隔越小，区间通过能力越大；小于安全值，就是追尾风险。"
        }
      },
      {
        no: "02",
        name: "对向交会",
        brief: "单线区段加入一列上行列车，别在区间里撞上",
        rule: "单线区段，同一区间不能对向同时行车。固定的「货运 3101」在 04 分从甲站下行；调整「上行 5006」从丙站的发车时刻，让两列车在「乙站」交会——一列停站、一列通过。",
        okText: "两列车在乙站交会：一列停站待避、一列通过，随后各自进入下一个区间——交会冲突避开了。",
        platformsB: 1,
        trains: [
          { id: "T1", name: "货运 3101", short: "3101", dir: "down", dep: 4, lock: true },
          { id: "T2", name: "上行 5006", short: "5006", dir: "up", dep: 8, min: 0, max: 16, step: 1 }
        ],
        knowledge: {
          title: "交会 · 单线区段",
          text: "单线区段两列车相对运行、共用同一条区间。必须把交会点安排在车站：一列车进站停等（待避），另一列通过；交会之后，各自才能进入下一个区间。"
        }
      },
      {
        no: "03",
        name: "多车综合调度",
        brief: "四列车 + 1 条到发线，区间与车站一起排",
        rule: "两趟下行、两趟上行，乙站只有 1 条到发线。三趟可调车次的发车时刻都要排好：区间不能重叠，乙站的停站时段也不能撞在一起。",
        okText: "四列车在图上一字排开：区间不重叠、乙站到发线错峰使用——这就是运行图的综合排图。",
        platformsB: 1,
        trains: [
          { id: "T1", name: "货运 3101", short: "3101", dir: "down", dep: 2, lock: true },
          { id: "T2", name: "客运 5102", short: "5102", dir: "down", dep: 6, min: 0, max: 26, step: 1 },
          { id: "T3", name: "上行 5006", short: "5006", dir: "up", dep: 4, min: 0, max: 26, step: 1 },
          { id: "T4", name: "上行 3312", short: "3312", dir: "up", dep: 10, min: 0, max: 26, step: 1 }
        ],
        knowledge: {
          title: "到发线占用 · 调度思维",
          text: "列车停站、待避都要占用车站的到发线。到发线不够用，运行线就会「撞」在车站里。调度要把区间占用和车站占用放在同一张图上看——这正是列车运行图的用处。"
        }
      }
    ]
  };

  var BEST_KEY = "jiche_rt_best_v1";

  /* ============================================================
     二、小工具
     ============================================================ */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { return n < 10 ? "0" + n : String(n); }
  function fmtN(n) { return (Math.round(n * 10) / 10).toString(); }
  function readBest() {
    try { var o = JSON.parse(localStorage.getItem(BEST_KEY) || "null"); if (o && typeof o.total === "number") return o; } catch (e) {}
    return null;
  }
  function writeBest(o) { try { localStorage.setItem(BEST_KEY, JSON.stringify(o)); } catch (e) {} }
  function dirLabel(d) { return d === "down" ? "下行 ↓" : "上行 ↑"; }
  function segName(seg) { return seg === "ab" ? "甲—乙 区间" : "乙—丙 区间"; }

  /* ============================================================
     三、运行图模型：由发车时刻推出占用窗口 + 冲突检测
     ============================================================ */
  function runOf(t, dep) {
    var G = RT_DATA.gen, r = G.run, dw = G.dwell, a = r + dw;
    if (t.dir === "down") {
      return { ab: [dep, dep + r], dwell: [dep + r, dep + r + dw], bc: [dep + a, dep + a + r], arr: dep + a + r };
    }
    return { bc: [dep, dep + r], dwell: [dep + r, dep + r + dw], ab: [dep + a, dep + a + r], arr: dep + a + r };
  }

  function overlapOf(a, b) {
    var s = Math.max(a[0], b[0]), e = Math.min(a[1], b[1]);
    return e - s > 1e-9 ? [s, e] : null;
  }

  function analyze(level, deps) {
    var list = level.trains.map(function (t) {
      var dep = +deps[t.id];
      var rt = runOf(t, dep);
      return { ref: t, dep: dep, ab: rt.ab, bc: rt.bc, dwell: rt.dwell, arr: rt.arr };
    });
    var cf = [];
    for (var i = 0; i < list.length; i++) {
      for (var j = i + 1; j < list.length; j++) {
        ["ab", "bc"].forEach(function (seg) {
          var o = overlapOf(list[i][seg], list[j][seg]);
          if (o) {
            cf.push({
              kind: list[i].ref.dir === list[j].ref.dir ? "tracking" : "cross",
              a: i, b: j, seg: seg, from: o[0], to: o[1]
            });
          }
        });
      }
    }
    // 乙站到发线占用（扫描线）
    var cap = level.platformsB || RT_DATA.gen.dwellCap || 1;
    var ev = [];
    list.forEach(function (x, i) { ev.push([x.dwell[0], 1, i]); ev.push([x.dwell[1], -1, i]); });
    ev.sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
    var cur = [], open = null;
    ev.forEach(function (e) {
      if (e[1] === 1) {
        cur.push(e[2]);
        if (cur.length > cap && !open) open = { from: e[0], members: cur.slice() };
      } else {
        var k = cur.indexOf(e[2]); if (k >= 0) cur.splice(k, 1);
        if (open && cur.length <= cap) {
          open.to = e[0]; open.kind = "platform"; open.seg = "B";
          cf.push(open); open = null;
        }
      }
    });
    return { list: list, conflicts: cf, cap: cap };
  }

  function describe(cf, list) {
    var dur = cf.to - cf.from;
    if (cf.kind === "platform") {
      var names = cf.members.map(function (i) { return list[i].ref.name; });
      return {
        tag: "车站到发线占用冲突",
        who: names.join(" / ") + " · 乙站",
        body: "乙站只有 " + (RT_DATA.gen.dwellCap || 1) + " 条到发线，" + names.length + " 列车同时停站，重叠 " + fmtN(dur) + " 分钟。",
        tip: "把其中一列车发车时刻错开 ≥ " + fmtN(dur) + " 分钟，让停站时段错开。"
      };
    }
    var A = list[cf.a].ref, B = list[cf.b].ref;
    if (cf.kind === "tracking") {
      var first = list[cf.a].dep <= list[cf.b].dep ? cf.a : cf.b;
      var late = first === cf.a ? cf.b : cf.a;
      var gap = RT_DATA.gen.run - dur;
      return {
        tag: "追踪间隔不足",
        who: list[first].ref.name + " → " + list[late].ref.name + " · " + segName(cf.seg),
        body: "两车进入「" + segName(cf.seg) + "」的时间只差 " + fmtN(gap) + " 分钟（要求 ≥ " + RT_DATA.gen.headway + " 分钟），区间重叠 " + fmtN(dur) + " 分钟。",
        tip: "把 " + list[late].ref.name + " 的发车时刻至少后移 " + fmtN(RT_DATA.gen.headway - gap) + " 分钟（或让前车提前），拉够追踪间隔。"
      };
    }
    // cross
    var up = A.dir === "up" ? A : B, down = A.dir === "up" ? B : A;
    return {
      tag: "对向交会冲突",
      who: up.name + " ⇄ " + down.name + " · " + segName(cf.seg),
      body: "两车在「" + segName(cf.seg) + "」对向相遇，同时占用区间 " + fmtN(dur) + " 分钟——单线区段不允许。",
      tip: "把 " + up.name + " 提前或推后，让两车在乙站交会：一列停站、一列通过。"
    };
  }

  /* ============================================================
     四、SVG 运行图
     ============================================================ */
  var geom = null;

  function buildSvg(level, deps, CW) {
    var an = analyze(level, deps), list = an.list, cf = an.conflicts;
    var W = CW, H = 336, yA = 42, yB = 158, yC = 274;
    var small = W < 520;
    var L = small ? 34 : 46, R = 12;
    var maxArr = 0; list.forEach(function (x) { if (x.arr > maxArr) maxArr = x.arr; });
    var t1 = Math.max(24, Math.ceil((maxArr + 3) / 2) * 2);
    var X = function (t) { return L + (t / t1) * (W - L - R); };
    geom = { X: X, t1: t1, W: W, yA: yA, yB: yB, yC: yC };

    var out = [];
    out.push('<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="列车运行图：横轴时间、纵轴车站">');

    /* 时间网格 + 刻度 */
    for (var t = 0; t <= t1; t += 2) {
      var gx = X(t).toFixed(1);
      out.push('<line x1="' + gx + '" y1="' + (yA - 16) + '" x2="' + gx + '" y2="' + (yC + 10) + '" stroke="rgba(255,255,255,' + (t % 4 === 0 ? ".075" : ".035") + ')" stroke-width="1"/>');
      if (t % 4 === 0) out.push('<text x="' + gx + '" y="' + (yC + 28) + '" text-anchor="middle" font-size="' + (small ? 9.5 : 10.5) + '" font-family="var(--font-mono),monospace" fill="#6F7780">' + t + "</text>");
    }

    /* 车站横线 */
    [["A", yA], ["B", yB], ["C", yC]].forEach(function (p) {
      out.push('<line x1="' + (L - 6) + '" y1="' + p[1] + '" x2="' + (W - 4) + '" y2="' + p[1] + '" stroke="rgba(255,255,255,.3)" stroke-width="1.2"/>');
      out.push('<text x="4" y="' + (p[1] + 4) + '" font-size="' + (small ? 10.5 : 12) + '" font-weight="700" fill="#B9C0C8">' + RT_DATA.stations.filter(function (s) { return s.id === p[0]; })[0].name + "</text>");
    });
    if (level.platformsB === 1) {
      out.push('<text x="4" y="' + (yB + 19) + '" font-size="' + (small ? 8.5 : 9.5) + '" fill="#6F7780" font-family="var(--font-mono),monospace">1 条到发线</text>');
    }

    /* 冲突带 */
    cf.forEach(function (c) {
      var x1 = X(c.from), x2 = X(c.to), w = Math.max(2.5, x2 - x1);
      if (c.seg === "B") {
        out.push('<rect x="' + x1 + '" y="' + (yB - 10) + '" width="' + w + '" height="20" fill="rgba(255,92,72,.35)" stroke="rgba(255,92,72,.85)" stroke-width="1"/>');
      } else {
        var top = c.seg === "ab" ? yA : yB, bot = c.seg === "ab" ? yB : yC;
        out.push('<rect x="' + x1 + '" y="' + top + '" width="' + w + '" height="' + (bot - top) + '" fill="rgba(255,92,72,.11)" stroke="rgba(255,92,72,.6)" stroke-width="1" stroke-dasharray="4 3"/>');
      }
    });

    /* 列车运行线 */
    var G = RT_DATA.gen;
    list.forEach(function (x) {
      var isDown = x.ref.dir === "down";
      var col = isDown ? "#D9A441" : "#6FA8C9";
      var pts = isDown
        ? [[x.dep, yA], [x.dep + G.run, yB], [x.dep + G.run + G.dwell, yB], [x.dep + 2 * G.run + G.dwell, yC]]
        : [[x.dep, yC], [x.dep + G.run, yB], [x.dep + G.run + G.dwell, yB], [x.dep + 2 * G.run + G.dwell, yA]];
      var ps = pts.map(function (p) { return X(p[0]).toFixed(1) + "," + p[1]; }).join(" ");
      out.push('<polyline points="' + ps + '" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>');
      // 停站段加粗
      out.push('<line x1="' + X(x.dep + G.run).toFixed(1) + '" y1="' + yB + '" x2="' + X(x.dep + G.run + G.dwell).toFixed(1) + '" y2="' + yB + '" stroke="' + col + '" stroke-width="6" stroke-linecap="round"/>');
      // 起终点圆点
      out.push('<circle cx="' + X(x.dep).toFixed(1) + '" cy="' + (isDown ? yA : yC) + '" r="3.2" fill="' + col + '"/>');
      out.push('<circle cx="' + X(x.arr).toFixed(1) + '" cy="' + (isDown ? yC : yA) + '" r="3.2" fill="' + col + '"/>');
      // 车次标签
      var tx = X(x.dep) + 6, anchor = "start";
      if (tx > W - 44) { tx = X(x.dep) - 6; anchor = "end"; }
      var ty = isDown ? yA - 8 : yC + 16;
      if (!small) out.push('<text x="' + tx.toFixed(1) + '" y="' + ty + '" text-anchor="' + anchor + '" font-size="11" font-weight="700" fill="' + col + '" font-family="var(--font-mono),monospace">' + (isDown ? "↓" : "↑") + x.ref.short + "</text>");
    });

    /* 运行扫描游标 */
    out.push('<line class="rt-cursor" x1="' + X(0).toFixed(1) + '" y1="' + (yA - 20) + '" x2="' + X(0).toFixed(1) + '" y2="' + (yC + 12) + '" stroke="#F3D79A" stroke-width="1.4" opacity="0"/>');
    out.push("</svg>");
    return out.join("");
  }

  /* ============================================================
     五、状态与外壳
     ============================================================ */
  var rt = null, rtBody = null, RT = null;

  function newGame() {
    return { li: 0, deps: {}, phase: "edit", result: null, scores: [null, null, null], best: readBest(), dirty: false };
  }
  function level() { return RT_DATA.levels[RT.li]; }

  function buildShell() {
    rt = document.createElement("div");
    rt.className = "rt"; rt.id = "rt"; rt.hidden = true;
    rt.setAttribute("role", "dialog"); rt.setAttribute("aria-modal", "true");
    rt.setAttribute("aria-label", "列车运行图小挑战");
    rt.innerHTML =
      '<div class="rt-top">' +
        '<div class="rt-brand"><b>列车运行图小挑战</b><i>铁道概论 · TRAIN GRAPH</i></div>' +
        '<ol class="rt-dots" id="rtDots" aria-label="关卡"></ol>' +
        '<div class="rt-topright">' +
          '<span class="rt-best" id="rtBest">最佳 —</span>' +
          '<button type="button" class="rt-x" id="rtClose" aria-label="返回">✕</button>' +
        "</div>" +
      "</div>" +
      '<div class="rt-body" id="rtBody" tabindex="-1"></div>';
    document.body.appendChild(rt);
    rtBody = $("#rtBody", rt);
    $("#rtClose", rt).addEventListener("click", close);
  }

  /* ============================================================
     六、关卡渲染
     ============================================================ */
  function trainRow(t) {
    var v = RT.deps[t.id];
    var name = '<div class="rt-tname"><b>' + esc(t.name) + '</b><span>' + dirLabel(t.dir) + (t.lock ? " · 图定" : " · 可调") + "</span></div>";
    if (t.lock) {
      return '<div class="rt-trow is-lock">' + name + '<div class="rt-lockv">' + pad2(v) + " 分</div><em>固定</em></div>";
    }
    return '<div class="rt-trow">' + name +
      '<div class="rt-ctrl">' +
        '<button type="button" class="rt-step" data-act="minus" data-tid="' + t.id + '" aria-label="' + esc(t.name) + ' 提前 1 分钟">−</button>' +
        '<input type="range" min="' + t.min + '" max="' + t.max + '" step="' + (t.step || 1) + '" value="' + v + '" data-tid="' + t.id + '" aria-label="' + esc(t.name) + ' 发车时刻（分钟）">' +
        '<button type="button" class="rt-step" data-act="plus" data-tid="' + t.id + '" aria-label="' + esc(t.name) + ' 推后 1 分钟">+</button>' +
      "</div>" +
      '<div class="rt-tval" data-val="' + t.id + '"><b>' + pad2(v) + "</b> 分</div>" +
      "</div>";
  }

  function renderStage() {
    var L = level();
    var dots = RT_DATA.levels.map(function (lv, i) {
      var s = RT.scores[i];
      return '<li><button type="button" class="' + (i === RT.li ? "is-on " : "") + (s === 100 ? "is-full" : "") + '" data-lv="' + i + '">' + lv.no + (s != null ? " · " + s : "") + "</button></li>";
    }).join("");

    rtBody.innerHTML =
      '<div class="rt-wrap">' +
        '<div class="rt-head">' +
          '<div class="rt-headmain">' +
            '<p class="rt-kicker">第 ' + L.no + " 关 · LEVEL " + L.no + " · " + esc(RT_DATA.meta.subject) + "</p>" +
            '<h2 class="rt-title">' + esc(L.name) + "</h2>" +
            '<p class="rt-rule">' + esc(L.rule) + "</p>" +
          "</div>" +
          '<div class="rt-headside">' +
            '<span>本关得分</span><b id="rtLevelScore"' + (RT.scores[RT.li] == null ? ' class="is-empty"' : "") + ">" + (RT.scores[RT.li] != null ? RT.scores[RT.li] : "—") + "</b>" +
          "</div>" +
        "</div>" +
        '<div class="rt-main">' +
          '<div class="rt-chartbox">' +
            '<div class="rt-charthead"><span>列车运行图</span><i>横轴 时间（分） · 纵轴 车站</i></div>' +
            '<div class="rt-chart" id="rtChart"></div>' +
            '<div class="rt-legend">' +
              '<span><i class="rt-dot is-down"></i>下行（甲→丙）</span>' +
              '<span><i class="rt-dot is-up"></i>上行（丙→甲）</span>' +
              '<span><i class="rt-dot is-cf"></i>冲突时段</span>' +
              "<span class=\"rt-legend-note\">" + esc(RT_DATA.meta.notice) + "</span>" +
            "</div>" +
          "</div>" +
          '<div class="rt-side">' +
            '<div class="rt-panelhead"><span>发车时刻</span><i>拖滑块 / 点 − + 调 1 分钟</i></div>' +
            '<div class="rt-trains" id="rtTrains">' + L.trains.map(trainRow).join("") + "</div>" +
            '<div class="rt-live" id="rtLive"></div>' +
            '<div class="rt-btns">' +
              '<button type="button" class="rt-btn rt-btn-main" id="rtRun">开始运行 →</button>' +
              '<button type="button" class="rt-btn rt-btn-ghost" id="rtReset">重玩本关</button>' +
            "</div>" +
            '<button type="button" class="rt-backlink" id="rtBack">← 返回</button>' +
          "</div>" +
        "</div>" +
        '<div id="rtResult"></div>' +
      "</div>";

    /* 顶栏关卡点 */
    var dl = $("#rtDots", rt);
    if (dl) {
      dl.innerHTML = dots;
      Array.prototype.forEach.call(dl.querySelectorAll("button"), function (b) {
        b.addEventListener("click", function () { enterLevel(parseInt(b.getAttribute("data-lv"), 10)); });
      });
    }

    /* 绑定：滑块 */
    Array.prototype.forEach.call(rtBody.querySelectorAll('input[type=range]'), function (inp) {
      inp.addEventListener("input", function () { setDep(inp.getAttribute("data-tid"), +inp.value); });
    });
    /* 绑定：− + 步进 */
    Array.prototype.forEach.call(rtBody.querySelectorAll(".rt-step"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-tid");
        var t = findTrain(id);
        var v = RT.deps[id] + (b.getAttribute("data-act") === "plus" ? 1 : -1);
        v = Math.max(t.min, Math.min(t.max, v));
        setDep(id, v);
      });
    });
    $("#rtRun").addEventListener("click", startRun);
    $("#rtReset").addEventListener("click", function () { enterLevel(RT.li); });
    $("#rtBack").addEventListener("click", close);

    updateChart();
    updateLive();
    updateTopBar();
  }

  function findTrain(id) {
    var arr = level().trains;
    for (var i = 0; i < arr.length; i++) if (arr[i].id === id) return arr[i];
    return null;
  }
  function findTrainIndex(id) { return level().trains.indexOf(findTrain(id)); }

  /* 发车时刻变化（唯一写入口） */
  function setDep(id, v) {
    if (RT.phase === "run") return;
    RT.deps[id] = v;
    var lbl = rtBody.querySelector('[data-val="' + id + '"] b');
    if (lbl) lbl.textContent = pad2(v);
    var inp = rtBody.querySelector('input[data-tid="' + id + '"]');
    if (inp && +inp.value !== v) inp.value = v;
    if (RT.phase === "result") {
      RT.phase = "edit"; RT.result = null;
      var r = $("#rtResult"); if (r) r.innerHTML = "";
      var b = $("#rtRun"); if (b) { b.disabled = false; b.textContent = "开始运行 →"; }
    }
    updateChart();
    updateLive();
  }

  function updateChart() {
    var c = $("#rtChart");
    if (!c) return;
    var cw = Math.max(300, Math.round(c.clientWidth || 700));
    c.innerHTML = buildSvg(level(), RT.deps, cw);
  }

  function updateLive() {
    var el = $("#rtLive");
    if (!el) return;
    var an = analyze(level(), RT.deps);
    var n = an.conflicts.length;
    if (n === 0) {
      el.className = "rt-live is-ok";
      el.innerHTML = "<b>● 当前图：无冲突</b><span>可以点「开始运行」结算了</span>";
    } else {
      el.className = "rt-live is-bad";
      el.innerHTML = "<b>● 当前图：检测到 " + n + " 处冲突</b><span>点「开始运行」查看原因与建议</span>";
    }
  }

  function updateTopBar() {
    var b = $("#rtBest");
    if (b) b.textContent = RT.best && RT.best.total != null ? "最佳 " + RT.best.total + " / 300" : "最佳 —";
    var ls = $("#rtLevelScore");
    if (ls) {
      ls.textContent = RT.scores[RT.li] != null ? RT.scores[RT.li] : "—";
      ls.classList.toggle("is-empty", RT.scores[RT.li] == null);
    }
    var dl = $("#rtDots");
    if (dl) Array.prototype.forEach.call(dl.querySelectorAll("button"), function (btn, i) {
      var s = RT.scores[i];
      btn.className = (i === RT.li ? "is-on " : "") + (s === 100 ? "is-full" : "");
      btn.textContent = RT_DATA.levels[i].no + (s != null ? " · " + s : "");
    });
  }

  /* ============================================================
     七、运行 / 结算
     ============================================================ */
  function setInputsDisabled(d) {
    Array.prototype.forEach.call(rtBody.querySelectorAll("input[type=range], .rt-step"), function (x) { x.disabled = d; });
  }

  function startRun() {
    if (RT.phase === "run") return;
    RT.phase = "run";
    setInputsDisabled(true);
    var btn = $("#rtRun");
    if (btn) { btn.disabled = true; btn.textContent = "运行中…"; }
    var cur = rt.querySelector("#rtSvg .rt-cursor");
    var g = geom;
    var dur = 2400, t0 = (window.performance && performance.now) ? performance.now() : Date.now();
    function tick(now) {
      var k = Math.min(1, (now - t0) / dur);
      var t = k * g.t1;
      if (cur) { cur.setAttribute("x1", g.X(t)); cur.setAttribute("x2", g.X(t)); cur.setAttribute("opacity", "0.95"); }
      if (k < 1) requestAnimationFrame(tick); else finishRun();
    }
    if (window.requestAnimationFrame) requestAnimationFrame(tick); else setTimeout(function () { finishRun(); }, 400);
  }

  function finishRun() {
    var L = level();
    var an = analyze(L, RT.deps);
    var n = an.conflicts.length;
    var score = n === 0 ? 100 : Math.max(0, 100 - RT_DATA.gen.penalty * n);

    RT.phase = "result";
    RT.result = { score: score, an: an };

    var prev = RT.scores[RT.li];
    RT.scores[RT.li] = prev == null ? score : Math.max(prev, score);

    // 最佳总分（三关都跑过才计）
    var total = 0, all = true;
    RT.scores.forEach(function (s) { if (s == null) all = false; else total += s; });
    if (all) {
      var b = RT.best || { total: 0 };
      if (total > (b.total || 0)) { RT.best = { total: total, at: Date.now() }; writeBest(RT.best); RT.newRec = true; }
    }

    setInputsDisabled(false);
    var btn = $("#rtRun");
    if (btn) { btn.disabled = false; btn.textContent = "再次运行 →"; }

    renderResult(an, score, total, all);
    updateTopBar();
  }

  function renderResult(an, score, total, all) {
    var L = level();
    var n = an.conflicts.length;
    var host = $("#rtResult");
    if (!host) return;
    var h = "";

    if (n === 0) {
      h += '<div class="rt-res is-ok">' +
        '<div class="rt-res-head"><b>✓ 无冲突运行</b><span>+' + score + "</span></div>" +
        '<p class="rt-res-sub">' + esc(L.okText) + "</p>" +
        "</div>";
    } else {
      h += '<div class="rt-res is-bad">' +
        '<div class="rt-res-head"><b>✗ 检测到 ' + n + " 处冲突</b><span>+" + score + "</span></div>" +
        '<ol class="rt-cflist">' +
        an.conflicts.map(function (c) {
          var d = describe(c, an.list);
          return "<li><em>" + esc(d.tag) + "</em><h5>" + esc(d.who) + "</h5><p>" + esc(d.body) + '</p><p class="rt-tip">建议：' + esc(d.tip) + "</p></li>";
        }).join("") +
        "</ol></div>";
    }

    h += '<div class="rt-kn"><span>知识卡片</span><h4>' + esc(L.knowledge.title) + "</h4><p>" + esc(L.knowledge.text) + "</p></div>";

    var last = RT.li === RT_DATA.levels.length - 1;
    h += '<div class="rt-resbtns">';
    if (last) {
      h += '<button type="button" class="rt-btn rt-btn-main" id="rtSum">查看总结' + (all ? " · " + total + " 分" : "") + " →</button>";
    } else {
      h += '<button type="button" class="rt-btn rt-btn-main" id="rtNext">进入下一关 →</button>';
    }
    h += '<button type="button" class="rt-btn rt-btn-ghost" id="rtAgain">重玩本关</button>';
    h += "</div>";

    host.innerHTML = h;
    var nx = $("#rtNext", host);
    if (nx) nx.addEventListener("click", function () { enterLevel(RT.li + 1); scrollTopBody(); });
    var sm = $("#rtSum", host);
    if (sm) sm.addEventListener("click", renderSummary);
    var ag = $("#rtAgain", host);
    if (ag) ag.addEventListener("click", function () { enterLevel(RT.li); });

    // 滚到结算区
    setTimeout(function () { try { host.scrollIntoView({ block: "nearest", behavior: "smooth" }); } catch (e) {} }, 60);
  }

  function scrollTopBody() { if (rtBody) rtBody.scrollTop = 0; }

  /* ============================================================
     八、总结
     ============================================================ */
  function renderSummary() {
    var total = 0;
    RT.scores.forEach(function (s) { total += s || 0; });
    var rank = total >= 300 ? "金牌调度" : total >= 250 ? "调度能手" : total >= 180 ? "实习调度" : "跟班学员";
    var sub = total >= 300 ? "三关满分：区间、交会、到发线，全都排得漂亮。"
      : total >= 250 ? "三关跑通了大半，把冲突那关再磨一磨。"
      : total >= 180 ? "思路对了，回头看看知识卡片，再挑战一遍。"
      : "别急，先回第 1 关把「追踪间隔」这关吃透。";
    var bars = RT_DATA.levels.map(function (lv, i) {
      var s = RT.scores[i] || 0;
      return '<div class="rt-sumbar"><em>' + lv.no + " " + esc(lv.name) + '</em><i><s style="width:' + s + '%"></s></i><b>' + s + " / 100</b></div>";
    }).join("");
    var kns = RT_DATA.levels.map(function (lv) {
      return '<div class="rt-kn"><span>知识卡片</span><h4>' + esc(lv.knowledge.title) + "</h4><p>" + esc(lv.knowledge.text) + "</p></div>";
    }).join("");
    var isNew = RT.newRec;
    rtBody.innerHTML = '<div class="rt-wrap">' +
      '<p class="rt-kicker">总结 · SUMMARY</p>' +
      '<div class="rt-sumhead">' +
        '<div><div class="rt-rank">' + rank + "</div><p class=\"rt-rank-sub\">" + esc(sub) + (isNew ? "　·　刷新了最高分" : "") + "</p></div>" +
        '<div class="rt-sumnums"><div><b>' + total + '</b><span>总分 / 300</span></div><div><b>' + (RT.best && RT.best.total || 0) + '</b><span>历史最高</span></div></div>' +
      "</div>" +
      '<div class="rt-sumbars">' + bars + "</div>" +
      kns +
      '<p class="rt-notice">' + esc(RT_DATA.meta.notice) + "</p>" +
      '<div class="rt-resbtns">' +
        '<button type="button" class="rt-btn rt-btn-main" id="rtRestart">再挑战一次 →</button>' +
        '<button type="button" class="rt-btn rt-btn-ghost" id="rtBack2">返回</button>' +
      "</div>" +
      "</div>";
    rtBody.scrollTop = 0;
    $("#rtRestart").addEventListener("click", function () {
      RT.scores = [null, null, null]; RT.newRec = false;
      enterLevel(0);
    });
    $("#rtBack2").addEventListener("click", close);
  }

  /* ============================================================
     九、进入关卡 / 打开 / 关闭
     ============================================================ */
  function enterLevel(i) {
    i = Math.max(0, Math.min(RT_DATA.levels.length - 1, i));
    RT.li = i;
    var L = level();
    RT.deps = {};
    L.trains.forEach(function (t) { RT.deps[t.id] = t.dep; });
    RT.phase = "edit";
    RT.result = null;
    renderStage();
    scrollTopBody();
  }

  function isOpen() { return !!(rt && !rt.hidden && rt.classList.contains("is-open")); }

  function open() {
    if (!rt) buildShell();
    if (!RT) RT = newGame();
    document.body.classList.add("rt-lock");
    rt.hidden = false;
    // force reflow so the transition runs
    void rt.offsetWidth;
    rt.classList.add("is-open");
    enterLevel(RT.li);
    setTimeout(function () { try { rtBody.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  function close() {
    if (!rt) return;
    rt.classList.remove("is-open");
    document.body.classList.remove("rt-lock");
    setTimeout(function () { rt.hidden = true; }, 280);
  }

  window.RTGame = { open: open, close: close, data: RT_DATA };

  /* ============================================================
     十、键盘（capture：覆盖层打开时独占按键）
     ============================================================ */
  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === "Enter" && RT.phase === "edit" && document.activeElement && document.activeElement.tagName !== "BUTTON") {
      e.preventDefault(); e.stopPropagation(); startRun(); return;
    }
    // 其它按键不要传给下层页面
    e.stopPropagation();
  }, true);

  /* ============================================================
     十一、入口注入（站点入口带 #gameband 的第二张卡）
     ============================================================ */
  function hookBand() {
    var band = document.getElementById("gameband");
    if (!band) { setTimeout(hookBand, 200); return; }
    if (document.getElementById("gbRT")) return;
    var side = band.querySelector(".gb-side");
    if (!side) { setTimeout(hookBand, 200); return; }
    var b = document.createElement("button");
    b.type = "button"; b.id = "gbRT"; b.className = "gb-rt";
    b.setAttribute("aria-label", "打开列车运行图小挑战");
    b.innerHTML = "<em>" + RT_DATA.meta.subject + " · 互动游戏</em>" +
      "<b>" + RT_DATA.meta.name + "</b>" +
      "<span>" + RT_DATA.meta.brief + " <i>→</i></span>";
    b.addEventListener("click", open);
    side.appendChild(b);
  }

  function boot() { hookBand(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 260); });
  else setTimeout(boot, 260);
})();
