'use strict';
const CHECKS = [
  [
    '订摊前',
    [
      '向管理方核对位置、时段、可售品类和申请材料',
      '查清摊位净尺寸、用电用水、租金押金和退改条款',
      '按低销量算一次，写下能接受的最大损失',
    ],
  ],
  [
    '带上再出发',
    [
      '确认天气、进场路线、装卸时间和返程方式',
      '备齐获准经营所需的凭证、订单表、价牌与备用金',
      '清点主打商品、包装、灯具、电源与清洁用品',
      '食品摊核实原料凭据、生熟分区、用水和全程温控条件，其他摊核对品类要求',
    ],
  ],
  [
    '开摊时',
    [
      '按允许范围布置动线，留出通道和废弃物存放处',
      '站到顾客一侧检查品名、规格与完整价格',
      '试一笔收款和退款，备好缺货牌和订单编号',
      '记录一段时间内路过、停留、购买的组数',
    ],
  ],
  [
    '收摊后',
    [
      '清点余货、赠品与损耗，按场地方要求清洁撤场',
      '电子收款和现金对账，去掉备用金，核对退款',
      '合计备货、交通、摆摊和撤场工时',
      '记录一条顾客原话，定下次只改的一个地方',
    ],
  ],
];
const today = () => new Date().toLocaleDateString('sv-SE');
const fmt = (n) => (Math.round((n + Number.EPSILON) * 100) / 100).toFixed(2);
const money = (n) => (n < -0.004 ? '−' : '') + '¥' + fmt(Math.abs(n));
const ratio = (n, d) => (d ? ((100 * n) / d).toFixed(1) + '%' : '暂无');
const field = (name, label, value, dec = true, min = 0, max = 100000) =>
  `<label>${label}<input name="${name}" type="number" min="${min}" max="${max}" required step="${dec ? '0.01' : '1'}" value="${value}" inputmode="${dec ? 'decimal' : 'numeric'}"></label>`;
const stat = (label, n) => `<div class="row stat"><span>${label}</span><b>${n}</b></div>`;
const warn = (s) => `<p class="warning">${s}</p>`;
const saveTrial = `<div class="controls"><button class="btn primary" type="submit">保存为试算</button>${link('notes', '查看记录')}</div>`;
const sampleLine = `<p class="muted">初始数值为演练示例，可直接修改。更改会保存在本机。</p>`;
function toolsView() {
  return `<div class="soft toolmain">${page(
    lead('出摊工具箱', '先做一轮试算。实际出摊后，再用复盘笔记对照结果。') +
      gridTools() +
      `<div class="three more">${TOOLS.slice(4)
        .map(
          ([id, t, sub, symbol]) =>
            `<a href="#${id}" class="panel"><span class="qicon">${icon(symbol, 23)}</span><h3>${t}</h3><p>${sub}</p>${linkLabel('打开工具')}</a>`,
        )
        .join(
          '',
        )}</div><div class="notice">${link('saved', '查看收藏与备份')}<p>工具数据仅保存在当前浏览器。清除网站数据前请先导出。</p></div>`,
  )}</div>`;
}
const linkLabel = (t) => `<span class="link">${t}${icon('next', 15)}</span>`;
const calculators = {
  calc: [
    ['price', '每单实收（元）', 12],
    ['unit', '每单变动成本（元）', 6],
    ['sold', '卖出单数', 35, false],
    ['fixed', '场租、交通等（元）', 90],
    ['loss', '额外损耗（元）', 30],
    ['hours', '自己投入（小时）', 6, true, 0.01, 1000],
    ['wage', '给自己定的时薪（元）', 0],
    ['goal', '目标结余（元）', 300],
  ],
  batch: [
    ['油卤鸡腿饭', 19.9, 9, 8, 8],
    ['咖喱鸡腿饭', 19.9, 9.5, 5, 4],
    ['咖喱鸡肉土豆饭', 15.9, 7.5, 7, 6],
    ['白灼猪肉饭', 19.9, 10, 5, 2],
  ],
};
function calcPage() {
  return `<form id="trial" class="columns"><section class="panel"><h2>一场生意的收支</h2>
 <div class="controls"><button type="button" data-sample="tea" class="smallbtn">饮品示例</button><button type="button" data-sample="rice" class="smallbtn">鸡腿饭示例</button><button type="button" data-sample="craft" class="smallbtn">手作示例</button></div>
 ${sampleLine}<div class="fields">${calculators.calc.map((f) => field(...f)).join('')}</div>
 <p class="muted">变动成本含每笔订单的货品、包装、抽成等。额外损耗仅记尚未计入的报损。场租、交通等可加入帮工工资和设备摊销。</p></section>
 <section class="panel outcome"><h2>本场试算</h2><div id="output" aria-live="polite"></div>${saveTrial}</section></form>
 <details><summary>怎么算？单量少或每单亏损时怎么看？</summary><p>每单贡献等于每单实收减去变动成本。用场租交通、额外损耗和自身时间成本的合计除以每单贡献，向上取整得出保本单量。目标单量还需把目标结余加进分子。单笔贡献为零时只可能在无场次开支时持平，单笔为负时每卖一单都增加亏损。</p><p>结余只扣已录入的项目，按本场损耗不变估算。多种商品可按同一销售结构计算加权平均实收和成本。${ext(SOURCES[0].url, '参考美国小企业管理局的保本公式')}</p></details>`;
}
function spotPage() {
  return `<form id="trial"><div class="panel"><h2>比较相同时段的两组客流</h2>${sampleLine}<div class="fields">${field('mins', '每处观察时长（分钟）', 15, false, 1, 1440)}${field('unit', '每单贡献（元）', 8)}</div>
 <div class="columns">${['甲', '乙'].map((t, i) => `<section><h3>点位${t}</h3><div class="fields">${field('walk' + i, '路过（组）', i ? 60 : 120, false)}${field('stop' + i, '停留（组）', i ? 15 : 12, false)}${field('buy' + i, '成交（组）', i ? 4 : 3, false)}${field('fee' + i, '每小时开支（元）', i ? 55 : 20)}</div></section>`).join('')}</div>
 <p class="muted">按组计数，一组只计一次。每小时开支可把摊租、往返、时间成本等合计后除以实际营业时长。</p></div>
 <section class="panel"><h2>如果这一小时客流不变</h2><div id="output" aria-live="polite"></div>${saveTrial}</section></form>`;
}
function batchPage() {
  return `<form id="trial"><section class="panel"><h2>四款饭，先模拟一场</h2>${sampleLine}<div class="columns batch">${calculators.batch.map(([t, p, c, q, s], i) => `<section><h3>${t}</h3><div class="fields">${field('price' + i, '单价（元）', p)}${field('cost' + i, '备一份成本（元）', c)}${field('qty' + i, '备货（份）', q, false)}${field('sold' + i, '卖出（份）', s, false)}</div></section>`).join('')}</div>
 <div class="fields">${field('fixed', '本场固定开支（元）', 80)}${field('pack', '每份售出包装费（元）', 1)}</div><p class="muted">备货成本不含包装。按整批耗用、剩货无残值的保守情形测算。把想计入的人工、摊租、交通等放进固定开支。</p></section>
 <section class="panel"><h2>备货与结余</h2><div id="output" aria-live="polite"></div>${saveTrial}</section></form>`;
}
function listPage() {
  let n = 0;
  return `<section class="panel"><div class="row"><h2 id="progress"></h2><button id="clear" class="smallbtn">重置清单</button></div><progress max="${CHECKS.flatMap((c) => c[1]).length}"></progress><p class="muted">勾选后自动保存在本机。下一次出发前可重置。</p></section>
 <div class="columns more">${CHECKS.map(([t, rows]) => `<section class="panel checks"><h3>${t}</h3>${rows.map((str) => `<label><input type="checkbox" value="${n}" ${db.checked.includes(n++) ? 'checked' : ''}><span>${str}</span></label>`).join('')}</section>`).join('')}</div>
 <div class="notice">${button('notes', '写一篇收摊复盘')}${link('read/start', '重读准入核对方法')}</div>`;
}
function notePage() {
  return `<div class="columns"><form id="note" class="panel"><h2 id="noteTitle">记录一次出摊</h2>
 <label>日期<input name="date" type="date" value="${today()}" required></label>
 <label>标题<input name="name" placeholder="如，周六午市 · 鸡腿饭试卖" maxlength="100" required></label>
 <label>复盘内容<textarea name="desc" rows="9" maxlength="12000" placeholder="点位、天气、备货和订单情况，有什么发现？" required></textarea></label>
 <div class="controls"><button type="button" class="smallbtn" id="template">插入复盘模板</button><button type="button" class="link" id="cancelEdit" hidden>取消编辑</button></div>
 <button class="btn primary" type="submit">保存复盘</button><p class="muted">复盘只保存在当前浏览器。${link('saved', '导入或导出备份')}</p></form>
 <section class="panel"><h2>我的记录</h2><div class="chips" id="noteTabs">${['全部', '复盘', '试算'].map((t, i) => `<button aria-pressed="${i === 0}">${t}</button>`).join('')}</div><div id="notes"></div></section></div>`;
}
function toolView(id) {
  const html =
    { calc: calcPage, batch: batchPage, spot: spotPage, notes: notePage, list: listPage }[id]?.() ||
    expertView(id);
  return `<div class="soft toolmain">${page(crumb('tools', '出摊工具箱', toolName(id)) + `<h1>${toolName(id)}</h1>` + html, 'workarea')}</div>`;
}
function measure(id, v) {
  let rows = [],
    tip = '',
    records = [],
    big,
    prefix;
  const statBlock = () => rows.map((r) => stat(...r)).join('');
  if (id === 'calc') {
    const { price, unit, sold, fixed, loss, hours, wage, goal } = v;
    const cm = Math.round((price - unit) * 100),
      time = Math.round(hours * wage * 100),
      fc = Math.round((fixed + loss) * 100) + time;
    const target = (x) =>
      cm > 0 ? Math.ceil(x / cm) + ' 单' : x > 0 ? '无法达到' : cm === 0 ? '任意单量' : '仅 0 单';
    const before = (cm * sold - fc + time) / 100,
      net = (cm * sold - fc) / 100;
    rows = [
      ['营业额', money(price * sold)],
      ['每单贡献', money(cm / 100)],
      ['扣时间成本前结余', money(before)],
      ['每小时回报（扣时间成本前）', money(before / hours)],
      ['时间成本', money(time / 100)],
      ['保本单量', target(fc)],
      ['达到目标所需单量', target(fc + Math.round(goal * 100))],
    ];
    tip =
      cm <= 0
        ? cm < 0
          ? '每多卖一单都会增加亏损。先检查价格与成本。'
          : '每单贡献为零，增加销量无法分担开支。'
        : net < 0
          ? `还差 ${Math.ceil(fc / cm) - sold} 单保本。`
          : net === 0
            ? '刚好达到本场保本线。'
            : `比保本线多卖 ${sold - Math.ceil(fc / cm)} 单。`;
    prefix = '扣除时间成本后结余';
    big = money(net);
  } else if (id === 'spot') {
    let balance = [];
    for (let i of [0, 1]) {
      const [w, s, b, f] = ['walk', 'stop', 'buy', 'fee'].map((t) => v[t + i]);
      if (w < s || s < b)
        throw Error(
          '请核对点位' + (i ? '乙' : '甲') + '，成交组数不能超过停留组数，停留组数不能超过路过组数。',
        );
      const freq = (b * 60) / v.mins;
      balance.push(Math.round((freq * v.unit - f) * 100) / 100);
      rows.push(
        ['点位' + (i ? '乙' : '甲') + ' · 停留率 / 停留后成交率', ratio(s, w) + ' / ' + ratio(b, s)],
        ['按小时折算', fmt(freq) + ' 单'],
        ['每小时估算结余', money(balance[i])],
      );
    }
    const d = balance[0] - balance[1];
    big = d === 0 ? '两处持平' : (d > 0 ? '甲' : '乙') + ' 每小时多 ' + money(Math.abs(d));
    prefix = '按本次观察比较';
    tip = '分母为零时不算比率。短时观察波动大，换一个相近时段再测，不能直接外推全天收入。';
  } else {
    let q = 0,
      s = 0,
      income = 0,
      cost = 0,
      left = 0;
    calculators.batch.forEach(([t], i) => {
      const [p, c, b, o] = ['price', 'cost', 'qty', 'sold'].map((k) => v[k + i]);
      if (o > b) throw Error(t + '的销量不能超过备货量。');
      q += b;
      s += o;
      income += o * p;
      cost += b * c;
      left += (b - o) * c;
      rows.push([t + ' · 余 ' + (b - o) + ' 份', ratio(o, b)]);
    });
    rows.push(
      ['共备 ' + q + ' 份 · 卖出 ' + s + ' 份', ratio(s, q)],
      ['营业额', money(income)],
      ['全部备货成本', money(cost)],
      ['其中剩货成本（已扣）', money(left)],
      ['已售包装费', money(v.pack * s)],
      ['固定开支', money(v.fixed)],
    );
    prefix = '本场估算结余';
    big = money(income - cost - v.pack * s - v.fixed);
    tip = '各款百分比为售罄率。未卖出的餐已按备货成本计入，不重复扣减。';
  }
  return {
    html: `<div class="result"><small>${prefix}</small><strong id="big">${big}</strong><p>${tip}</p></div>${statBlock()}`,
    text: [prefix + ' ' + big, tip, ...rows.map((row) => row.join(' '))].join('\n'),
  };
}
function bindTool(id) {
  if (['prompt', 'score'].includes(id)) return bindExpert(id);
  if (id === 'notes') return bindNotes();
  if (id === 'list') {
    const update = () => {
      $('progress').value = db.checked.length;
      $('#progress').textContent = `已完成 ${db.checked.length} / ${$('progress').max} 项`;
    };
    const save = () => {
      db.checked = all('.checks input:checked').map((e) => +e.value);
      storeData();
      update();
    };
    all('.checks input').forEach((el) => (el.onchange = save));
    $('#clear').onclick = () => {
      if (confirm('清空本次勾选，准备下一场？')) {
        all('.checks input').forEach((el) => (el.checked = false));
        save();
      }
    };
    update();
    return;
  }
  const form = $('#trial'),
    inputs = all('#trial input');
  const refresh = (save) => {
    const raw = Object.fromEntries(new FormData(form));
    if (save) {
      db.drafts[id] = raw;
      storeData();
    }
    try {
      if (!form.checkValidity())
        throw Error('请完整填写有效数字。数量为非负整数，金额最多保留两位小数，时长须大于零。');
      const m = measure(id, Object.fromEntries(Object.entries(raw).map(([k, v]) => [k, Number(v)])));
      $('#output').innerHTML = m.html;
      form.querySelector('[type=submit]').disabled = false;
      return m;
    } catch (e) {
      $('#output').innerHTML = warn(esc(e.message));
      form.querySelector('[type=submit]').disabled = true;
    }
  };
  for (const el of inputs)
    if (db.drafts[id] && Object.hasOwn(db.drafts[id], el.name)) el.value = db.drafts[id][el.name];
  form.oninput = () => refresh(true);
  all('[data-sample]').forEach(
    (b) =>
      (b.onclick = () => {
        const nums = {
          tea: [12, 6, 35, 90, 30, 6, 0, 300],
          rice: [19.9, 10.5, 25, 85, 18, 5, 20, 100],
          craft: [35, 11, 12, 100, 0, 8, 20, 150],
        }[b.dataset.sample];
        inputs.forEach((e, i) => (e.value = nums[i]));
        refresh(true);
      }),
  );
  form.onsubmit = (e) => {
    e.preventDefault();
    const m = refresh(true);
    if (!m) return;
    let text = '';
    for (const el of inputs) {
      const title = el.closest('section')?.querySelector('h3')?.textContent;
      text += (title ? title + ' · ' : '') + el.parentNode.textContent + ' ' + el.value + '\n';
    }
    db.notes.unshift({
      date: today(),
      type: '试算',
      name: toolName(id) + ' · ' + $('#big').textContent,
      desc: m.text + '\n\n输入参数\n' + text,
    });
    storeData('已保存到复盘笔记 · 试算');
  };
  refresh(false);
}
function bindNotes() {
  const form = $('#note'),
    [n, d, date] = ['name', 'desc', 'date'].map((k) => form.elements.namedItem(k));
  let mode = '全部',
    editing = -1;
  function renderNotes() {
    $('#notes').innerHTML =
      db.notes
        .map((o, i) => {
          const t = o.type === '试算' ? '试算' : '复盘';
          if (t !== mode && mode !== '全部') return '';
          return `<section class="note"><small>${esc(o.date)} · ${t}</small><h3>${esc(o.name)}</h3><p>${esc(o.desc)}</p><div class="controls">${t === '复盘' ? `<button class="link" data-edit="${i}">编辑</button>` : ''}<button class="link" data-del="${i}">删除</button></div></section>`;
        })
        .join('') ||
      empty(
        '还没有' + (mode === '全部' ? '记录' : mode) + '。',
        mode === '试算' ? link('calc', '开始试算') : '',
      );
  }
  const reset = () => {
    editing = -1;
    form.reset();
    date.value = today();
    $('#cancelEdit').hidden = true;
    $('#noteTitle').textContent = '记录一次出摊';
  };
  $('#cancelEdit').onclick = reset;
  $('#template').onclick = () => {
    d.value +=
      (d.value ? '\n' : '') +
      '点位与时段　\n备货 / 售出 / 赠送 / 损耗 / 带回　\n路过 / 停留 / 成交组数　\n实收 / 食材 / 包装 / 摊租 / 交通　\n总工时与结余　\n顾客原话　\n下次只改什么、如何判断效果　';
    d.focus();
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!n.value.trim() || !d.value.trim()) {
      toast('请补全标题和复盘内容');
      return;
    }
    const note = { name: n.value.trim(), desc: d.value.trim(), date: date.value, type: '复盘' };
    if (editing >= 0) db.notes[editing] = note;
    else db.notes.unshift(note);
    storeData('复盘已保存');
    reset();
    $('#noteTabs button').click();
  };
  all('#noteTabs button').forEach(
    (b) =>
      (b.onclick = () => {
        mode = b.textContent;
        all('#noteTabs button').forEach((el) => el.setAttribute('aria-pressed', el === b));
        renderNotes();
      }),
  );
  $('#notes').onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const { del, edit } = b.dataset;
    if (del !== undefined && confirm('确定删除这条记录？')) {
      db.notes.splice(+del, 1);
      if (editing === +del) reset();
      else if (editing > +del) editing--;
      storeData('已删除记录');
      renderNotes();
    }
    if (edit !== undefined) {
      editing = +edit;
      const o = db.notes[editing];
      n.value = o.name;
      d.value = o.desc;
      date.value = o.date || today();
      $('#cancelEdit').hidden = false;
      $('#noteTitle').textContent = '编辑复盘';
      n.focus();
      form.scrollIntoView({ block: 'start' });
    }
  };
  renderNotes();
}
