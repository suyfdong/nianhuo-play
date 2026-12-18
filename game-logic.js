(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.NianhuoGame = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DATA = {
    game: {
      name: '年货礼盒大作战',
      slogan: '给亲戚装年货礼盒',
      reportTitle: '今年过年战报',
      version: '0.11.0'
    },
    rules: {
      pathCapacity: 72,
      startLength: 8,
      traySize: 5,
      pathCols: 8,
      pathRows: 9,
      rescueCutRatio: 0.5,
      spawnIntervalStart: 0.9,
      spawnIntervalMin: 0.58,
      spawnAccelPerRelative: 0.05,
      spawnAccelPerPack: 0.01,
      goldChance: 0.04,
      neededChance: 0.32,
      maxComboForFever: 5,
      feverDuration: 6,
      mockPercentMax: 92,
      mockPercentScoreMax: 5000
    },
    levels: [
      {
        id: 1,
        name: '第一关',
        tag: '热身',
        relativeCount: 6,
        rules: {
          startLength: 7,
          spawnIntervalStart: 1.08,
          spawnIntervalMin: 0.75,
          spawnAccelPerRelative: 0.045,
          spawnAccelPerPack: 0.009,
          neededChance: 0.37,
          goldChance: 0.06
        }
      },
      {
        id: 2,
        name: '第二关',
        tag: '硬仗',
        relativeCount: 8,
        rules: {
          startLength: 8,
          spawnIntervalStart: 0.92,
          spawnIntervalMin: 0.63,
          spawnAccelPerRelative: 0.055,
          spawnAccelPerPack: 0.012,
          neededChance: 0.27,
          goldChance: 0.04
        }
      }
    ],
    endless: {
      name: '亲戚流水席',
      tag: '无尽',
      relativeCount: 8,
      rules: {
        startLength: 6,
        spawnIntervalStart: 0.9,
        spawnIntervalMin: 0.52,
        spawnAccelPerRelative: 0.042,
        spawnAccelPerPack: 0.012,
        neededChance: 0.27,
        goldChance: 0.04
      },
      neededEvery: 4,
      neededStep: 0.015,
      neededFloor: 0.24
    },
    titles: {
      win: [
        { text: '手速狂魔', emoji: '🔥', weight: 2, cond: { minCombo: 8 } },
        { text: '全家最会来事的人', emoji: '🏆', weight: 2, cond: { minRemaining: 8 } },
        { text: '亲戚群顶流', emoji: '👑', weight: 1, cond: { minCombo: 5, minRemaining: 5 } },
        { text: '稳得一批', emoji: '🧘', weight: 1, cond: { maxCombo: 4 } },
        { text: '体面到没朋友', emoji: '🤵', weight: 1 },
        { text: '年货礼盒大师', emoji: '🎁', weight: 1 },
        { text: '年货大满贯', emoji: '🎆', weight: 2, cond: { finalLevel: true } }
      ],
      lose: [
        { text: '被踢出家族群', emoji: '😤', weight: 3 },
        { text: '年货堆成山', emoji: '⛰️', weight: 1 },
        { text: '亲戚开始发问号', emoji: '❓', weight: 1, cond: { maxServed: 2 } },
        { text: '今年过年别回家了', emoji: '🏠', weight: 1, cond: { maxServed: 4 } },
        { text: '家族群开启全员禁言', emoji: '🤐', weight: 1, cond: { minServed: 3 } },
        { text: '二姨撤回了一个红包', emoji: '🧧', weight: 1, cond: { minServed: 2 } },
        { text: '丈母娘摇了摇头', emoji: '🙅', weight: 1, cond: { minServed: 6 } },
        { text: '手速快过脑速', emoji: '😵', weight: 1, cond: { minCombo: 5 } },
        { text: '越扔越堵', emoji: '🧱', weight: 1, cond: { minReturns: 2 } },
        { text: '亲戚：真装不下了', emoji: '📦', weight: 1, cond: { minExtras: 4 } },
        { text: '流水席钉子户', emoji: '🏅', weight: 2, cond: { endless: true, minServed: 10 } },
        { text: '流水席终结者', emoji: '🪑', weight: 1, cond: { endless: true, minServed: 16 } }
      ],
      kickers: {
        win: ['今年过年战报', '家族群年度战报'],
        lose: ['家族群年度通报', '今年过年战报', '年货翻车现场'],
        endless: ['流水席战报', '流水席年度战报', '家族群年度通报']
      }
    },
    items: [
      { id: 'nuts', name: '坚果礼盒', icon: '🥜', tags: ['health', 'face'], price: 45 },
      { id: 'tonic', name: '保健品礼盒', icon: '💊', tags: ['health', 'face'], price: 88 },
      { id: 'candy', name: '散装糖果', icon: '🍬', tags: ['cheap', 'kid'], price: 12 },
      { id: 'toy_car', name: '玩具小汽车', icon: '🚗', tags: ['kid'], price: 25 },
      { id: 'guochao', name: '国潮文创', icon: '🏮', tags: ['trend', 'face'], price: 38 },
      { id: 'sausage', name: '地方腊肠', icon: '🥓', tags: ['tasty', 'cheap'], price: 30 },
      { id: 'red_packet', name: '红包封面', icon: '🧧', tags: ['face'], price: 5 },
      { id: 'expiring_box', name: '临期礼盒', icon: '📦', tags: ['cheap', 'face'], price: 18 },
      { id: 'milk', name: '进口牛奶', icon: '🥛', tags: ['health', 'face'], price: 55 },
      { id: 'chocolate', name: '进口巧克力', icon: '🍫', tags: ['trend', 'tasty'], price: 48 },
      { id: 'blind_box', name: '盲盒玩具', icon: '🎁', tags: ['trend', 'kid'], price: 32 },
      { id: 'health_tea', name: '养生茶', icon: '🍵', tags: ['health', 'cheap'], price: 28 },
      { id: 'fruit_box', name: '水果礼盒', icon: '🍎', tags: ['health', 'tasty'], price: 36 },
      { id: 'rice_cake', name: '手工年糕', icon: '🍡', tags: ['tasty', 'cheap'], price: 20 },
      { id: 'spring_couplet', name: '春联福字', icon: '🎊', tags: ['trend', 'face'], price: 15 },
      { id: 'jelly_box', name: '果冻大礼包', icon: '🍮', tags: ['tasty', 'kid'], price: 26 },
      { id: 'crab', name: '大闸蟹', icon: '🦀', tags: ['tasty', 'face'], price: 68 },
      { id: 'seafood_box', name: '海鲜礼盒', icon: '🦐', tags: ['health', 'tasty', 'face'], price: 98 },
      { id: 'game_console', name: '游戏机', icon: '🎮', tags: ['kid', 'trend'], price: 128 },
      { id: 'gold', name: '金元宝', icon: '🪙', tags: [], price: 0, special: true }
    ],
    relatives: [
      {
        id: 'aunt', name: '二姨', icon: '👩', tags: ['health', 'face', 'cheap'],
        reqCount: 1, fixedReq: ['candy'], tip: 1.0, line: '这孩子真会来事！', extraLine: '二姨：太破费了！'
      },
      {
        id: 'nephew', name: '小侄子', icon: '🧒', tags: ['kid', 'tasty', 'cheap'],
        reqCount: 1, fixedReq: ['jelly_box'], tip: 1.0, line: '哇！都是我的！', extraLine: '小侄子：哇，还有我的！'
      },
      {
        id: 'cousin', name: '表姐', icon: '👩‍💻', tags: ['trend', 'face', 'cheap'],
        reqCount: 1, tip: 1.1, line: '这个可以发小红书！', extraLine: '表姐：这多不好意思～'
      },
      {
        id: 'grandma', name: '奶奶', icon: '👵', tags: ['health', 'cheap', 'tasty'],
        reqCount: 1, tip: 0.9, line: '不铺张，还知道给我买吃的。', extraLine: '奶奶：够了够了，别乱花钱。'
      },
      {
        id: 'uncle', name: '三叔', icon: '👨', tags: ['health', 'face', 'cheap', 'tasty'],
        reqCount: 1, tip: 1.2, line: '可以啊，一样不少！', extraLine: '三叔：这才叫实在！'
      },
      {
        id: 'kid', name: '熊孩子', icon: '🧑', tags: ['kid', 'tasty', 'trend'],
        reqCount: 1, tip: 1.2, line: '耶！都是我的！', extraLine: '熊孩子：多多益善！'
      },
      {
        id: 'classmate', name: '老同学', icon: '🧑‍🎓', tags: ['face', 'trend', 'tasty'],
        reqCount: 2, tip: 1.2, line: '有面子！回头请你吃饭。', extraLine: '老同学：你也太客气了。'
      },
      {
        id: 'mil', name: '丈母娘', icon: '👩‍🦰', tags: ['health', 'face', 'trend', 'tasty'],
        reqCount: 2, tip: 1.6, line: '嗯，这孩子靠谱。', extraLine: '丈母娘：嗯，懂事。'
      }
    ]
  };

  const ITEM_MAP = {};
  DATA.items.forEach(function (i) { ITEM_MAP[i.id] = i; });
  const RELATIVE_MAP = {};
  DATA.relatives.forEach(function (r) { RELATIVE_MAP[r.id] = r; });

  function getItem(id) { return ITEM_MAP[id]; }
  function getRelative(id) { return RELATIVE_MAP[id]; }
  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function normalItems() { return DATA.items.filter(function (i) { return !i.special; }); }

  function shuffle(array, rng) {
    var random = rng || Math.random;
    for (var i = array.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = array[i]; array[i] = array[j]; array[j] = tmp;
    }
    return array;
  }

  function pick(rng, arr) {
    return arr[Math.floor((rng || Math.random)() * arr.length)];
  }

  function mockPercent(score) {
    var pct = Math.round((score / DATA.rules.mockPercentScoreMax) * DATA.rules.mockPercentMax);
    return clamp(pct, 1, 96);
  }

  function titleMatches(cond, ctx) {
    if (!cond) return true;
    if (cond.minServed != null && ctx.served < cond.minServed) return false;
    if (cond.maxServed != null && ctx.served > cond.maxServed) return false;
    if (cond.minCombo != null && ctx.maxCombo < cond.minCombo) return false;
    if (cond.maxCombo != null && ctx.maxCombo > cond.maxCombo) return false;
    if (cond.minRemaining != null && ctx.remainingSlots < cond.minRemaining) return false;
    if (cond.minReturns != null && (ctx.returns || 0) < cond.minReturns) return false;
    if (cond.minExtras != null && (ctx.extras || 0) < cond.minExtras) return false;
    if (cond.finalLevel && !ctx.finalLevel) return false;
    if (cond.endless && !ctx.endless) return false;
    return true;
  }

  function pickTitle(pool, ctx, rng, avoidTitle) {
    var eligible = pool.filter(function (t) { return titleMatches(t.cond, ctx); });
    if (eligible.length > 1 && avoidTitle) {
      var alt = eligible.filter(function (t) { return t.text !== avoidTitle; });
      if (alt.length) eligible = alt;
    }
    var total = 0;
    var i;
    for (i = 0; i < eligible.length; i++) total += (eligible[i].weight || 1);
    var r = (rng || Math.random)() * total;
    for (i = 0; i < eligible.length; i++) {
      r -= (eligible[i].weight || 1);
      if (r < 0) return eligible[i];
    }
    return eligible[eligible.length - 1];
  }

  function generateReqItems(relative, rng) {
    var random = rng || Math.random;
    if (relative.fixedReq) return relative.fixedReq.slice();
    var all = normalItems();
    var preferred = all.filter(function (item) {
      return item.tags.some(function (t) { return relative.tags.indexOf(t) !== -1; });
    });
    var pool = preferred.length >= relative.reqCount ? preferred.slice() : all.slice();
    shuffle(pool, random);
    var ids = [];
    for (var i = 0; i < pool.length && ids.length < relative.reqCount; i++) {
      if (ids.indexOf(pool[i].id) === -1) ids.push(pool[i].id);
    }
    return ids;
  }

  function buildRelatives(rng, count) {
    var list = DATA.relatives;
    if (count && count > 0) list = list.slice(0, count);
    return list.map(function (r) {
      var rel = clone(r);
      rel.reqs = generateReqItems(rel, rng).map(function (itemId) {
        return { itemId: itemId, done: false };
      });
      return rel;
    });
  }

  function GameSession(opts) {
    opts = opts || {};
    this.rng = opts.rng || Math.random;
    this.avoidTitle = opts.avoidTitle || null;
    this.endless = !!opts.endless;
    if (this.endless) {
      this.levelIndex = -1;
      this.level = { id: 0, name: DATA.endless.name, tag: DATA.endless.tag, relativeCount: DATA.endless.relativeCount, rules: DATA.endless.rules };
      this.isFinalLevel = false;
      this.rules = Object.assign({}, DATA.rules, DATA.endless.rules);
      this.capacity = this.rules.pathCapacity;
      this.traySize = this.rules.traySize;
      this.relatives = opts.relatives || [];
      this.relativeIndex = 0;
      this._ensureRelative(0);
    } else {
      this.levelIndex = clamp(opts.level || 0, 0, DATA.levels.length - 1);
      this.level = DATA.levels[this.levelIndex];
      this.isFinalLevel = this.levelIndex >= DATA.levels.length - 1;
      this.rules = Object.assign({}, DATA.rules, this.level.rules || {});
      this.capacity = this.rules.pathCapacity;
      this.traySize = this.rules.traySize;
      this.relatives = opts.relatives || buildRelatives(this.rng, this.level.relativeCount);
      this.relativeIndex = 0;
    }
    this.snake = [];
    this.tray = [];
    this.coins = 0;
    this.served = 0;
    this.combo = 0;
    this.maxCombo = 0;
    this.feverLeft = 0;
    this.phase = 'playing';
    this.endReason = null;
    this.report = null;
    this.spawnTimer = this.rules.spawnIntervalStart;
    this.cardSeq = 0;
    this.spawnCount = 0;
    this.stats = { gold: 0, extras: 0, packs: 0, reqsDone: 0, fever: 0, returns: 0 };
    this.adUsed = { rescue: false };
    this.prefillSnake();
  }

  GameSession.prototype._ensureRelative = function (index) {
    while (this.relatives.length <= index) {
      var base = DATA.relatives[this.relatives.length % DATA.relatives.length];
      var rel = clone(base);
      rel.reqs = generateReqItems(rel, this.rng).map(function (itemId) {
        return { itemId: itemId, done: false };
      });
      this.relatives.push(rel);
    }
  };

  GameSession.prototype.neededChance = function () {
    if (!this.endless) return this.rules.neededChance;
    var e = DATA.endless;
    var tier = Math.floor(this.served / e.neededEvery);
    return Math.max(e.neededFloor, this.rules.neededChance - tier * e.neededStep);
  };

  Object.defineProperty(GameSession.prototype, 'currentRelative', {
    get: function () { return this.relatives[this.relativeIndex] || null; }
  });

  Object.defineProperty(GameSession.prototype, 'currentReqs', {
    get: function () {
      var r = this.currentRelative;
      return r ? r.reqs : [];
    }
  });

  Object.defineProperty(GameSession.prototype, 'remainingSlots', {
    get: function () { return this.capacity - this.snake.length; }
  });

  Object.defineProperty(GameSession.prototype, 'snakeDanger', {
    get: function () { return this.remainingSlots <= (this.rules.pathCols - 1); }
  });

  GameSession.prototype.trayCount = function (itemId) {
    var n = 0;
    for (var i = 0; i < this.tray.length; i++) if (this.tray[i] === itemId) n++;
    return n;
  };

  GameSession.prototype.pickableTriple = function () {
    var counts = {};
    for (var i = 0; i < this.tray.length; i++) {
      var id = this.tray[i];
      counts[id] = (counts[id] || 0) + 1;
    }
    var needed = [];
    for (var k = 0; k < this.currentReqs.length; k++) {
      if (!this.currentReqs[k].done) needed.push(this.currentReqs[k].itemId);
    }
    var best = null;
    for (var key in counts) {
      if (counts[key] >= 3) {
        if (needed.indexOf(key) !== -1) return key;
        if (!best) best = key;
      }
    }
    return best;
  };

  GameSession.prototype.hasTriple = function () {
    return this.pickableTriple() !== null;
  };

  GameSession.prototype.prefillSnake = function () {
    var first = this.currentReqs[0];
    var normal = normalItems();
    var ids = [];
    if (first) ids.push(first.itemId, first.itemId, first.itemId);
    while (ids.length < this.rules.startLength) {
      ids.push(normal[Math.floor(this.rng() * normal.length)].id);
    }
    shuffle(ids, this.rng);
    // make sure required item copies are spread in visible top area
    for (var i = 0; i < ids.length; i++) {
      this.cardSeq += 1;
      this.snake.push({ uid: this.cardSeq, itemId: ids[i] });
    }
  };

  GameSession.prototype.spawnInterval = function () {
    var r = this.rules;
    return Math.max(r.spawnIntervalMin,
      r.spawnIntervalStart - this.relativeIndex * r.spawnAccelPerRelative - this.stats.reqsDone * r.spawnAccelPerPack);
  };

  GameSession.prototype._pickSpawnItem = function () {
    var reqs = this.currentReqs;
    var needed = [];
    var weights = [];
    for (var i = 0; i < reqs.length; i++) {
      if (reqs[i].done) continue;
      var deficit = 3 - this.trayCount(reqs[i].itemId);
      if (deficit > 0) {
        needed.push(reqs[i].itemId);
        for (var w = 0; w < deficit; w++) weights.push(reqs[i].itemId);
      }
    }
    if (needed.length && this.rng() < this.neededChance()) {
      return pick(this.rng, weights);
    }
    var normal = normalItems();
    return normal[Math.floor(this.rng() * normal.length)].id;
  };

  GameSession.prototype._spawnCard = function () {
    if (this.phase !== 'playing') return null;
    this.spawnCount += 1;
    var itemId;
    if (this.spawnCount > 6 && this.rng() < this.rules.goldChance) {
      itemId = 'gold';
    } else {
      itemId = this._pickSpawnItem();
    }
    this.cardSeq += 1;
    var card = { uid: this.cardSeq, itemId: itemId };
    this.snake.unshift(card);
    if (this.snake.length >= this.capacity) {
      this.phase = 'result';
      this.endReason = 'snake';
      this.report = this.buildReport();
    }
    return card;
  };

  GameSession.prototype.tick = function (dt) {
    var events = [];
    if (this.phase !== 'playing') return events;
    dt = Math.max(0, Math.min(dt, 0.5));
    if (this.feverLeft > 0) this.feverLeft = Math.max(0, this.feverLeft - dt);
    this.spawnTimer -= dt;
    var guard = 0;
    while (this.spawnTimer <= 0 && this.phase === 'playing' && guard++ < 3) {
      var card = this._spawnCard();
      if (card) events.push({ type: 'spawn', card: card });
      this.spawnTimer += this.spawnInterval();
      if (this.phase === 'result') {
        events.push({ type: 'end', reason: 'snake' });
        break;
      }
    }
    return events;
  };

  GameSession.prototype.tapCard = function (uid) {
    if (this.phase !== 'playing') return { ok: false, reason: 'phase' };
    var idx = -1;
    for (var i = 0; i < this.snake.length; i++) {
      if (this.snake[i].uid === uid) { idx = i; break; }
    }
    if (idx === -1) return { ok: false, reason: 'gone' };
    var peek = this.snake[idx];
    if (peek.itemId === 'gold') {
      this.snake.splice(idx, 1);
      this.coins += 15;
      this.stats.gold += 1;
      return { ok: true, itemId: 'gold', index: idx, events: [{ type: 'gold', bonus: 15 }] };
    }
    var events = [];
    if (this.tray.length >= this.traySize && this.hasTriple()) return { ok: false, reason: 'tray_full' };
    var card = this.snake.splice(idx, 1)[0];
    if (this.tray.length >= this.traySize) {
      var evicted = this.tray.shift();
      this.cardSeq += 1;
      this.snake.unshift({ uid: this.cardSeq, itemId: evicted });
      events.push({ type: 'evict', itemId: evicted });
    }
    this.tray.push(card.itemId);
    events.push({ type: 'tap', itemId: card.itemId, index: idx });
    return { ok: true, itemId: card.itemId, index: idx, events: events };
  };

  GameSession.prototype.removeTrayItem = function (index) {
    if (this.phase !== 'playing') return { ok: false, reason: 'phase' };
    if (index < 0 || index >= this.tray.length) return { ok: false, reason: 'bad_index' };
    if (this.snake.length + 2 >= this.capacity) return { ok: false, reason: 'snake_full' };
    var id = this.tray.splice(index, 1)[0];
    this.stats.returns += 1;
    this.cardSeq += 1;
    this.snake.unshift({ uid: this.cardSeq, itemId: id });
    this.cardSeq += 1;
    this.snake.unshift({ uid: this.cardSeq, itemId: id });
    return { ok: true, itemId: id, returnToSnake: true, returned: 2 };
  };

  GameSession.prototype.packTriple = function () {
    if (this.phase !== 'playing') return { error: 'phase' };
    var itemId = this.pickableTriple();
    if (!itemId) return { error: 'no_triple' };
    var removed = 0;
    for (var i = this.tray.length - 1; i >= 0 && removed < 3; i--) {
      if (this.tray[i] === itemId) { this.tray.splice(i, 1); removed++; }
    }
    var req = null;
    for (var k = 0; k < this.currentReqs.length; k++) {
      if (!this.currentReqs[k].done && this.currentReqs[k].itemId === itemId) { req = this.currentReqs[k]; break; }
    }
    var rel = this.currentRelative;
    if (!req) {
      this.stats.extras += 1;
      this.coins += 5;
      return { ok: true, itemId: itemId, delivered: false, extra: true, bonus: 5, relative: rel };
    }
    req.done = true;
    this.stats.packs += 1;
    this.stats.reqsDone += 1;
    var base = getItem(itemId).price * 3;
    this.combo += 1;
    this.maxCombo = Math.max(this.maxCombo, this.combo);
    if (this.combo > 0 && this.combo % this.rules.maxComboForFever === 0) {
      this.feverLeft = this.rules.feverDuration;
      this.stats.fever += 1;
    }
    var feverMult = this.feverLeft > 0 ? 2 : 1;
    var comboMult = 1 + Math.min(0.5, (this.combo - 1) * 0.08);
    var earned = Math.round(base * rel.tip * comboMult * feverMult);
    this.coins += earned;
    var allDone = this.currentReqs.every(function (r) { return r.done; });
    var result = {
      ok: true,
      itemId: itemId,
      delivered: true,
      extra: false,
      relativeComplete: false,
      win: false,
      earned: earned,
      combo: this.combo,
      fever: this.feverLeft > 0,
      base: base
    };
    if (!allDone) return result;

    this.served += 1;
    var bonus = Math.round(20 * rel.tip);
    this.coins += bonus;
    result.relativeComplete = true;
    result.bonus = bonus;
    result.relative = rel;
    if (this.endless) {
      this.relativeIndex += 1;
      this._ensureRelative(this.relativeIndex);
    } else if (this.relativeIndex >= this.relatives.length - 1) {
      this.phase = 'result';
      this.endReason = 'win';
      this.report = this.buildReport();
      result.win = true;
    } else {
      this.relativeIndex += 1;
    }
    return result;
  };

  GameSession.prototype.rescue = function () {
    if (this.phase !== 'result') return false;
    if (this.endReason !== 'snake') return false;
    if (this.adUsed.rescue) return false;
    this.adUsed.rescue = true;
    var cut = Math.floor(this.snake.length * (this.rules.rescueCutRatio != null ? this.rules.rescueCutRatio : 0.5));
    if (cut > 0) this.snake.splice(this.snake.length - cut, cut);
    this.tray = [];
    this.phase = 'playing';
    this.endReason = null;
    this.report = null;
    this.spawnTimer = this.endless ? Math.max(0.9, this.spawnInterval()) : this.rules.spawnIntervalStart;
    return true;
  };

  GameSession.prototype.buildReport = function () {
    var win = this.endReason === 'win';
    var ctx = {
      served: this.served,
      maxCombo: this.maxCombo,
      remainingSlots: Math.max(0, this.remainingSlots),
      returns: this.stats.returns,
      extras: this.stats.extras,
      coins: this.coins,
      finalLevel: this.isFinalLevel,
      endless: this.endless
    };
    var picked = pickTitle(win ? DATA.titles.win : DATA.titles.lose, ctx, this.rng, this.avoidTitle);
    var kickerPool = this.endless ? DATA.titles.kickers.endless : (win ? DATA.titles.kickers.win : DATA.titles.kickers.lose);
    var kicker = kickerPool[Math.floor(this.rng() * kickerPool.length)];

    var moments = [];
    function add(t) { if (t && moments.indexOf(t) === -1) moments.push(t); }
    add('完成亲戚 ' + this.served + (this.endless ? '' : '/' + this.relatives.length));
    add('最高连击 x' + this.maxCombo);
    if (this.coins > 0) add('体面值 ' + this.coins);
    if (this.stats.gold > 0) add('金元宝 x' + this.stats.gold);
    if (this.stats.fever > 0) add('爆单时刻 x' + this.stats.fever);
    if (this.stats.extras > 0) add('多装一份 x' + this.stats.extras);
    if (win) add('剩余空位 ' + this.remainingSlots + ' 格');
    var fillers = ['亲戚笑开花 ×1', '礼盒堆成山 ×1', '今年真体面 ×1'];
    var fi = 0;
    while (moments.length < 3) {
      add(fillers[fi % fillers.length]);
      fi += 1;
    }
    return {
      title: picked.text,
      emoji: picked.emoji,
      kicker: kicker,
      level: this.level.id,
      levelIndex: this.levelIndex,
      levelName: this.level.name,
      isFinalLevel: this.isFinalLevel,
      finalClear: win && this.isFinalLevel,
      endless: this.endless,
      win: win,
      endReason: this.endReason,
      coins: this.coins,
      served: this.served,
      totalRelatives: this.endless ? 0 : this.relatives.length,
      maxCombo: this.maxCombo,
      snakeRemaining: Math.max(0, this.capacity - this.snake.length),
      capacity: this.capacity,
      snakeLength: this.snake.length,
      stats: this.stats,
      mockPercent: mockPercent(this.coins),
      moments: moments.slice(0, 3)
    };
  };

  GameSession.prototype.shareText = function () {
    if (!this.report) return '';
    if (this.report.endless) {
      return '我在《' + DATA.game.name + '》亲戚流水席里搞定了 ' + this.report.served +
        ' 位亲戚，拿了「' + this.report.title + '」，体面值 ' + this.report.coins + '。你能撑到第几位？';
    }
    if (this.report.win) {
      return '我在《' + DATA.game.name + '》' + this.report.levelName + '里给 ' + this.report.served + '/' + this.report.totalRelatives +
        ' 位亲戚装好了年货礼盒，拿了「' + this.report.title + '」，体面值 ' + this.report.coins +
        '，最高连击 x' + this.report.maxCombo + '。你敢来试试吗？';
    }
    return '我在《' + DATA.game.name + '》' + this.report.levelName + '里装完了 ' + this.report.served + '/' + this.report.totalRelatives +
      ' 位亲戚的礼盒，称号「' + this.report.title + '」，体面值 ' + this.report.coins + '。你能撑到最后吗？';
  };

  return {
    DATA: DATA,
    GameSession: GameSession,
    getItem: getItem,
    getRelative: getRelative,
    mockPercent: mockPercent
  };
});
