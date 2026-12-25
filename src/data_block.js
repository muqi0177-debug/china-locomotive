
/* ==========================================================================
   中国机车 · data.js
   全站文案与数字都在这里。页面模板只负责排版，不硬编码任何一句正文。
   修改内容：按 id 定位（steam / diesel / dc-electric / harmony / fuxing /
   bearing-temp / pmsm …），只改字符串，不动键名与层级。
   ========================================================================== */

window.SITE = {
  meta: {
    title: "中国机车：从动力革命到技术换代",
    short: "中国机车",
    subtitle: "五个时代，五类故障，九项新技术",
    lead: "从 1952 年四方厂的第一台蒸汽机车，到今天能自己判断故障的智能机车——中国机车七十年，换了五次动力，也换了五次“会坏的地方”。",
    hint: "向下滚动，从 1952 开始　/　或点击任一时代",
    updated: "2026-12",
    disclaimer: "科普演示，不作为维修依据",
    disclaimerFull: "科普演示，不作为维修依据。现场处置以本局规程与随车技术文件为准。",
    thesis: "技术不是让机车变得不会坏，而是让它坏在不同的地方、以不同的方式坏。",
    thesisFull: "技术不是让机车变得不会坏，而是让它坏在不同的地方、以不同的方式坏。每一代司机要防的东西都不一样，经验因此不能简单继承，只能重新学习。",
    thesisLine: "每一代司机要防的东西都不一样，经验因此不能简单继承，只能重新学习。",
    nav: [
      { label: "序", href: "#intro" },
      { label: "发展史", href: "#history" },
      { label: "常见故障", href: "#faults" },
      { label: "新技术", href: "#tech" },
      { label: "资料", href: "#sources" }
    ]
  },

  /* 机型实拍照片：全部来自公开资料，统一压缩后托管；仅作识别与展示 */
  photos: {
    jf: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/A0VXbNd3DoYEOgxJtZFcUFWDnub", credit: "新华社 / 中车四方" },
    js: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Ti1ObBtTOovNuNxQaWdcGUA9n6e", credit: "下关站铁路摄影" },
    qj: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/UoXMbwlj8oe1y5xRxbecQEbQn0G", credit: "下关站铁路摄影" },
    rm: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DZf9bMTqjouurIxo29KcC6XRntc", credit: "下关站 / Karel1999" },
    df: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MOKNbMnPRouqHtxArhZcfs3qnZg", credit: "非人狂想屋 / 公开资料" },
    df4: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GgLCbvEgnotZi2x512xcuPrpnhX", credit: "Flickr / 公开资料" },
    df4b: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Lrc3bueqIoUVWGxHJUnc2vgSnkf", credit: "铁路摄影 / 公开资料" },
    df11: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IdbXbOhnyoILdexg298c85eOnud", credit: "下关站铁路摄影" },
    nd5: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/A3YBb8BLYoTLprxNoftcKWe6nUd", credit: "RailPictures / Phil Wormald" },
    ss1: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OQq2bZhvBoRjNQxHghXcHGbbncd", credit: "下关站铁路摄影" },
    ss3: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Db6MbgCrYol2Vsx5uStcwEapngg", credit: "铁路摄影 / 公开资料" },
    ss4: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WiyZb5jmlocNz6xhGIXcnz1Jnse", credit: "南局福段 / 公开资料" },
    ss7: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YmN7bWBiQo2gFUxB3D5c3k41nqg", credit: "下关站 / 雪小白" },
    ss8: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MhNDbvE07oAYNqxW6Z0cmIz8n2p", credit: "下关站 / DF4D3279" },
    ss9: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QvhJblDwtopQyXxfOd2cQFrynEe", credit: "铁路摄影 / 公开资料" },
    hxd1: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NcmMbZwsloNUtCxqGOsci9PUnvM", credit: "下关站 / 栖于凄寂" },
    hxd2: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RSTHbaUwmoHnqUxhyiNccBxxnDc", credit: "下关站 / bloke_2002" },
    hxd3: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/VKsObvjKgoEqt9xfMJLcUybnn8f", credit: "下关站 / tomato" },
    hxn3: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/LsM5bAEfSoNe7rxXKZxcNJt2nce", credit: "loco-info / N509FZ" },
    shen24: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/LGwkbL1F2ogG1ixH4ErcwCGsnxj", credit: "中车株机 / 红网" },
    fxn3c: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DMvFb4hx4oztutxZF2xc4nv8n8c", credit: "中车大连 / 公开资料" },
    fxd1j: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OhPYbuY7OoVQ1WxQK77c9iaZnOd", credit: "下关站 / 你好siu啊" },
    fxd: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GvCHbELRqorwb2xDs4icFmugnng", credit: "下关站 / Nomand" },
    cr400af: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TarBbeY9tosbwmxH5TncuJVHnph", credit: "铁路摄影 / 公开资料", cap: "复兴号 CR400AF 中国标准动车组" },
    cr200j: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Y6L5bE8vWoLrXex80EhcjtAdntd", credit: "公开资料", cap: "复兴号 CR200J 动力集中动车组（绿巨人）" },
    cr450: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GoStb3XgjonmoBxb9IzcKCKrnxc", credit: "中国中车 / 公开报道", cap: "复兴号 CR450 动车组样车" },
    crh380a: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/X2DybPtzooBUlqxb8IPcHP3knRb", credit: "铁路摄影 / 公开资料", cap: "和谐号 CRH380A 高速动车组" },
    crh380b: { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/M70nbNV4MorTuDxa42fc8Za3nAc", credit: "下关站铁路摄影", cap: "和谐号 CRH380B 高速动车组" },

    /* 故障与技术配图：部位资料图 + 技术实拍 */
    "fault-traction": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/PmqnbrWfYoS7OsxulLVcBYC7n0c", credit: "百科 / 公开资料", cap: "8K 型机车的转向架与牵引电机（资料图）" },
    "fault-pantograph": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Udefbu4AUom2cSx0wLbctbcbnve", credit: "中国大百科 · 受电弓词条", cap: "受电弓弓头与接触网（资料图）" },
    "fault-brake": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OoJ2bEkqxosLkWxM4GSc4pSbnFW", credit: "公开报道", cap: "机务段检查机车制动与走行部（资料图）" },
    "fault-wheel": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/YDJrbzLiVoQwrxx9Jh8cd4YwnP4", credit: "公开资料", cap: "机车车轮踏面与轮对（资料图）" },
    "fault-tcms": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/C50vbLhoSoEJ0ixUbOScUgT2nCe", credit: "公开资料", cap: "HXD1D 司机室操纵台与显示屏（资料图）" },
    "tech-pmsm": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/I0PXbMHfKo4B7ZxRrhMc8pmXn9d", credit: "中新网", cap: "中车株洲电机 TQ800 永磁同步牵引电机" },
    "tech-sic": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/IYG9btRp8o9YPPxGD7dc70ZUngR", credit: "中车时代 / 公开资料", cap: "基于碳化硅器件的牵引变流器样机" },
    "tech-hydrogen": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ZanXb19HroLoh1xnT2dcENAPnkc", credit: "中车大同", cap: "“宁东号”氢动力机车，中车大同" },
    "tech-battery": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NPXjbBVA0oC2LRxegWwcvPYAnHc", credit: "中车株机 / 公开资料", cap: "大功率双源制电力调车机车，中车株机" },
    "tech-autodrive": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/KEa2bQnm5oM8tHxh9UTc79dRnqg", credit: "中车株机 / 公开资料", cap: "“神24”六节编组电力机车" },
    "tech-phm": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NFIGboEEFoN3q4xLC09cia5Hnuf", credit: "公开资料", cap: "6A 系统走行部轴温监测界面" },
    "tech-heavyhaul": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/J4vJbVWbFozjYKx048RcZ1mHnuU", credit: "中国铁路", cap: "大秦线 2 万吨电煤列车" },
    "tech-5gr": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OqycbtncVoHTN7xOOCjciCAbnFc", credit: "人民图片", cap: "5G+AI 智慧机务系统首台机车，HXD3D" },
    "tech-lightweight": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/C6jpbrb4PodumYxnIoyc3JxynBd", credit: "下关站 / ?66539", cap: "FXN3C 型内燃机车，内电统一平台" },
    "latest-fxd2ba": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RnwMbs992ozpbexi8pfcxkognub", credit: "中车大同 / 公开报道", cap: "FXD2BA 型电力机车牵引货运列车驶出太焦线" },
    "latest-chile": { url: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RnqjbT8IForE6nx4FPocy7wpnJd", credit: "中国中车", cap: "出口智利氢燃料混合动力机车，2025 年首航" }
  },

  /* ------------------------------------------------------------------ 三幕 */
  acts: [
    {
      id: "history",
      no: "第一幕",
      name: "发展史",
      question: "为什么换动力？",
      share: "48%",
      claim: "每一次换动力，都是一次系统重装。",
      sub: "换掉的不只是发动机，还有传动、操纵、检修，和司机的知识结构。",
      paras: [
        "中国机车七十余年的历史，说到底是一部动力革命史。动力的每一次更换，都会连带改掉传动方式、操纵方式、检修方式，最后改掉司机的知识结构：烧煤的年代靠火色和声音判断，烧油的年代靠仪表和烟色，用电的年代靠显示屏和数据。"
      ],
      closing: "五次换动力，换掉的是同一件东西：人跟机器之间的接口。"
    },
    {
      id: "faults",
      no: "第二幕",
      name: "常见故障",
      question: "换完之后，坏在哪？",
      share: "14%",
      claim: "故障没有消失，只是换了地方。",
      sub: "把三代机车的故障谱叠在一起，能看到一条清晰的迁移线：从人的体力，到机械的磨损，再到数据与算法。",
      paras: [
        "为什么把故障放在历史和技术中间？因为每一代技术，都是在对上一代故障的回应中长出来的。故障是历史的脚注，也是技术的靶子。蒸汽时代最怕汽水共腾和摇连杆瓦发热，内燃时代最怕拉缸抱缸和增压器喘振，交流时代最怕 IGBT 击穿和网络中断——车换了，怕的东西也换了。"
      ]
    },
    {
      id: "tech",
      no: "第三幕",
      name: "新技术",
      question: "下一代在解决什么？",
      share: "38%",
      claim: "所有新技术，都是对某个具体故障的回应。",
      breakAtComma: true,
      sub: "按“技术要解决什么问题”组织，不按时间。每项先讲为什么出现，再讲中国做到什么程度，最后讲它现在卡在哪里。",
      paras: [
        "这一章不按时间排，按问题排。宣传口径里的技术都是优点，工程视角里的技术都是取舍，后者才值得写进内容。六个方向、九项技术，一条暗线贯穿其中：所有技术都在把机车从“机械产品”变成“数据产品”。"
      ]
    }
  ],

  /* -------------------------------------------------------------- 五个时代 */
  eras: [
    {
      id: "steam",
      no: "01",
      name: "蒸汽时代",
      years: "1952—1988",
      title: "从修车开始",
      theme: "paper",
      accent: "copper",
      oneline: "新中国的第一台机车，是从拆一台旧车开始的。",
      paras: [
        "1949 年接手的是一份烂摊子。全国铁路上的蒸汽机车来自多个国家、数十种型号，配件互不通用，图纸残缺，业内叫它“万国机车博览会”。能动的车不多，能修的车更少——所以第一步不是设计，而是把旧车拆开、测绘、修复、仿制。",
        "这条路常被低估。测绘仿制看着不体面，却逼着第一批技术人员把锅炉、汽机、阀动装置、走行部一寸一寸量清楚，把材料、工艺、公差这些最基础的东西建立起来。没有这一步，后面的自主设计无从谈起。四个车型随即分工：解放解决有无，建设解决好用，前进解决拉得多，人民解决拉得快。",
        "动力链是锅炉—过热器—汽机—动轮，锅炉压力 1.5 MPa 级，动轮直径 1.5 米上下。数字背后是一整套人力系统：一个乘务班三个人，司机操纵瞭望，副司机检查协助，司炉焚火。火床要薄撒匀铺，厚了缺氧、薄了漏风，汽压就守不住；一个班烧掉数吨煤，沿途还要上水、软水、洗炉、防冻。",
        "这一代的高发问题全长在这套系统上：汽水共腾、水位表失灵、安全阀起座、摇连杆瓦发热、给水器不工作、撒砂失效导致空转。车上没有传感器，全靠司炉看火色、司机听声音、副司机摸轴箱温度——经验就是唯一的诊断系统。"
      ],
      chain: ["锅炉", "过热器", "汽机", "动轮"],
      chainNote: "机械传动，一条链到底；人直接挂在链上",
      ledger: {
        why: "旧车来自数十国、数十型，配件不通用，只能拆开测绘、修复、仿制。",
        change: [
          "传动：机械直连，锅炉—过热器—汽机—动轮",
          "操纵：三人一班，司炉焚火决定汽压",
          "检修：看火色、听声音、摸轴箱温度",
          "知识：经验就是唯一的诊断系统"
        ],
        legacy: "蒸汽把“人”绑在了动力系统上。要解开这个绑定，只能换动力。"
      },
      kpis: [
        { value: "1952", label: "首台自主蒸汽机车" },
        { value: "1.5 MPa", label: "锅炉压力" },
        { value: "3 人", label: "一个乘务班" },
        { value: "2005", label: "最后一台运用车" }
      ],
      models: [
        { name: "解放型 JF", year: "1952·四方", spec: "1-4-1，货运/通用", note: "第一台自主制造蒸汽机车，首台称“八一号”", photo: "jf", drive: "蒸汽", use: ["货运", "通用"] },
        { name: "建设型 JS", year: "1957·大连", spec: "1-4-1，货运", note: "解放型的改进，干线货运主力之一", photo: "js", drive: "蒸汽", use: ["货运"] },
        { name: "前进型 QJ", year: "1956 试制 / 1966 定名", spec: "1-5-1，重载货运", note: "产量最大的蒸汽机车，累计约 4700 台", photo: "qj", drive: "蒸汽", use: ["货运"] },
        { name: "人民型 RM", year: "1958·四方", spec: "1-4-1，客运", note: "客运主力，速度与舒适性较货运型改善", photo: "rm", drive: "蒸汽", use: ["客运"] }
      ],
      transition: "蒸汽把“人”绑在了动力系统上。要解开这个绑定，只能换动力。"
    },
    {
      id: "diesel",
      no: "02",
      name: "内燃时代",
      years: "1958—2000 年代",
      title: "把锅炉换成柴油机",
      theme: "warm",
      accent: "copper",
      oneline: "柴油机转速高、扭矩小，中间必须有一套传动——中国在这里同时走了两条路。",
      paras: [
        "电传动是柴油机带主发电机，电送给牵引电机；液力传动靠传动箱里的油流传递扭矩。电传动重、贵，但牵引特性好、调速平滑、易多机重联，适合干线重载；液力传动轻、便宜、启动冲击小，适合调车和小运转。两条路线并行多年，最后电传动在干线胜出，液力退到调车与工程车。这不是技术优劣的简单判断，是运用场景的取舍。",
        "1958 年大连研制“巨龙型”，1964 年定型为东风型，参照苏联 TE3，装两台柴油发电机组，是中国内燃机车的原点。此后东风家族不断分化：DF4 用 16V240ZJ、2430 kW 级，1969 年试制、1974 年批产后铺向全国；DF4B 在 1984 年推出，客货两型大批量生产，成为很多机务段几代人的共同记忆。它的意义不只是数量，而是把检修、备件、乘务培训三套体系全部标准化了。",
        "另一个方向是速度。DF11 用 16V280ZJ、3680 kW、构造速度 170 km/h，是中国准高速客运的探路者；1990 年代提速，DF11 加 DF4D 客运型把旅客列车从 100 km/h 级推到 140 至 160 km/h 级。1980 年代引进的 ND5 则是另一面镜子：通用电气 C36-7，1984 至 1986 年分批到位 220 台，可靠性、检修周期、人机工程给当时的机务系统很强冲击——原来一台车可以这么少坏、这么好修。",
        "代价藏在柴油机里。早期国产机的缸套穴蚀、拉缸抱缸、增压器喘振与超速、喷油器卡滞、调速器飞车非常集中，原因不神秘：材料、热处理、加工精度、装配工艺都还在爬坡。弥补靠检修体系——缩短周期、增加临修、加强备件，用管理去抵消可靠性不足。这套“以修补造”撑了几十年，也埋下“重检修、轻设计”的惯性，直到和谐时代引进平台才真正扭过来。"
      ],
      chain: ["柴油机", "主发电机", "牵引电机", "动轮"],
      chainNote: "电传动：柴油机不直接驱动车轮，先发电、再牵引",
      ledger: {
        why: "蒸汽要背煤背水、要人焚火；柴油机同时给出了更高的能量密度和更少的体力。",
        change: [
          "传动：电传动与液力传动两条路线并行",
          "运用：干线胜出电传动，液力退到调车与工程车",
          "体系：检修、备件、乘务培训三套标准化",
          "知识：从看火色，转为看仪表与烟色"
        ],
        legacy: "内燃解开了“背煤背水”，却没解开“背燃料”。山区长隧，答案在接触网。"
      },
      kpis: [
        { value: "2430 kW", label: "DF4" },
        { value: "170 km/h", label: "DF11" },
        { value: "220 台", label: "ND5" },
        { value: "40 年", label: "东风主线" }
      ],
      models: [
        { name: "东风型 DF", year: "1958 研制 / 1964 定型", spec: "两台柴油发电机组，直—直流", note: "中国内燃机车起点，参照苏联 TE3", photo: "df", drive: "内燃", use: ["货运", "通用"] },
        { name: "DF4", year: "1969 试制 / 1974 批产", spec: "16V240ZJ，2430 kW 级", note: "产量极大，多代司机的“母型车”", photo: "df4", drive: "内燃", use: ["货运"] },
        { name: "DF4B", year: "1984", spec: "DF4 改进型，客货两型", note: "可靠性提升，全面铺开", photo: "df4b", drive: "内燃", use: ["货运", "客运"] },
        { name: "DF11", year: "1992·戚墅堰", spec: "16V280ZJ，3680 kW，170 km/h", note: "准高速客运的探路者", photo: "df11", drive: "内燃", use: ["客运"] },
        { name: "ND5", year: "1984—1986 进口", spec: "GE C36-7，220 台", note: "可靠性与人机工程的一面镜子", photo: "nd5", drive: "内燃", use: ["货运"] }
      ],
      transition: "内燃解开了“背煤背水”，却没解开“背燃料”。山区长隧，答案在接触网。"
    },
    {
      id: "dc-electric",
      no: "03",
      name: "直流电力",
      years: "1958—2007",
      title: "韶山家族与山区铁路",
      theme: "cool",
      accent: "steel",
      oneline: "中国的货运量大、线路长、山区比例高，电力几乎是唯一解。",
      paras: [
        "内燃机车在长陡坡和连续隧道前吃力：功率受柴油机限制，隧道里排烟困难，能耗成本高。电力机车从接触网取能，车上不用背燃料，单机功率可以做得高，还能再生制动。对成昆、宝成这类线路，电力几乎是唯一解。1958 年株洲田心试制 6Y1，引进苏联 H60 技术，1968 年定型为韶山 1 型——这是中国电力机车的起点，也是“引进一台、学一套”的典型。",
        "韶山谱系不是按功率一条线排下来的，而是按线路分化的。山区要曲线通过能力，就有了 Bo-Bo-Bo 三转向架的 SS7；重载要大粘着重量，就有了 8 轴的 SS4；提速要轻量化与高速稳定性，就有了 4 轴的 SS8。同一代技术，被线路条件逼出了不同形态。SS4 与 SS4G 是这条线上分量最重的一支，8 轴、6400 kW，配合大秦线重载，成为煤运通道主力；SS4G 做了大量国产化改进，把早期进口件的短板一点点补上。",
        "1987 年从法国阿尔斯通引进的 8K，是一台改变认知的车：相控调压、晶闸管、微机控制、模块化设计，还有一整套匹配的检修理念。在此之前，中国电力机车的思路偏“机械调压加大电流”，8K 让人第一次看到“用电子器件精确控制牵引”能做到什么程度。同期的日本 6K、苏联 8G 也各有一课——引进车在这里的角色不是替代，是教材。顺着这条线，1996 年株洲的 AC4000 交流传动原型车，把交—直—交的门推开了一条缝。",
        "直流电机有换向器和碳刷：功率越大，换向越难，环火风险越高；碳刷要定期更换，碳粉污染绝缘；单轴功率有物理上限。调压也到了尽头——有级调压冲击大、触点磨损快，相控调压功率因数低、谐波大。要再往上，必须换成交流传动，让逆变器去控制频率和电压。这不是改良，是换代。"
      ],
      chain: ["接触网", "主变压器", "调压", "直流牵引电机"],
      chainNote: "取能方式改了，但电机仍是直流、调压仍有级",
      ledger: {
        why: "货运量大、线路长、山区比例高；长陡坡与连续隧道里，内燃又慢又费。",
        change: [
          "取能：从接触网受流，车上不背燃料",
          "功率：单机功率可以做高，还能再生制动",
          "形态：同一代技术按线路分化出三轴、八轴、四轴",
          "知识：从看仪表，转为看显示屏与数据"
        ],
        legacy: "换向器、碳刷与有级调压都到了物理尽头；再往上，必须换交流传动。"
      },
      kpis: [
        { value: "6400 kW", label: "SS4" },
        { value: "8 轴", label: "重载" },
        { value: "170 km/h", label: "SS8" },
        { value: "1996", label: "AC4000 原型" }
      ],
      models: [
        { name: "SS1", year: "1958 试制 / 1968 定型", spec: "6 轴，3800 kW 级", note: "中国电力机车起点，32 级有级调压", photo: "ss1", drive: "电力", use: ["货运", "通用"] },
        { name: "SS3", year: "1978", spec: "6 轴，4000 kW 级", note: "西南山区主力，成昆、宝成的经典形象", photo: "ss3", drive: "电力", use: ["货运"] },
        { name: "SS4 / SS4G", year: "1985 / 1990 年代改进", spec: "8 轴，6400 kW", note: "大秦线主力，国产化后可靠性提升", photo: "ss4", drive: "电力", use: ["货运"] },
        { name: "SS7 系列", year: "1992 起", spec: "Bo-Bo-Bo，4800 kW 级", note: "三转向架，专为小半径曲线", photo: "ss7", drive: "电力", use: ["货运", "客运"] },
        { name: "SS8", year: "1994", spec: "4 轴 Bo-Bo，3600 kW", note: "首台 170 km/h 级客运电力机车", photo: "ss8", drive: "电力", use: ["客运"] },
        { name: "SS9", year: "1998", spec: "6 轴 Bo-Bo-Bo，4800 kW", note: "170 km/h，支撑干线客运提速", photo: "ss9", drive: "电力", use: ["客运"] }
      ],
      transition: "门被推开一条缝，真正把门撞开的，是 2004 年之后的三套平台。"
    },
    {
      id: "harmony",
      no: "04",
      name: "和谐时代",
      years: "2006—2017",
      title: "交—直—交与重载成型",
      theme: "silver",
      accent: "steel",
      oneline: "三个技术来源、三种设计哲学，同时在中国落地。",
      paras: [
        "2004 年起，铁道部推动引进消化吸收再创新，把世界主流的三套交流传动机车平台引进来：株洲对接西门子做 HXD1，大同对接阿尔斯通做 HXD2，大连对接东芝做 HXD3。换代是彻底的：IGBT 交—直—交变流、异步牵引电机、微机网络控制（TCMS）、CCB II 微机制动、驱动单元与空心轴传动、模块化车体；国产化率从整机进口一路推到 90% 以上。",
        "三个平台落地后迅速分化成一棵树：HXD1B、HXD1C 是 6 轴 7200 kW 干线货运，HXD1D 转向客运；HXD2B、HXD2C 补齐大同平台；HXD3B 做到 6 轴 9600 kW，HXD3C 客货两用并带列车供电，HXD3D 是 160 km/h 客运型。内燃侧同步换代，HXN3 用 EMD 技术，HXN5 用通用电气技术。谱系扩张带来的不只是运力，还有运用上的灵活性：同一套检修、培训、备件，可以覆盖货运、客运、调车。",
        "交—直—交到底改了什么？链条是：接触网单相交流进主变压器，网侧变流器整流成直流，中间回路储能稳压，电机侧逆变器把直流变成频率、电压都可调的交流，驱动异步牵引电机。关键变化有三点：牵引特性从“有级”变成“无级”，启动平稳、粘着利用好；再生制动成为常规能力，重载下坡经济性明显；控制从“开关逻辑”变成“算法”，矢量控制、粘着控制、防空转都进了软件。",
        "大秦线在 2000 年代中期实现 2 万吨组合列车常态化。2 万吨不是把车厢接长，它受三个条件约束：车钩强度、制动波速、纵向冲动。解决办法是分布式动力加同步操控——主控在头部，中部、尾部各挂从控，靠 Locotrol 把操纵指令同步过去，让牵引与制动沿长度分布，车钩力被摊薄，制动波速问题也被缓解。HXD1、HXD2 的 8 轴 9600 kW，就是为这个场景准备的。",
        "遗产是技术能力，一整条链在中国落地，配套产业跟着起来，此后中国能自己设计平台；遗留问题也很清楚：三个平台并存，备件不通用、检修标准不统一、互联互通困难。一台 HXD1 的故障逻辑和一台 HXD3 完全不是一套语言。这直接催生了下一代——统一标准、统一平台。"
      ],
      chain: ["接触网", "主变压器", "网侧变流器", "中间回路", "电机侧逆变器", "异步牵引电机"],
      chainNote: "交—直—交：频率与电压都由逆变器说了算",
      ledger: {
        why: "2004 年起引进三套交流传动平台，把“换代”一次做完，而不是继续改良直流。",
        change: [
          "传动：IGBT 交—直—交，异步牵引电机",
          "控制：从开关逻辑变成算法，矢量控制进软件",
          "国产化：从整机进口推到 90% 以上",
          "组织：分布式动力加同步操控，2 万吨常态化"
        ],
        legacy: "三套平台并存，备件不通用、标准不统一、互联互通困难——这直接催生了下一代。"
      },
      kpis: [
        { value: "9600 kW", label: "HXD1 / HXD2" },
        { value: "90%+", label: "国产化率" },
        { value: "2 万吨", label: "大秦线" },
        { value: "3 套", label: "并存平台" }
      ],
      models: [
        { name: "HXD1", year: "株洲 + 西门子", spec: "2×Bo-Bo（8 轴），9600 kW", note: "重载货运，大秦线主力", photo: "hxd1", drive: "电力", use: ["货运"] },
        { name: "HXD2", year: "大同 + 阿尔斯通", spec: "2×Bo-Bo（8 轴），9600 kW", note: "重载货运", photo: "hxd2", drive: "电力", use: ["货运"] },
        { name: "HXD3", year: "大连 + 东芝", spec: "Co-Co（6 轴），7200 kW", note: "干线货运主力", photo: "hxd3", drive: "电力", use: ["货运"] },
        { name: "和谐号 CRH380A", year: "2010·四方", spec: "8 节编组，350 km/h 运营", note: "2010 年京沪先导段试验 486.1 km/h，当时中国铁路的速度纪录", photo: "crh380a", drive: "电力", use: ["客运"] },
        { name: "和谐号 CRH380B", year: "2011·唐车 / 长客", spec: "8 节编组，350 km/h 运营", note: "我国数量最多的高速动车组家族之一，另有高寒型跑哈大线", photo: "crh380b", drive: "电力", use: ["客运"] },
        { name: "HXN3 / HXN5", year: "EMD / 通用电气技术", spec: "4600 kW 级", note: "内燃侧同步换代", photo: "hxn3", drive: "内燃", use: ["货运"] }
      ],
      transition: "从“能造”到“会定标准”，中间隔着的就是这一堆不通用。"
    },
    {
      id: "fuxing",
      no: "05",
      name: "复兴与智能",
      years: "2017 至今",
      title: "从造车到定标准",
      theme: "dark",
      accent: "hydrogen",
      oneline: "这一代的核心不是某一项新技术，而是平台化。",
      paras: [
        "2017 年 6 月复兴号中国标准动车组上线，标志中国铁路装备从“按别人的标准造”转向“按自己的标准造”。2018 年底至 2019 年，CR200J 动力集中动车组投入运用，动力车为 FXD1-J 与 FXD3-J 系列，把动力集中模式重新带回客运主线。复兴型机车分 FXD（电力）与 FXN（内燃）两条命名线，核心不是某一项新技术，而是平台化：内电统一平台、模块化设计、互联互通、部件通用。",
        "神 24 是另一种极限。2020 年 7 月 29 日在中车株机下线，六节固定重联、24 轴，单机功率 28800 kW、牵引力 2280 kN，最高运行时速 120 km/h，可在 12‰ 坡道单机牵引万吨，2021 年在神朔铁路上线。它刷新了单机功率、单机牵引力、机车长度、轴数多项世界纪录。价值不只在功率：六节可 16、20、24 轴灵活编组，自动唤醒、自动起车、调速、停车，北斗差分定位把停靠误差压到 0.5 米级。",
        "内燃侧也没有退场。2024 年 8 月，首批 FXN3C 干线货运内燃机车在临哈线投入运用，装 12V265C 型柴油机，装车功率 3500 kW，是国内首款达到 EPA Tier Ⅲ 排放水平的内燃机车，带远程数据传输、故障统计与智能诊断；它采用内电统一平台驱动装置，模块化设计，部件通用。无网区、支线、调车、应急、军运长期需要自带动力的车，FXN3C 的意义是把内燃车也拉进平台化与智能化体系。",
        "最本质的变化是机车的定义变了。过去一台车就是一台动力设备，坏了修、修了跑；现在一台车是一个带传感器的节点：TCMS 采集状态，6A 做安全监测，CMD 回传地面，北斗定位，智能辅助驾驶给操纵建议。评价一台车的标准也跟着变——不只看功率、牵引力、可靠性，还要看数据开放程度、诊断准确率、能不能接进地面运维系统。"
      ],
      chain: ["接触网", "变流", "牵引电机", "TCMS / 6A / CMD"],
      chainNote: "链尾多了一段：车上的状态数据，开始往下走",
      ledger: {
        why: "三套平台的不通用，逼出统一标准、统一平台——从按别人的标准造，到按自己的标准造。",
        change: [
          "标准：复兴号中国标准动车组，标准先行",
          "平台：内电统一平台、模块化设计、部件通用",
          "极限：神 24 把单机功率与牵引力推到新量级",
          "定义：车从动力设备，变成带传感器的节点"
        ],
        legacy: "评价一台车的标准变了：数据开放程度、诊断准确率、能不能接进地面运维系统。"
      },
      kpis: [
        { value: "28800 kW", label: "神 24" },
        { value: "2280 kN", label: "牵引力" },
        { value: "0.5 米", label: "停靠误差" },
        { value: "3500 kW", label: "FXN3C" }
      ],
      models: [
        { name: "复兴号 CR400AF", year: "2017·四方", spec: "8 节编组，350 km/h 商业运营", note: "首列中国标准动车组，2017 年 6 月京沪线首发", photo: "cr400af", drive: "电力", use: ["客运"] },
        { name: "复兴号 CR200J", year: "2019·唐车 / 浦镇", spec: "动力集中，160 km/h", note: "俗称“绿巨人”，普速线不换挂直接升级", photo: "cr200j", drive: "电力", use: ["客运"] },
        { name: "复兴号 CR450", year: "2024 样车", spec: "试验 450 km/h，运营 400 km/h", note: "目前世界上跑得最快的高铁，还在试验验证", photo: "cr450", drive: "电力", use: ["客运"] },
        { name: "神 24", year: "2020·株机", spec: "24 轴，28800 kW，2280 kN", note: "单机功率与牵引力的多项世界纪录", photo: "shen24", drive: "电力", use: ["货运"] },
        { name: "FXN3C", year: "2024·大连", spec: "12V265C，3500 kW，Tier Ⅲ", note: "内燃车的平台化答卷", photo: "fxn3c", drive: "内燃", use: ["货运"] },
        { name: "FXD1-J / FXD3-J", year: "2018—2019", spec: "动力集中动车组动力车", note: "CR200J 的动力源", photo: "fxd1j", drive: "电力", use: ["客运"] },
        { name: "FXD 系列", year: "2017 起", spec: "电力机车统一平台", note: "标准化、模块化、互联互通", photo: "fxd", drive: "电力", use: ["通用"] }
      ],
      transition: "车越来越像一台带轮子的计算机。它坏的方式，也跟着变了。"
    }
  ],

  /* ------------------------------------------------------- 五个时代速览表 */
  eraTable: [
    { name: "蒸汽", years: "1952—1988", power: "锅炉蒸汽机、机械传动", models: "解放、建设、前进、人民", keys: "仿制、焚火、退场" },
    { name: "内燃", years: "1958—2000 年代", power: "柴油机、电传动或液力传动", models: "东风型、DF4B、DF11", keys: "两条路线、干线主力" },
    { name: "直流电力", years: "1958—2007", power: "直流牵引电机、有级或相控调压", models: "SS1、SS3、SS4、SS8、SS9", keys: "山区、重载、提速" },
    { name: "和谐", years: "2006—2017", power: "交—直—交、异步电机", models: "HXD1、HXD2、HXD3、CRH380A、CRH380B", keys: "引进、国产化、2 万吨" },
    { name: "复兴与智能", years: "2017 至今", power: "交—直—交升级、永磁、氢能", models: "FXD、CR400AF、CR200J、CR450、神 24", keys: "标准化、平台化、无人" }
  ],

  /* ------------------------------------------------------------ 第二幕 故障 */
  faultSources: [
    { no: "01", name: "磨耗", text: "轮对、闸瓦、滑板、碳刷、齿轮。凡是接触就有磨耗，磨耗到限就是故障。" },
    { no: "02", name: "绝缘", text: "高压、油污、粉尘、潮湿。绝缘一低，污闪与击穿就跟着来。" },
    { no: "03", name: "热", text: "轴承、变流器、柴油机、制动盘。温度是绝大多数故障的第一信号。" },
    { no: "04", name: "振动与冲击", text: "踏面擦伤、多边形磨耗、纵向冲动。它既制造故障，也暴露故障。" },
    { no: "05", name: "控制与信号", text: "传感器、网络、软件。这一源不产生磨损，但会让车“不知道自己坏了”。" }
  ],

  faultSystems: [
    {
      id: "traction",
      name: "牵引传动",
      typical: "牵引电机轴承温度高、绝缘低、速度传感器失效；变流器 IGBT 击穿、直流母线过压、水冷泄漏",
      gen: "直流—交流",
      risk: "机破、牵引力丢失",
      level: "高",
      cardId: "bearing-temp", photo: "fault-traction"
    },
    {
      id: "current",
      name: "高压受流",
      typical: "滑板磨耗到限、弓头变形、自动降弓装置动作、绝缘子污闪、主断路器合不上",
      gen: "全代际",
      risk: "失去电源、弓网事故",
      level: "高",
      cardId: "pantograph", photo: "fault-pantograph"
    },
    {
      id: "brake",
      name: "制动与空气",
      typical: "空压机打风慢、干燥器失效冻结、制动缸漏风、自然制动、防滑器故障",
      gen: "全代际，冬季高发",
      risk: "制动失效、踏面损伤",
      level: "高",
      cardId: "brake-leak", photo: "fault-brake"
    },
    {
      id: "running",
      name: "走行部",
      typical: "踏面擦伤与剥离、多边形磨耗、轮径差超限、轴箱轴承温度高、齿轮箱漏油",
      gen: "全代际，重载与高速放大",
      risk: "脱轨风险",
      level: "红线",
      cardId: "tread", photo: "fault-wheel"
    },
    {
      id: "control",
      name: "控制与信号",
      typical: "TCMS 通信中断、LKJ 故障、机车信号掉码、6A 误报、蓄电池亏电",
      gen: "交流—智能",
      risk: "降级运行、停运",
      level: "中高",
      cardId: "tcms", photo: "fault-tcms"
    }
  ],

  faultCards: [
    {
      id: "bearing-temp",
      title: "牵引电机轴承温度高",
      systemId: "traction",
      system: "牵引传动",
      symptom: "轴温报警，或温升速率明显异常，常伴异音、振动；同一转向架其他轴温正常。",
      cause: "润滑脂失效或加注过量、密封失效进污、轴承游隙异常、冷却风道堵塞、持续超负荷运行。",
      action: "降功率、惰行观察；就近站停车检查；温度持续上升时按规程切除该电机，不盲目复位。",
      prevent: "按周期补脂换脂、风道清洁；看温升速率与趋势，而不是只看单点值。",
      techIds: ["pmsm", "phm"]
    },
    {
      id: "pantograph",
      title: "受电弓滑板磨耗到限",
      systemId: "current",
      system: "高压受流",
      symptom: "滑板厚度接近限值；弓网拉弧、异音；自动降弓装置动作。",
      cause: "接触网硬点、滑板材质与网匹配不当、弓头弹簧压力异常、异物打击。",
      action: "停车检查弓头与滑板，更换滑板；确认自动降弓装置与绝缘子状态后再升弓。",
      prevent: "弓网检测；按磨耗速率换滑板，而不是按固定周期换。",
      techIds: ["phm"]
    },
    {
      id: "brake-leak",
      title: "制动缸漏风与自然制动",
      systemId: "brake",
      system: "制动与空气",
      symptom: "制动缸压力不缓解、闸瓦抱轮、轮温偏高、起车困难。",
      cause: "分配阀故障、管路接头泄漏、缓解弹簧失效、低温冻结。",
      action: "隔离该车制动、限速运行；到段分解检修，禁止带闸运行。",
      prevent: "干燥器维护、冬季保温排水；检修时做泄漏试验。",
      techIds: ["phm", "heavy-haul"]
    },
    {
      id: "tread",
      title: "踏面擦伤与多边形磨耗",
      systemId: "running",
      system: "走行部",
      symptom: "周期性振动与异音，频率随速度变化；踏面凹坑、剥离，轮径差超限。",
      cause: "防空转或防滑器失效、制动过强、粘着条件差（雨雪、油污）。",
      action: "限速回送、镟修；超限按规程处理，不得带病运行。",
      prevent: "防空转与防滑控制、撒砂系统维护、避免低速长时间滑行。",
      techIds: ["phm", "heavy-haul", "lightweight"]
    },
    {
      id: "tcms",
      title: "TCMS 通信中断",
      systemId: "control",
      system: "控制与信号",
      symptom: "显示屏丢节点、故障代码刷新，部分控制功能失效或降级。",
      cause: "网线或连接器松动、电磁干扰、网关与节点模块故障、供电异常。",
      action: "按降级模式运行，隔离故障节点；到段检查连接器与屏蔽接地。",
      prevent: "连接器防松、线束固定、屏蔽接地检查、软件版本一致。",
      techIds: ["sic", "auto-drive", "5gr", "phm"]
    }
  ],

  spectrum: [
    {
      id: "steam",
      name: "蒸汽 1952—1988",
      short: "蒸汽时代",
      from: 1952,
      to: 1988,
      top: ["汽水共腾", "水位表失灵", "安全阀起座"],
      all: "汽水共腾、水位表失灵、安全阀起座、摇连杆瓦发热、给水器不工作、撒砂失效",
      risk: "全靠人的感官与经验，没有预警",
      worst: "这一代最怕汽压守不住，而车上没有任何仪表能替你先知道。"
    },
    {
      id: "diesel",
      name: "内燃 1958—2000 年代",
      short: "内燃时代",
      from: 1958,
      to: 2005,
      top: ["缸套穴蚀", "拉缸抱缸", "增压器喘振与超速"],
      all: "缸套穴蚀、拉缸抱缸、增压器喘振与超速、喷油器卡滞、调速器飞车",
      risk: "检修体系被拉长，“以修补造”",
      worst: "这一代最怕柴油机在高负荷下先坏，只能用更短的检修周期去补。"
    },
    {
      id: "dc",
      name: "直流电力 1958—2007",
      short: "直流电力",
      from: 1958,
      to: 2007,
      top: ["调压开关触点烧损", "碳刷磨耗与环火", "换向器烧蚀"],
      all: "调压开关触点烧损、碳刷磨耗与环火、换向器烧蚀、绝缘污闪",
      risk: "电器故障占比上升",
      worst: "这一代最怕碳刷与换向器先出问题：功率越大，换向越难。"
    },
    {
      id: "harmony",
      name: "和谐 2006—2017",
      short: "和谐时代",
      from: 2006,
      to: 2017,
      top: ["IGBT 击穿", "直流母线过压", "TCMS 通信中断"],
      all: "IGBT 击穿、直流母线过压、水冷泄漏、TCMS 通信中断",
      risk: "软件与网络成为新故障源",
      worst: "这一代最怕一个功率器件或一段网络，让整车同时失去牵引与判断。"
    },
    {
      id: "fuxing",
      name: "复兴与智能 2017—",
      short: "复兴与智能",
      from: 2017,
      to: 2030,
      top: ["传感器漂移", "定位失效", "数据链路中断"],
      all: "传感器漂移、定位失效、数据链路中断、误报漏报、模型漂移",
      risk: "责任边界变得模糊",
      worst: "这一代最怕的不是硬件，是“系统说没事”。"
    }
  ],

  principles: [
    { name: "先通后复", text: "先恢复运行，再彻底修复。干线上一列车停在区间，代价比一个部件大得多。" },
    { name: "先简后繁", text: "先查保险、开关、插头、连接器，再动大部件。多数“疑难故障”最后坏在一个接头上。" },
    { name: "三不", text: "不盲目复位、不擅自切除保护、不带着走行部故障运行。复位会清掉现场，保护是最后一道防线，走行部的异常没有小事。" }
  ],
  redline: "走行部出现异音、异味、异常温升，立即停车检查。这一条没有例外，也没有“跑到前方站再说”的余地。",

  /* ----------------------------------------------------- 三步故障诊断器 */
  diagnose: {
    title: "三步判断，先看现象",
    sub: "选择系统与现象，得到“最可能的三个原因、先做什么、要不要停车”。它不替你诊断，只训练判断顺序。",
    disclaimer: "科普演示，不作为维修依据。现场处置以本局规程与随车技术文件为准。",
    steps: ["系统", "现象", "结果"],
    systems: [
      {
        id: "traction",
        name: "牵引传动",
        techIds: ["pmsm", "phm"],
        risk: "轴温持续上升可能烧损轴承、抱轴，极端情况下切轴；变流器故障会直接丢失牵引力。",
        symptoms: [
          {
            label: "轴温报警，或温升速率明显异常",
            causes: ["润滑脂失效或加注过量", "密封失效进污", "冷却风道堵塞"],
            first: "降功率、惰行观察，记录温升速率与同一转向架其他轴温。",
            stop: "就近站停车检查"
          },
          {
            label: "牵引力下降，或整车主传动失效",
            causes: ["变流器 IGBT 击穿", "直流母线过压", "牵引电机绝缘低"],
            first: "读取故障代码与变流器状态，按降级模式运行，不盲目复位。",
            stop: "停车（伴随异味、冒烟时立即停车）"
          },
          {
            label: "冷却液渗漏，或水冷系统报警",
            causes: ["水冷管路接头泄漏", "水泵或风机异常", "散热器堵塞"],
            first: "降功率运行，确认液位与渗漏点，避免缺水干烧。",
            stop: "就近站停车"
          },
          {
            label: "绝缘报警，或车顶出现污闪",
            causes: ["绝缘子污闪", "碳粉与粉尘污染", "受潮"],
            first: "断电、清洁与干燥处理，确认绝缘值后再升压。",
            stop: "停车处理"
          },
          {
            label: "异音、振动，且随速度变化",
            causes: ["轴承游隙异常", "齿轮或联轴节损伤", "电机固定松动"],
            first: "降速观察，记录振动频率与速度的对应关系。",
            stop: "停车检查"
          }
        ]
      },
      {
        id: "current",
        name: "高压受流",
        techIds: ["phm"],
        risk: "持续拉弧会烧损弓头、击穿绝缘，严重时自动降弓、被迫停运。",
        symptoms: [
          {
            label: "滑板厚度接近限值",
            causes: ["接触网硬点", "滑板材质与网匹配不当", "弓头弹簧压力异常"],
            first: "停车检查弓头与滑板，按磨耗速率更换滑板。",
            stop: "停车"
          },
          {
            label: "弓网拉弧、异音",
            causes: ["接触网硬点或离线", "滑板磨耗不均", "弓头变形"],
            first: "降速，观察拉弧位置与发生区间，记录区段。",
            stop: "停车检查"
          },
          {
            label: "自动降弓装置动作",
            causes: ["滑板破损", "弓头受异物打击", "降弓气路泄漏"],
            first: "确认降弓原因，检查弓头、滑板与绝缘子状态。",
            stop: "停车"
          },
          {
            label: "绝缘子污闪",
            causes: ["污秽沉积", "雨雾潮湿", "绝缘子破损"],
            first: "断电、清洁，测量绝缘，确认无破损再恢复。",
            stop: "停车"
          },
          {
            label: "主断路器合不上",
            causes: ["合闸回路故障", "气压不足", "保护未复位"],
            first: "查气压与保护状态，按规程复位一次，仍失败即就地处理。",
            stop: "就地处理，不得带故障升弓"
          }
        ]
      },
      {
        id: "brake",
        name: "制动与空气",
        techIds: ["phm", "heavy-haul"],
        risk: "带闸运行会抱轮、擦伤踏面，持续摩擦可能热切轴，属于走行部红线。",
        symptoms: [
          {
            label: "制动缸压力不缓解",
            causes: ["分配阀故障", "缓解弹簧失效", "管路接头泄漏"],
            first: "隔离该车制动、限速运行，禁止带闸运行。",
            stop: "就近站停车，到段分解检修"
          },
          {
            label: "自然制动，闸瓦抱轮、轮温偏高",
            causes: ["分配阀故障", "低温冻结", "缓解弹簧失效"],
            first: "隔离该车制动，观察轮温，限速运行。",
            stop: "就近站停车"
          },
          {
            label: "空压机打风慢",
            causes: ["空压机效率下降", "干燥器堵塞", "管路泄漏"],
            first: "查泄漏点与干燥器状态，维持总风压力。",
            stop: "降级运行，不停车"
          },
          {
            label: "干燥器失效或冻结",
            causes: ["低温冻结", "排水阀故障", "加热装置失效"],
            first: "保温排水，切换备用干燥器，观察总风露点。",
            stop: "冬季按规程停车处理"
          },
          {
            label: "防滑器故障",
            causes: ["速度传感器失效", "防滑阀卡滞", "线路干扰"],
            first: "隔离防滑功能，限速运行，加强制动观察。",
            stop: "降级运行"
          }
        ]
      },
      {
        id: "running",
        name: "走行部",
        techIds: ["phm", "heavy-haul", "lightweight"],
        risk: "擦伤与多边形磨耗会反向冲击轴承与轨道，继续运行可能扩展为轮对、轴承损伤。",
        symptoms: [
          {
            label: "踏面擦伤，出现周期性振动",
            causes: ["防空转或防滑器失效", "制动过强", "粘着条件差（雨雪、油污）"],
            first: "限速回送，安排镟修，不得带病运行。",
            stop: "立即停车检查"
          },
          {
            label: "多边形磨耗，异音频率随速度变化",
            causes: ["轮对磨耗不均", "制动与粘着控制不良", "镟修周期过长"],
            first: "限速回送，测量轮径差与踏面状态。",
            stop: "立即停车检查"
          },
          {
            label: "轮径差超限",
            causes: ["镟修不一致", "单轮擦伤未处理", "轮对空转打滑"],
            first: "限速回送，按规程处理轮径差。",
            stop: "立即停车检查"
          },
          {
            label: "轴箱轴承温度高",
            causes: ["润滑脂失效", "密封进污", "轴箱游隙异常"],
            first: "立即停车，手摸与测温确认，禁止继续运行。",
            stop: "立即停车检查"
          },
          {
            label: "齿轮箱漏油",
            causes: ["密封失效", "油位过高", "箱体裂纹"],
            first: "补油、观察渗漏速率，到段处理；伴随异音立即停车。",
            stop: "就近站停车检查"
          }
        ]
      },
      {
        id: "control",
        name: "控制与信号",
        techIds: ["sic", "auto-drive", "5gr", "phm"],
        risk: "先是降级运行；若控制与防护同时失效，必须停车，不能靠复位赌一次。",
        symptoms: [
          {
            label: "显示屏丢节点",
            causes: ["网线或连接器松动", "网关与节点模块故障", "供电异常"],
            first: "隔离故障节点，按降级模式运行，记录丢失节点编号。",
            stop: "降级运行"
          },
          {
            label: "故障代码反复刷新",
            causes: ["电磁干扰", "模块供电不稳", "软件版本不一致"],
            first: "记录代码与出现工况，检查连接器与屏蔽接地。",
            stop: "降级运行"
          },
          {
            label: "LKJ 故障",
            causes: ["主机故障", "速度传感器失效", "线路数据异常"],
            first: "按规程转备用或人工控制，通知调度。",
            stop: "停车处理"
          },
          {
            label: "机车信号掉码",
            causes: ["接收线圈故障", "地面信号异常", "接线松动"],
            first: "降速、加强瞭望，按信号显示行车。",
            stop: "按规停车"
          },
          {
            label: "蓄电池亏电",
            causes: ["充电机故障", "电池老化", "长时间待机"],
            first: "减少负载，维持辅助供电，到段检查充电机。",
            stop: "到段处理"
          }
        ]
      }
    ]
  },

  /* -------------------------------------------------------------- 第三幕 */
  techTable: [
    { dir: "牵引与传动", name: "永磁同步牵引与直驱", target: "碳刷、环火、齿轮箱漏油", maturity: "批量运用", tone: "steel" },
    { dir: "牵引与传动", name: "碳化硅变流器", target: "IGBT 损耗与散热", maturity: "装车验证", tone: "steel" },
    { dir: "能源形式", name: "氢燃料电池", target: "柴油机排放、密闭空间", maturity: "示范运用", tone: "hydrogen" },
    { dir: "能源形式", name: "动力电池与双源", target: "无网区、调车排放", maturity: "批量运用", tone: "hydrogen" },
    { dir: "控制与智能", name: "智能驾驶与辅助驾驶", target: "人为失误、纵向冲动", maturity: "批量运用", tone: "copper" },
    { dir: "控制与智能", name: "健康管理与状态修", target: "突发机故、过度修", maturity: "批量运用", tone: "copper" },
    { dir: "运输组织", name: "重载与纵向动力学", target: "断钩、脱轨", maturity: "常态化", tone: "steel" },
    { dir: "通信与网络", name: "5G-R 与车载以太网", target: "通信中断、时延不确定", maturity: "示范运用", tone: "steel" },
    { dir: "结构与平台", name: "轻量化、降噪、平台化", target: "轴重与轮轨作用、备件不通用", maturity: "批量运用", tone: "hydrogen" }
  ],

  techQuestions: [
    { q: "能不能更省电、更轻？", ids: ["pmsm", "sic", "lightweight"], note: "少一次能量转换，少一层传动，少一点自重。" },
    { q: "无网区、少排放怎么办？", ids: ["hydrogen", "battery"], note: "把能量来源换掉，而不是把接触网铺到每个角落。" },
    { q: "能不能少用人、更可靠？", ids: ["auto-drive", "phm", "5gr"], note: "把操纵、判断、通信逐层交给系统，人往后退一步。" },
    { q: "拉得更重，怎么控得住？", ids: ["heavy-haul"], note: "重载不是拉得动，是纵向力不失控。" }
  ],


  techs: [
    {
      id: "pmsm",
      photo: "tech-pmsm",
      dir: "牵引与传动",
      name: "永磁同步牵引与直驱",
      oneline: "把转子上的励磁电流省掉，再把齿轮箱拿掉。",
      solve: "异步电机的转子要靠定子感应励磁，转子里有电流就有铜耗；齿轮箱又是传动链上的传统薄弱点——漏油、油温高、齿轮点蚀、轴承损伤，维护量大且难以预测。",
      china: "2018 年 11 月，中车大同下线中国首台永磁直驱大功率交流传动机车，总功率 7200 kW，装 6 台永磁同步牵引电机，整车效率从 85% 提升到 88% 以上，每小时约省 200 度电。2024 年 5 月，中车株机新型智能重载电力机车把这项技术推到重载：最大功率 10400 kW，转矩从异步电机的 9717 N·m 提升到 61000 N·m，整车效率 90%，驱动装置检修周期从 120 万公里延长到 240 万公里，单台一年约省 33 万度电。",
      stuck: "永磁体怕高温、怕过流、怕短路，失磁或退磁后性能不可逆下降，现场无法修复；位置传感器是新增的敏感环节；磁钢成本与装配工艺要求都更高，还有人身安全风险。所以永磁不是“全面替代”，它先在客运与重载的特定平台落地，再逐步铺开。",
      target: "碳刷、环火、换向器烧蚀、齿轮箱漏油",
      faultIds: ["bearing-temp"],
      maturity: "批量运用",
      size: "main",
      tone: "steel"
    },
    {
      id: "sic",
      photo: "tech-sic",
      dir: "牵引与传动",
      name: "碳化硅变流器",
      oneline: "宽禁带半导体，同样的耐压做得更薄、更凉、更快。",
      solve: "硅基 IGBT 的开关损耗与散热，限制了变流器的体积与开关频率；频率上不去，滤波器与谐波就难做小，车下空间和轴重都被占着。",
      china: "2024 年株机那台智能重载机车，用的就是全球首创的大功率碳化硅变流器：功率密度超过 1.8 kW/kg，开关频率可在 500 至 2000 Hz 大范围动态调节，用来适应复杂的电网条件。对机车而言，变流器减重直接换成轴重与空间红利，效率提升直接换成运营电费。",
      stuck: "开关越快，电压变化率越高，电磁干扰、绝缘应力、驱动保护的难度同步上升；器件成本高，可靠性验证周期长；检修体系要重新建立——原来判断 IGBT 好坏的经验，放到碳化硅上不一定成立。",
      target: "部分 IGBT 过温与开关损耗",
      faultIds: [],
      maturity: "装车验证",
      size: "sub",
      tone: "steel"
    },
    {
      id: "hydrogen",
      photo: "tech-hydrogen",
      dir: "能源形式",
      name: "氢燃料电池",
      oneline: "把氢和氧的化学能直接变成电，产物只有水。",
      solve: "厂矿、港口、调车、小运转、支线，这些地方架接触网不划算，柴油机又受排放与密闭空间限制，氢能正好填空。它的对手不是干线电力机车，是调车内燃机车。",
      china: "2021 年 1 月，中车大同下线 700 kW 氢燃料混合动力机车，设计时速 80 km/h，满载氢连续运行 24.5 小时，平直道牵引 5000 吨以上；2021 年 6 月，戚墅堰推出 1400 kW 机型，时速 100 km/h，满载氢连续 24 小时，牵引 8000 吨以上；2023 年 6 月，“宁东号”下线，燃料电池装车功率 800 kW，模块化可覆盖 2000 kW 以下轮周功率，储供氢 270 kg，加氢 2 小时，连续运行约 190 小时；2023 年 5 月起，2000 kW 级氢能机车在锦白铁路运行，适应零下 30℃ 严寒与风沙，轮周功率最高 2000 kW，可扩至 3000 kW。",
      stuck: "氢的储运与安全是第一位的：泄漏检测、加氢规程、密闭空间通风、碰撞防护，任何一项不到位都不能上线。其次是成本与配套——加氢站网络、电堆寿命、低温启动性能都还在爬坡。技术上能做到 2000 kW，不等于经济上能铺开。",
      target: "柴油机拉缸抱缸、喷油系统故障、排放限制",
      faultIds: [],
      maturity: "示范运用",
      size: "main",
      tone: "hydrogen"
    },
    {
      id: "battery",
      photo: "tech-battery",
      dir: "能源形式",
      name: "动力电池与双源",
      oneline: "一条走快充，一条走续航；双源解决“最后一公里”。",
      solve: "调车频繁启停、频繁充电；小运转需要较长续航；进出厂区的无网区需要衔接。三种需求，逼出三种构型。",
      china: "动力电池车分两条路线：钛酸锂主打快充、大电流、长循环，适合调车；磷酸铁锂主打能量密度，适合需要较长续航的小运转。双源机车是另一种思路：有网区受流充电，无网区电池驱动，比纯电池车续航焦虑小，比纯电力车灵活。",
      stuck: "电池寿命与热管理是长期课题，大电流充放对热管理系统要求高；低温下容量衰减明显，北方冬季运用要打折；充电设施与运用组织要配套，否则车等电、电等车。",
      target: "无网区运用、调车排放",
      faultIds: [],
      maturity: "批量运用",
      size: "sub",
      tone: "hydrogen"
    },
    {
      id: "auto-drive",
      photo: "tech-autodrive",
      dir: "控制与智能",
      name: "智能驾驶与辅助驾驶",
      oneline: "感知、决策、执行三层，把老师傅的手感变成算法。",
      solve: "人为操纵失误、纵向冲动、能耗浪费——长大编组靠人，很难每一把都拉得一样好。",
      china: "智能驾驶分三层：感知靠北斗差分定位、线路数据、雷达与视觉，解决“我在哪、前方是什么”；决策靠优化算法算出操纵序列，解决“该怎么拉、怎么制”；执行靠牵引与制动接口，解决“谁来动手”。神 24 已做到自动唤醒、自动起车、调速、停车，北斗差分定位把停靠误差控制在 0.5 米级。干线货运的辅助驾驶把重点放在能耗与平稳操纵上：按线路坡度、限速、前方信号给出建议序列。",
      stuck: "正常场景容易，非正常场景难：临时限速、施工、异物侵限、天气影响，算法很难覆盖，必须有人接管。人机交接的那几秒，是这一代最容易被忽略的风险点；责任界定也还没完全清楚——辅助驾驶给的是建议，责任在司机。这条边界必须在培训里讲透。",
      target: "人为操纵失误、纵向冲动、能耗浪费",
      faultIds: ["tcms"],
      maturity: "批量运用",
      size: "main",
      tone: "copper"
    },
    {
      id: "phm",
      photo: "tech-phm",
      dir: "控制与智能",
      name: "健康管理与状态修",
      oneline: "6A 看安全、TCMS 看状态、CMD 看地面，三层数据把机车变“可见”。",
      solve: "按里程定期修，修多了浪费、修少了漏；故障只能“坏了再报”，没有趋势可看。",
      china: "三层数据构成今天的状态监测体系：6A 做车载安全监测，覆盖制动、防火、高压绝缘、弓网、走行部、音视频；TCMS 提供全车状态量；CMD 把数据回传地面，做远程监测与诊断。检修逻辑随之转向——从按里程定期修，转向按状态修：先看轴承温度趋势、变流器热特征、轮对磨耗速率，判断部件劣化到哪一步，再决定何时进段。",
      stuck: "数据质量决定一切：传感器漂移、通信丢包、误报漏报，都会让模型给出错误建议；模型本身也会漂移，需要持续校准。更麻烦的是责任——系统提示“可以继续运行”，出了事算谁的。状态修要真正落地，必须先把这套规则写清楚。",
      target: "突发机故、过度修",
      faultIds: ["bearing-temp", "pantograph", "brake-leak", "tread", "tcms"],
      maturity: "批量运用",
      size: "sub",
      tone: "copper"
    },
    {
      id: "heavy-haul",
      photo: "tech-heavyhaul",
      dir: "运输组织",
      name: "重载与纵向动力学",
      oneline: "真正的难题不是拉不拉得动，是纵向力控不控得住。",
      solve: "2 万吨在大秦线已经常态化；据公开报道，3 万吨在推进。长大编组的车钩力、制动波速、同步操控精度，任何一项失控都会造成断钩、脱轨。",
      china: "技术手段有三条：分布式动力，把牵引力沿列车长度分布；同步操控，用 Locotrol 一类系统把主控指令传给中部、尾部从控机车；电控制动，缩短制动波传播时间，让整列车几乎同时起制动作用。公开资料显示，通过牵引制动控制策略与走行部、车钩、制动的协同优化，长大编组列车的纵向冲击力已从 2000 kN 降到 1300 kN，降幅 35%。",
      stuck: "车钩与缓冲器的强度是硬约束，线路的坡度与曲线是硬约束，装卸与翻车机的作业能力也是硬约束。重载不是单点技术，是一条链的综合能力。",
      target: "纵向冲动、断钩、脱轨",
      faultIds: ["brake-leak", "tread"],
      maturity: "常态化",
      size: "sub",
      tone: "steel"
    },
    {
      id: "5gr",
      photo: "tech-5gr",
      dir: "通信与网络",
      name: "5G-R 与车载以太网",
      oneline: "从“能通话”变成“能控车”，可靠性要求上一个量级。",
      solve: "多机车分布式控制、远程诊断、视频回传，都需要一条低时延、确定性的管道；老一代通信只保证“能通话”。",
      china: "5G-R 正在替代传统的 GSM-R，带宽与时延都上了一个量级；车载总线从 MVB 向以太网演进，时间敏感网络开始进入讨论，为的是给控车指令提供确定性时延。",
      stuck: "隧道、山区、枢纽的覆盖，网络切片与优先级，网络安全与边界防护，都是必须解决的问题。通信一旦变成控车链路，它就不再是“辅助系统”。",
      target: "通信中断、远程诊断受限",
      faultIds: ["tcms"],
      maturity: "示范运用",
      size: "sub",
      tone: "steel"
    },
    {
      id: "lightweight",
      photo: "tech-lightweight",
      dir: "结构与平台",
      name: "轻量化、降噪与平台化",
      oneline: "最不起眼、却最实惠的一项。",
      solve: "降低轴重与轮轨作用力、改善司机室与沿线噪声、减少备件种类与开发周期。",
      china: "轻量化靠结构优化、铝合金与复合材料、转向架轻量化设计；降噪的目标是司机室环境与沿线噪声，氢能机车的公开数据是比传统机车低约 20 分贝。平台化是这一代最不起眼却最有效的一项：FXN3C 采用内电统一平台驱动装置，模块化设计，部件通用、互联互通——实际含义是备件种类减少、检修培训打通、新车型开发周期缩短。对机务段来说，这比任何单项性能提升都更实惠。",
      stuck: "轻量化与强度、刚度、碰撞安全互相拉扯；平台化要先统一接口与标准，前期投入大、见效慢，最难的是让不同工厂、不同代车型真正共用一套件。",
      target: "轴重与轮轨作用、备件不通用",
      faultIds: ["tread"],
      maturity: "批量运用",
      size: "sub",
      tone: "hydrogen"
    }
  ],

  /* ---------------------------------------------------------- 2025 最新落地 */
  latestFleet: [
    { name: "FXD2BA", meta: "2025 · 太焦线批量投用", note: "复兴型大功率电力机车，单机替代双机，装 PHM。", photo: "latest-fxd2ba" },
    { name: "FXN3C", meta: "2025 · 交付工程建设", note: "3500 kW 干线货运内燃机车，内电统一平台。", photo: "tech-lightweight" },
    { name: "氢能机车", meta: "2025 · 出口智利首航", note: "1000 kW 燃料电池+电池混合，南美首台。", photo: "latest-chile" }
  ],

  /* ---------------------------------------------------------- 技术卡片重点 */
  techFocus: {
    pmsm: {
      badge: "2024 重载落地",
      metrics: [["10400", "kW", "最大功率"], ["90", "%", "整车效率"], ["240", "万 km", "检修周期"]],
      solve: "省掉转子励磁与齿轮箱，传动链更短、维护点更少。",
      stuck: "永磁体怕高温、怕过流；一旦失磁，性能不可逆。",
      latest: "2024：株机智能重载机车落地，10400 kW、整车效率 90%、检修周期 240 万 km。"
    },
    sic: {
      badge: "装车验证",
      metrics: [["1.8", "kW/kg", "功率密度"], ["500–2000", "Hz", "开关频率"], ["SiC", "", "宽禁带器件"]],
      solve: "同样耐压做得更薄、更凉、更快，变流器减重直接换成轴重红利。",
      stuck: "开关越快，电磁干扰、绝缘应力与驱动保护越难。",
      latest: "2024：株机智能重载机车装车验证，功率密度超过 1.8 kW/kg。"
    },
    hydrogen: {
      badge: "2025 出海",
      metrics: [["2000", "kW", "轮周功率"], ["270", "kg", "储氢量"], ["−30", "℃", "低温启动"]],
      solve: "把氢和氧的化学能直接变成电，产物只有水。",
      stuck: "泄漏检测、加氢规程、密闭空间通风，任何一项不到位都不能上线。",
      latest: "2025：出口智利 1000 kW 混合动力机车完成首航；国内 2000 kW 机型进入运用。"
    },
    battery: {
      badge: "批量运用",
      metrics: [["双源", "", "有网 / 无网"], ["钛酸锂", "", "快充路线"], ["无网区", "", "最后一公里"]],
      solve: "有网区受流、无网区电池驱动，比纯电池少续航焦虑。",
      stuck: "电池寿命与热管理是长期课题，低温容量衰减明显。",
      latest: "双源机车已在厂矿、港口、调车与小运转场景批量使用。"
    },
    "auto-drive": {
      badge: "示范运行",
      metrics: [["0.5", "m", "停靠误差"], ["6", "节", "神24 编组"], ["24", "轴", "神24 轴数"]],
      solve: "感知、决策、执行三层，把老师傅的手感变成算法。",
      stuck: "临时限速、施工、异物侵限，算法难覆盖；接管那几秒最危险。",
      latest: "神24 已实现自动唤醒、自动起车、调速与停车。"
    },
    phm: {
      badge: "2025 上车",
      metrics: [["6A", "", "安全监测"], ["TCMS", "", "全车状态"], ["CMD", "", "地面诊断"]],
      solve: "把“坏了再报”变成“看趋势、算寿命、按状态修”。",
      stuck: "传感器漂移、通信丢包、误报漏报，都会让模型给错建议。",
      latest: "2025：FXD2BA 用 PHM 监测牵引变流、通风等关键部位。"
    },
    "heavy-haul": {
      badge: "2025 新车上线",
      metrics: [["2", "万吨", "常态化"], ["1300", "kN", "纵向冲击"], ["35", "%", "冲击降幅"]],
      solve: "难的不是拉不拉得动，是长大编组的纵向力控不控得住。",
      stuck: "车钩强度、线路坡度、翻车机能力，都是硬约束。",
      latest: "2025：FXD2BA 在太焦线批量投用，强化爬坡与防空转。"
    },
    "5gr": {
      badge: "示范运用",
      metrics: [["5G-R", "", "替代 GSM-R"], ["TSN", "", "确定性时延"], ["ms", "级", "控车链路"]],
      solve: "从“能通话”变成“能控车”，带宽、时延、可靠性都上一个量级。",
      stuck: "隧道、山区、枢纽覆盖，网络切片与网络安全都还没完全解决。",
      latest: "5G-R 正在替代 GSM-R；车载以太网向时间敏感网络演进。"
    },
    lightweight: {
      badge: "2025 交付",
      metrics: [["3500", "kW", "FXN3C 功率"], ["−20", "dB", "氢能机车降噪"], ["1", "套", "内电统一平台"]],
      solve: "降轴重、降噪声、减备件种类，最不起眼却最实惠。",
      stuck: "轻量化与强度、碰撞安全互相拉扯；平台化前期投入大。",
      latest: "2025：FXN3C 以 3500 kW 功率交付工程建设领域。"
    }
  },

  /* ---------------------------------------------------------- 技术—故障对冲 */
  matrix: [
    {
      tech: "永磁直驱",
      id: "pmsm",
      kills: "碳刷磨耗、环火、换向器烧蚀、齿轮箱漏油",
      risks: "失磁与退磁、位置传感器失效、永磁体过温",
      note: "把励磁电流和齿轮箱从链上拿走，也就把“磁”和“位置”变成了新的敏感项。"
    },
    {
      tech: "碳化硅变流器",
      id: "sic",
      kills: "部分 IGBT 过温与开关损耗问题",
      risks: "更高电压变化率、电磁干扰、驱动保护要求提高",
      note: "开关更快，热的问题小了，电磁与绝缘的问题大了。"
    },
    {
      tech: "氢燃料电池",
      id: "hydrogen",
      kills: "柴油机拉缸抱缸、喷油系统故障、排放限制",
      risks: "氢气泄漏、加氢安全、电堆衰减与低温启动",
      note: "把燃烧换成电化学反应，机械故障让位给储运与安全。"
    },
    {
      tech: "智能驾驶",
      id: "auto-drive",
      kills: "人为操纵失误、纵向冲动、能耗浪费",
      risks: "传感器与定位失效、人机接管边界模糊",
      note: "人的失误被算法接走，接管的几秒成了新的风险窗口。"
    },
    {
      tech: "健康管理与状态修",
      id: "phm",
      kills: "突发机故、过度修",
      risks: "误报漏报、数据质量依赖、模型漂移",
      note: "车开始“知道自己坏了”，但判断对不对，取决于数据与模型。"
    },
    {
      tech: "动力电池与双源",
      id: "battery",
      kills: "无网区运用、调车排放",
      risks: "电池热失控、低温容量衰减、充电设施依赖",
      note: "把“最后一公里”从接触网手里拿回来，也把热管理与补能组织压到车上。"
    },
    {
      tech: "重载与纵向动力学",
      id: "heavy-haul",
      kills: "纵向冲动、断钩、脱轨",
      risks: "车钩与缓冲器强度上限、线路坡度约束、操纵复杂度",
      note: "拉得更长，纵向力就变成一条不能失手的链。"
    },
    {
      tech: "5G-R 与车载以太网",
      id: "5gr",
      kills: "通信中断、远程诊断受限",
      risks: "网络攻击面、覆盖盲区、时延抖动",
      note: "通信从“能通话”变成“能控车”，可靠性要求就换了一个量级。"
    },
    {
      tech: "轻量化、降噪与平台化",
      id: "lightweight",
      kills: "轴重与轮轨作用、备件不通用",
      risks: "结构强度与碰撞安全、接口标准协同",
      note: "减重与共用件看着实惠，最后都落在结构安全与标准统一上。"
    }
  ],

  /* ------------------------------------------------------------------ 尾声 */
  epilogue: {
    paras: [
      "时间线讲的是动力怎么换，故障线讲的是换完之后坏在哪，技术线讲的是下一代在解决什么。三条线合起来，其实是一个循环：动力革命 → 故障谱迁移 → 技术回应 → 下一次动力革命。",
      "所以这份内容不想证明“中国机车越来越强”这种结论，它想说的是：技术不是让机车变得不会坏，而是让它坏在不同的地方、以不同的方式坏。每一代司机要防的东西都不一样，经验因此不能简单继承，只能重新学习。",
      "机车的历史，是一部不断把人的经验变成机器能力的历史。而每一次成功，都会把人的位置，往更高的判断层推一格。"
    ],
    cycle: ["动力革命", "故障谱迁移", "技术回应", "下一次动力革命"]
  },

  /* ------------------------------------------------------------------ 资料 */
  sources: [
    { org: "中国中车", title: "重载铁路“动力之王”入选湖南十大科技新闻", date: "2021-01-13", url: "https://www.crrcgc.cc/zj/2021-01/21/article_D9A5AC246877435C9F279224086A8C23.html" },
    { org: "中国国家铁路集团有限公司", title: "全球首台最大功率电力机车上线运行", date: "2021-07-06", url: "https://wap.china-railway.com.cn/xwzx/mtjj/workercn/202107/t20210706_115828.html" },
    { org: "中国中车", title: "我国首台新型智能重载电力机车下线", date: "2024-05-11", url: "https://www.crrcgc.cc/zj/2024-05/11/article_E4F8D000186F4142B51FDC227380D6E0.html" },
    { org: "中国中车", title: "正式开行！中车大连公司首批 FXN3C 机车投入运用", date: "2024-08-26", url: "https://www.crrcgc.cc/dl/2024-08/26/article_2024082608305121678.html" },
    { org: "中国中车", title: "中国中车首台“宁东号”氢动力机车在大同下线", date: "2023-06-25", url: "https://www.crrcgc.cc/dt/2023-06/25/article_EF76FDA2EE624FB5BD1B500DCC042230.html" },
    { org: "中国中车", title: "全国首台 2000kW 氢能机车安全运行一周年", date: "2024-06-04", url: "https://www.crrcgc.cc/dt/2024-06/04/article_2024060418090737411.html" },
    { org: "中国中车", title: "首台永磁直驱电力机车，每小时可节约电能 200 度", date: "2018-11", url: "http://m.toutiao.com/group/6619096562754650627" },
    { org: "中国中车", title: "中车大同新型复兴型电力机车批量投用", date: "2025-03-27", url: "https://www.crrcgc.cc/dt/2025-04/01/article_2025040114403171375.html" },
    { org: "中国中车", title: "复兴号机车首开工程建设领域新征程", date: "2025-11-21", url: "https://www.crrcgc.cc/dl/2025-11/21/article_2025112108222480795.html" },
    { org: "中国中车", title: "智利氢燃料混合动力机车项目", date: "2026-09-17", url: "https://www.crrcgc.cc/crrcgc/2026-09/17/article_2026091715142815877.html" }
  ]
};


/* ==========================================================
   启动页：入口卡与说明面板（只出现在启动页，不进正页）
   ========================================================== */
window.SITE.start = {
  brand: "中国机车",
  brandEn: "LOCOMOTIVES OF CHINA",
  courseName: "机车总体及走行部检查",
  courseNameEn: "COURSE IDEOLOGY · RAILWAY LOCOMOTIVE",
  slogan: ["交通强国", "铁路先行", "匠心追梦", "安全护航"],
  seal: ["思政领航", "铁路匠心"],
  masthead: "中国机车：从动力革命到技术换代",
  mastheadSub: "五个时代　·　五类故障　·　九项技术　·　一条育人主线",
  railNodes: [
    { t: "交通强国", d: "1952 · 第一台蒸汽机车" },
    { t: "安全检查", d: "走行部 · 一日一次" },
    { t: "家国情怀", d: "一条线 · 一个国" },
    { t: "匠心追梦", d: "毫米之间的较真" },
    { t: "安全护航", d: "把岗位干成事业" }
  ],
  nav: [
    { id: "home", label: "首页" },
    { id: "course", label: "课程介绍" },
    { id: "team", label: "团队介绍" },
    { id: "design", label: "课程思政设计" },
    { id: "resources", label: "思政资源" },
    { id: "works", label: "成果展示" }
  ],
  cards: [
    { id: "course", icon: "book", cn: "课程介绍", en: "COURSE", desc: "课程目标、内容体系与安全责任" },
    { id: "team", icon: "users", cn: "团队介绍", en: "TEAM", desc: "指导教师、学生团队与实践指导" },
    { id: "design", icon: "gear", cn: "课程思政设计", en: "DESIGN", desc: "德育融入、工程伦理与安全意识" },
    { id: "resources", icon: "train", cn: "思政资源", en: "RESOURCES", desc: "机车发展史、故障案例、新技术" },
    { id: "works", icon: "chart", cn: "成果展示", en: "WORKS", desc: "学生作品、竞赛成果与实践案例" }
  ],
  actions: [
    { id: "enter", label: "进入课程", kind: "primary" },
    { id: "resources", label: "浏览资源", kind: "ghost" },
    { id: "course", label: "开始学习", kind: "ghost" }
  ],
  foot: { teacher: "毛永文", student: "张谨瑞" },
  panels: {
    course: {
      kicker: "COURSE",
      title: "课程介绍",
      lead: "一门讲「怎么把车看好」的课，也讲「为什么必须看好」。",
      profile: [
        ["课程性质", "铁道机车运用与维护专业核心课 · 理实一体"],
        ["教学形式", "课堂讲授 · 实物认知 · 情景演练 · 案例复盘"],
        ["对接岗位", "电力机车副司机 · 机车钳工 · 机车检修工"]
      ],
      goals: [
        { k: "知识", lead: "说清一台车由什么组成，部件为什么这么设计。", items: ["机车总体构造与走行部组成、作用", "检查项目、技术标准与限度值", "踏面擦伤、轮缘磨耗、轴温异常等故障机理"] },
        { k: "能力", lead: "照着作业指导书，独立完成一次标准检查。", items: ["按作业流程完成走行部一日一次检查", "用量具判定踏面、轮缘、闸瓦的到限情况", "规范记录、判断处置等级并上报"] },
        { k: "素养", lead: "把「按标作业」变成习惯，而不只是知道。", items: ["安全红线意识：不放过任何一个异常", "工匠精神：毫米之间的较真", "家国情怀：一条铁路背后的国家能力"] }
      ],
      chapters: [
        ["01", "机车总体认知", "车体、转向架、牵引装置与总体布置"],
        ["02", "走行部构造", "轮对、轴箱、弹簧悬挂、制动装置"],
        ["03", "检查作业标准", "作业流程、检查项目、限度值与记录"],
        ["04", "典型故障判别", "踏面擦伤、轮缘磨耗、轴温升高、制动失效"],
        ["05", "检修与处置", "镟轮、更换闸瓦、探伤与验收"],
        ["06", "新技术与新装备", "PHM、智能检测、状态修"]
      ]
    },
    team: {
      kicker: "TEAM",
      title: "团队介绍",
      lead: "一课一团队，师生共建；思政不长在课件外面，长在知识点里面。",
      members: [
        { av: "毛", role: "指导教师", name: "毛永文", line: "课程负责人 · 思政设计统筹", items: ["确定育人主线与五个思政落点", "把关专业知识与思政元素的对应关系", "组织课堂教学、实训指导与成果验收"] },
        { av: "张", role: "学生负责人", name: "张谨瑞", line: "资源建设 · 网站与可视化", items: ["机车资料采集、图片整理与文字校核", "网站结构搭建、交互设计与视觉呈现", "资源库日常维护与内容更新"] }
      ],
      path: [
        ["STEP 01", "梳理知识点", "把课程拆成可教学、可考核的知识与技能点"],
        ["STEP 02", "挖掘思政点", "在每个知识点里找「国家—职业—个人」的连接"],
        ["STEP 03", "资源化呈现", "做成图、文、案例与可交互的网页资源"]
      ]
    },
    design: {
      kicker: "DESIGN",
      title: "课程思政设计",
      lead: "一条主线，五个落点，一张表说清楚「思政到底长在哪」。",
      spine: [
        { tag: "国家", t: "交通强国", d: "铁路是现代化的先行官" },
        { tag: "职业", t: "安全护航", d: "规章是用教训写成的" },
        { tag: "个人", t: "匠心追梦", d: "毫米之间的较真" },
        { tag: "价值", t: "家国情怀", d: "把岗位干成事业" }
      ],
      matrix: [
        ["01", "机车发展史", "交通强国 · 自主创新", "1952 蒸汽到复兴型的时间轴对比，看动力怎么一次次换代", "读懂中国标准的分量"],
        ["02", "走行部构造", "系统观念 · 责任意识", "一个轮对失衡，整车失稳：从部件看整体", "明白自己岗位的分量"],
        ["03", "检查作业", "标准意识 · 工匠精神", "作业指导书逐条对照，毫米级判定，错一项就返工", "养成按标作业的习惯"],
        ["04", "故障案例", "安全红线 · 底线思维", "真实故障复盘：现象—诱因—处置—预防四段闭环", "对规章心存敬畏"],
        ["05", "新技术", "创新精神 · 终身学习", "PHM、智能检测：从坏了修到预测修", "跟得上技术迭代"]
      ],
      note: "三不原则：不生硬贴标签，不脱离知识点，不空喊口号。"
    },
    resources: {
      kicker: "RESOURCES",
      title: "思政资源",
      lead: "资源不是课件附录，是把知识点讲透的那几张图、那几个案例。",
      items: [
        ["机车发展史", "五个动力时代、二十余台机车实拍，一台一台点开看外观", "#history", "28 台实拍"],
        ["常见故障", "五类故障源、五类系统故障、故障谱迁移与三步判断", "#faults", "5 类系统"],
        ["新技术", "六方向九项技术，每项讲清楚为什么出现 / 中国做到哪 / 卡在哪", "#tech", "9 项技术"],
        ["资料来源", "公开报道与官方发布，逐条可追溯", "#sources", "10 条来源"]
      ]
    },
    works: {
      kicker: "WORKS",
      title: "成果展示",
      lead: "课程建设的成果，最后都落成能看、能点、能用的东西。",
      items: [
        ["课程思政资源库", "发展史图文、故障案例、技术卡片三类资源，按教学单元编目", "持续更新"],
        ["机车发展史可视化", "五个动力时代一屏贯通，可切换、可对照", "已上线"],
        ["走行部检查微课", "以实物认知为线索，拆解检查流程与限度值判定", "建设中"],
        ["典型故障案例集", "五类系统故障的现象—诱因—处置—预防四段闭环", "已上线"]
      ],
      student: [
        ["交互式课程网站", "结构、视觉与交互由学生独立完成"],
        ["走行部检查流程图", "把作业指导书转成可执行的步骤图"],
        ["故障判别口袋手册", "按现象反查原因，现场可查"]
      ]
    }
  }
};

/* parts-data.js —— 机车部件认识（第 0 章）数据 */
window.SITE = window.SITE || {};
window.SITE.parts = {
  kicker: "第零章 · 认识这台车",
  title: "把一台机车拆开看",
  lead: "一台 HXD2B 由两万多个零部件组成，但真正天天要打交道的，是这六组：车外、前端车钩、车底走行部、车顶受电弓、司机室、车内布置。图上标了序号，点一下，就知道它叫什么、装在哪、在机车上干什么活、检查时先看哪里。",
  hint: "点图上的序号看部件 · 也可用清单逐个翻（键盘 ← →）",
  credit: "底图：HXD2B 0053（下关站 · 铁路摄影馆）、车端车钩与风管（公开资料）、单臂受电弓近景（公开资料）、HXD2B 司机室操纵台（资料图）",
  zones: [
    {
      id: "outside",
      name: "车外",
      en: "EXTERIOR",
      tone: "paper",
      img: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/WCSaboyODo6T7NxmiV1cLakwnub",
      ratio: "1400 / 934",
      note: "HXD2B 0053 · 侧向近景：从车顶受电弓一直看到车钩，九个部位一台车看全。",
      spots: [
        { n: 1, x: 23, y: 17, t: "受电弓", en: "Pantograph", at: "车顶后部", role: "升起贴住接触网，把 25 kV 单相交流电引到车内。它是整车唯一的取电口，也是车顶最容易出故障的地方。", chk: "弓头碳滑板磨耗到限、弓角变形、ADD 自动降弓装置是否正常。" },
        { n: 2, x: 29, y: 29, t: "车顶高压设备与支持绝缘子", en: "Roof Insulators", at: "车顶", role: "支撑受电弓、主断路器、高压隔离开关，把高压回路与车体隔开。绝缘子表面一旦积污受潮，就会沿面放电。", chk: "表面清洁、无裂纹、无放电痕迹；雨雪雾天重点看。" },
        { n: 3, x: 81, y: 36, t: "司机室前窗与雨刷", en: "Cab Front Window", at: "车体前端上部", role: "司机瞭望与信号确认的唯一窗口，带电热除霜与刮雨器。", chk: "玻璃无裂纹、雨刷刮净、除霜通电正常。" },
        { n: 4, x: 88, y: 52, t: "路徽与车号", en: "Emblem & Number", at: "车头白色区域", role: "机车的身份标识：路徽代表配属局，HXD2B 0053 是车型与车号，调车、整备、检修记录都靠它对应。", chk: "与运用台账、A 制系统一致；喷漆脱落要补。" },
        { n: 5, x: 66, y: 42, t: "侧墙百叶窗", en: "Louver", at: "车体侧面", role: "车内设备冷却的进风口，内侧装滤尘网。进风不畅，变流器和牵引电机就会过热降功率。", chk: "百叶无变形、滤网不糊死；风沙季节勤吹扫。" },
        { n: 6, x: 57, y: 66, t: "转向架（走行部）", en: "Bogie", at: "车体下部，前后各一", role: "承载车体、导向过曲线、把牵引力和制动力传给钢轨。两系悬挂都装在这里。", chk: "弹簧无断裂、闸瓦/闸片厚度、轮缘磨耗、各紧固件防松。" },
        { n: 7, x: 43, y: 62, t: "撒砂装置与砂箱", en: "Sander", at: "转向架旁、车体下部", role: "向轮轨间撒砂提高黏着，抑制空转和滑行。雨雪天、起动和长大坡道最关键。", chk: "砂箱存砂量、砂管畅通不堵、撒砂阀动作。" },
        { n: 8, x: 85, y: 72, t: "排障器", en: "Obstacle Deflector", at: "车端下部，黄黑斜纹", role: "把线路上的异物推离轮对，保护转向架和制动装置。高度有标准，不能随意调。", chk: "安装高度、变形、紧固；斜纹反光漆是否完好。" },
        { n: 9, x: 92, y: 65, t: "车钩与风管", en: "Coupler & Hoses", at: "车端中央", role: "车钩负责连挂与传力，风管负责把列车管、总风管的压力送到邻车。", chk: "钩舌开度、锁闭指示、防跳；软管无鼓包、无漏风。" }
      ]
    },
    {
      id: "coupler",
      name: "前端与车钩",
      en: "COUPLER",
      tone: "warm",
      img: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MYtibC7Z6oV5dExvT5ZcFHWxnce",
      ratio: "674 / 425",
      note: "车端正视近景：中间是车钩，四根软管两两成对，红色手柄就是折角塞门，下面护着的是排障器。",
      spots: [
        { n: 1, x: 50, y: 47, t: "钩头与钩舌", en: "Knuckle", at: "车端正中", role: "两车连挂时钩舌自动闭合，把两个车钩咬在一起；整列车的牵引力，最终都从这一小块钩舌面传出去。", chk: "钩舌磨耗、裂纹；闭锁后钩舌与钩头的间隙不超限。" },
        { n: 2, x: 50, y: 19, t: "钩提杆与钩锁铁", en: "Lifter & Lock", at: "车钩上方", role: "钩锁铁落下即锁闭，提起即解钩。运行中若锁铁被震起，就是自动脱钩的重大隐患，所以一定要有防跳装置；钩头受的力再由钩尾框、缓冲器削峰后传给车体。", chk: "防跳装置、锁闭指示、提杆不卡滞；缓冲器行程与销轴。" },
        { n: 3, x: 24, y: 33, t: "折角塞门", en: "Angle Cock", at: "软管根部，红色手柄", role: "切断或开通本车与邻车之间的风路。摘挂车、关门处理故障都靠它，开度必须到位。", chk: "手柄位置与标识一致、无漏风、冬季防冻。" },
        { n: 4, x: 66, y: 58, t: "制动软管（列车管）", en: "Brake Hose", at: "车端右侧下方", role: "把列车管压力送邻车，控制全列车的制动与缓解。折角塞门一关，后面整列车就收不到制动指令。", chk: "软管无鼓包裂纹、连接器密封圈、折角塞门开度正确。" },
        { n: 5, x: 16, y: 52, t: "总风管", en: "Main Reservoir Hose", at: "车端左侧下方", role: "给邻车送总风（压缩空气），供气动设备与制动系统使用。它和列车管长得像，接错就是大事。", chk: "与列车管标识区分清楚、不接错；漏风当场处理。" },
        { n: 6, x: 30, y: 80, t: "排障器", en: "Obstacle Deflector", at: "车端最下部，黄黑斜纹", role: "把线路上的异物推离轮对，保护转向架、制动装置与风管。", chk: "安装高度（有标准）、变形、紧固与反光漆。" },
        { n: 7, x: 14, y: 23, t: "车端管路标识", en: "Pipe Marking", at: "车体端面喷字", role: "把平均管、总风管、列车管一一标在对应软管旁。摘挂车时先看标识再接，是新手最该养成的动作。", chk: "字迹清晰不模糊、与管路一一对应。" }
      ]
    },
    {
      id: "bogie",
      name: "车底走行部",
      en: "BOGIE",
      tone: "cool",
      img: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/NPDrbwymIohDuYx8qfTcjFDtnnf",
      ratio: "3 / 2",
      note: "一个轮对的全套：从踏面到轴箱，再到制动与传感。",
      spots: [
        { n: 1, x: 50, y: 86, t: "车轮踏面", en: "Tread", at: "轮对与钢轨接触面", role: "机车全部重量和牵引力都通过踏面传给钢轨，黏着就在这里产生。", chk: "擦伤、剥离、凹陷深度；踏面碾堆要落轮处理。" },
        { n: 2, x: 38, y: 84, t: "轮缘", en: "Flange", at: "踏面内侧凸缘", role: "卡在钢轨内侧，起导向和防脱轨作用。轮缘磨薄，过道岔就容易爬轨。", chk: "轮缘厚度与高度、垂直磨耗；到限必须镟修。" },
        { n: 3, x: 48, y: 52, t: "轴箱与轴承", en: "Axle Box", at: "车轴两端", role: "让轮对在构架里自由转动，同时承受车体重量。轴温是它最重要的体检指标。", chk: "轴温（红外/轴温传感器）、油脂渗漏、螺栓防松。" },
        { n: 4, x: 37, y: 38, t: "一系悬挂（弹簧）", en: "Primary Suspension", at: "轴箱上方", role: "第一道减振，吸收轮轨高频冲击，保护轴箱与构架。", chk: "弹簧断裂、橡胶堆老化、高度差。" },
        { n: 5, x: 64, y: 30, t: "二系悬挂与抗蛇行减振器", en: "Secondary Suspension", at: "构架与车体之间", role: "衰减车体的低频晃动，抑制蛇行运动，决定高速运行的平稳性。", chk: "空气弹簧气压与高度、减振器漏油、节点橡胶。" },
        { n: 6, x: 26, y: 74, t: "制动夹钳与闸片/闸瓦", en: "Brake Caliper", at: "轮对两侧", role: "把制动缸的力压到踏面或制动盘上，产生制动力。", chk: "闸片厚度、偏磨、间隙自动调整器、制动缸行程。" },
        { n: 7, x: 85, y: 45, t: "制动风缸与软管", en: "Brake Cylinder", at: "构架侧面", role: "储存与传递压缩空气，是制动力的来源。", chk: "漏风、软管老化、排水（冬季防冻）。" },
        { n: 8, x: 30, y: 25, t: "速度/轴温传感器", en: "Sensors", at: "轴箱与构架", role: "把轮速与轴温送给 TCMS 和防空转系统，是「数据修」的入口。", chk: "线缆固定、插头防水、数值与实测比对。" }
      ]
    },
    {
      id: "roof",
      name: "车顶与受电弓",
      en: "PANTOGRAPH",
      tone: "dark",
      img: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/CLezbH9ZWo0y1Rx6lzJc4JLonxb",
      ratio: "3 / 2",
      note: "单臂受电弓近景：弓头、弓角、臂杆、升弓弹簧与底架绝缘子，全车唯一与接触网接触的地方。",
      spots: [
        { n: 1, x: 36, y: 30, t: "弓头与碳滑板", en: "Collector Head", at: "受电弓最上端", role: "碳滑板在接触网导线下滑动取流。磨耗不均会造成离线、拉弧，反过来烧损接触网。", chk: "滑板磨耗到限、掉块、弓头平整度；一块磨穿就整副换。" },
        { n: 2, x: 27, y: 37, t: "弓角", en: "Horn", at: "弓头两端", role: "导线偏摆或过道岔时，把导线兜回弓头范围，防止钻弓。", chk: "变形、下垂、碰撞痕迹。" },
        { n: 3, x: 49, y: 47, t: "上臂与下臂（四连杆）", en: "Arms", at: "弓头与底架之间", role: "靠四连杆机构保证弓头升降时始终水平，并把升弓力稳定地传给弓头。", chk: "关节轴承间隙、杆件变形、螺栓防松。" },
        { n: 4, x: 57, y: 69, t: "升弓弹簧与阻尼器", en: "Raising Spring", at: "底架上", role: "提供升弓力并维持接触压力，压力不稳就会离线打弓。", chk: "弹簧断裂、气压值、阻尼器渗油。" },
        { n: 5, x: 15, y: 71, t: "底架与支持绝缘子", en: "Base & Insulator", at: "受电弓底座", role: "绝缘子把 25 kV 与车顶隔开；底架承受整副弓的重量与抬升力。", chk: "绝缘子清洁无裂、底架焊缝、紧固件防松。" }
      ]
    },
    {
      id: "cab",
      name: "司机室",
      en: "CAB",
      tone: "paper",
      img: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/CEd3bKMNdohBx9x68DkcI5I3n8b",
      ratio: "4 / 3",
      note: "HXD2B 操纵台实拍：司机一天要摸上百次的地方。",
      spots: [
        { n: 1, x: 16, y: 60, t: "主司控器（控制器）", en: "Throttle", at: "操纵台左侧", role: "牵引与电制的级位都由它给定：向前推是牵引，向后拉是电阻/再生制动。", chk: "手柄卡滞、级位显示与手柄一致、零位联锁。" },
        { n: 2, x: 31, y: 62, t: "制动机（大闸/小闸）", en: "Brake Valve", at: "操纵台左前", role: "大闸管全列车制动，小闸管机车单独制动。减压量就是制动指令。", chk: "手柄位置与压力表对应、保压不漏、紧急位动作。" },
        { n: 3, x: 35, y: 42, t: "双针压力表与网压表", en: "Gauges", at: "操纵台中部上方", role: "看列车管、总风压力与接触网电压。压力掉、网压跳，是判断故障的第一眼。", chk: "指针回零、表管不漏、与显示屏数值一致。" },
        { n: 4, x: 72, y: 42, t: "TCMS 微机显示屏", en: "TCMS Display", at: "左侧大屏", role: "整车状态、故障代码、各系统参数都在这块屏上。会读屏，等于会看化验单。", chk: "触摸/按键响应、报警记录是否清零、与实测对照。" },
        { n: 5, x: 9, y: 8, t: "LKJ 与信号显示终端", en: "LKJ / Signal", at: "左上方", role: "监控运行速度、信号与限速，超速会触发常用/紧急制动。", chk: "参数版本、日期时间、与地面信号一致。" },
        { n: 6, x: 55, y: 65, t: "扳钮开关面板", en: "Switch Panel", at: "操纵台中央凸台", role: "照明、雨刷、空调、预热、辅助设备的手动开关集中在这里。", chk: "标识清晰、动作可靠、无松动。" },
        { n: 7, x: 6, y: 76, t: "警惕按钮与脚踏", en: "Vigilance", at: "操纵台下方", role: "每隔一段时间必须按压，否则自动实施制动，防司机瞌睡。", chk: "按压/脚踏复位、计时正常。" },
        { n: 8, x: 55, y: 8, t: "前窗、雨刷与除霜", en: "Windscreen", at: "正前方", role: "瞭望通道。除霜一坏，雨雪天等于闭眼开车。", chk: "雨刷刮净、除霜通电、玻璃无裂。" }
      ]
    },
    {
      id: "inside",
      name: "车内布置",
      en: "LAYOUT",
      tone: "paper",
      svg: true,
      ratio: "16 / 6",
      note: "沿车长方向看：两端司机室，中间是高压室、主变压器室和辅助室——这是 HXD2B 这类双司机室电力机车的典型布置。",
      spots: [
        { n: 1, x: 8, y: 52, t: "1 端司机室", en: "Cab 1", at: "车体一端", role: "操纵台、座椅、LKJ 与信号设备都在这里；1 端与 2 端互为备份。", chk: "操纵台功能、门窗密封、灭火器有效期。" },
        { n: 2, x: 26, y: 52, t: "高压室", en: "HV Compartment", at: "司机室之后", role: "主变流器、牵引控制柜等高压设备所在，运行中严禁开门。", chk: "柜门联锁、接地指示、温度与通风。" },
        { n: 3, x: 50, y: 52, t: "主变压器室", en: "Transformer", at: "车体中央", role: "主变压器把接触网 25 kV 降压，供牵引变流器使用；重量最大，布置在车体中心。", chk: "油温/油位、渗漏、冷却风机。" },
        { n: 4, x: 74, y: 52, t: "辅助室", en: "Auxiliary", at: "主变之后", role: "辅助变流器、空压机、冷却风机、空调机组集中在这里，给全车供风、供电、散热。", chk: "空压机油位与排水、风机运转、辅助变流器温度。" },
        { n: 5, x: 92, y: 52, t: "2 端司机室", en: "Cab 2", at: "车体另一端", role: "与 1 端同构，反向运行时的操纵位置。", chk: "同上，另查两端显示一致性。" },
        { n: 6, x: 50, y: 82, t: "中央走廊与车下走线", en: "Corridor", at: "车体中部贯穿", role: "巡检通道，两侧是设备柜；车下走线与风管沿此布置。", chk: "通道畅通、照明、盖板固定、无异物。" }
      ]
    }
  ]
};

/* coupler-data.js —— 第零章附篇：一只车钩的全副家当（整副车钩分解） */
window.SITE = window.SITE || {};
window.SITE.coupler = {
  kicker: "附篇 · 车钩本体",
  title: "整副车钩：十八个零件",
  lead: "车钩不是「一个钩子」，是一整套传力链：钩头里的钩舌咬住邻车，锁铁把它锁死，钩尾框和缓冲器把冲击削平，再交给牵引梁传给车体。下面按装配顺序拆成四组，每一件都写清装在哪、干什么、检查先看哪里。",
  hint: "车端主图在上面；这两张是钩舌单件与整副分解图——点开看大图，序号就压在零件上，点序号翻回十八件里那一条",
  figs: [

    {
      src: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OGicb1cSeoITfGxwAGgczuBtnVb",
      label: "钩舌单件",
      en: "KNUCKLE",
      cap: "拆下来的钩舌：上方是钩舌面（S 面，两钩互咬时受力），中部方孔是钩舌销孔，下方伸出的尾部插进钩头、由锁铁压住。",
      kb: "整幅不裁", w: 960, h: 1280,
      spots: [
        { n: 2, x: 47, y: 36 },
        { n: 3, x: 42, y: 64 }
      ]
    },
    {
      src: "https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TtbFbIzbno4226xWHk5ccSngntb",
      label: "分解图",
      en: "EXPLODED",
      cap: "16 型车钩分解示意（公开技术资料线图）：左为钩头组与锁闭机构，右为钩尾框、从板、缓冲器的装配关系。",
      kb: "点开放大", w: 600, h: 205
    }
  ],
  groups: [
    {
      name: "钩头组",
      en: "KNUCKLE HEAD",
      note: "直接咬住邻车、承受全部牵引力的四个件。",
      items: [
        { n: 1, t: "钩体", en: "Coupler Body", at: "车钩最前端，钩头与钩尾一体铸钢", role: "整副车钩的骨架：前段是钩头（含上下耳孔与钩腕），后段收细成钩尾，力从这里一路传到钩尾框。", chk: "钩头、钩腕、钩肩有无裂纹；钩头下垂量（钩体磨耗）超限要换。" },
        { n: 2, t: "钩舌", en: "Knuckle", at: "钩头开口内，绕钩舌销转动", role: "半块「牙」。连挂时两个钩舌互咬，全列车的牵引力就靠两个钩舌面互相顶住传出去，是全副车钩最吃劲的零件。", chk: "钩舌面（S 面）磨耗、钩舌销孔扩大、裂纹；磨耗到限换钩舌，不焊不补。" },
        { n: 3, t: "钩舌销", en: "Knuckle Pin", at: "竖向穿过钩头上下耳孔与钩舌", role: "钩舌的转轴，同时把钩舌吊在钩头里。它一断，钩舌就掉。", chk: "开口销（或螺母）齐全不窜、销子不弯、销孔不旷。" },
        { n: 4, t: "钩舌推铁", en: "Knuckle Thrower", at: "钩头内、锁铁下方", role: "解钩时被锁铁一顶，把钩舌向外蹬开——「提杆 → 挑锁铁 → 推铁蹬钩舌」这条链的最后一环。", chk: "变形、磨耗、卡滞；开锁不干脆，多半问题在它。" }
      ]
    },
    {
      name: "锁闭与解钩机构",
      en: "LOCK & LIFT",
      note: "决定「咬得住」和「解得开」的一组，也是自动脱钩的隐患所在。",
      items: [
        { n: 5, t: "钩锁铁", en: "Lock", at: "钩头中部的锁腔内", role: "靠自重落下，卡住钩舌尾部，钩舌既合不拢也开不了——这就是闭锁位。全副车钩最要紧的一件。", chk: "落位到底、无卡阻；磨耗与裂纹；闭锁后用手推钩舌不张口。" },
        { n: 6, t: "钩提杆", en: "Lifter", at: "车端两侧伸出的弯杆", role: "人工解钩的把手。提起它，力经下锁销杆、下锁销传到锁铁，把锁铁顶起。", chk: "提杆不弯、不卡、行程到位；提杆座与托架螺栓。" },
        { n: 7, t: "下锁销", en: "Lower Lock Pin", at: "钩头下方，提杆与锁铁之间", role: "提杆先动它、解掉防跳，再挑锁铁，保证车钩不会一碰就开。", chk: "下锁销与链、销孔磨耗；链子断没断、丢没丢。" },
        { n: 8, t: "下锁销杆与转轴", en: "Bell Crank", at: "钩头下部", role: "把提杆的水平动作变成竖向顶力，送到锁铁底面。", chk: "转轴旷动、杆件变形、铆钉松动。" },
        { n: 9, t: "防跳装置", en: "Anti-Creep", at: "锁铁上方或锁腔上部", role: "运行震动、纵向冲动都可能把锁铁颠起来，防跳装置就是不让它起来——防的就是自动脱钩。", chk: "齐全、不变形、作用可靠；摘挂车和检车必看这一项。" },
        { n: 10, t: "提杆托与限位", en: "Lifter Support", at: "车端梁上", role: "托住提杆、限定行程，避免运行中提杆自己晃开钩。", chk: "焊缝与螺栓、限位间隙、锈死卡滞。" }
      ]
    },
    {
      name: "钩尾与缓冲装置",
      en: "TAIL & DRAFT GEAR",
      note: "把车钩的力接过来、把冲击削平、再交给车体的六件。",
      items: [
        { n: 11, t: "钩尾框", en: "Yoke", at: "钩尾后面，套在钩尾上", role: "接住车钩的拉力，传给从板与缓冲器；它一裂，车钩就等于没生根。", chk: "框体裂纹（尤其弯角）、钩尾销孔磨耗、变形。" },
        { n: 12, t: "钩尾销与托板", en: "Yoke Pin", at: "钩尾与钩尾框之间", role: "横穿钩尾，把车钩锁在框里，只允许前后微动，不许脱出。", chk: "销子齐全、托板螺栓、开口销；销孔不旷。" },
        { n: 13, t: "从板", en: "Follower", at: "钩尾框与缓冲器之间", role: "传力板，把钩尾框的力均匀压给缓冲器。", chk: "裂纹、磨耗、位置不正、卡不住。" },
        { n: 14, t: "缓冲器", en: "Draft Gear", at: "车体牵引梁内的缓冲腔", role: "削峰。起动、制动、调车连挂的冲击能量在这里被弹簧与摩擦件吃掉，车体和货物才不会被撞坏。", chk: "行程（从板与冲击座间隙）、壳体裂纹、渗油（胶泥式）；行程不足就是失效。" },
        { n: 15, t: "牵引梁与冲击座", en: "Draft Sill", at: "车体底架两端", role: "车钩与缓冲器都坐在它上面，是全车纵向力的根。牵引梁开裂，等于车钩无处生根。", chk: "焊缝裂纹、变形、冲击座磨耗板厚度。" },
        { n: 16, t: "钩体托板与磨耗板", en: "Coupler Carrier", at: "钩身下方", role: "托住钩身重量、控制钩头高度。磨耗板磨薄，钩头就下垂，连挂时两钩高度对不上。", chk: "磨耗板厚度、托板变形；钩头距轨面高度按标准。" }
      ]
    },
    {
      name: "车端附属",
      en: "CAR END",
      note: "不算车钩本体，但摘挂车、处理故障都得先动它们。",
      items: [
        { n: 17, t: "折角塞门", en: "Angle Cock", at: "软管根部，红色手柄", role: "切断或开通本车与邻车的风路。摘车先关它，否则一摘软管就是全列紧急制动。", chk: "手柄开度到位、无漏风、冬季防冻；关不严就是制动隐患。" },
        { n: 18, t: "制动软管与连接器", en: "Brake Hose", at: "车端两侧成对下垂", role: "把列车管、总风管的压力递给邻车，是全列车的「神经」。", chk: "鼓包、裂纹、老化；连接器胶圈与防尘堵；接口不接错（认端面喷字）。" }
      ]
    }
  ],
  states: [
    { t: "闭锁位", en: "LOCKED", d: "锁铁落到底，卡住钩舌尾部，钩舌合拢、两钩互咬。这是运行状态。", chk: "手推钩舌不张口 · 锁铁在最下 · 防跳在位" },
    { t: "开锁位", en: "KNUCKLE OPEN", d: "提杆提到第一档，锁铁被顶起但仍留在钩头里，钩舌可自由转动。连挂时靠它让钩舌自动让位再合上。", chk: "提杆半程有阻力 · 钩舌能推动 · 松手能回落" },
    { t: "全开位", en: "FULL OPEN", d: "继续提到底，推铁把钩舌蹬到最大开度，两车可以分离。松手后各件靠自重回落。", chk: "开度到位 · 推铁不卡 · 松手后自动闭锁" }
  ],
  steps: [
    { k: "摘", d: "① 先关两端折角塞门 ② 摘软管、挂吊架、装防尘堵 ③ 提钩提杆到全开 ④ 动车分离 ⑤ 松杆，确认锁铁回落、钩舌闭锁" },
    { k: "挂", d: "① 先看两钩高度、钩舌全开、钩头无裂纹 ② 低速对位，一撞即闭锁 ③ 看锁铁是否落下、防跳是否在位 ④ 接软管、开塞门 ⑤ 试风：不漏、制动缓解正常" }
  ],
  credit: "图：C70 型敞车车端与钩舌单件为实拍（公开资料），分解示意为 16 型车钩技术线图。文字按 13/16 号这类下作用式车钩通例整理，具体车型以段修规程与本车图纸为准。"
};

/* 机车谱系：1952 — 2024，28 台中国车，从左往右推 */
window.LINEUP = [
  { y:"1952", n:"解放型", en:"JF", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/KjPFbx5bQoy4n5xjJWDcMQHznOf",
    spec:"货运蒸汽 · 轴式 1-4-1 · 构造速度 80 km/h",
    note:"新中国自己造出来的第一台蒸汽机车。四方机厂 1952 年造出，车头铭牌从旧编号「ㄇㄎ1」换成「解放」，全国前后造了四百多台。" },
  { y:"1957", n:"建设型", en:"JS", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Hf7fblRpEoHSyEx32Jbcu5WVndh",
    spec:"货运蒸汽 · 轴式 1-4-1 · 构造速度 85 km/h",
    note:"在解放型身上放大锅炉、加高过热温度，1957 年在大连试制成功，成了六七十年代货运的绝对主力。" },
  { y:"1958", n:"人民型", en:"RM", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DZf9bMTqjouurIxo29KcC6XRntc",
    spec:"客运蒸汽 · 轴式 1-4-1 · 构造速度 110 km/h",
    note:"四方 1958 年造的客运蒸汽机车，专拉旅客列车。蒸汽时代里少见的「跑得快」的一款，构造速度到了 110 km/h。" },
  { y:"1958", n:"东风型", en:"DF", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/MOKNbMnPRouqHtxArhZcfs3qnZg",
    spec:"内燃 · 两台柴油发电机组 · 直—直流",
    note:"1958 年开始研制、1964 年定型，中国内燃机车的起点。照着苏联 TE3 的路子做，先在大连、北京一带跑起来。" },
  { y:"1964", n:"前进型", en:"QJ", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/EJ8abfhLaowMmkx3zcVcMwjhnWc",
    spec:"货运蒸汽 · 轴式 1-5-1 · 构造速度 80 km/h",
    note:"中国造得最多的一款蒸汽机车，累计四千七百多台。五对动轮、牵引力大，是蒸汽时代最后的巅峰。" },
  { y:"1968", n:"韶山1型", en:"SS1", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/OUhrbJqsoo47usx9kvUcdTQDnab",
    spec:"货运电力 · 轴重 23 t · 构造速度 90 km/h",
    note:"第一代国产电力机车，1968 年定型。它把「烧煤喝水」换成「吃电」，先上宝成、石太这些爬坡线。" },
  { y:"1974", n:"东风4型", en:"DF4", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QMMEbkOIbosK9LxTCuVcVSCfnHg",
    spec:"客货内燃 · 构造速度 100 km/h",
    note:"第一代大批量生产的国产内燃机车，1974 年批量下线，把干线上的蒸汽机车一台台换了下来。" },
  { y:"1978", n:"韶山3型", en:"SS3", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/XgRNb5T8No1l1ax7CbYcxfk2nnh",
    spec:"货运电力 · 轴重 23 t · 构造速度 100 km/h",
    note:"韶山1 的改进型，1978 年量产。山区、长大坡道上的货运，很长时间靠它顶。" },
  { y:"1982", n:"东风4B型", en:"DF4B", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/XUwZbNlj6ope8txwXpHcXaeVn9f",
    spec:"客货内燃 · 构造速度 100 km/h",
    note:"中国产量最大的内燃机车，四千三百多台，几乎每个机务段都有它的身影。" },
  { y:"1985", n:"韶山4型", en:"SS4", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Jy4FbrugmoQpE2xT4kmcODg3nzb",
    spec:"重载货运电力 · 双节八轴 · 6400 kW",
    note:"两节车身、八根轴，1985 年投产。大秦线上的万吨、两万吨组合列车，就是从它开始成规模的。" },
  { y:"1990", n:"东风11型", en:"DF11", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/ACsUbvytQoXKQsxJJpkceM8pnrg",
    spec:"客运内燃 · 构造速度 160 km/h",
    note:"为广深线提速造的客运内燃，1990 年问世。准高速客运的大门，是它推开的。" },
  { y:"1994", n:"韶山8型", en:"SS8", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RFz7bC9mLo9ckaxwvkFcKAqFnUc",
    spec:"客运电力 · 构造速度 170 km/h",
    note:"客运电力机车，京广线上的常客。1998 年在京广线试验跑到 240 km/h，那是当时中国铁路的速度纪录。" },
  { y:"1998", n:"韶山9型", en:"SS9", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/QvhJblDwtopQyXxfOd2cQFrynEe",
    spec:"客运电力 · 六轴 · 4800 kW · 170 km/h",
    note:"1998 年问世的客运电力机车，170 km/h。和韶山8 一起，撑起了提速年代的旅客列车牵引。" },
  { y:"2006", n:"和谐电1型", en:"HXD1", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/BdPsbPpBto86qQxxHpkc3n4vnnh",
    spec:"重载货运电力 · 双节 · 9600 kW",
    note:"株洲造的双节大功率电力机车，2006 年上线。大秦线两万吨列车的车头，基本是它。" },
  { y:"2006", n:"和谐电2型", en:"HXD2", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/RSTHbaUwmoHnqUxhyiNccBxxnDc",
    spec:"重载货运电力 · 双节八轴 · 9600 kW",
    note:"大同造，和 HXD1 同年上线，两万吨列车的另一款主力车头，后来也做了大量国产化改进。" },
  { y:"2007", n:"和谐号", en:"CRH2A", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/CrxUbisCHorlZvx9MVfcu1LKn1b",
    spec:"高速动车组 · 4 动 4 拖 · 250 km/h",
    note:"四方引进新干线平台国产化，2007 年在沪杭、沪宁线投入运营。8 节编组、定员 588 人，是中国高铁最早跑起来的那一批车。" },
  { y:"2007", n:"和谐号", en:"CRH5A", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/EgsFbpnmxo8AnCxbpFlcdmGHnOh",
    spec:"高速动车组 · 5 动 3 拖 · 250 km/h",
    note:"长春造，耐高寒。2007 年先跑东北，哈大、哈齐这些冬天零下二三十度的地方，靠它顶。" },
  { y:"2008", n:"和谐号", en:"CRH3C", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Lwx2b6HKGoYBUVxmASucGYitnfe",
    spec:"高速动车组 · 4 动 4 拖 · 350 km/h",
    note:"唐山造，西门子 Velaro 平台国产化。2008 年京津城际开通，跑的就是它，中国第一条 350 km/h 运营线。" },
  { y:"2010", n:"和谐电3C型", en:"HXD3C", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TjCibaav5oEjPhxSyIOceQSInLe",
    spec:"客货两用电力 · 7200 kW · 120 km/h",
    note:"大连造，一台车既能拉货也能拉客车，全国干线到处能见到这种蓝白涂装。" },
  { y:"2010", n:"和谐号", en:"CRH380A", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/X2DybPtzooBUlqxb8IPcHP3knRb",
    spec:"高速动车组 · 350 km/h 商业运营",
    note:"四方造的第二代高速动车组。2010 年 12 月京沪先导段试验跑到 486.1 km/h，刷新了当时中国铁路的速度纪录。" },
  { y:"2011", n:"和谐号", en:"CRH380B", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/M70nbNV4MorTuDxa42fc8Za3nAc",
    spec:"高速动车组 · 350 km/h 商业运营",
    note:"唐车与长客联合造。CRH380B 系列是我国数量最多的高速动车组家族之一，还派生高寒型，长期跑哈大线。" },
  { y:"2017", n:"复兴号", en:"CR400AF", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/TarBbeY9tosbwmxH5TncuJVHnph",
    spec:"高速动车组 · 8 节编组 · 350 km/h",
    note:"中国标准动车组，2017 年 6 月首发京沪高铁。350 km/h 的商业运营速度，是它把中国高铁重新推上去的。" },
  { y:"2017", n:"复兴号", en:"CR400BF", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Cgy6bblMsokD5vxIW9ocuSq8nRe",
    spec:"高速动车组 · 8 节编组 · 350 km/h",
    note:"长客造，金色识别带，俗称「金凤凰」。和 CR400AF 同批上线，一个红神龙、一个金凤凰，把 350 km/h 拉回商业运营。" },
  { y:"2019", n:"复兴号", en:"CR200J", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/Y6L5bE8vWoLrXex80EhcjtAdntd",
    spec:"动力集中动车组 · 160 km/h",
    note:"俗称「绿巨人」。机车加客车一体编组，普速线上不用再换挂，把老绿皮车直接升级成动车组。" },
  { y:"2020", n:"复兴FXD2B", en:"FXD2B", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/X1sJbAsu1oGWjOxnQl1cxFk8nNe",
    spec:"重载货运电力 · 25 t 轴重 · 9600 kW",
    note:"复兴系列接和谐电的班，轴重提到 25 吨，同样两节车身，拉得更多。" },
  { y:"2021", n:"神24", en:"Shen24", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/E7kkb4WogoPXXfxyPphcKVeEngg",
    spec:"六节编组 · 24 轴 · 单机 28800 kW",
    note:"六节车身连成一列、二十四根轴，2021 年上线。单机功率 28800 kW，是目前世界上功率最大的电力机车。" },
  { y:"2024", n:"复兴号", en:"CR450", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/GoStb3XgjonmoBxb9IzcKCKrnxc",
    spec:"高速动车组 · 试验 450 km/h · 运营 400 km/h",
    note:"2024 年 12 月样车发布，现在世界上跑得最快的高铁。8 节编组里有 4 个动力源，目前还在试验验证，争取早日投入商业运营。" },
  { y:"2024", n:"复兴FXN3C", en:"FXN3C", img:"https://media.doubao.com/space/api/box/stream/download/all_by_mount_point/DMvFb4hx4oztutxZF2xc4nv8n8c",
    spec:"干线货运内燃 · 3500 kW · Tier Ⅲ",
    note:"2024 年 8 月首批在临哈线投用，国内第一款达到 EPA Tier Ⅲ 排放的内燃机车，内电统一平台。" }
];
