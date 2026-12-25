/* ==========================================================================
   《成都局 · 青澜站 行车调度台》 —— 成都局调度模拟（实时接发列车）
   —— 独立游戏模块（站点入口带 #gameband 的第三张卡）
   入口：站点入口带 #gameband 的第三张卡（#gbDP）
   玩法：在成昆线青澜站当一班车站值班员——为列车选股道、开放接车进路、
        在区间空闲时办理发车，避免机外停车与晚点。
   数据：DP_DATA（JSON 常量：车站 / 股道 / 区间 / 阈值 / 关卡 / 列车 / 规则）
   ========================================================================== */
(function () {
  "use strict";

  /* ============================================================
     一、JSON 常量配置（扩关只改这里）
     ============================================================ */
  var DP_DATA = {
    meta: {
      name: "成都局 · 青澜站 行车调度台",
      short: "成都局调度",
      subject: "成都局 · 调度模拟",
      brief: "接发列车、安排股道、办理闭塞，在成昆线青澜站当一班车站值班员",
      notice: "教学模拟，仅用于学习接发列车与调度概念"
    },
    station: {
      name: "青澜站",
      pinyin: "QINGLAN",
      bureau: "中国铁路成都局集团有限公司",
      chengduBureau: "成都局集团公司",
      line: "成昆线",
      grade: "三等中间站"
    },
    /* 两个单线区间：left = 成都/白岩方向，right = 昆明/松坪方向 */
    sections: {
      left: { name: "青澜—白岩", toward: "往成都 ◀", other: "白岩站" },
      right: { name: "青澜—松坪", toward: "往昆明 ▶", other: "松坪站" }
    },
    /* 站场：4 条到发线（坐标用于 SVG 站场图） */
    tracks: [
      /* 站场图左右对称：咽喉 200 / 800，四组道岔全部 45°，股道中点在 x=500，站台居中 */
      { id: "I", name: "Ⅰ道", len: 700, platform: true, main: true, y: 262, tag: "正线 · 站台", path: "M 0 262 L 1000 262", pts: [[0, 262], [1000, 262]], sxL: 306, sxR: 694, lx: 24, ly: 288 },
      { id: "II", name: "Ⅱ道", len: 650, platform: true, main: false, y: 170, tag: "到发线 · 站台", path: "M 200 262 L 292 170 L 708 170 L 800 262", pts: [[200, 262], [292, 170], [708, 170], [800, 262]], sxL: 306, sxR: 694, lx: 24, ly: 161 },
      { id: "3", name: "3道", len: 550, platform: false, main: false, y: 354, tag: "到发线", path: "M 200 262 L 292 354 L 708 354 L 800 262", pts: [[200, 262], [292, 354], [708, 354], [800, 262]], sxL: 306, sxR: 694, lx: 24, ly: 345 },
      { id: "4", name: "4道", len: 450, platform: false, main: false, y: 406, tag: "到发线", path: "M 200 262 L 344 406 L 656 406 L 800 262", pts: [[200, 262], [344, 406], [656, 406], [800, 262]], sxL: 358, sxR: 642, lx: 24, ly: 397 }
    ],
    /* 通用阈值 / 扣分 / 评级 */
    gen: {
      arriveSpan: 4,       // 进站走行时分（从进站咽喉到站台停妥）
      waitLongDwell: 10,   // 图定停站 > 10 分 视为待避：须接入到发线，不进正线
      lateFree: 1,         // 正点宽限（分钟）
      latePenalty: 1.5,    // 晚点每超 1 分钟扣分
      holdPenalty: 8,      // 机外停车一次扣分
      holdMinPenalty: 2,   // 机外停车每分钟扣分
      baseRate: 1.2,       // 1× 流速：每秒推进 1.2 游戏分钟
      ratings: [
        { min: 100, label: "首席值班员", sub: "零晚点、零机外——这一班，教科书级别。" },
        { min: 90, label: "金牌值班员", sub: "整体很稳，几个发车时机还能再抠一抠。" },
        { min: 78, label: "优秀值班员", sub: "接发有序，再把待避和区间的账算细一点。" },
        { min: 60, label: "合格值班员", sub: "班是值下来了，晚点有点多——回看知识卡片再来一班。" },
        { min: 0, label: "见习值班员", sub: "别慌，先把「接车 → 停站 → 发车」三步走顺。" }
      ],
      tips: [
        "接车：先为列车选股道 →「开放接车进路」。进路锁闭、信号开放，列车才进得了站；没办就会在站外停车（机外停车），每次扣 8 分、每分钟再扣 2 分。",
        "股道：客车必须靠站台（Ⅰ、Ⅱ道）；图定停站超过 10 分的待避列车须接入到发线（Ⅱ、3、4道），正线 Ⅰ道保持畅通；车长不得超过股道有效长。",
        "发车：停站作业完毕（到图定发车时刻）后办理发车。发车后的整段区间运行时间内，前方区间必须全程空闲——同方向前车未出清（追踪间隔不足）、对向列车将进入（交会冲突），都会被拦下。",
        "正点：实际发车不晚于图定发车 1 分钟视为正点；每超 1 分钟扣 1.5 分。"
      ]
    },
    /* 三关：难度递进 */
    levels: [
      {
        no: "01",
        name: "一班开场 · 两车交会",
        start: "08:00",
        time: "08:00 — 08:55",
        weather: "晴 · 能见度良好",
        run: 10,
        brief: "08:00 接班。货车 41023 要在青澜站待避一列客车，K9456 从昆明方向开来，随后还有一趟 K9462 跟在后面——先把「接车 → 停站 → 发车」这一套动作走顺。",
        rule: "列车进站前，先给它选好股道、开放接车进路；到点作业完毕再办理发车。发车后整段区间运行时间内，前方区间不能有任何列车——包括对向即将开来的车。",
        trains: [
          { no: "41023", kind: "货车", type: "freight", dir: "down", from: "成都", to: "昆明", arr: "08:05", dep: "08:17", len: 520 },
          { no: "K9456", kind: "客车", type: "pass", dir: "up", from: "昆明", to: "成都", arr: "08:14", dep: "08:18", len: 460 },
          { no: "K9462", kind: "客车", type: "pass", dir: "down", from: "成都", to: "昆明", arr: "08:41", dep: "08:45", len: 460 }
        ],
        knowledge: {
          title: "接发列车 · 三个动作",
          text: "车站值班员接发一趟车就三件事：准备进路（把道岔扳到正确位置并锁闭）、开放信号（绿灯允许列车进出站）、确认整列到达或出清区间。进路没准备好，列车只能站外停车——所以「预告」一到，股道就该先想好。"
        }
      },
      {
        no: "02",
        name: "三车会让 · 越行",
        start: "08:00",
        time: "08:00 — 08:50",
        weather: "多云 · 能见度良好",
        run: 10,
        brief: "公益性慢车 5633 要在青澜站等身后的快车 K9481 越行，上行货车 21701 也几乎同时到站。一趟待避、一趟越行、一趟交会——三条到发线怎么摆？",
        rule: "同方向两列车，快车可以越行慢车；被超过的慢车在站等候叫「待避」，待避列车必须接入到发线，正线留给快车。客车还须靠站台。",
        trains: [
          { no: "5633", kind: "普客", type: "pass", dir: "down", from: "成都", to: "昆明", arr: "08:06", dep: "08:36", len: 260 },
          { no: "K9481", kind: "快速", type: "pass", dir: "down", from: "成都", to: "昆明", arr: "08:16", dep: "08:24", len: 480 },
          { no: "21701", kind: "货车", type: "freight", dir: "up", from: "昆明", to: "成都", arr: "08:22", dep: "08:30", len: 550 }
        ],
        knowledge: {
          title: "越行 · 待避 · 股道运用",
          text: "同方向的速度差，靠「越行」来消化：快车不停站通过，慢车在车站让行（待避）。待避列车要接入到发线（侧线），把正线让给通过列车；客车还要靠近站台，方便旅客上下。股道怎么摆，就是车站值班员的第一笔账。"
        }
      },
      {
        no: "03",
        name: "暴雨限速 · 六车混跑",
        start: "08:00",
        time: "08:00 — 10:20",
        weather: "暴雨橙色预警 · 区间限速 45 km/h",
        run: 14,
        brief: "暴雨橙色预警：区间限速 45 km/h，上下行区间运行时分由 10 分延长为 14 分。6 趟车、4 条股道，600 多米的长车只进得了 Ⅰ、Ⅱ道，待避专列还得在站里等 20 多分钟。",
        rule: "限速后每一段区间占用都变长了：发车之前先算一算，这趟车要占多久、后面对向的车几时进区间。待避车进到发线、长车按有效长选股道，四趟车要同时摆在站里的时候别慌。",
        trains: [
          { no: "K114", kind: "客车", type: "pass", dir: "down", from: "成都", to: "攀枝花", arr: "08:14", dep: "08:27", len: 500 },
          { no: "K146", kind: "客车", type: "pass", dir: "up", from: "攀枝花", to: "成都", arr: "08:24", dep: "08:32", len: 480 },
          { no: "86063", kind: "煤炭专列", type: "freight", dir: "up", from: "昆明", to: "成都", arr: "08:58", dep: "09:24", len: 620 },
          { no: "41031", kind: "货车", type: "freight", dir: "down", from: "成都", to: "昆明", arr: "09:04", dep: "09:08", len: 600 },
          { no: "57027", kind: "小运转", type: "local", dir: "down", from: "成都", to: "昆明", arr: "09:21", dep: "09:26", len: 300 },
          { no: "K166", kind: "客车", type: "pass", dir: "up", from: "昆明", to: "成都", arr: "09:57", dep: "10:01", len: 480 }
        ],
        knowledge: {
          title: "区间闭塞 · 调度思维",
          text: "单线区间同一时间只能有一列车占用（闭塞）。放行一列车的条件有两个：前方区间此刻空闲，并且在这列车出清之前不会有对向列车进入。暴雨限速把区间运行时分拉长，每一段占用窗口都要重新算——这正是调度员脑子里那张「列车运行图」。"
        }
      }
    ]
  };

  var BEST_KEY = "jiche_dp_best_v1";
  var NS = "http://www.w3.org/2000/svg";
  var Y_MAIN = 262;

  /* ============================================================
     二、小工具
     ============================================================ */
  function $(s, r) { return (r || document).querySelector(s); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function pad2(n) { n = Math.floor(n + 1e-6); return n < 10 ? "0" + n : String(n); }
  function fmtN(n) { var r = Math.round(n * 10) / 10; return String(r); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(p) { p = clamp(p, 0, 1); return p * p * (3 - 2 * p); }
  function closest(el, sel) {
    while (el && el !== document) {
      if (el.nodeType === 1 && el.matches && el.matches(sel)) return el;
      el = el.parentNode;
    }
    return null;
  }
  function toMin(s) { var p = String(s).split(":"); return parseInt(p[0], 10) * 60 + parseInt(p[1], 10); }
  function readBest() {
    try {
      var o = JSON.parse(localStorage.getItem(BEST_KEY) || "null");
      if (o && o.levels && typeof o.total === "number") return o;
    } catch (e) {}
    return null;
  }
  function writeBest(o) { try { localStorage.setItem(BEST_KEY, JSON.stringify(o)); } catch (e) {} }
  function dirLabel(d) { return d === "down" ? "下行 ↓" : "上行 ↑"; }
  function secName(sec) { return DP_DATA.sections[sec].name; }
  function trackById(id) {
    for (var i = 0; i < DP_DATA.tracks.length; i++) if (DP_DATA.tracks[i].id === id) return DP_DATA.tracks[i];
    return null;
  }
  function trackName(id) { var t = trackById(id); return t ? t.name : "—"; }
  function yOf(id) { var t = trackById(id); return t ? t.y : Y_MAIN; }

  /* 预处理：把时刻转成「距本关开始」的分钟偏移 */
  DP_DATA.levels.forEach(function (L) {
    L.startM = toMin(L.start);
    L.trains.forEach(function (t) {
      t.arrM = toMin(t.arr) - L.startM;
      t.depM = toMin(t.dep) - L.startM;
      t.dwell = t.depM - t.arrM;
    });
  });

  /* 站场路线几何：把股道变成「按里程取点」的折线，列车严格沿股道线走
     — 咽喉 TH_L / TH_R、停靠点 x=500 与站场图 chartSvg() 的坐标一致 */
  var TH_L = 200, TH_R = 800;
  var IN_EXT = 250;              // 区间来车从画外多远处开始滑入（让区间速度与进站速度接近）
  var STOP_X = 500;
  function prepPath(pts) {
    var cum = [0], i;
    for (i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.sqrt(Math.pow(pts[i][0] - pts[i - 1][0], 2) + Math.pow(pts[i][1] - pts[i - 1][1], 2)));
    return { pts: pts, cum: cum, len: cum[cum.length - 1] };
  }
  function ptOn(P, s) {
    s = clamp(s, 0, P.len);
    var i = 1;
    while (i < P.pts.length - 1 && P.cum[i] < s) i++;
    var a = P.pts[i - 1], b = P.pts[i], seg = (P.cum[i] - P.cum[i - 1]) || 1, k = (s - P.cum[i - 1]) / seg;
    return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k };
  }
  function sAtX(P, x) {
    for (var i = 1; i < P.pts.length; i++) {
      var a = P.pts[i - 1], b = P.pts[i];
      if (a[0] !== b[0] && (x - a[0]) * (x - b[0]) <= 0) {
        var k = (x - a[0]) / (b[0] - a[0]);
        return P.cum[i - 1] + (P.cum[i] - P.cum[i - 1]) * k;
      }
    }
    return x <= P.pts[0][0] ? 0 : P.len;
  }
  DP_DATA.tracks.forEach(function (trk) {
    ["down", "up"].forEach(function (dir) {
      var src = trk.pts, out = [], i;
      if (dir === "down") {
        out.push([TH_L, Y_MAIN]);
        for (i = 0; i < src.length; i++) if (src[i][0] > TH_L + 0.01) out.push([src[i][0], src[i][1]]);
      } else {
        out.push([TH_R, Y_MAIN]);
        for (i = src.length - 1; i >= 0; i--) if (src[i][0] < TH_R - 0.01) out.push([src[i][0], src[i][1]]);
      }
      var P = prepPath(out);
      var exitX = dir === "down" ? 1050 : -50;       // 出站方向：滑出画面外再隐藏
      var last = P.pts[P.pts.length - 1];
      trk["_" + dir] = { P: P, stopS: sAtX(P, STOP_X), exitX: exitX, tail: Math.abs(exitX - last[0]) };
    });
  });
  function routeOf(t) {
    var trk = trackById(t.tk || "I") || trackById("I");
    return t.dir === "down" ? trk._down : trk._up;
  }

  /* ============================================================
     三、运行时状态
     ============================================================ */
  var dp = null, dpBody = null, DPG = null;
  var raf = 0, lastFrame = 0, lastUi = 0;
  var ui = {};
  var sigs = {};

  function level() { return DP_DATA.levels[DPG.li]; }
  function newGameState() {
    return {
      li: 0, view: "brief", scores: [null, null, null], best: readBest(),
      T: 0, speed: 1, prevSpeed: 1, trains: [], events: [], result: null,
      finishing: false, finTimer: null, newRec: false
    };
  }
  function hhmm(T) {
    var L = DP_DATA.levels[DPG.li];
    var total = L.startM + Math.floor(Math.max(0, T) + 1e-6);
    var h = Math.floor(total / 60) % 24, m = total % 60;
    return pad2(h) + ":" + pad2(m);
  }
  function ratingOf(score) {
    var rs = DP_DATA.gen.ratings;
    for (var i = 0; i < rs.length; i++) if (score >= rs[i].min) return rs[i];
    return rs[rs.length - 1];
  }
  function trainByNo(no) {
    for (var i = 0; i < DPG.trains.length; i++) if (DPG.trains[i].no === no) return DPG.trains[i];
    return null;
  }

  /* ============================================================
     四、调度逻辑：占用窗口 / 冲突检查 / 股道可用性
     ============================================================ */
  /* 所有列车的区间占用窗口：in = 从邻站开来（进站前），out = 已由本站发出 */
  function occupancies(excl) {
    var L = level(), run = L.run, T = DPG.T, out = [];
    DPG.trains.forEach(function (x) {
      if (x === excl) return;
      var inSec = x.dir === "down" ? "left" : "right";
      var outSec = x.dir === "down" ? "right" : "left";
      var a = x.arrM - run, b;
      if (x.enterAt != null) b = x.enterAt;
      else if (x.st === "hold") b = Math.max(T, x.arrM) + 150; // 站外停车期间区间一直占着
      else b = x.arrM;
      if (b > a + 1e-9) out.push({ x: x, sec: inSec, kind: "in", a: a, b: b });
      if (x.depAt != null) out.push({ x: x, sec: outSec, kind: "out", a: x.depAt, b: x.outEndAt });
    });
    return out;
  }

  function conflictMsg(t, o, a, b) {
    var x = o.x, T = DPG.T;
    var sec = secName(t.dir === "down" ? "right" : "left");
    if (o.kind === "in") {
      var from = x.dir === "down" ? "白岩站" : "松坪站";
      if (x.st === "hold") {
        return "⛔ 区间冲突：对向 " + x.no + " 正停在青澜站外等接车，「" + sec + "」区间还被它占着——它进站之前不能向这个区间发车。先给它办接车。";
      }
      if (o.a > T + 1e-6) {
        return "⛔ 交会冲突：对向 " + x.no + " 将于 " + hhmm(o.a) + " 由" + from + "开出（" + hhmm(o.b) + " 到本站），此刻发车会在「" + sec + "」区间与它相遇。建议等它进站后再发。";
      }
      return "⛔ 交会冲突：对向 " + x.no + " 已在「" + sec + "」区间运行（预计 " + hhmm(o.b) + " 到本站），现在发车会与它迎面相遇。请等它进站。";
    }
    if (x.dir === t.dir) {
      return "⛔ 追踪间隔不足：同方向 " + x.no + " 仍占用「" + sec + "」区间（" + hhmm(o.b) + " 出清），现在发车会与它同时占用同一区间。请等它出清。";
    }
    return "⛔ 区间冲突：" + x.no + " 占用「" + sec + "」区间至 " + hhmm(o.b) + "，现在发车会与它冲突。";
  }

  /* 发车预检：现在发车，前方区间在 [T, T+run] 内是否全程空闲 */
  function depCheck(t) {
    var L = level(), T = DPG.T, run = L.run;
    var sec = t.dir === "down" ? "right" : "left";
    var a = T, b = T + run;
    var occ = occupancies(t);
    for (var i = 0; i < occ.length; i++) {
      var o = occ[i];
      if (o.sec !== sec) continue;
      if (o.a < b - 1e-6 && a < o.b - 1e-6) {
        return { ok: false, o: o, msg: conflictMsg(t, o, a, b) };
      }
    }
    return { ok: true };
  }

  /* 股道能否接入这趟车 */
  function trackState(t, trk) {
    var holder = null;
    DPG.trains.forEach(function (x) { if (!holder && x !== t && x.tkHeld && x.tk === trk.id) holder = x; });
    if (holder) return { ok: false, why: holder.no + " 已占用" };
    if (t.dwell > DP_DATA.gen.waitLongDwell && trk.main) return { ok: false, why: "待避 " + t.dwell + " 分，正线保持畅通" };
    if (t.type === "pass" && !trk.platform) return { ok: false, why: "客车须靠站台" };
    if (trk.len < t.len) return { ok: false, why: "有效长 " + trk.len + "m 不足" };
    return { ok: true };
  }

  /* ============================================================
     五、流程：接班 / 计时 / 进站 / 发车 / 结算
     ============================================================ */
  function log(msg, kind) {
    DPG.events.unshift({ t: DPG.T, msg: msg, kind: kind || "info" });
    if (DPG.events.length > 4) DPG.events.pop();
  }

  function enterStation(t, T) {
    t.st = "enter";
    t.enterAt = T;
    var wait = T - t.arrM;
    log(t.no + " 进站，接入 " + trackName(t.tk) + (wait > 0.05 ? "（站外停车 " + fmtN(wait) + " 分）" : ""), wait > 0.05 ? "warn" : "ok");
  }

  function step() {
    var L = level(), T = DPG.T, g = DP_DATA.gen;
    DPG.trains.forEach(function (t) {
      if (t.st === "wait" && T >= t.arrM - L.run) {
        t.st = "inbound";
        log(t.no + " 由" + (t.dir === "down" ? "白岩站" : "松坪站") + "开出，进入「" + secName(t.dir === "down" ? "left" : "right") + "」区间，预告 " + hhmm(t.arrM) + " 到站", "info");
      }
      if (t.st === "inbound" && T >= t.arrM) {
        if (t.route) enterStation(t, T);
        else { t.st = "hold"; t.holdAt = T; log("⚠ " + t.no + " 青澜站外停车：还没办理接车进路！", "bad"); toast("⚠ " + t.no + " 青澜站外停车！马上为它选股道、开放接车进路。", "bad"); }
      } else if (t.st === "hold" && t.route) {
        enterStation(t, T);
      }
      if (t.st === "enter" && T >= t.enterAt + g.arriveSpan) {
        t.st = "stop";
        t.stopAt = t.enterAt + g.arriveSpan;
        t.readyAt = Math.max(t.depM + (t.enterAt - t.arrM), t.stopAt);
        log(t.no + " 到达，停靠 " + trackName(t.tk), "ok");
      }
      if (t.st === "stop" && T >= t.readyAt) t.st = "ready";
      if (t.st === "out" && T >= t.outEndAt) {
        t.st = "done";
        var late = t.lateMin || 0;
        log(t.no + " 出清区间，" + (t.dir === "down" ? "到达松坪站" : "到达白岩站") + (late > g.lateFree ? "（晚点 " + fmtN(late) + " 分）" : "（正点）"), late > g.lateFree ? "warn" : "ok");
      }
    });
    if (!DPG.finishing && DPG.trains.every(function (t) { return t.st === "done"; })) {
      DPG.finishing = true;
      DPG.finTimer = setTimeout(finishLevel, 900);
    }
  }

  function selectTrack(t, tkId) {
    if (!t || t.route || !(t.st === "wait" || t.st === "inbound" || t.st === "hold")) return;
    var trk = trackById(tkId);
    if (!trk) return;
    var st = trackState(t, trk);
    if (!st.ok) { toast("不能接入 " + trk.name + "：" + st.why, "warn"); return; }
    t.sel = tkId;
    sigs[t.no] = "";
    updateDom();
  }

  function openRoute(t) {
    if (!(t.st === "wait" || t.st === "inbound" || t.st === "hold")) return;
    if (!t.sel) { toast("先为 " + t.no + " 选一条接车股道", "warn"); return; }
    var trk = trackById(t.sel);
    var st = trackState(t, trk);
    if (!st.ok) { t.sel = null; sigs[t.no] = ""; toast("不能接入 " + trk.name + "：" + st.why, "warn"); updateDom(); return; }
    t.tk = t.sel;
    t.tkHeld = true;
    t.route = true;
    log(t.no + " 接车进路锁闭、信号开放：接入 " + trk.name, "ok");
    toast("✓ " + t.no + " 接车进路已开放：接入 " + trk.name + "，" + trk.name + " 信号机亮绿灯", "ok");
    updateDom();
  }

  function changeRoute(t) {
    if (!(t.st === "wait" || t.st === "inbound" || t.st === "hold")) return;
    t.route = false; t.tkHeld = false; t.tk = null; t.sel = null;
    log(t.no + " 接车进路取消，重新选择股道", "info");
    updateDom();
  }

  function tryDepart(t) {
    if (!t || DPG.view !== "run" || DPG.finishing) return;
    if (t.st === "stop") { toast(t.no + " 停站作业尚未完毕，还需 " + fmtN(Math.max(0, t.readyAt - DPG.T)) + " 分才能发车", "warn"); return; }
    if (t.st === "inbound" || t.st === "hold" || t.st === "wait") { toast(t.no + " 还没进站——先给它安排股道、办理接车", "warn"); return; }
    if (t.st !== "ready") return;
    var chk = depCheck(t);
    if (!chk.ok) { toast(chk.msg, "bad"); log("⛔ " + t.no + " 发车被拦下：" + (chk.o.kind === "in" ? "对向 " : "前车 ") + chk.o.x.no + " 占用区间", "bad"); updateDom(); return; }
    t.st = "out";
    t.depAt = DPG.T;
    t.outEndAt = DPG.T + level().run;
    t.lateMin = Math.max(0, t.depAt - t.depM);
    t.tkHeld = false;
    log(t.no + " 发车，" + (t.dir === "down" ? "开往松坪站" : "开往白岩站") + (t.lateMin > DP_DATA.gen.lateFree ? "（晚点 " + fmtN(t.lateMin) + " 分）" : "（正点）"), t.lateMin > DP_DATA.gen.lateFree ? "warn" : "ok");
    toast("✓ " + t.no + " 出站信号开放，列车由 " + trackName(t.tk) + " 发车，" + hhmm(t.outEndAt) + " 出清区间", "ok");
    updateDom();
  }

  function computeResult() {
    var g = DP_DATA.gen, holds = 0, holdMins = 0, lateSum = 0, onTime = 0;
    DPG.trains.forEach(function (t) {
      var hm = Math.max(0, (t.enterAt == null ? t.arrM : t.enterAt) - t.arrM);
      if (hm > 0.05) { holds += 1; holdMins += hm; }
      var late = Math.max(0, (t.depAt == null ? t.depM : t.depAt) - t.depM);
      t.lateMin = late;
      if (late > g.lateFree) lateSum += late; else onTime += 1;
    });
    var pen = holds * g.holdPenalty + holdMins * g.holdMinPenalty;
    DPG.trains.forEach(function (t) { pen += Math.max(0, t.lateMin - g.lateFree) * g.latePenalty; });
    var score = Math.max(0, Math.round(100 - pen));
    if (pen > 0.01 && score >= 100) score = 99; // 有扣分就不给满分
    return { score: score, holds: holds, holdMins: holdMins, lateSum: lateSum, onTime: onTime, n: DPG.trains.length };
  }

  function finishLevel() {
    DPG.finishing = false;
    DPG.finTimer = null;
    var res = computeResult();
    DPG.result = res;
    var prev = DPG.scores[DPG.li];
    DPG.scores[DPG.li] = prev == null ? res.score : Math.max(prev, res.score);

    var best = (DPG.best && DPG.best.levels) ? DPG.best : { levels: [null, null, null], total: 0 };
    var before = best.levels[DPG.li];
    DPG.newRec = before != null && res.score > before;
    if (before == null || res.score > before) best.levels[DPG.li] = res.score;
    var sum = 0;
    best.levels.forEach(function (s) { if (s != null) sum += s; });
    best.total = sum;
    DPG.best = best;
    writeBest(best);

    DPG.view = "result";
    ui = {};
    renderResult();
    updateTop();
    try { dpBody.scrollTop = 0; } catch (e) {}
  }

  /* ============================================================
     六、视图渲染
     ============================================================ */
  function heldSig() {
    var a = [];
    DPG.trains.forEach(function (x) { if (x.tkHeld) a.push(x.no + ":" + x.tk); });
    return a.join(",");
  }

  function cardSig(t) {
    var chk = "";
    if (t.st === "wait" || t.st === "inbound" || t.st === "hold") chk = "H" + heldSig();
    if (t.st === "ready") {
      var c = depCheck(t);
      chk = c.ok ? "ok" : "bad:" + c.o.x.no + ":" + (c.o.a <= DPG.T + 1e-6 ? "now" : "soon");
    }
    var nums = "";
    if (t.st === "wait" || t.st === "inbound") nums = Math.max(0, Math.ceil(t.arrM - DPG.T));
    else if (t.st === "hold") nums = Math.floor(DPG.T - t.holdAt);
    else if (t.st === "stop") nums = Math.max(0, Math.ceil(t.readyAt - DPG.T));
    else if (t.st === "out") nums = Math.max(0, Math.ceil(t.outEndAt - DPG.T));
    return [t.st, t.sel, t.route, chk, nums].join("|");
  }

  function cardHtml(t) {
    var g = DP_DATA.gen, T = DPG.T;
    var h = '<article class="dp-card is-' + t.st + '" data-no="' + t.no + '">';
    h += '<div class="dp-chead"><div class="dp-cno"><b>' + esc(t.no) + '</b><span class="dp-kind dp-k-' + t.type + '">' + esc(t.kind) + "</span></div>" +
      '<div class="dp-cdir">' + dirLabel(t.dir) + " <i>" + esc(t.from) + " → " + esc(t.to) + "</i></div></div>";
    h += '<div class="dp-cmeta">图定 ' + hhmm(t.arrM) + " 到 · " + hhmm(t.depM) + " 开 · 停 " + t.dwell + " 分 · 车长 " + t.len + "m</div>";
    var stTxt;
    switch (t.st) {
      case "wait": stTxt = "邻站待发 · 预计 " + hhmm(t.arrM) + " 到站（" + Math.max(1, Math.ceil(t.arrM - T)) + " 分后）"; break;
      case "inbound": stTxt = "在区间 · 预计 " + hhmm(t.arrM) + " 到站，还有 " + Math.max(0, Math.ceil(t.arrM - T)) + " 分"; break;
      case "hold": stTxt = "⚠ 机外停车！已等 " + Math.max(0, Math.floor(T - t.holdAt)) + " 分 —— 马上安排接车"; break;
      case "enter": stTxt = "进站中 → 接入 " + trackName(t.tk); break;
      case "stop": stTxt = "停靠 " + trackName(t.tk) + " · 停站作业还需 " + Math.max(0, Math.ceil(t.readyAt - T)) + " 分"; break;
      case "ready": stTxt = "停靠 " + trackName(t.tk) + " · 作业完毕，可发车"; break;
      case "out": stTxt = "已发车 → " + (t.dir === "down" ? "松坪站（昆明方向）" : "白岩站（成都方向）") + " · " + hhmm(t.outEndAt) + " 出清区间"; break;
      default: stTxt = "已出清 · " + ((t.lateMin || 0) > g.lateFree ? "晚点 " + fmtN(t.lateMin) + " 分" : "正点");
    }
    h += '<div class="dp-cst"><i class="dp-dot"></i><span>' + stTxt + "</span></div>";

    if (t.st === "wait" || t.st === "inbound" || t.st === "hold") {
      if (!t.route) {
        var whys = [];
        h += '<div class="dp-chips">';
        DP_DATA.tracks.forEach(function (trk) {
          var st = trackState(t, trk);
          h += '<button type="button" class="dp-chip' + (t.sel === trk.id ? " is-sel" : "") + '" data-tk="' + trk.id + '"' + (st.ok ? "" : " disabled") +
            ' title="' + esc(st.ok ? trk.tag + " · 有效长 " + trk.len + "m" : st.why) + '"><b>' + trk.name + "</b><small>" + trk.len + "m</small></button>";
          if (!st.ok) whys.push(trk.name + " " + st.why);
        });
        h += "</div>";
        if (whys.length) h += '<div class="dp-why">' + esc(whys.join(" · ")) + "</div>";
        var selTrk = t.sel ? trackById(t.sel) : null;
        h += '<button type="button" class="dp-act" data-act="route"' + (selTrk ? "" : " disabled") + ">" + (selTrk ? "开放接车进路 → 接入 " + selTrk.name : "先为它选择接车股道") + "</button>";
      } else {
        h += '<div class="dp-routeok"><span>✓ 进路已锁闭 · 接入 ' + trackName(t.tk) + "，信号开放</span>" +
          '<button type="button" class="dp-link" data-act="change">变更股道</button></div>';
      }
    } else if (t.st === "stop") {
      h += '<button type="button" class="dp-act" disabled>停站作业中，暂不能发车</button>';
    } else if (t.st === "ready") {
      var chk = depCheck(t);
      if (chk.ok) h += '<div class="dp-pre is-ok">✓ 发车条件：' + esc(secName(t.dir === "down" ? "right" : "left")) + " 区间空闲，可以发车</div>";
      else h += '<div class="dp-pre is-bad">' + esc(chk.msg) + "</div>";
      h += '<button type="button" class="dp-act' + (chk.ok ? "" : " is-blocked") + '" data-act="depart">办理发车 · 开放出站信号</button>';
    }
    h += "</article>";
    return h;
  }

  function secStatus(sec) {
    var S = DP_DATA.sections[sec], T = DPG.T;
    var occ = occupancies(null).filter(function (o) { return o.sec === sec; }).sort(function (a, b) { return a.a - b.a; });
    var now = null, next = null;
    for (var i = 0; i < occ.length; i++) if (occ[i].a <= T + 1e-6 && T < occ[i].b) { now = occ[i]; break; }
    if (!now) for (var j = 0; j < occ.length; j++) if (occ[j].a > T + 1e-6) { next = occ[j]; break; }
    if (now) {
      var txt;
      if (now.x.st === "hold") txt = now.x.no + " 站外待接 · 占用区间";
      else if (now.kind === "in") txt = now.x.no + " 在区间 · 预计 " + hhmm(Math.min(now.b, now.x.arrM)) + " 到站";
      else txt = now.x.no + " 区间运行 · " + hhmm(now.b) + " 出清";
      return { tone: "busy", name: S.name, toward: S.toward, text: txt };
    }
    if (next) return { tone: "soon", name: S.name, toward: S.toward, text: "空闲 · " + hhmm(next.a) + " 起 " + next.x.no + (next.kind === "in" ? " 进入" : " 占用") };
    return { tone: "free", name: S.name, toward: S.toward, text: "空闲" };
  }
  function secHtml(sec) {
    var i = secStatus(sec);
    return '<div class="dp-sec is-' + i.tone + '"><b>' + i.name + "</b><i>" + i.toward + "</i><em>" + esc(i.text) + "</em></div>";
  }

  function guideInfo() {
    var L = level(), T = DPG.T;
    if (DPG.speed === 0 && T < 0.05) return { tone: "ok", t: "已接班、时钟暂停中：先给列车排好股道、开放接车进路，准备好后点右上角 ▶（或按空格）开始计时。" };
    var hold = null, need = null, ready = null, fut = null, stop = null;
    DPG.trains.forEach(function (t) {
      if (!hold && t.st === "hold") hold = t;
      if (!need && t.st === "inbound" && !t.route) need = t;
      if (!ready && t.st === "ready") ready = t;
      if (!fut && t.st === "wait") fut = t;
      if (!stop && (t.st === "enter" || t.st === "stop")) stop = t;
    });
    if (hold) return { tone: "bad", t: "⚠ " + hold.no + " 正在站外停车！马上为它选择股道、开放接车进路。" };
    if (need) return { tone: "warn", t: (need.arrM - T <= 3 ? "⏰ 马上到站：" : "") + "为 " + need.no + " 选择接车股道并开放进路（" + hhmm(need.arrM) + " 到站）。" };
    if (ready) {
      var chk = depCheck(ready);
      if (chk.ok) return { tone: "ok", t: ready.no + " 停站作业完毕，可以办理发车。" };
      return { tone: "warn", t: ready.no + " 待发：" + (chk.o.kind === "in" ? "对向 " + chk.o.x.no + (chk.o.a > T ? " 即将进入区间" : " 占用区间") : "前车 " + chk.o.x.no + " 尚未出清区间") + "，发车会被拦下。" };
    }
    if (stop) return { tone: "dim", t: stop.no + " 正在" + (stop.st === "enter" ? "进站" : "停站作业") + "，留心下一趟的预告。" };
    var outT = null;
    DPG.trains.forEach(function (t) { if (!outT && t.st === "out") outT = t; });
    if (outT) return { tone: "dim", t: outT.no + " 已在区间运行，" + hhmm(outT.outEndAt) + " 出清后才算交班。" };
    if (fut) return { tone: "dim", t: "区间空闲。下一列 " + fut.no + " 预计 " + hhmm(fut.arrM) + " 到站（" + hhmm(fut.arrM - L.run) + " 进入区间），可提前为它安排股道。" };
    return { tone: "dim", t: "全部列车已出清，正在生成值班小结…" };
  }

  function chartSvg() {
    var h = '<svg id="dpSvg" viewBox="0 0 1000 470" preserveAspectRatio="xMidYMid meet" role="img" aria-label="青澜站站场示意图">';
    h += '<g class="dp-sign"><rect x="444" y="10" width="112" height="44" rx="3"></rect><text x="500" y="30">青澜</text><text x="500" y="44">QINGLAN</text></g>';
    h += '<text class="dp-dirlab" x="14" y="244">◀ 往成都 · 白岩站（上行）</text>';
    h += '<text class="dp-dirlab" x="986" y="244" text-anchor="end">往昆明 · 松坪站（下行）▶</text>';
    DP_DATA.tracks.forEach(function (trk) {
      h += '<path class="dp-trk" data-tk="' + trk.id + '" d="' + trk.path + '"></path>';
    });
    h += '<rect class="dp-plat" x="314" y="192" width="372" height="48" rx="2"></rect><text class="dp-platlab" x="500" y="222" text-anchor="middle">站 台</text>';
    DP_DATA.tracks.forEach(function (trk) {
      h += '<text class="dp-lbl" x="' + trk.lx + '" y="' + trk.ly + '"><tspan>' + trk.name + " " + trk.len + "m</tspan><tspan class='dp-lbl-tag'> · " + trk.tag + "</tspan></text>";
    });
    DP_DATA.tracks.forEach(function (trk) {
      h += '<circle class="dp-sig" data-sig="' + trk.id + 'L" cx="' + trk.sxL + '" cy="' + trk.y + '" r="4.5"></circle>';
      h += '<circle class="dp-sig" data-sig="' + trk.id + 'R" cx="' + trk.sxR + '" cy="' + trk.y + '" r="4.5"></circle>';
    });
    h += '<g id="dpTrains"></g></svg>';
    return h;
  }

  function renderStageDom() {
    dpBody.innerHTML = '<div class="dp-stage">' +
      '<div class="dp-left">' +
        '<div class="dp-secbar" id="dpSecbar"></div>' +
        '<div class="dp-chart">' + chartSvg() + "</div>" +
        '<div class="dp-log" id="dpLog"></div>' +
      "</div>" +
      '<div class="dp-right">' +
        '<div class="dp-guide" id="dpGuide"></div>' +
        '<div class="dp-list" id="dpList"></div>' +
      "</div>" +
      '<div class="dp-toast" id="dpToast" aria-live="polite"></div>' +
    "</div>";
    ui = {
      clock: dp.querySelector("#dpClock"), clockS: dp.querySelector("#dpClockS"),
      secbar: dp.querySelector("#dpSecbar"), guide: dp.querySelector("#dpGuide"), log: dp.querySelector("#dpLog"),
      list: dp.querySelector("#dpList"), toast: dp.querySelector("#dpToast"),
      svg: dp.querySelector("#dpSvg"), secKey: "", guideKey: "", logKey: "",
      sigL: {}, sigR: {}, paths: {}
    };
    DP_DATA.tracks.forEach(function (trk) {
      ui.sigL[trk.id] = ui.svg.querySelector('[data-sig="' + trk.id + 'L"]');
      ui.sigR[trk.id] = ui.svg.querySelector('[data-sig="' + trk.id + 'R"]');
      ui.paths[trk.id] = ui.svg.querySelector('.dp-trk[data-tk="' + trk.id + '"]');
    });
    var g = ui.svg.querySelector("#dpTrains");
    DPG.trains.forEach(function (t) {
      var el = document.createElementNS(NS, "g");
      el.setAttribute("class", "dp-train");
      el.setAttribute("data-type", t.type);
      el.setAttribute("data-no", t.no);
      el.innerHTML = '<rect x="-43" y="-11" width="86" height="22" rx="4"></rect><text x="0" y="4.5" text-anchor="middle">' + esc(t.no) + "</text>";
      el.style.display = "none";
      g.appendChild(el);
      t._g = el;
    });
    sigs = {};
    DPG.trains.forEach(function (t) { sigs[t.no] = cardSig(t); });
    ui.list.innerHTML = DPG.trains.map(cardHtml).join("");
    updateDom();
  }

  function updateDom() {
    if (!DPG || DPG.view !== "run" || !ui.clock) return;
    var T = DPG.T;
    ui.clock.textContent = hhmm(T);
    if (ui.clockS) ui.clockS.textContent = ":" + pad2((T % 1) * 60 + 1e-6);

    var sh = secHtml("left") + secHtml("right");
    if (ui.secKey !== sh) { ui.secKey = sh; ui.secbar.innerHTML = sh; }

    var gi = guideInfo(), gk = gi.tone + "|" + gi.t;
    if (ui.guideKey !== gk) {
      ui.guideKey = gk;
      ui.guide.className = "dp-guide is-" + gi.tone;
      ui.guide.innerHTML = '<span class="dp-gk">值班提示</span><p>' + esc(gi.t) + "</p>";
    }

    var lh = DPG.events.map(function (e) {
      return '<div class="dp-ev is-' + e.kind + '"><i>' + hhmm(e.t) + "</i><span>" + esc(e.msg) + "</span></div>";
    }).join("");
    if (ui.logKey !== lh) { ui.logKey = lh; ui.log.innerHTML = lh; }

    DPG.trains.forEach(function (t) {
      var sg = cardSig(t);
      if (sigs[t.no] !== sg) {
        sigs[t.no] = sg;
        var el = ui.list.querySelector('[data-no="' + t.no + '"]');
        if (el) el.outerHTML = cardHtml(t);
      }
    });
    paintChart();
  }

  function posOf(t) {
    var run = level().run, T = DPG.T, g = DP_DATA.gen, down = t.dir === "down";
    var R = routeOf(t), P = R.P;
    switch (t.st) {
      case "inbound": {
        // 区间：沿正线从画外滑到进站咽喉（下行自左向右，上行自右向左）
        var p = clamp((T - (t.arrM - run)) / run, 0, 1);
        return { x: down ? -IN_EXT + p * (TH_L + IN_EXT) : 1000 + IN_EXT - p * (1000 + IN_EXT - TH_R), y: Y_MAIN };
      }
      case "hold": return { x: down ? TH_L : TH_R, y: Y_MAIN };
      case "enter": {
        // 进站：从咽喉沿股道折线（含道岔渡线）滑到站台中心，末尾轻微制动
        var p2 = clamp((T - t.enterAt) / g.arriveSpan, 0, 1);
        var q2 = 1 - Math.pow(1 - p2, 1.35);
        return ptOn(P, q2 * R.stopS);
      }
      case "stop":
      case "ready": return ptOn(P, R.stopS);
      case "out": {
        // 发车：自站台中心沿股道折线出站，再沿正线滑出画面（缓缓起动、逐渐加速）
        var p3 = clamp((T - t.depAt) / run, 0, 1);
        var dOut = (P.len - R.stopS) + R.tail;
        var d = Math.pow(p3, 1.22) * dOut;
        if (d <= P.len - R.stopS) return ptOn(P, R.stopS + d);
        var ex = d - (P.len - R.stopS), lx = P.pts[P.pts.length - 1][0];
        return { x: R.exitX > 500 ? lx + ex : lx - ex, y: Y_MAIN };
      }
      default: return null;
    }
  }

  function paintChart() {
    if (!ui.svg) return;
    var T = DPG.T;
    var sig = {}, trkOn = {};
    DPG.trains.forEach(function (t) {
      var p = posOf(t);
      if (!t._g) return;
      if (!p) { t._g.style.display = "none"; return; }
      t._g.style.display = "";
      t._g.setAttribute("transform", "translate(" + p.x.toFixed(1) + "," + p.y.toFixed(1) + ")");
      t._g.classList.toggle("is-hold", t.st === "hold");
      if (t.route && t.tk && (t.st === "inbound" || t.st === "hold" || t.st === "enter")) {
        sig[t.tk] = t.dir === "down" ? "L" : "R";
        trkOn[t.tk] = true;
      }
      if (t.st === "out" && t.tk && (T - t.depAt) < 2.5) {
        sig[t.tk] = t.dir === "down" ? "R" : "L";
        trkOn[t.tk] = true;
      }
    });
    DP_DATA.tracks.forEach(function (trk) {
      if (ui.sigL[trk.id]) ui.sigL[trk.id].classList.toggle("is-green", sig[trk.id] === "L");
      if (ui.sigR[trk.id]) ui.sigR[trk.id].classList.toggle("is-green", sig[trk.id] === "R");
      if (ui.paths[trk.id]) ui.paths[trk.id].classList.toggle("is-route", !!trkOn[trk.id]);
    });
  }

  /* ---------- 交班简报 ---------- */
  function renderBrief() {
    var L = level(), S = DP_DATA;
    var h = '<div class="dp-brief">';
    h += '<p class="dp-kicker">' + esc(S.station.chengduBureau) + " · " + esc(S.station.line) + " · " + esc(S.station.name) + "　|　第 " + L.no + " 关 · " + esc(L.time) + " · " + esc(L.weather) + "</p>";
    h += "<h2>" + esc(L.name) + "</h2>";
    h += '<p class="dp-lead">' + esc(L.brief) + "</p>";
    h += '<div class="dp-rulebox"><span>值班规则 · RULE</span><p>' + esc(L.rule) + "</p></div>";
    h += '<div class="dp-bsec"><h4>阶段计划 · 本次列车（区间运行 ' + L.run + " 分）</h4>";
    h += '<table class="dp-tbl"><thead><tr><th>车次</th><th>种类</th><th>方向</th><th>图定到</th><th>图定开</th><th>停站</th><th>车长</th></tr></thead><tbody>';
    L.trains.forEach(function (t) {
      h += "<tr><td><b>" + t.no + "</b></td><td>" + esc(t.kind) + "</td><td>" + dirLabel(t.dir) + " · " + esc(t.from) + "→" + esc(t.to) + '</td><td class="dp-num">' + t.arr + '</td><td class="dp-num">' + t.dep + '</td><td class="dp-num">' + t.dwell + ' 分</td><td class="dp-num">' + t.len + "m</td></tr>";
    });
    h += "</tbody></table></div>";
    h += '<div class="dp-bsec"><h4>青澜站 到发线 · 4 条</h4><div class="dp-trks">';
    S.tracks.forEach(function (trk) {
      h += '<div class="dp-trkcard' + (trk.main ? " is-main" : "") + '"><b>' + trk.name + "</b><span>有效长 " + trk.len + "m</span><em>" + trk.tag + "</em></div>";
    });
    h += '</div><ul class="dp-tips">';
    S.gen.tips.forEach(function (x) { h += "<li>" + esc(x) + "</li>"; });
    h += "</ul></div>";
    h += '<p class="dp-notice">' + esc(S.meta.notice) + "</p>";
    h += '<div class="dp-bbtns"><button type="button" class="dp-go" data-act="go">开始值班 →</button><button type="button" class="dp-btn-ghost" data-act="back">返回</button></div>';
    h += "</div>";
    dpBody.innerHTML = h;
  }

  /* ---------- 值班小结 ---------- */
  function renderResult() {
    var L = level(), res = DPG.result, g = DP_DATA.gen;
    var rk = ratingOf(res.score);
    var rows = DPG.trains.map(function (t) {
      var late = t.lateMin || 0, ok = late <= g.lateFree;
      var arrAt = t.enterAt == null ? t.arrM : t.enterAt;
      return "<tr><td><b>" + t.no + "</b></td><td>" + trackName(t.tk) + '</td><td class="dp-num">' + hhmm(t.arrM) + " / " + hhmm(t.depM) + '</td><td class="dp-num">' + hhmm(arrAt) + " / " + (t.depAt == null ? "—" : hhmm(t.depAt)) +
        '</td><td class="' + (ok ? "is-ok" : "is-bad") + '">' + (ok ? "正点" : "晚点 " + fmtN(late) + " 分") + "</td></tr>";
    }).join("");
    var last = DPG.li === DP_DATA.levels.length - 1;
    var h = '<div class="dp-result">' +
      '<p class="dp-kicker">第 ' + L.no + " 关 · " + esc(L.name) + " · 值班小结</p>" +
      '<div class="dp-rhead"><div class="dp-rscore"><b>' + res.score + "</b><span>值守得分 / 100</span></div>" +
      '<div class="dp-rrank"><em>' + rk.label + "</em><p>" + esc(rk.sub) + (DPG.newRec ? "　·　刷新本关最高分" : "") + "</p></div></div>" +
      '<div class="dp-rstats">' +
        "<div><b>" + res.onTime + " / " + res.n + "</b><span>正点列车</span></div>" +
        "<div><b>" + res.holds + "</b><span>机外停车（次）</span></div>" +
        "<div><b>" + fmtN(res.holdMins) + "</b><span>机外停车（分）</span></div>" +
        "<div><b>" + fmtN(res.lateSum) + "</b><span>累计晚点（分）</span></div>" +
      "</div>" +
      '<div class="dp-rsec"><h4>逐趟写实</h4><table class="dp-tbl"><thead><tr><th>车次</th><th>接入股道</th><th>图定 到 / 开</th><th>实际 到 / 开</th><th>评定</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      '<div class="dp-kn"><span>知识卡片</span><h4>' + esc(L.knowledge.title) + "</h4><p>" + esc(L.knowledge.text) + "</p></div>" +
      '<p class="dp-notice">' + esc(DP_DATA.meta.notice) + "</p>" +
      '<div class="dp-bbtns">' +
        (last ? '<button type="button" class="dp-btn-main" data-act="sum">查看总结 →</button>' : '<button type="button" class="dp-btn-main" data-act="next">进入下一关 →</button>') +
        '<button type="button" class="dp-btn-ghost" data-act="again">重玩本关</button>' +
        '<button type="button" class="dp-btn-ghost" data-act="back">返回</button>' +
      "</div></div>";
    dpBody.innerHTML = h;
  }

  /* ---------- 本班总结 ---------- */
  function renderSummary() {
    DPG.view = "summary";
    updateTop();
    var total = 0;
    DPG.scores.forEach(function (s) { total += (s || 0); });
    var bestTotal = (DPG.best && DPG.best.total) || 0;
    var rk = ratingOf(Math.round(total / 3));
    var bars = DP_DATA.levels.map(function (lv, i) {
      var s = DPG.scores[i] || 0;
      return '<div class="dp-sumbar"><em>' + lv.no + " · " + esc(lv.name) + '</em><i><s style="width:' + s + '%"></s></i><b>' + s + " / 100</b></div>";
    }).join("");
    var kns = DP_DATA.levels.map(function (lv) {
      return '<div class="dp-kn"><span>知识卡片</span><h4>' + esc(lv.knowledge.title) + "</h4><p>" + esc(lv.knowledge.text) + "</p></div>";
    }).join("");
    dpBody.innerHTML = '<div class="dp-sum">' +
      '<p class="dp-kicker">青澜站 · 本班总结 · SHIFT REPORT</p>' +
      '<div class="dp-sumhead"><div><div class="dp-sumrank">本班评定：<em>' + rk.label + "</em></div><p class=\"dp-sumsub\">" + esc(rk.sub) + "</p></div>" +
      '<div class="dp-sumnums"><div><b>' + total + "</b><span>本次总分 / 300</span></div><div><b>" + bestTotal + '</b><span>历史最高</span></div></div></div>' +
      '<div style="margin-top:20px">' + bars + "</div>" + kns +
      '<p class="dp-notice">' + esc(DP_DATA.meta.notice) + "</p>" +
      '<div class="dp-bbtns"><button type="button" class="dp-btn-main" data-act="restart">再值一班 →</button><button type="button" class="dp-btn-ghost" data-act="back">返回</button></div>' +
    "</div>";
    try { dpBody.scrollTop = 0; } catch (e) {}
  }

  function toast(msg, kind) {
    if (!ui || !ui.toast) return;
    ui.toast.textContent = msg;
    ui.toast.className = "dp-toast is-show " + (kind ? "is-" + kind : "");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { if (ui && ui.toast) ui.toast.className = "dp-toast"; }, kind === "bad" ? 4600 : 2800);
  }

  function updateTop() {
    if (!dp || !DPG) return;
    var dots = dp.querySelector("#dpDots");
    if (dots) {
      dots.innerHTML = DP_DATA.levels.map(function (lv, i) {
        var s = DPG.scores[i];
        return '<li><button type="button" data-lv="' + i + '" class="' + (i === DPG.li ? "is-on" : "") + '">' + lv.no + (s != null ? " · " + s : "") + "</button></li>";
      }).join("");
    }
    var bt = dp.querySelector("#dpBest");
    if (bt) bt.textContent = DPG.best && DPG.best.total ? "最佳 " + DPG.best.total : "最佳 —";
    Array.prototype.forEach.call(dp.querySelectorAll("[data-sp]"), function (b) {
      var v = parseInt(b.getAttribute("data-sp"), 10);
      b.classList.toggle("is-on", v === DPG.speed);
      if (v === 0) b.textContent = DPG.speed === 0 ? "▶" : "❚❚";
    });
    dp.classList.toggle("is-run", DPG.view === "run");
    var clk = dp.querySelector("#dpClock"), sc = dp.querySelector("#dpClockS");
    var T = DPG.view === "run" ? DPG.T : 0;
    if (clk) clk.textContent = hhmm(T);
    if (sc) sc.textContent = ":" + pad2((T % 1) * 60 + 1e-6);
  }

  /* ============================================================
     七、开合 / 关卡切换 / 主循环
     ============================================================ */
  function enterLevel(i) {
    i = Math.max(0, Math.min(DP_DATA.levels.length - 1, i));
    if (DPG.finTimer) { clearTimeout(DPG.finTimer); DPG.finTimer = null; }
    DPG.li = i;
    DPG.view = "brief";
    DPG.finishing = false;
    DPG.T = 0;
    DPG.speed = 1;
    DPG.prevSpeed = 1;
    DPG.result = null;
    DPG.events = [];
    DPG.newRec = false;
    var L = DP_DATA.levels[i];
    DPG.trains = L.trains.map(function (def) {
      return {
        no: def.no, kind: def.kind, type: def.type, dir: def.dir, from: def.from, to: def.to, len: def.len,
        arrM: def.arrM, depM: def.depM, dwell: def.dwell,
        st: "wait", tk: null, sel: null, route: false, tkHeld: false,
        enterAt: null, stopAt: null, readyAt: null, depAt: null, outEndAt: null, holdAt: null, lateMin: 0
      };
    });
    ui = {};
    sigs = {};
    render();
  }

  function startRun() {
    if (DPG.view !== "brief") return;
    DPG.view = "run";
    DPG.T = 0;
    DPG.finishing = false;
    DPG.events = [];
    DPG.speed = 0;        // 接班后时钟先停着，等值班员准备好再开始计时
    DPG.prevSpeed = 1;
    DPG.trains.forEach(function (t) {
      t.st = "wait"; t.tk = null; t.sel = null; t.route = false; t.tkHeld = false;
      t.enterAt = null; t.stopAt = null; t.readyAt = null; t.depAt = null; t.outEndAt = null; t.holdAt = null; t.lateMin = 0;
    });
    step(); // 让 08:00 已经在区间里的车立刻进入「在区间」状态（时钟仍停着）
    renderStageDom();
    updateTop();
    log("接班：青澜站 " + level().start + "，" + DPG.trains.length + " 趟列车待接发", "info");
    toast("已接班 · 时钟暂停中：先排好股道与进路，再点右上角 ▶ 开始计时", "ok");
    lastUi = 0;
  }

  function render() {
    updateTop();
    if (DPG.view === "brief") renderBrief();
    else if (DPG.view === "result") renderResult();
    else if (DPG.view === "summary") renderSummary();
    try { dpBody.scrollTop = 0; } catch (e) {}
  }

  function frame(now) {
    raf = requestAnimationFrame(frame);
    if (!isOpen() || !DPG) return;
    var dt = (now - lastFrame) / 1000;
    lastFrame = now;
    if (dt > 0.3) dt = 0.3;
    if (dt < 0) dt = 0;
    if (DPG.view === "run" && !DPG.finishing) {
      if (DPG.speed > 0) {
        DPG.T += dt * DP_DATA.gen.baseRate * DPG.speed;
        step();
      }
      paintChart();                                   // 列车位置逐帧重绘，不再 90ms 一跳
      if (now - lastUi > 90) { lastUi = now; updateDom(); }
    }
  }

  function isOpen() { return !!(dp && !dp.hidden && dp.classList.contains("is-open")); }

  function buildShell() {
    dp = document.createElement("div");
    dp.className = "dp";
    dp.id = "dp";
    dp.hidden = true;
    dp.setAttribute("role", "dialog");
    dp.setAttribute("aria-modal", "true");
    dp.setAttribute("aria-label", "成都局 青澜站 行车调度台");
    dp.innerHTML =
      '<div class="dp-top">' +
        '<div class="dp-brand"><b>成都局 · 青澜站 行车调度台</b><i>成都局集团公司 · 成昆线 · 三等中间站</i></div>' +
        '<ol class="dp-dots" id="dpDots" aria-label="关卡"></ol>' +
        '<div class="dp-topright">' +
          '<span class="dp-clock"><b id="dpClock">08:00</b><em id="dpClockS">:00</em></span>' +
          '<div class="dp-speed" id="dpSpeed" aria-label="时间流速">' +
            '<button type="button" data-sp="0" title="暂停 / 继续（空格）">❚❚</button>' +
            '<button type="button" data-sp="1" title="1 倍速（1）">1×</button>' +
            '<button type="button" data-sp="2" title="2 倍速（2）">2×</button>' +
            '<button type="button" data-sp="4" title="4 倍速（4）">4×</button>' +
          "</div>" +
          '<span class="dp-best" id="dpBest">最佳 —</span>' +
          '<button type="button" class="dp-x" data-act="close" aria-label="返回">✕</button>' +
        "</div>" +
      "</div>" +
      '<div class="dp-body" id="dpBody" tabindex="-1"></div>';
    document.body.appendChild(dp);
    dpBody = dp.querySelector("#dpBody");
    dp.addEventListener("click", onClick);
  }

  function open() {
    if (!dp) buildShell();
    if (!DPG) DPG = newGameState();
    var b = readBest();
    if (b) DPG.best = b;
    document.body.classList.add("dp-lock");
    dp.hidden = false;
    void dp.offsetWidth;
    dp.classList.add("is-open");
    enterLevel(DPG.li || 0);
    lastFrame = performance.now();
    lastUi = 0;
    if (!raf) raf = requestAnimationFrame(frame);
    setTimeout(function () { try { dpBody.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  function close() {
    if (!dp) return;
    dp.classList.remove("is-open");
    document.body.classList.remove("dp-lock");
    if (raf) { cancelAnimationFrame(raf); raf = 0; }
    if (DPG && DPG.finTimer) { clearTimeout(DPG.finTimer); DPG.finTimer = null; DPG.finishing = false; }
    setTimeout(function () { if (dp && !dp.classList.contains("is-open")) dp.hidden = true; }, 280);
  }

  function setSpeed(v) {
    if (!DPG || DPG.view !== "run") return;
    if (v === 0) {
      if (DPG.speed > 0) { DPG.prevSpeed = DPG.speed; DPG.speed = 0; }
      else { DPG.speed = DPG.prevSpeed || 1; }
    } else { DPG.speed = v; DPG.prevSpeed = v; }
    updateTop();
  }

  /* ============================================================
     八、点击 / 键盘
     ============================================================ */
  function onClick(e) {
    var t = e.target;
    t = closest(t, "[data-act],[data-tk],[data-sp],[data-lv]");
    if (!t || !dp.contains(t)) return;
    if (t.hasAttribute("data-sp")) { setSpeed(parseInt(t.getAttribute("data-sp"), 10)); return; }
    if (t.hasAttribute("data-lv")) { enterLevel(parseInt(t.getAttribute("data-lv"), 10)); return; }
    if (t.hasAttribute("data-tk")) {
      var card = closest(t, ".dp-card");
      if (card) { var tr = trainByNo(card.getAttribute("data-no")); if (tr) selectTrack(tr, t.getAttribute("data-tk")); }
      return;
    }
    var act = t.getAttribute("data-act");
    var card2 = closest(t, ".dp-card");
    var tr2 = card2 ? trainByNo(card2.getAttribute("data-no")) : null;
    switch (act) {
      case "close": close(); break;
      case "go": startRun(); break;
      case "route": if (tr2) openRoute(tr2); break;
      case "change": if (tr2) changeRoute(tr2); break;
      case "depart": if (tr2) tryDepart(tr2); break;
      case "again": enterLevel(DPG.li); break;
      case "next": enterLevel(DPG.li + 1); break;
      case "sum": renderSummary(); break;
      case "restart": DPG.scores = [null, null, null]; DPG.newRec = false; enterLevel(0); break;
      case "back": close(); break;
    }
  }

  document.addEventListener("keydown", function (e) {
    if (!isOpen() || !DPG) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (DPG.view === "run") {
      if (e.key === " " || e.code === "Space") { e.preventDefault(); e.stopPropagation(); setSpeed(0); return; }
      if (e.key === "1") { e.preventDefault(); e.stopPropagation(); setSpeed(1); return; }
      if (e.key === "2") { e.preventDefault(); e.stopPropagation(); setSpeed(2); return; }
      if (e.key === "4") { e.preventDefault(); e.stopPropagation(); setSpeed(4); return; }
    }
    e.stopPropagation();
  }, true);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && DPG && DPG.view === "run" && DPG.speed > 0) {
      DPG.prevSpeed = DPG.speed; DPG.speed = 0; updateTop();
    }
  });

  /* ============================================================
     九、入口注入（零改动原有游戏：DOM 观察 + 追加）
     ============================================================ */
  function hookBand() {
    var band = document.getElementById("gameband");
    if (!band) { setTimeout(hookBand, 300); return; }
    if (document.getElementById("gbDP")) return;
    var side = band.querySelector(".gb-side");
    if (!side) { setTimeout(hookBand, 300); return; }
    var b = document.createElement("button");
    b.type = "button";
    b.id = "gbDP";
    b.className = "gb-dp";
    b.setAttribute("aria-label", "打开成都局 青澜站 行车调度台");
    b.innerHTML = "<em>成都局 · 调度模拟</em><b>青澜站 行车调度台</b><span>接发列车、安排股道、办理闭塞，当一班车站值班员 <i>→</i></span>";
    b.addEventListener("click", open);
    side.appendChild(b);
  }

  function boot() { hookBand(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 300); });
  else setTimeout(boot, 300);

  window.DPGame = { open: open, close: close, data: DP_DATA, state: function () { return DPG; } };
})();