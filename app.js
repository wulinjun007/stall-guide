'use strict';
const $ = (s) => document.querySelector(s),
  all = (s) => Array.from(document.querySelectorAll(s));
const glyphs = {
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5.5 5.5"/>',
  bookmark: '<path d="M6.2 3h11.6a1.5 1.5 0 0 1 1.5 1.5V21l-7.3-4.6L4.7 21V4.5A1.5 1.5 0 0 1 6.2 3Z"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  up: '<path d="M5 19 19 5M6 5h13v13"/>',
  next: '<path d="m9 5 7 7-7 7"/>',
  menu: '<path d="M3 8h18M3 16h18"/>',
  close: '<path d="M5 5l14 14M19 5 5 19"/>',
  star: '<path d="m12 2 3 6.5 7 .9-5.2 5 1.3 7-6.1-3.5-6.1 3.5 1.3-7-5.2-5 7-.9z"/>',
  book: '<path d="M12 6C9 4 6 4 2 5v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14"/>',
  pin: '<path d="M19.5 10c0 5.3-7.5 12-7.5 12S4.5 15.3 4.5 10a7.5 7.5 0 1 1 15 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  code: '<path d="m7 7-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"/>',
  tools:
    '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><path d="M17.5 14v7M14 17.5h7"/>',
  plus: '<path d="M12 4v16M4 12h16"/>',
  spark: '<path d="M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9Zm9-2v6m-3-3h6"/>',
  score: '<path d="M12 22c-7-3-8-8-8-12V5l8-3 8 3v5c0 4-1 9-8 12Z"/><path d="m8.5 12 2 2 5-5"/>',
  tally: '<path d="M3 3v18h18M8 8v8m5-11v11m5-6v6"/>',
};
const icon = (n, s = 20, filled = false) =>
  `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${glyphs[n]}</svg>`;
const esc = (t) =>
  String(t ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const ext = (url, t) =>
  /^https?:\/\//i.test(url)
    ? `<a class="external" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(t)} ${icon('up', 15)}</a>`
    : esc(t);
const SOURCES = [
  { source: '美国小企业管理局 · 盈亏平衡公式', url: 'https://www.sba.gov/counseling/plan-your-business/' },
  {
    source: '世界卫生组织 · 食品安全五要点',
    url: 'https://www.who.int/activities/promoting-safe-food-handling/five-key-to-safer-food/',
  },
];
const TOOLS = [
  ['spot', '选址对比', '哪个点位更值得去？'],
  ['calc', '利润计算器', '卖多少单能回本？'],
  ['list', '出摊清单', '从备货到收摊，逐项勾选'],
  ['notes', '复盘笔记', '记下今天，改进下一摊'],
  ['batch', '备货模拟', '试算四款快餐的备货与剩余', 'tally'],
  ['prompt', 'AI 提示词', '按场景生成可复制的提问', 'spark'],
  ['score', '资料评分', '用六个维度检查信息来源', 'score'],
];
SOURCES.push(
  ...[
    {
      source: 'Christensen Institute · JTBD 顾客需求',
      url: 'https://www.christenseninstitute.org/theory/jobs-to-be-done/',
    },
    { source: '美国质量协会 · Kano 模型', url: 'https://asq.org/quality-resources/kano-model' },
    {
      source: 'Intercom · RICE 优先级',
      url: 'https://www.intercom.com/blog/rice-simple-prioritization-for-product-managers',
    },
    { source: 'ProductPlan · AARRR 指标', url: 'https://www.productplan.com/glossary/aarrr-framework' },
  ],
);
const sourceDate = '2026 年 12 月 13 日';
const featured = ['chengdu', 'fukuoka', 'new-york'];
const market = (id) => CITIES.find((c) => c.id === id);
const chapter = (id) => GUIDES.find((c) => c.id === id);
const toolName = (id) => TOOLS.find((c) => c[0] === id)?.[1] || '出摊工具';
const repoPath = (r) => 'project/' + r.repo;
const picks = REPOS.filter((r) => r.featured).sort(
  (a, b) => +b.repo.includes('openbooth') - +a.repo.includes('openbooth'),
);
const pad = (v) => ('0' + v).slice(-2);
const items = [
  ...GUIDES.map((g, i) => ['read/' + g.id, g.title, '实战手册 · ' + pad(i + 1), 'book', g]),
  ...CITIES.map((c) => ['city/' + c.id, c.city + ' · ' + c.headline, '全球市集 · ' + c.country, 'pin', c]),
  ...picks
    .concat(REPOS.filter((r) => !r.featured))
    .map((r) => [repoPath(r), r.title, 'GitHub · ' + r.repo, 'code', r]),
  ...TOOLS.map((t) => [t[0], t[1], '出摊工具 · ' + t[2], 'tools', t]),
];
const STORAGE = 'stall-guide.v1';
const initial = () => ({ saved: [], notes: [], sources: [], checked: [], drafts: {} });
let db = initial(),
  unavailable = false;
try {
  db = { ...db, ...JSON.parse(localStorage.getItem(STORAGE) || '{}') };
} catch {
  unavailable = true;
}
let toastTimer;
function toast(msg) {
  $('#message').textContent = msg;
  $('#message').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('#message').classList.remove('show'), 2800);
}
function storeData(msg) {
  try {
    localStorage.setItem(STORAGE, JSON.stringify(db));
    unavailable = false;
    if (msg) toast(msg);
    return true;
  } catch {
    unavailable = true;
    toast('浏览器未能保存，请导出备份');
    return false;
  }
}
function mark(id, full = false) {
  const is = db.saved.includes(id),
    label = is ? '已收藏' : '收藏';
  return `<button class="${full ? 'smallbtn' : 'icon'} save ${is ? 'on' : ''}" data-save="${id}" aria-label="${is ? '取消收藏' : '收藏'}" aria-pressed="${is}" title="${is ? '取消收藏' : '收藏'}">${icon('bookmark', 19, is)}${full ? label : ''}</button>`;
}
function updateMarks() {
  all('[data-save]').forEach((el) => (el.outerHTML = mark(el.dataset.save, el.classList.contains('smallbtn'))));
  $('#stash').classList.toggle('has', !!db.saved.length);
}
const link = (to, t) => `<a class="link" href="#${to}">${t}${icon('next', 15)}</a>`;
const button = (to, t, kind = 'primary') => `<a class="btn ${kind}" href="#${to}">${t}${icon('arrow', 18)}</a>`;
const band = (title, to, t) => `<div class="band"><h2>${title}</h2>${to ? link(to, t) : ''}</div>`;
const crumb = (route, label, title, save = '') =>
  `<div class="crumb"><a href="#${route}">${label}</a>${icon('next', 13)}<span>${esc(title)}</span>${save ? mark(save, true) : ''}</div>`;
const lead = (title, sub) => `<div class="lead"><h1>${title}</h1><p>${sub}</p></div>`;
const page = (content, cl = '') => `<div class="wrap page ${cl}">${content}</div>`;
const empty = (txt, extra = '') => `<div class="empty">${txt}${extra}</div>`;
const photo = (id) => `<div aria-hidden="true" class="photo ${id}"></div>`;
const gridTools = () =>
  `<div class="toolgrid">${TOOLS.slice(0, 4)
    .map(
      ([id, title, desc]) =>
        `<a class="toolcard ${id}" href="#${id}"><h3>${title}</h3><p>${desc}</p><div class="model"></div><span class="go">${icon('arrow', 18)}</span></a>`,
    )
    .join('')}</div>`;
function quick(entry, removable = false) {
  const [path, title, sub, symbol] = entry;
  return `<div class="quick"><a href="#${path}"><span class="qicon">${icon(symbol)}</span><span><b>${esc(title)}</b><small>${esc(sub)}</small></span>${removable ? '' : icon('next', 16)}</a>${removable ? mark(path) : ''}</div>`;
}
function feature() {
  return `<a class="feature" href="#read/rice">${photo('rice')}<div><small>快餐试摊案例</small><h3>第一天，备 25 份饭够吗？</h3><p>从一份鸡腿饭开始，拆开四款菜单的成本、出餐顺序和剩货风险。</p><span class="link">阅读案例${icon('next', 15)}</span></div></a>`;
}
function tile(c) {
  return `<a href="#city/${c.id}" class="tile">${photo(c.id)}<div><small>${c.country} · ${c.city}</small><h3>${c.headline}</h3><span class="go">${icon('arrow', 18)}</span></div></a>`;
}
function home() {
  return `<section class="hero"><div class="wrap hero-inner"><div class="intro">
<h1>第一次摆摊，<br><span>心里有数。</span></h1>
<p>从选品、踩点到算清每笔成本，<br>一份陪你从零开始的摆摊实战指南。</p>
<div class="cta">${button('guide', '开始阅读')}<a class="textlink" href="#calc">算算利润${icon('next', 17)}</a></div>
</div><div class="cart"><img src="assets/cart.webp" width="1536" height="1024" alt="橘白条纹棚下，挂着暖灯、摆着蒸笼的小吃摊车" fetchpriority="high"></div></div></section>
<section class="toolbox"><div class="wrap">${band('出摊工具箱', 'tools', '全部工具')}${gridTools()}</div></section>
<section class="section wrap">${band('实战手册', 'guide', '全部章节')}<div class="pair">${feature()}<div class="chapterlist">${GUIDES.slice(
    0,
    5,
  )
    .map((g) => readRow(g, false))
    .join('')}</div></div></section>
<section class="section soft"><div class="wrap">${band('全球市集', 'world', `探索 ${CITIES.length} 座城市`)}<div class="tiles">${featured.map((id) => tile(market(id))).join('')}</div></div></section>
<section class="section wrap">${band('GitHub 项目精选', 'projects', '浏览全部项目')}<div class="repos">${[picks[0], REPOS[1], REPOS[21]].map(repoCard).join('')}</div></section>`;
}
function readRow(g, desc = true) {
  return `<a class="readrow" href="#read/${g.id}"><span class="number">${pad(GUIDES.indexOf(g) + 1)}</span><div><h3>${g.title}</h3>${desc ? `<p>${g.intro}</p>` : ''}</div>${icon('next', 18)}</a>`;
}
function guide() {
  return page(
    lead('实战手册', '准备第一场试卖，或直接从你遇到的问题读起。') +
      `<div class="readergrid"><div>${[
        ['从零出摊', 0, 6],
        ['摊位案例', 6, 11],
        ['经营方法', 11, 14],
      ]
        .map(
          ([t, l, r]) =>
            `<section class="group"><h2>${t}</h2>${GUIDES.slice(l, r)
              .map((g) => readRow(g))
              .join('')}</section>`,
        )
        .join(
          '',
        )}</div><aside>${feature()}<div class="aside-links">${link('list', '打开出摊清单')}${link('saved', '我的收藏')}</div></aside></div>`,
  );
}
function article(g) {
  const i = GUIDES.indexOf(g),
    next = GUIDES[i + 1],
    c = market(g.city);
  return page(
    `${crumb('guide', '实战手册', '第 ' + pad(i + 1) + ' 章', 'read/' + g.id)}
 <div class="readergrid"><article><h1>${g.title}</h1><p class="deck">${g.intro}</p>${g.id === 'rice' ? photo('rice') : ''}
 ${g.sections
   .map(
     ([h, p], j) =>
       `<section id="s${j}"><h2>${h}</h2>${p
         .split('\n')
         .map((x) => `<p>${x}</p>`)
         .join('')}</section>`,
   )
   .join('')}
 <div class="callout"><b>现在试一试</b><p>${g.action}</p>${button(g.tool, toolName(g.tool))}</div>
 <h2>延伸阅读</h2>${quick(items.find((x) => x[0] === 'city/' + c.id))}
 ${(g.sources || []).map((k) => `<p>${ext(SOURCES[k].url, SOURCES[k].source)}</p>`).join('')}
 <div class="nextpage">${next ? link('read/' + next.id, '下一章 · ' + next.title) : link('guide', '返回手册目录')}</div></article>
 <aside class="toc"><h3>本章目录</h3>${g.sections.map(([title], j) => `<button data-scroll="s${j}">${title}</button>`).join('')} ${link(g.tool, toolName(g.tool))}</aside></div>`,
    'reading',
  );
}
function world() {
  const regions = ['全部', '中国', '亚洲其他地区', '欧洲', '北美洲', '南美洲', '非洲', '大洋洲'];
  return page(
    lead('全球市集', `走进六大洲的 ${CITIES.length} 座城市，看看别人在开摊前会问什么。`) +
      `<div class="tiles">${featured.map((id) => tile(market(id))).join('')}</div><section class="group">${band('城市索引')}${filterBar(regions, 'world', '按城市、市场或关键词搜索')}<div id="filtered"></div></section>`,
  );
}
function filterBar(filters, kind, ph) {
  return `<div class="filterbar" data-kind="${kind}"><div class="chips">${filters.map((t, i) => `<button data-chip="${t}" aria-pressed="${i === 0}">${t}</button>`).join('')}</div><label class="filterinput">${icon('search', 17)}<input type="search" aria-label="${ph}" placeholder="${ph}"></label></div>`;
}
const filterState = {};
const positions = new Map();
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
let previous = '';
function isChild(list, detail) {
  return (
    (list === 'guide' && detail.startsWith('read/')) ||
    (list === 'world' && detail.startsWith('city/')) ||
    (list === 'projects' && detail.startsWith('project/')) ||
    (['home', 'saved', 'tools', 'sources'].includes(list) && detail !== list)
  );
}

function filter() {
  const kind = $('.filterbar').dataset.kind;
  let chip = $('[data-chip][aria-pressed=true]').dataset.chip,
    q = $('.filterinput input').value.trim().toLowerCase();
  filterState[kind] = [chip, q];
  const match = (o) =>
    Object.values(o)
      .filter((k) => typeof k === 'string')
      .join(' ')
      .toLowerCase()
      .includes(q);
  let str = '';
  if (kind === 'world') {
    const chars = CITIES.filter(
      (c) => (chip === '全部' || c.region === (chip === '亚洲其他地区' ? '亚洲' : chip)) && match(c),
    );
    str = chars
      .map(
        (c) =>
          `<div class="cityrow"><a href="#city/${c.id}"><span><b>${c.city}</b><small>${c.country}</small></span><span>${c.headline}<small>${c.market}</small></span>${icon('next', 16)}</a>${mark('city/' + c.id)}</div>`,
      )
      .join('');
  } else {
    const repos = (
      chip === '精选'
        ? picks
        : chip === '原榜 20'
          ? REPOS.slice(0, 20)
          : chip === '全部'
            ? REPOS
            : REPOS.filter((r) => r.tag === chip)
    ).filter(match);
    if (repos.length) str = `<div class="repos">${repos.map(repoCard).join('')}</div>`;
  }
  $('#filtered').innerHTML =
    str || empty('没有匹配的结果。', '<button class="link" data-act="reset-filter">清除筛选</button>');
}
function city(c) {
  let related = GUIDES.find((g) => g.city === c.id);
  return page(
    `${crumb('world', '全球市集', c.city, 'city/' + c.id)}<article class="narrow">
 <div class="kicker">${c.country} · ${c.market}</div><h1>${c.headline}</h1>
 ${featured.includes(c.id) ? photo(c.id) : ''}
 <h2>当地怎么做</h2><p>${c.story}</p><h2>换到自己的摊位</h2><p>${c.lesson}</p>
 <div class="callout"><b>报名前再确认</b><p>${c.check}</p></div><h2>查阅原文</h2>
 <p class="muted">发布日期${c.date === '未标明' ? '未标明' : '为 ' + c.date}，资料查阅于 ${sourceDate}。当期规则以当地最新公告为准。</p>
 ${[c, ...(c.more || [])].map((r) => `<p>${ext(r.url, r.source)}</p>`).join('')}
 <div class="nextpage">${link(related ? 'read/' + related.id : 'tools', related ? '继续读 · ' + related.title : '打开出摊工具')}${link('world', '浏览更多城市')}</div></article>`,
    'reading',
  );
}
function repoCard(r) {
  return `<div class="repo"><div class="row"><span class="meta">${icon('code', 18)} ${r.tag}</span>${mark(repoPath(r))}</div><a href="#${repoPath(r)}"><h3>${r.title}</h3><small>${r.repo}</small><p>${r.desc}</p><span class="meta">${icon('star', 15)} ${r.stars.toLocaleString('en-US')} <span>${REPOS.indexOf(r) < 20 ? '原榜 #' + (REPOS.indexOf(r) + 1) : '补充项目'}</span>${icon('arrow', 17)}</span></a></div>`;
}
function projects() {
  return page(
    lead('GitHub 项目', '从扫码点餐、管理库存到摆摊记账。精选 9 项，另可查看完整检索结果。') +
      `<details><summary>项目怎么选？</summary><p>${sourceDate} 在 GitHub 按仓库名称和描述检索，共 ${RANK.count} 项。排除分叉和归档，按 Star 降序保留前 20 项，另补充 5 项。精选优先看能否解决具体经营问题，星数仅反映关注度。部分仓库只适合参考，请先核对许可证与本地适用性。</p><code>${esc(RANK.query)}</code><p>${ext(RANK.url, '重新检索 GitHub')}</p></details>` +
      filterBar(
        ['精选', '全部', '点餐收银', '库存账本', '选址获客', '经营观察', '其他', '原榜 20'],
        'projects',
        '搜索当前分类',
      ) +
      '<div id="filtered"></div>',
  );
}
function project(r) {
  return page(
    crumb('projects', 'GitHub 项目', r.tag, repoPath(r)) +
      `<article class="narrow"><div class="kicker">${r.repo}</div><h1>${r.title}</h1><p class="deck">${r.desc}</p><div class="callout"><b>使用前先看</b><p>${r.limit}</p></div>
 <p>仓库许可 · ${r.license}　/　${r.stars.toLocaleString('en-US')} Stars</p>
 <p class="muted">记录于 ${sourceDate}。${REPOS.indexOf(r) < 20 ? '检索原榜第 ' + (REPOS.indexOf(r) + 1) + ' 项。' : '这是补充收录的项目。'}未验证实际商户交易。请查看原仓库的许可及部署要求。</p><p>${ext('https://github.com/' + r.repo, '打开 GitHub 仓库')}</p>${r.doc ? `<p>${ext(r.doc, '查看相关资料或演示')}</p>` : ''}
 <div class="nextpage">${link('projects', '更多项目')}${link('tools', '使用本站工具')}</div></article>`,
    'reading',
  );
}
function sources() {
  return page(
    lead('资料来源', '查阅于 ' + sourceDate + '。每条城市案例把原文事实、经营建议和当期核实项分开。') +
      `<article class="narrow"><h2>试算、食品安全与经营方法</h2>${SOURCES.map((s) => `<p>${ext(s.url, s.source)}</p>`).join('')}<p>手册中的试卖数值、售价、工时、评分权重均为演练假设或自定标准。插图为 AI 生成，不用于证明现场情况。</p><h2>各地政府与市集运营方</h2><p class="muted">部分政府网站会要求浏览器验证。若外链无法打开，可用发布机构与原文标题查找。</p>${CITIES.map((c) => `<h3><a href="#city/${c.id}">${c.city} · ${c.market}</a></h3>${[c, ...(c.more || [])].map((s) => `<p>${ext(s.url, s.source)}</p>`).join('')}`).join('')}<h2>项目与工具</h2><p>${link('projects', 'GitHub 收录项目、评估与检索说明')}</p></article>`,
  );
}

function saved() {
  const chosen = db.saved.map((id) => items.find((x) => x[0] === id)).filter(Boolean);
  return page(
    lead('我的收藏', '收藏、复盘和工具草稿仅存于本浏览器。换设备或清空缓存前，请先导出。') +
      `<div class="columns"><section class="panel"><h2>已收藏 · ${chosen.length}</h2>${chosen.map((e) => quick(e, true)).join('') || empty('在手册、城市案例或 GitHub 项目中，点书签即可收藏。', link('guide', '浏览手册'))}</section>
 <section class="panel"><h2>本地数据</h2><p>${db.notes.length} 条复盘与试算 · ${db.sources.length} 条资料 · ${db.checked.length} 项已勾选</p><div class="controls">${link('notes', '复盘笔记')}${link('score', '资料评分')}</div><hr>
 <p>导出含本机记录与当前草稿的 JSON 文件。导入时合并复盘、收藏和资料，保留现有草稿，补充尚未填写的工具。也支持旧版知识库的 projects 和 sources 备份。</p>
 <div class="controls"><button class="btn primary" data-act="export">导出备份</button><button class="smallbtn" data-act="import">导入 JSON</button><input id="importFile" hidden type="file" accept=".json,application/json"></div></section></div>`,
  );
}
function download() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify({ app: 'stall-guide', version: 1, ...db }, null, 2)], {
      type: 'application/json',
    }),
  );
  a.download = 'stall-guide-' + today() + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
async function restore(file) {
  if (!file) return;
  try {
    if (file.size > 8000000) throw Error();
    const obj = JSON.parse(await file.text());
    const modern = obj?.app === 'stall-guide' && obj.version === 1;
    if (!Array.isArray(obj?.sources) || !Array.isArray(modern ? obj.notes : obj.projects)) throw Error();
    function check(rows, fields) {
      return rows.map((o) => {
        if (!o || typeof o !== 'object' || Array.isArray(o)) throw Error();
        return Object.fromEntries(fields.map((k) => [k, String(o[k] ?? '')]));
      });
    }
    const ns = check(modern ? obj.notes : obj.projects, ['name', 'desc', 'date', 'type']);
    const ss = check(obj.sources, ['title', 'link', 'type', 'dir', 'score', 'summary', 'date']);
    ss.forEach((item, i) => {
      const v = obj.sources[i].scores;
      if (Array.isArray(v) && v.length === 6 && v.every((n) => Number.isInteger(n) && n >= 0 && n <= 100))
        item.scores = v;
    });
    if (
      ns.some((n) => !n.name) ||
      ss.some((s) => !s.title || !Number.isFinite(+s.score) || +s.score < 0 || +s.score > 100)
    )
      throw Error();
    const backups = { ...db.drafts };
    if (modern)
      for (const [k, raw] of Object.entries(obj.drafts || {})) {
        if (!TOOLS.some((t) => t[0] === k) || !raw || typeof raw !== 'object' || Array.isArray(raw)) continue;
        if (!backups[k])
          backups[k] = Object.fromEntries(
            Object.entries(raw).filter(
              ([n, v]) => /^[A-Za-z0-9_-]+$/.test(n) && ['string', 'number'].includes(typeof v),
            ),
          );
      }
    if (!confirm(`从备份合并 ${ns.length} 条复盘与试算、${ss.length} 条资料和收藏？重复记录会跳过。`)) return;
    const unique = (a, keys) => [
      ...new Map(a.map((o) => [JSON.stringify(keys.map((k) => String(o[k] ?? ''))), o])).values(),
    ];
    const old = db;
    db = {
      saved: [
        ...new Set([...db.saved, ...(modern ? obj.saved : []).filter((id) => items.some((v) => v[0] === id))]),
      ],
      checked: [
        ...new Set([
          ...db.checked,
          ...(modern ? obj.checked : []).filter(
            (n) => Number.isInteger(n) && n >= 0 && n < CHECKS.flatMap((x) => x[1]).length,
          ),
        ]),
      ],
      drafts: backups,
      notes: unique([...db.notes, ...ns], ['date', 'name', 'desc', 'type']),
      sources: unique([...db.sources, ...ss], ['date', 'title', 'link', 'type', 'dir', 'summary', 'score']),
    };
    if (!storeData('已合并备份')) {
      db = old;
      toast('存储空间不足，未能导入备份');
    }
    render(false);
  } catch {
    toast('无法读取，请选择完整的摆摊指南 JSON 备份（8 MB 以内）');
  }
}
const nav = $('#nav'),
  dlg = $('#find'),
  mi = $('[data-act=menu]');
$('[data-act=search]').innerHTML = icon('search', 22);
$('#stash').innerHTML = icon('bookmark', 21);
$('#findbar span').innerHTML = icon('search', 22);
function menu(open = false) {
  mi.setAttribute('aria-expanded', String(open));
  mi.setAttribute('aria-label', open ? '关闭导航' : '展开导航');
  mi.innerHTML = icon(open ? 'close' : 'menu', 23);
  nav.classList.toggle('open', open);
}
function results() {
  const q = $('#findbar input').value.trim().toLowerCase();
  const matches = items.filter((it) => JSON.stringify(it.slice(1, 3).concat(it[4])).toLowerCase().includes(q));
  $('#results').innerHTML =
    `<div class="searchlabel">${q ? `找到 ${matches.length} 项` : '常用入口'}</div>` +
      (q
        ? matches
        : [
            items.find((a) => a[0] === 'read/rice'),
            ...items.filter((a) => a[3] === 'tools').slice(0, 4),
            items.find((a) => a[0] === 'city/fukuoka'),
          ]
      )
        .map((it) => quick(it))
        .join('') || '';
  if (q && !matches.length)
    $('#results').innerHTML = empty('暂时没有匹配内容，试试「鸡腿饭」「纽约」或「库存」。');
  $('#results').scrollTop = 0;
}
function search() {
  menu();
  $('#findbar input').value = '';
  results();
  dlg.showModal();
  $('#findbar input').focus();
}
$('#findbar input').oninput = results;
$('#findbar input').onkeydown = (e) => {
  if (e.key === 'Enter' && !e.isComposing) $('#results a')?.click();
};
dlg.onclick = (e) => {
  if (
    e.target === dlg &&
    (e.clientX < dlg.getBoundingClientRect().left ||
      e.clientX > dlg.getBoundingClientRect().right ||
      e.clientY < dlg.getBoundingClientRect().top ||
      e.clientY > dlg.getBoundingClientRect().bottom)
  )
    dlg.close();
};
document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    search();
  }
  if (e.key === 'Escape') menu();
});
document.addEventListener('click', (e) => {
  const a = e.target.closest('a'),
    b = e.target.closest('button');
  if (!b || b !== mi) menu();
  if (a && a.getAttribute('href').startsWith('#')) {
    dlg.close();
    if (a.hash === '#main') {
      e.preventDefault();
      $('#main').focus();
      return;
    }
    const source = current(),
      target = a.hash.slice(1);
    if (isChild(source, target)) positions.set(source, window.scrollY);
    if (a.hash === location.hash) {
      e.preventDefault();
      window.scrollTo(0, 0);
    }
    return;
  }
  if (!b) return;
  const { act, save, chip, scroll } = b.dataset;
  if (save) {
    let i = db.saved.indexOf(save);
    if (i >= 0) db.saved.splice(i, 1);
    else db.saved.unshift(save);
    storeData(i < 0 ? '已加入收藏' : '已取消收藏');
    if (current() === 'saved') render(false);
    else updateMarks();
    return;
  }
  if (chip) {
    all('[data-chip]').forEach((c) => c.setAttribute('aria-pressed', c === b));
    filter();
    return;
  }
  if (scroll)
    $('#' + scroll)?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  if (act === 'search') search();
  if (act === 'close') dlg.close();
  if (act === 'menu') menu(!nav.classList.contains('open'));
  if (act === 'reset-filter') {
    $('.filterinput input').value = '';
    $('[data-chip="全部"]').click();
  }
  if (act === 'import') {
    $('#importFile').value = '';
    $('#importFile').click();
  }
  if (act === 'export') download();
});
function current() {
  return location.hash.slice(1) || 'home';
}
function render(goTop = true) {
  menu();
  dlg.close();
  const hash = current(),
    [name, ...parts] = hash.split('/'),
    id = parts.join('/');
  const views = { home, guide, world, projects, saved, sources, tools: toolsView };
  const g = chapter(id),
    c = market(id),
    r = REPOS.find((r) => r.repo === id),
    tool = TOOLS.find(([k]) => k === name);
  let html,
    active = { read: 'guide', city: 'world', project: 'projects' }[name] || name;
  if (Object.hasOwn(views, name)) html = views[name]();
  else if (tool) {
    html = toolView(name);
    active = 'tools';
  } else if (name === 'read' && g) html = article(g);
  else if (name === 'city' && c) html = city(c);
  else if (name === 'project' && r) html = project(r);
  else html = page(empty('这个页面不存在。', link('home', '回到首页')));
  $('#main').innerHTML =
    (unavailable ? '<p class="warning wrap">浏览器存储不可用。关闭页面前请导出备份。</p>' : '') + html;
  document.title =
    hash === 'home' ? '摆摊指南 · 从选品到收摊' : ($('#main h1')?.textContent || '页面未找到') + ' · 摆摊指南';
  all('nav a').forEach((el) => {
    if (el.hash === '#' + active) el.setAttribute('aria-current', 'page');
    else el.removeAttribute('aria-current');
  });
  if ($('.filterbar')) {
    const state = filterState[name];
    $('.filterinput input').oninput = filter;
    if (state) {
      $('.filterinput input').value = state[1];
      all('[data-chip]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.chip === state[0]));
    }
    filter();
  }
  if ($('#importFile')) $('#importFile').onchange = (e) => restore(e.target.files[0]);
  if (tool) bindTool(name);
  updateMarks();
  if (goTop) {
    const offset = isChild(hash, previous) ? positions.get(hash) || 0 : 0;
    window.scrollTo(0, offset);
    positions.delete(hash);
    $('#main').focus({ preventScroll: true });
  }
  previous = hash;
}
window.addEventListener('hashchange', () => render());
document.addEventListener('DOMContentLoaded', () => render());
