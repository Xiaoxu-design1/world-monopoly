(function () {
"use strict";

var BOARD = [
  { t: "go", n: "起点" },
  { t: "p", n: "开罗", g: "brown", price: 60, rent: [2, 10, 30, 90, 160, 250], house: 50 },
  { t: "chest", n: "命运" },
  { t: "p", n: "德里", g: "brown", price: 60, rent: [4, 20, 60, 180, 320, 450], house: 50 },
  { t: "tax", n: "所得税", amt: 200 },
  { t: "rail", n: "成田机场", price: 200 },
  { t: "p", n: "河内", g: "lblue", price: 100, rent: [6, 30, 90, 270, 400, 550], house: 50 },
  { t: "chance", n: "机会" },
  { t: "p", n: "孟买", g: "lblue", price: 100, rent: [6, 30, 90, 270, 400, 550], house: 50 },
  { t: "p", n: "曼谷", g: "lblue", price: 120, rent: [8, 40, 100, 300, 450, 600], house: 50 },
  { t: "jail", n: "探监" },
  { t: "p", n: "莫斯科", g: "pink", price: 140, rent: [10, 50, 150, 450, 625, 750], house: 100 },
  { t: "util", n: "电力公司", price: 150 },
  { t: "p", n: "首尔", g: "pink", price: 140, rent: [10, 50, 150, 450, 625, 750], house: 100 },
  { t: "p", n: "洛杉矶", g: "pink", price: 160, rent: [12, 60, 180, 500, 700, 900], house: 100 },
  { t: "rail", n: "樟宜机场", price: 200 },
  { t: "p", n: "迪拜", g: "orange", price: 180, rent: [14, 70, 200, 550, 750, 950], house: 100 },
  { t: "chest", n: "命运" },
  { t: "p", n: "新加坡", g: "orange", price: 180, rent: [14, 70, 200, 550, 750, 950], house: 100 },
  { t: "p", n: "香港", g: "orange", price: 200, rent: [16, 80, 220, 600, 800, 1000], house: 100 },
  { t: "free", n: "免费停车" },
  { t: "p", n: "悉尼", g: "red", price: 220, rent: [18, 90, 250, 700, 875, 1050], house: 150 },
  { t: "chance", n: "机会" },
  { t: "p", n: "多伦多", g: "red", price: 220, rent: [18, 90, 250, 700, 875, 1050], house: 150 },
  { t: "p", n: "芝加哥", g: "red", price: 240, rent: [20, 100, 300, 750, 925, 1100], house: 150 },
  { t: "rail", n: "希思罗机场", price: 200 },
  { t: "p", n: "罗马", g: "yellow", price: 260, rent: [22, 110, 330, 800, 975, 1150], house: 150 },
  { t: "p", n: "柏林", g: "yellow", price: 260, rent: [22, 110, 330, 800, 975, 1150], house: 150 },
  { t: "util", n: "自来水公司", price: 150 },
  { t: "p", n: "马德里", g: "yellow", price: 280, rent: [24, 120, 360, 850, 1025, 1200], house: 150 },
  { t: "getjail", n: "进监狱" },
  { t: "p", n: "上海", g: "green", price: 300, rent: [26, 130, 390, 900, 1100, 1275], house: 200 },
  { t: "p", n: "伦敦", g: "green", price: 300, rent: [26, 130, 390, 900, 1100, 1275], house: 200 },
  { t: "chest", n: "命运" },
  { t: "p", n: "巴黎", g: "green", price: 320, rent: [28, 150, 450, 1000, 1200, 1400], house: 200 },
  { t: "rail", n: "肯尼迪机场", price: 200 },
  { t: "chance", n: "机会" },
  { t: "p", n: "东京", g: "dblue", price: 350, rent: [35, 175, 500, 1100, 1300, 1500], house: 200 },
  { t: "tax", n: "奢侈税", amt: 100 },
  { t: "p", n: "纽约", g: "dblue", price: 400, rent: [50, 200, 600, 1400, 1700, 2000], house: 200 }
];

var COLOR = { brown: "#9a6a45", lblue: "#5aa8d6", pink: "#d94a9a", orange: "#f08a24", red: "#e14b4b", yellow: "#d8b021", green: "#25a55f", dblue: "#2a56c6", rail: "#64748b", util: "#94a3b8" };
var GNAME = { brown: "棕", lblue: "浅蓝", pink: "粉", orange: "橙", red: "红", yellow: "黄", green: "绿", dblue: "深蓝" };

var CHANCE = [
  { t: "前进到起点，领取 200 元。", a: "move", v: 0 },
  { t: "前进到香港。经过起点就领 200 元。", a: "move", v: 19 },
  { t: "前进到东京。", a: "move", v: 37 },
  { t: "后退三格。", a: "back", v: 3 },
  { t: "进监狱，不领钱。", a: "jail" },
  { t: "银行分红，领取 50 元。", a: "cash", v: 50 },
  { t: "支付医药费 50 元。", a: "cash", v: -50 },
  { t: "今天是你生日，每位玩家给你 50 元。", a: "each", v: 50 },
  { t: "继承遗产 100 元。", a: "cash", v: 100 },
  { t: "前往最近的机场。", a: "nearestRail" },
  { t: "房屋维修：每栋房 25 元，每间酒店 100 元。", a: "repair", v: [25, 100] },
  { t: "超速罚款 15 元。", a: "cash", v: -15 },
  { t: "中了彩票，获得 100 元。", a: "cash", v: 100 },
  { t: "请客吃饭，向每位玩家支付 50 元。", a: "payall", v: 50 }
];

var CHEST = [
  { t: "前进到起点，领取 200 元。", a: "move", v: 0 },
  { t: "银行利息 20 元。", a: "cash", v: 20 },
  { t: "医药费 50 元。", a: "cash", v: -50 },
  { t: "卖掉股票，赚 50 元。", a: "cash", v: 50 },
  { t: "拿到一张出狱许可证。", a: "jailcard" },
  { t: "进监狱。", a: "jail" },
  { t: "继承遗产 100 元。", a: "cash", v: 100 },
  { t: "所得税退税 20 元。", a: "cash", v: 20 },
  { t: "人寿保险到期，领 100 元。", a: "cash", v: 100 },
  { t: "住院费 100 元。", a: "cash", v: -100 },
  { t: "学费 50 元。", a: "cash", v: -50 },
  { t: "咨询费收入 25 元。", a: "cash", v: 25 },
  { t: "街道维修：每栋房 40 元，每间酒店 115 元。", a: "repair", v: [40, 115] },
  { t: "选美第二名，奖金 10 元。", a: "cash", v: 10 }
];

var G = null, waiter = null, cellEls = [], aiBroken = false;
var PIPS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };

function el(id) { return document.getElementById(id); }
function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
function rnd(n) { return Math.floor(Math.random() * n); }

function log(s) {
  var box = el("log");
  var d = document.createElement("div");
  d.className = "li"; d.textContent = s;
  box.appendChild(d);
  if (box.children.length > 120) box.removeChild(box.firstChild);
  box.scrollTop = box.scrollHeight;
}
function setMsg(s) { el("msg").textContent = s; }

/* ---------- 弹窗 ---------- */
var popChain = Promise.resolve();
function showPopup(emoji, title, sub) {
  return new Promise(function (res) {
    el("popEmoji").textContent = emoji;
    el("popTitle").textContent = title;
    el("popSub").textContent = sub || "";
    el("popup").classList.add("show");
    el("popClose").onclick = function () {
      el("popup").classList.remove("show");
      res();
    };
  });
}
function popup(emoji, title, sub) {
  popChain = popChain.then(function () { return showPopup(emoji, title, sub); });
  return popChain;
}

function waitForClick() { return new Promise(function (res) { waiter = res; }); }
function click(v) { if (waiter) { var w = waiter; waiter = null; w(v); } }

function showButtons(list) {
  var box = el("btns"); box.innerHTML = "";
  list.forEach(function (it) {
    var b = document.createElement("button");
    b.className = "btn " + (it.cls || "");
    b.textContent = it.text;
    b.onclick = function () {
      if (it.fn) { it.fn(); return; }
      box.innerHTML = "";
      click(it.value);
    };
    box.appendChild(b);
  });
}

/* ---------- 骰子 ---------- */
function buildDie(d) {
  var h = "";
  for (var i = 0; i < 9; i++) h += "<i></i>";
  d.innerHTML = h;
}
function setDie(d, n) {
  var arr = PIPS[n] || [];
  var dots = d.children;
  for (var i = 0; i < 9; i++) dots[i].className = arr.indexOf(i) >= 0 ? "on" : "";
}
async function rollDiceAnim() {
  var a = 1 + rnd(6), b = 1 + rnd(6);
  var box = el("dicebox");
  box.classList.add("rolling");
  for (var i = 0; i < 8; i++) {
    setDie(el("die1"), 1 + rnd(6));
    setDie(el("die2"), 1 + rnd(6));
    await sleep(65);
  }
  box.classList.remove("rolling");
  setDie(el("die1"), a);
  setDie(el("die2"), b);
  G.dice = [a, b];
  return { d1: a, d2: b, sum: a + b, doubles: a === b };
}

/* ---------- 棋盘 ---------- */
function cellPos(i) {
  if (i === 0) return [11, 11];
  if (i < 10) return [11, 11 - i];
  if (i === 10) return [11, 1];
  if (i < 20) return [21 - i, 1];
  if (i === 20) return [1, 1];
  if (i < 30) return [1, i - 19];
  if (i === 30) return [1, 11];
  return [i - 29, 11];
}

function renderBoard() {
  var b = el("board"); b.innerHTML = ""; cellEls = [];
  for (var i = 0; i < 40; i++) {
    var c = BOARD[i];
    var d = document.createElement("div");
    d.className = "cell" + (c.t === "go" || c.t === "jail" || c.t === "free" || c.t === "getjail" ? " corner" : "");
    var pos = cellPos(i);
    d.style.gridRow = pos[0] + " / span 1";
    d.style.gridColumn = pos[1] + " / span 1";
    var h = "";
    if (c.t === "p" || c.t === "rail" || c.t === "util") {
      h += '<div class="cbar" style="background:' + (COLOR[c.g || c.t]) + '"></div>';
    }
    h += '<div class="nm">' + c.n + '</div>';
    if (c.price) h += '<div class="pr">' + c.price + '</div>';
    h += '<div class="hs"></div><div class="own"></div><div class="toks"></div>';
    d.innerHTML = h;
    (function (idx) { d.onclick = function () { showCellInfo(idx); }; })(i);
    cellEls[i] = d; b.appendChild(d);
  }
  var ctr = document.createElement("div");
  ctr.className = "center";
  ctr.innerHTML = '<div class="ctitle">世界大富翁</div>'
    + '<div class="dicebox" id="dicebox"><div class="die" id="die1"></div><div class="die" id="die2"></div></div>'
    + '<div class="cmsg" id="cmsg"></div>';
  b.appendChild(ctr);
  buildDie(el("die1")); buildDie(el("die2"));
  setDie(el("die1"), 1); setDie(el("die2"), 1);
}

function paintCell(i) {
  var d = cellEls[i]; if (!d) return;
  var o = G.owner[i];
  d.querySelector(".own").style.background = o >= 0 ? G.players[o].color : "transparent";
  var hs = d.querySelector(".hs");
  hs.textContent = G.houses[i] > 0 ? (G.houses[i] >= 5 ? "🏨" : "🏠" + G.houses[i]) : "";
  var s = "";
  for (var k = 0; k < 3; k++) { var p = G.players[k]; if (!p.out && p.pos === i) s += '<i style="background:' + p.color + '"></i>'; }
  d.querySelector(".toks").innerHTML = s;
}

function renderPlayers() {
  var h = "";
  for (var i = 0; i < 3; i++) {
    var p = G.players[i], props = 0, houses = 0;
    for (var j = 0; j < 40; j++) if (G.owner[j] === p.idx) { props++; houses += G.houses[j]; }
    h += '<div class="pl' + (i === G.turn && !G.over ? " active" : "") + (p.out ? " out" : "") + '" style="--c:' + p.color + '">'
      + '<div class="pname">' + p.name + '</div>'
      + '<div class="pcash">$' + p.cash + '</div>'
      + '<div class="pprops">🏙' + props + ' 🏠' + houses + '</div></div>';
  }
  el("players").innerHTML = h;
}

function render() {
  renderPlayers();
  for (var i = 0; i < 40; i++) paintCell(i);
  var cm = el("cmsg");
  if (cm && G.players[G.turn]) cm.textContent = G.players[G.turn].name + " 的回合";
}

/* ---------- 规则 ---------- */
function groupMembers(g) {
  var a = [];
  for (var i = 0; i < 40; i++) if (BOARD[i].g === g) a.push(i);
  return a;
}
function ownsGroup(p, g) {
  var m = groupMembers(g);
  if (!m.length) return false;
  for (var i = 0; i < m.length; i++) if (G.owner[m[i]] !== p.idx) return false;
  return true;
}
function rentOf(i, dice) {
  var c = BOARD[i];
  if (G.mortgaged[i]) return 0;
  var o = G.owner[i]; if (o < 0) return 0;
  var p = G.players[o];
  if (c.t === "p") {
    var h = G.houses[i];
    if (h > 0) return c.rent[h];
    return ownsGroup(p, c.g) ? c.rent[0] * 2 : c.rent[0];
  }
  if (c.t === "rail") {
    var n = 0;
    for (var k = 0; k < 40; k++) if (BOARD[k].t === "rail" && G.owner[k] === o) n++;
    return 25 * Math.pow(2, Math.max(0, n - 1));
  }
  if (c.t === "util") {
    var n2 = 0;
    for (var j = 0; j < 40; j++) if (BOARD[j].t === "util" && G.owner[j] === o) n2++;
    return (dice || 7) * (n2 === 2 ? 10 : 4);
  }
  return 0;
}
async function buy(p, i) {
  var c = BOARD[i];
  p.cash -= c.price;
  G.owner[i] = p.idx;
  log(p.name + " 花 " + c.price + " 元买下 " + c.n);
  render();
  await popup("🏙", p.name + " 买下 " + c.n, "价格 " + c.price + " 元 · 余额 " + p.cash);
}
function raiseMoney(p, need) {
  for (var i = 0; i < 40 && p.cash < need; i++) {
    if (G.owner[i] === p.idx && BOARD[i].t === "p" && G.houses[i] > 0) {
      while (G.houses[i] > 0 && p.cash < need) {
        G.houses[i]--;
        p.cash += Math.floor(BOARD[i].house / 2);
      }
    }
  }
  for (var j = 0; j < 40 && p.cash < need; j++) {
    var c = BOARD[j];
    if (G.owner[j] === p.idx && !G.mortgaged[j] && G.houses[j] === 0 && c.price) {
      G.mortgaged[j] = true;
      p.cash += Math.floor(c.price / 2);
      log(p.name + " 抵押了 " + c.n);
    }
  }
}
async function pay(p, amount, to) {
  if (p.cash < amount) raiseMoney(p, amount);
  if (p.cash >= amount) {
    p.cash -= amount;
    if (to && !to.out) to.cash += amount;
    render();
    return true;
  }
  await bankrupt(p, to);
  return false;
}
async function bankrupt(p, to) {
  p.out = true;
  for (var i = 0; i < 40; i++) {
    if (G.owner[i] === p.idx) {
      if (to) { G.owner[i] = to.idx; }
      else { G.owner[i] = -1; G.houses[i] = 0; G.mortgaged[i] = false; }
    }
  }
  if (to) to.cash += Math.max(0, p.cash);
  p.cash = 0;
  log("💀 " + p.name + " 破产了！");
  render();
  checkOver();
  await popup("💀", p.name + " 破产了！", to ? "所有资产归 " + to.name : "资产被银行收回");
}
function checkOver() {
  var alive = 0;
  for (var i = 0; i < 3; i++) if (!G.players[i].out) alive++;
  if (alive <= 1) G.over = true;
}
async function gotoJail(p) {
  p.pos = 10; p.jail = 3; render();
  log(p.name + " 进了监狱（3 回合）");
  await popup("🚔", p.name + " 进了监狱", "3 回合后才有机会出来");
}

/* ---------- 移动 ---------- */
async function move(p, steps) {
  for (var k = 0; k < steps; k++) {
    p.pos = (p.pos + 1) % 40;
    if (p.pos === 0) {
      p.cash += 200;
      log(p.name + " 经过起点，+200 元");
      render();
      await popup("💰", p.name + " 经过起点", "+200 元 · 余额 " + p.cash);
    }
    render();
    await sleep(55);
  }
}
async function advanceTo(p, target) {
  var steps = (target - p.pos + 40) % 40;
  if (steps === 0) steps = 40;
  await move(p, steps);
  await landOn(p);
}

function rentText(c) {
  if (c.t === "p") return "租金 " + c.rent.join("/") + "，集齐同色无房翻倍，盖房 " + c.house + " 元/栋。";
  if (c.t === "rail") return "机场，租金 25/50/100/200（持有越多越贵）。";
  return "公共事业，租金 = 骰子点数 ×4（全拿 ×10）。";
}

function showCellInfo(i) {
  var c = BOARD[i];
  var extra = "";
  if (c.t === "p") {
    extra = "<div class='small'>价格 " + c.price + "　租金 " + c.rent.join(" / ") + "　盖房 " + c.house + " 元/栋</div>";
  } else if (c.price) {
    extra = "<div class='small'>价格 " + c.price + "</div>";
  }
  var ownerTxt = G.owner[i] >= 0 ? ("<div class='small'>业主：" + G.players[G.owner[i]].name + (G.mortgaged[i] ? "（已抵押）" : "") + (G.houses[i] ? "　房子：" + G.houses[i] : "") + "</div>") : "";
  el("modal").innerHTML = "<h3>" + c.n + "</h3>" + extra + ownerTxt + "<div class='btns'><button class='btn' id='mgClose'>关闭</button></div>";
  el("overlay").classList.add("show");
  el("mgClose").onclick = closeOverlay;
}

/* ---------- 落地 ---------- */
async function landOn(p, diceSum) {
  var i = p.pos, c = BOARD[i];
  diceSum = diceSum || G.lastRoll || 7;

  if (c.t === "p" || c.t === "rail" || c.t === "util") {
    if (G.owner[i] === -1) {
      var yes;
      if (p.ai) yes = await aiBuy(p, i);
      else yes = await askBuy(p, i);
      if (yes) {
        if (p.cash >= c.price) await buy(p, i);
        else log(p.name + " 现金不够，买不起 " + c.n);
      }
    } else if (G.owner[i] !== p.idx && !G.mortgaged[i] && !G.players[G.owner[i]].out) {
      var owner = G.players[G.owner[i]];
      var rent = rentOf(i, diceSum);
      if (rent > 0) {
        log(p.name + " 踩到 " + owner.name + " 的 " + c.n + "，要交 " + rent + " 元");
        await pay(p, rent, owner);
        await popup("💸", p.name + " 给 " + owner.name + " 交过路费", c.n + " · " + rent + " 元");
      }
    }
    return;
  }
  if (c.t === "tax") {
    log(p.name + " 交" + c.n + " " + c.amt + " 元");
    await pay(p, c.amt, null);
    await popup("🧾", p.name + " 缴纳" + c.n, c.amt + " 元");
    return;
  }
  if (c.t === "chance" || c.t === "chest") {
    var deck = c.t === "chance" ? CHANCE : CHEST;
    var card = deck[rnd(deck.length)];
    log(p.name + " 抽到" + (c.t === "chance" ? "机会" : "命运") + "：" + card.t);
    await popup(c.t === "chance" ? "🎴" : "🃏", p.name + " 抽到" + (c.t === "chance" ? "机会" : "命运"), card.t);
    await applyCard(p, card);
    return;
  }
  if (c.t === "getjail") { await gotoJail(p); return; }
  if (c.t === "jail") { log(p.name + " 只是路过监狱"); return; }
  if (c.t === "free") { log(p.name + " 在免费停车场歇一会"); return; }
  if (c.t === "go") { log(p.name + " 停在起点"); return; }
}

async function applyCard(p, card) {
  await sleep(280);
  switch (card.a) {
    case "move": await advanceTo(p, card.v); break;
    case "back": p.pos = (p.pos - card.v + 40) % 40; render(); await landOn(p); break;
    case "jail": await gotoJail(p); break;
    case "cash":
      if (card.v >= 0) { p.cash += card.v; render(); }
      else await pay(p, -card.v, null);
      break;
    case "each":
      for (var k = 0; k < 3; k++) { var o = G.players[k]; if (!o.out && o !== p) await pay(o, card.v, p); }
      break;
    case "payall":
      for (var k2 = 0; k2 < 3; k2++) { var o2 = G.players[k2]; if (!o2.out && o2 !== p) await pay(p, card.v, o2); }
      break;
    case "nearestRail": {
      var t = p.pos, step = 0;
      while (BOARD[t].t !== "rail" && step < 40) { t = (t + 1) % 40; step++; }
      await advanceTo(p, t);
      break;
    }
    case "repair": {
      var cost = 0;
      for (var i = 0; i < 40; i++) {
        if (G.owner[i] === p.idx) {
          if (G.houses[i] === 5) cost += card.v[1];
          else if (G.houses[i] > 0) cost += G.houses[i] * card.v[0];
        }
      }
      if (cost > 0) { log(p.name + " 需支付维修费 " + cost + " 元"); await pay(p, cost, null); }
      break;
    }
    case "jailcard": p.cards++; log(p.name + " 拿到一张出狱许可证"); break;
  }
}

/* ---------- AI ---------- */
function propList(p) {
  var a = [];
  for (var i = 0; i < 40; i++) {
    if (G.owner[i] === p.idx) {
      var c = BOARD[i];
      a.push(c.n + (c.g ? "(" + GNAME[c.g] + ")" : "") + (G.houses[i] ? "[房" + G.houses[i] + "]" : "") + (G.mortgaged[i] ? "[押]" : ""));
    }
  }
  return a.length ? a.join("、") : "无";
}
function boardBrief() {
  var lines = [];
  for (var i = 0; i < 3; i++) {
    var p = G.players[i];
    lines.push(p.name + "：现金 " + p.cash + "，地产 " + propList(p) + (p.out ? "（已破产）" : ""));
  }
  return lines.join("\n");
}

function aiFail(e) {
  if (aiBroken) return;
  aiBroken = true;
  log("⚠️ DeepSeek 调用失败（" + (e && e.message ? e.message : e) + "），已切回本地 AI 策略");
}

async function dsChat(sys, usr) {
  if (aiBroken || !DSAPI.conf.key) throw new Error("NO_AI");
  return await DSAPI.chat(sys, usr);
}

function heuristicBuy(p, i) {
  var c = BOARD[i];
  if (p.cash - c.price < 120) return false;
  if (c.t === "util") return p.cash > 500;
  if (c.t === "rail") return p.cash > 300;
  var m = groupMembers(c.g), mine = 0;
  for (var k = 0; k < m.length; k++) if (G.owner[m[k]] === p.idx) mine++;
  return mine > 0 ? (p.cash - c.price >= 50) : (p.cash - c.price >= 150);
}

async function aiBuy(p, i) {
  var c = BOARD[i];
  var sys = "你在玩桌游《大富翁》，你是 AI 玩家「" + p.name + "」，性格：" + p.persona + "。只输出 JSON。";
  var usr = "当前局面：\n" + boardBrief() + "\n\n你落在「" + c.n + "」，价格 " + c.price + " 元。" + rentText(c)
    + "\n你现金 " + p.cash + "。买不买？严格输出 JSON：{\"buy\":true} 或 {\"buy\":false}，并带 \"say\":\"20字内理由\"。";
  try {
    var j = await dsChat(sys, usr);
    if (j && typeof j.say === "string" && j.say) log(p.name + "：" + j.say);
    return !!(j && j.buy);
  } catch (e) {
    aiFail(e);
    return heuristicBuy(p, i);
  }
}

function canBuild(p, i) {
  var c = BOARD[i];
  if (c.t !== "p") return false;
  if (G.owner[i] !== p.idx) return false;
  if (!ownsGroup(p, c.g)) return false;
  if (G.mortgaged[i]) return false;
  if (G.houses[i] >= 5) return false;
  var m = groupMembers(c.g);
  for (var k = 0; k < m.length; k++) if (G.mortgaged[m[k]]) return false;
  var minH = 99;
  for (var j = 0; j < m.length; j++) minH = Math.min(minH, G.houses[m[j]]);
  if (G.houses[i] > minH) return false;
  if (p.cash < c.house) return false;
  return true;
}
function buildableList(p) {
  var a = [];
  for (var i = 0; i < 40; i++) if (canBuild(p, i)) a.push(i);
  return a;
}
async function buildHouse(p, i, silent) {
  var c = BOARD[i];
  G.houses[i]++;
  p.cash -= c.house;
  log(p.name + " 在 " + c.n + " 盖了" + (G.houses[i] >= 5 ? "酒店" : "房子") + "，花 " + c.house + " 元");
  render();
  if (!silent) await popup("🏠", p.name + " 在 " + c.n + " 盖了一栋", G.houses[i] >= 5 ? "升级成酒店！" : ("房子 " + G.houses[i] + " 栋 · 花 " + c.house + " 元"));
}

async function aiBuild(p) {
  for (var round = 0; round < 2; round++) {
    var cands = buildableList(p);
    if (!cands.length) return;
    var list = cands.map(function (i) { return BOARD[i].n + "（" + GNAME[BOARD[i].g] + "组，已盖 " + G.houses[i] + " 栋，每栋 " + BOARD[i].house + " 元）"; }).join("；");
    var sys = "你在玩桌游《大富翁》，你是 AI 玩家「" + p.name + "」，性格：" + p.persona + "。只输出 JSON。";
    var usr = "当前局面：\n" + boardBrief() + "\n\n你可以盖房的城市：" + list + "。给哪座城市盖一栋？不盖就填空字符串。严格输出 JSON：{\"build\":\"城市名\",\"say\":\"20字内理由\"}";
    try {
      var j = await dsChat(sys, usr);
      if (j && j.say) log(p.name + "：" + j.say);
      var name = j && j.build ? String(j.build).trim() : "";
      if (!name) return;
      var hit = -1;
      for (var k = 0; k < cands.length; k++) if (BOARD[cands[k]].n === name) hit = cands[k];
      if (hit < 0) return;
      await buildHouse(p, hit);
    } catch (e) {
      aiFail(e);
      if (cands.length && p.cash > 600) await buildHouse(p, cands[0]);
      return;
    }
  }
}

async function aiJail(p) {
  if (p.cards > 0) return "card";
  if (p.cash > 600) return "pay";
  return "roll";
}

/* ---------- 人类交互 ---------- */
async function askBuy(p, i) {
  var c = BOARD[i];
  setMsg("要不要买「" + c.n + "」？" + c.price + " 元。" + rentText(c));
  showButtons([
    { text: "💰 买下 " + c.price, value: true, cls: "pri" },
    { text: "不买", value: false }
  ]);
  return await waitForClick();
}
async function humanJail(p) {
  setMsg("你在监狱里（还剩 " + p.jail + " 回合）");
  var btns = [{ text: "🎲 掷骰子（掷出对子才出狱）", value: "roll", cls: "pri" }];
  if (p.cash >= 50) btns.push({ text: "💰 交 50 元保释", value: "pay" });
  if (p.cards > 0) btns.push({ text: "🎫 用出狱卡", value: "card" });
  showButtons(btns);
  return await waitForClick();
}

function closeOverlay() { el("overlay").classList.remove("show"); }

function renderManage() {
  var p = G.players[0];
  var h = "<h3>我的地产</h3>";
  var any = false;
  for (var i = 0; i < 40; i++) {
    if (G.owner[i] !== p.idx) continue;
    any = true;
    var c = BOARD[i];
    h += "<div class='mgitem'><div class='mn'><span class='dot' style='background:" + COLOR[c.g || c.t] + "'></span>" + c.n
      + (G.houses[i] ? " · 🏠" + G.houses[i] : "") + (G.mortgaged[i] ? " · 已抵押" : "") + "</div>";
    if (canBuild(p, i)) h += "<button class='mb' data-b='" + i + "'>盖房 " + c.house + "</button>";
    if (G.houses[i] > 0) h += "<button class='mb' data-s='" + i + "'>卖房 +" + Math.floor(c.house / 2) + "</button>";
    if (!G.mortgaged[i] && G.houses[i] === 0 && c.price) h += "<button class='mb' data-m='" + i + "'>抵押 +" + Math.floor(c.price / 2) + "</button>";
    if (G.mortgaged[i]) h += "<button class='mb' data-u='" + i + "'>赎回 " + Math.ceil(c.price * 0.55) + "</button>";
    h += "</div>";
  }
  if (!any) h += "<div class='small'>你还没有地产。</div>";
  h += "<div class='btns' style='margin-top:12px'><button class='btn' id='mgClose'>关闭</button></div>";
  el("modal").innerHTML = h;
  el("overlay").classList.add("show");
  el("mgClose").onclick = closeOverlay;
  Array.prototype.forEach.call(el("modal").querySelectorAll("button"), function (b) {
    if (b.dataset.b !== undefined) b.onclick = function () { buildHouse(p, +b.dataset.b, true); renderManage(); };
    if (b.dataset.s !== undefined) b.onclick = function () { sellHouse(p, +b.dataset.s); renderManage(); };
    if (b.dataset.m !== undefined) b.onclick = function () { mortgage(p, +b.dataset.m); renderManage(); };
    if (b.dataset.u !== undefined) b.onclick = function () { unmortgage(p, +b.dataset.u); renderManage(); };
  });
}
function openManage() { renderManage(); }
function sellHouse(p, i) {
  if (G.houses[i] <= 0) return;
  G.houses[i]--;
  p.cash += Math.floor(BOARD[i].house / 2);
  log(p.name + " 卖掉 " + BOARD[i].n + " 的一栋房，+" + Math.floor(BOARD[i].house / 2) + " 元");
  render();
}
function mortgage(p, i) {
  if (G.mortgaged[i] || G.houses[i] > 0) return;
  G.mortgaged[i] = true;
  p.cash += Math.floor(BOARD[i].price / 2);
  log(p.name + " 抵押 " + BOARD[i].n + "，+" + Math.floor(BOARD[i].price / 2) + " 元");
  render();
}
function unmortgage(p, i) {
  var cost = Math.ceil(BOARD[i].price * 0.55);
  if (p.cash < cost) return;
  p.cash -= cost; G.mortgaged[i] = false;
  log(p.name + " 赎回 " + BOARD[i].n + "，-" + cost + " 元");
  render();
}

/* ---------- 回合 ---------- */
async function doTurn(p) {
  var doubles = 0;
  for (var guard = 0; guard < 6; guard++) {
    if (G.over || p.out) return;

    if (p.jail > 0) {
      var act = p.ai ? await aiJail(p) : await humanJail(p);
      if (act === "pay") {
        await pay(p, 50, null); p.jail = 0; log(p.name + " 交 50 元出狱");
      } else if (act === "card") {
        p.cards--; p.jail = 0; log(p.name + " 用掉出狱许可证");
      } else {
        var dj = await rollDiceAnim(); G.lastRoll = dj.sum; render();
        log(p.name + " 掷出 " + dj.d1 + " + " + dj.d2 + " = " + dj.sum);
        if (dj.doubles) {
          p.jail = 0; log(p.name + " 掷出对子，出狱！");
          await move(p, dj.sum); await landOn(p, dj.sum);
          return;
        }
        p.jail--;
        log(p.name + " 没掷出对子，还要在监狱待 " + p.jail + " 回合");
        if (p.jail === 0) {
          log(p.name + " 交 50 元保释出狱");
          await pay(p, 50, null);
          var dn = await rollDiceAnim(); G.lastRoll = dn.sum; render();
          await move(p, dn.sum); await landOn(p, dn.sum);
        }
        return;
      }
    }

    if (!p.ai) {
      setMsg("轮到你了，点「掷骰子」。");
      showButtons([
        { text: "🎲 掷骰子", value: "roll", cls: "pri" },
        { text: "🏗 地产", fn: openManage }
      ]);
      await waitForClick();
    } else {
      setMsg(p.name + " 正在思考…");
      await sleep(650);
    }

    var d = await rollDiceAnim(); G.lastRoll = d.sum; render();
    log(p.name + " 掷出 " + d.d1 + " + " + d.d2 + " = " + d.sum + (d.doubles ? "（对子）" : ""));
    await move(p, d.sum);
    await landOn(p, d.sum);
    if (p.out) return;

    if (d.doubles && p.jail === 0) {
      doubles++;
      if (doubles === 3) { log(p.name + " 连续三次对子，直接进监狱！"); await gotoJail(p); return; }
      continue;
    }
    return;
  }
}

function nextTurn() { G.turn = (G.turn + 1) % 3; render(); }

async function mainLoop() {
  while (!G.over) {
    var p = G.players[G.turn];
    if (p.out) { nextTurn(); await sleep(40); continue; }
    await doTurn(p);
    if (G.over) break;
    if (p.ai && !p.out) await aiBuild(p);
    if (G.over) break;
    nextTurn();
    await sleep(80);
  }
  gameOver();
}

function gameOver() {
  var alive = [];
  for (var i = 0; i < 3; i++) if (!G.players[i].out) alive.push(G.players[i]);
  var w = alive.length ? alive[0] : null;
  log("🏆 游戏结束，" + (w ? w.name + " 获胜" : "平局"));
  el("modal").innerHTML = "<h3>🏆 " + (w ? w.name + " 获胜！" : "游戏结束") + "</h3>"
    + "<div class='small'>" + boardBrief().replace(/\n/g, "<br>") + "</div>"
    + "<div class='btns' style='margin-top:14px'><button class='btn pri' onclick='location.reload()'>再来一局</button></div>";
  el("overlay").classList.add("show");
}

/* ---------- 初始化 ---------- */
function initGame() {
  G = {
    players: [
      { idx: 0, name: "你", color: "#3b82f6", cash: 1500, pos: 0, jail: 0, cards: 0, out: false, ai: false },
      { idx: 1, name: "DeepSeek 甲", color: "#ef4444", cash: 1500, pos: 0, jail: 0, cards: 0, out: false, ai: true, persona: "激进，抢地积极，爱盖房" },
      { idx: 2, name: "DeepSeek 乙", color: "#22c55e", cash: 1500, pos: 0, jail: 0, cards: 0, out: false, ai: true, persona: "稳健，算得细，先攒钱" }
    ],
    owner: [], houses: [], mortgaged: [], turn: 0, over: false, dice: [1, 1], lastRoll: 0
  };
  for (var i = 0; i < 40; i++) { G.owner[i] = -1; G.houses[i] = 0; G.mortgaged[i] = false; }
  renderBoard();
  render();
  log("游戏开始，每人 1500 元。");
}

function openSettings() {
  el("modal").innerHTML =
    "<h3>设置</h3>"
    + "<label>DeepSeek API Key（只存在本机浏览器，不会上传）</label>"
    + "<input type='password' id='dsKey' placeholder='" + (DSAPI.conf.key ? "已保存，留空表示不改" : "sk-...") + "' autocomplete='off'>"
    + "<label>模型</label>"
    + "<select id='dsModel'><option value='deepseek-chat'>deepseek-chat</option><option value='deepseek-reasoner'>deepseek-reasoner</option></select>"
    + "<div class='btns' style='margin-top:14px'><button class='btn pri' id='stSave'>保存</button><button class='btn' id='stClose'>关闭</button></div>"
    + "<div class='small' style='margin-top:10px'>Key 存在浏览器 localStorage 的 mw_ds_key 里，只有这台设备读得到。</div>";
  el("overlay").classList.add("show");
  var sel = el("dsModel");
  for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === DSAPI.conf.model) sel.selectedIndex = i;
  el("stClose").onclick = closeOverlay;
  el("stSave").onclick = function () {
    var k = el("dsKey").value.trim();
    if (k) { DSAPI.setKey(k); aiBroken = false; }
    DSAPI.setModel(el("dsModel").value);
    closeOverlay();
  };
}

function openStart() {
  el("modal").innerHTML =
    "<h3>🎲 世界大富翁</h3>"
    + "<div class='small'>你 vs 两个 DeepSeek AI。填入你的 API Key 后开始；Key 只存在这台设备的浏览器里，不会上传到任何地方。</div>"
    + "<label>DeepSeek API Key</label>"
    + "<input type='password' id='dsKey' placeholder='sk-...' autocomplete='off'>"
    + "<label>模型</label>"
    + "<select id='dsModel'><option value='deepseek-chat'>deepseek-chat</option><option value='deepseek-reasoner'>deepseek-reasoner</option></select>"
    + "<label class='chk'><input type='checkbox' id='noAI'> 不填 Key，用本地策略 AI 玩</label>"
    + "<div class='btns' style='margin-top:14px'><button class='btn pri' id='btnGo'>开始游戏</button></div>";
  el("overlay").classList.add("show");
  el("btnGo").onclick = function () {
    var k = el("dsKey").value.trim();
    if (k) { DSAPI.setKey(k); aiBroken = false; } else if (el("noAI").checked) { aiBroken = true; }
    DSAPI.setModel(el("dsModel").value);
    closeOverlay();
    initGame();
    mainLoop();
  };
}

el("btnSettings").onclick = openSettings;
el("btnRestart").onclick = function () { if (confirm("重开一局？")) location.reload(); };
el("rotate").onclick = function () { el("rotate").style.display = "none"; };

if (DSAPI.conf.key) { initGame(); mainLoop(); } else { initGame(); openStart(); }

})();
