/*
 * Opening Trainer - application logic.
 *
 * The user picks an opening, a colour and a variation. The "book" plays the other side.
 * On the user's turn any move found in the opening tree is accepted (playing a move from a
 * different variation simply switches to that variation); anything else is taken back.
 */
(function () {
  'use strict';

  var Book = window.Book, Chess = window.Chess, Mistakes = window.Mistakes;
  var STORE_KEY = 'openingTrainer.v1';
  var REPLY_DELAY = 650;
  var ROUND_SIZE = 10;      // positions in one round of the "My mistakes" drill
  var MASTERED = 3;         // right on the first try in this many rounds

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function colorName(c) { return c === 'w' ? 'White' : 'Black'; }

  /* ---------- persistence ---------- */

  var store = { openingId: null, mode: 'learn', sound: true, sides: {}, lines: {}, progress: {}, drill: {} };
  try {
    var raw = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
    if (raw) Object.keys(store).forEach(function (k) { if (raw[k] !== undefined) store[k] = raw[k]; });
  } catch (e) { /* first run, or storage unavailable */ }

  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) { /* ignore */ }
  }
  function progressOf(opening, line, side) {
    return store.progress[opening.id + '/' + line.id + '/' + side] || {};
  }

  /* ---------- state ---------- */

  var S = {
    opening: null,
    side: 'w',            // colour the user plays
    mode: store.mode === 'practice' ? 'practice' : 'learn',
    lineId: null,         // selected variation id, or 'random'
    target: null,         // the variation the book is currently following
    node: null,           // current node in the opening tree
    history: [],          // [{ pos, node, san, from, to, byUser, transposed }]
    view: 0,              // index into history being shown (for reviewing)
    mistakes: 0,
    hints: 0,
    wrongHere: 0,
    hintLevel: 0,         // 0 none, 1 highlight the piece, 2 show the arrow
    assisted: false,      // true once a move was made with the answer on screen
    done: false,
    feedback: null,       // { label, text } after a wrong move
    notice: null,
    intro: null,          // what is new in this variation, shown until the user's first move
    flipped: false,
    timer: null,
    drill: null           // the "My mistakes" round in progress, see startDrill()
  };

  var board = new window.Board($('board'), { onMove: onUserMove });

  /* ---------- sound ---------- */

  var audio = null;
  function beep(freq, start, dur, type, gain) {
    var osc = audio.createOscillator(), g = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, audio.currentTime + start);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq * 0.6), audio.currentTime + start + dur);
    g.gain.setValueAtTime(gain || 0.25, audio.currentTime + start);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + start + dur);
    osc.connect(g); g.connect(audio.destination);
    osc.start(audio.currentTime + start);
    osc.stop(audio.currentTime + start + dur + 0.02);
  }
  function sound(kind) {
    if (!store.sound) return;
    try {
      var Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audio = audio || new Ctx();
      if (audio.state === 'suspended') audio.resume();
      if (kind === 'move') beep(210, 0, 0.07, 'triangle', 0.35);
      else if (kind === 'capture') { beep(300, 0, 0.05, 'square', 0.16); beep(170, 0.03, 0.09, 'triangle', 0.35); }
      else if (kind === 'wrong') beep(130, 0, 0.22, 'sawtooth', 0.14);
      else if (kind === 'done') { beep(523, 0, 0.14, 'sine', 0.2); beep(659, 0.12, 0.14, 'sine', 0.2); beep(784, 0.24, 0.24, 'sine', 0.2); }
    } catch (e) { /* audio is optional */ }
  }

  /* ---------- helpers ---------- */

  function lineById(id) {
    var lines = S.opening.lines;
    for (var i = 0; i < lines.length; i++) if (lines[i].id === id) return lines[i];
    return null;
  }
  function isLive() { return S.view === S.history.length - 1; }
  function myTurn() {
    if (S.drill) return S.drill.phase === 'ask';
    return !S.done && S.node.children.length > 0 && S.node.pos.turn === S.side;
  }
  /** The drill always asks from memory, whatever mode is selected for the variations. */
  function mode() { return S.drill ? 'practice' : S.mode; }

  /** The move the book expects next: the target variation's move if it has one here. */
  function expected() {
    if (S.drill) return S.drill.item.book[0];
    var kids = S.node.children;
    if (!kids.length) return null;
    if (S.target) for (var i = 0; i < kids.length; i++) if (kids[i].lines.indexOf(S.target) >= 0) return kids[i];
    return kids[0];
  }
  function label(h) { return Book.moveLabel(h.node.ply, h.san); }
  function lineNames(node) {
    var names = node.lines.map(function (l) { return l.name; });
    return names.length > 2 ? names.slice(0, 2).join(', ') + ' and others' : names.join(', ');
  }
  function commentOf(h) {
    if (h.transposed) return 'A different move order, but the same position: the game has transposed into ' + lineNames(h.node) + '.';
    return h.node.comment || '';
  }
  /** Variation to describe to the user - hidden while a surprise line is still undecided. */
  function shownLine() {
    if (S.drill) return S.drill.phase === 'right' ? S.node.lines[0] : null;
    if (S.lineId !== 'random') return lineById(S.lineId);
    if (S.done || S.node.lines.length === 1) return S.target;
    return null;
  }

  /* ---------- game flow ---------- */

  function pickTarget() {
    if (S.lineId !== 'random') return lineById(S.lineId) || S.opening.lines[0];
    var lines = S.opening.lines, pick;
    do { pick = lines[Math.floor(Math.random() * lines.length)]; } while (lines.length > 1 && pick === S.target);
    return pick;
  }

  function restart() {
    clearTimeout(S.timer);
    S.drill = null;
    S.target = pickTarget();
    S.node = S.opening.root;
    S.history = [{ pos: S.node.pos, node: S.node }];
    S.view = 0;
    S.mistakes = 0; S.hints = 0; S.wrongHere = 0; S.hintLevel = 0;
    S.assisted = false; S.done = false; S.feedback = null; S.notice = null; S.intro = null;
    board.setOrientation(S.flipped ? (S.side === 'w' ? 'b' : 'w') : S.side);
    board.setPosition(S.node.pos.board, false);
    proceed();
  }

  function proceed() {
    clearTimeout(S.timer);
    if (!S.node.children.length) finish();
    else if (S.node.pos.turn !== S.side) S.timer = setTimeout(bookMove, REPLY_DELAY);
    render();
  }

  function bookMove() {
    var node = expected();
    if (node) advance(node, {});
  }

  function advance(node, info) {
    S.history.push({
      pos: node.pos, node: node,
      san: info.san || node.san,
      from: info.from !== undefined ? info.from : node.from,
      to: info.to !== undefined ? info.to : node.to,
      byUser: !!info.byUser, transposed: !!info.transposed
    });
    S.node = node;
    S.view = S.history.length - 1;
    S.wrongHere = 0; S.hintLevel = 0; S.feedback = null; S.notice = null;
    if (info.byUser) S.intro = null;

    // The move may belong to a different variation than the one being followed.
    if (!S.target || node.lines.indexOf(S.target) < 0) {
      if (S.lineId === 'random') {
        S.target = node.lines[Math.floor(Math.random() * node.lines.length)];
      } else {
        S.target = node.lines[0];
        S.lineId = S.target.id;
        store.lines[S.opening.id] = S.lineId;
        save();
        S.notice = 'You have switched to another variation: ' + S.target.name + '.';
      }
    }
    sound((info.capture !== undefined ? info.capture : node.capture) ? 'capture' : 'move');
    proceed();
  }

  function onUserMove(from, to) {
    var pos = S.node.pos;
    if (!isLive() || !myTurn()) { render(); return; }
    var legal = pos.legalMoves(), move = null, i;
    for (i = 0; i < legal.length; i++) {
      var m = legal[i];
      if (m.from === from && m.to === to && (!m.promotion || m.promotion === 'Q')) { move = m; break; }
    }
    if (!move) { render(); return; }

    var san = pos.san(move);
    if (S.drill) { drillAnswer(move, san); return; }
    if (S.mode === 'learn' || S.hintLevel >= 2) S.assisted = true;

    for (i = 0; i < S.node.children.length; i++) {
      if (S.node.children[i].san === san) {
        if (leavesPractisedLine(S.node.children[i], san)) return;
        advance(S.node.children[i], { byUser: true });
        return;
      }
    }
    // Not a listed move - but maybe it reaches a book position by another move order.
    var trans = S.opening.byKey[pos.play(move).key()];
    if (trans && trans.ply === S.node.ply + 1) {
      if (leavesPractisedLine(trans, san)) return;
      advance(trans, { byUser: true, transposed: true, san: san, from: from, to: to, capture: !!move.captured });
      return;
    }

    var exp = expected();
    S.mistakes++;
    S.wrongHere++;
    S.feedback = {
      label: Book.moveLabel(S.node.ply + 1, san),
      text: exp && exp.alt ? exp.alt[san.replace(/[+#]/g, '')] || null : null
    };
    if (S.mode === 'practice') {
      if (S.wrongHere >= 3) S.hintLevel = 2;
      else if (S.wrongHere >= 2) S.hintLevel = Math.max(S.hintLevel, 1);
    }
    sound('wrong');
    render();
    board.flash(to, 'wrong');
  }

  /**
   * Practising one chosen variation from memory: a book move of another variation is taken back.
   * Switching silently would lead the user back to the variation they have just finished.
   */
  function leavesPractisedLine(node, san) {
    if (S.mode !== 'practice' || S.lineId === 'random' || node.lines.indexOf(S.target) >= 0) return false;
    S.feedback = {
      label: Book.moveLabel(S.node.ply + 1, san) + ' belongs to another variation', soft: true,
      text: 'It is a book move in ' + lineNames(node) + '. Now you are practising ' + S.target.name + ' - find its move.'
    };
    render();
    return true;
  }

  function finish() {
    S.done = true;
    var line = S.target, key = S.opening.id + '/' + line.id + '/' + S.side;
    var p = store.progress[key] || {};
    if (S.assisted) p.learn = true;
    else {
      p.learn = true;
      p.practice = true;
      if (S.mistakes === 0 && S.hints === 0) p.perfect = true;
    }
    store.progress[key] = p;
    save();
    sound('done');
  }

  /* ---------- "My mistakes" drill ---------- */

  function streakOf(item) { return store.drill[item.key] || 0; }
  /** There are two sets of positions: 'book' (opening habits) and 'latest' (mistakes of the latest games). */
  function drillItems(set) { return (set === 'latest' ? Mistakes.latest() : Mistakes.analyse()).items; }
  function openDrillItems(set) {
    return drillItems(set).filter(function (it) { return streakOf(it) < MASTERED; });
  }

  /** Start a round. With `item` only that position is asked. */
  function startDrill(item, set) {
    var queue;
    if (item) { queue = [item]; set = item.kind === 'game' ? 'latest' : 'book'; }
    else {
      queue = openDrillItems(set);
      if (!queue.length) queue = drillItems(set).slice();
      // Least practised first; analyse() has already put the most expensive habits first.
      queue = queue.map(function (it, i) { return { it: it, i: i }; }).sort(function (a, b) {
        return streakOf(a.it) - streakOf(b.it) || a.i - b.i;
      }).map(function (x) { return x.it; }).slice(0, ROUND_SIZE);
    }
    if (!queue.length) return;
    S.drill = { set: set || 'book', title: set === 'latest' ? 'My latest games' : 'My mistakes', queue: queue, total: queue.length, firstTry: 0, again: {}, item: null, phase: 'ask', missed: false };
    nextDrillPosition();
    window.scrollTo(0, 0);
  }

  function nextDrillPosition() {
    var d = S.drill;
    if (!d.queue.length) { d.phase = 'end'; sound('done'); render(); return; }
    d.item = d.queue.shift();
    d.missed = false;
    d.scored = false;
    showDrillPosition();
  }

  function showDrillPosition() {
    var d = S.drill, node = d.item.node, chain = [], n = node;
    clearTimeout(S.timer);
    while (n) { chain.unshift(n); n = n.parent; }
    Book.openings.forEach(function (o) { if (o.root === chain[0]) S.opening = o; });
    S.side = d.item.side || S.opening.side;
    S.lineId = store.lines[S.opening.id] || S.opening.lines[0].id;
    S.node = node;
    S.target = node.lines[0];
    S.history = chain.map(function (c) {
      return { pos: c.pos, node: c, san: c.san, from: c.from, to: c.to, byUser: c.ply % 2 === (S.side === 'w' ? 1 : 0) };
    });
    S.view = S.history.length - 1;
    S.wrongHere = 0; S.hintLevel = 0; S.done = false; S.feedback = null; S.notice = null; S.flipped = false;
    d.phase = 'ask';
    board.setOrientation(S.side);
    board.setPosition(node.pos.board, false);
    render();
  }

  function timesPlayed(m) {
    return m.count === 1 ? 'once' : m.count === 2 ? 'twice' : m.count + ' times';
  }

  function drillAnswer(move, san) {
    var d = S.drill, item = d.item, right = null, i;
    var nextKey = S.node.pos.play(move).key();
    for (i = 0; i < item.book.length; i++) if (item.book[i].san === san) right = item.book[i];
    if (!right && item.kind !== 'game') Book.openings.forEach(function (o) {
      if (o.side === S.side && o.byKey[nextKey]) right = right || o.byKey[nextKey];
    });

    if (right) {
      // Only the first try of the round counts: not a repeat, and not the same position after Restart.
      if (!d.missed && !d.again[item.key] && !d.scored) {
        d.firstTry++;
        store.drill[item.key] = Math.min(MASTERED, streakOf(item) + 1);
        save();
      }
      d.scored = true;
      S.history.push({ pos: right.pos, node: right, san: san, from: move.from, to: move.to, byUser: true, transposed: right.san !== san });
      S.node = right;
      S.opening = openingOf(right) || S.opening;
      S.view = S.history.length - 1;
      S.feedback = null;
      d.phase = 'right';
      sound(move.captured ? 'capture' : 'move');
      render();
      return;
    }

    var name = Book.moveLabel(S.node.ply + 1, san), key = san.replace(/[+#]/g, ''), why = null, mine = null;
    if (Mistakes.isFine(Mistakes.lossOf(item.key, san))) {
      S.feedback = { label: name + ' is playable', soft: true, text: 'That is a sound move too. Here you practise the book move - try to find it.' };
      render();
      return;
    }
    item.book.forEach(function (c) { if (c.alt && c.alt[key]) why = c.alt[key]; });
    item.costly.forEach(function (m) { if (m.san === san) mine = m; });
    if (item.kind === 'game') S.feedback = {
      label: name + (mine ? ' is what you played in the game' : ' is not the best move'),
      text: mine ? item.bad : 'There is something better. Look at checks, captures and threats first - yours and the opponent\'s.'
    };
    else S.feedback = {
      label: name + ' is not the book move',
      text: (mine ? 'This is your habit: you have played it ' + timesPlayed(mine) + ' in your games. ' : '') +
        (why || 'Look for a move that develops or fights for the centre, and try again.')
    };
    drillMiss();
    S.wrongHere++;
    if (S.wrongHere >= 3) S.hintLevel = 2;
    else if (S.wrongHere >= 2) S.hintLevel = Math.max(S.hintLevel, 1);
    sound('wrong');
    render();
    board.flash(move.to, 'wrong');
  }

  /** A wrong move or a hint: ask the same position again a little later in this round. */
  function drillMiss() {
    var d = S.drill;
    if (d.missed || d.scored) return;
    d.missed = true;
    d.again[d.item.key] = true;
    store.drill[d.item.key] = 0;
    save();
    d.queue.splice(Math.min(3, d.queue.length), 0, d.item);
  }

  function stopDrill() {
    S.drill = null;
    selectOpening(store.openingId);
  }

  /* ---------- actions ---------- */

  function selectOpening(id) {
    var opening = Book.byId(id) || Book.openings[0];
    S.opening = opening;
    S.side = store.sides[opening.id] || opening.side;
    S.lineId = store.lines[opening.id] || opening.lines[0].id;
    if (S.lineId !== 'random' && !lineById(S.lineId)) S.lineId = opening.lines[0].id;
    S.flipped = false;
    S.target = null;
    store.openingId = opening.id;
    save();
    restart();
  }

  function selectLine(id) {
    S.lineId = id;
    store.lines[S.opening.id] = id;
    store.openingId = S.opening.id;
    save();
    restart();
  }

  /** Variations in the order they are listed: common club replies first, most often met on top. */
  function listedLines(o) {
    var club = o.lines.filter(function (l) { return l.group === 'club'; })
      .map(function (l, i) { return { l: l, i: i }; })
      .sort(function (a, b) { return (b.l.seen || 0) - (a.l.seen || 0) || a.i - b.i; })
      .map(function (x) { return x.l; });
    return club.concat(o.lines.filter(function (l) { return l.group !== 'club'; }));
  }

  function nextLine() {
    if (S.lineId === 'random') {
      restart();
      S.intro = 'A new surprise variation - it may begin with the same moves as the last one.';
      render();
      return;
    }
    var lines = listedLines(S.opening), prev = S.target, next = lines[(lines.indexOf(prev) + 1) % lines.length];
    // Nobody can play a variation from memory before seeing it: a new one always starts in Learn mode.
    var isNew = !progressOf(S.opening, next, S.side).learn, i = 0;
    if (isNew) { S.mode = 'learn'; store.mode = 'learn'; }
    selectLine(next.id);
    while (prev.nodes[i] && prev.nodes[i] === next.nodes[i]) i++;
    var fork = next.nodes[i];
    S.intro = 'Next variation: ' + next.name + '.' +
      (i && fork ? ' It begins like ' + prev.name + ' and goes its own way ' +
        (S.mode === 'learn' ? 'with ' + Book.moveLabel(fork.ply, fork.san) : 'on move ' + Math.ceil(fork.ply / 2)) + '.' : '') +
      (isNew ? ' It is new to you, so the moves are shown first.' : '');
    render();
  }

  function setView(i) {
    S.view = Math.max(0, Math.min(S.history.length - 1, i));
    render();
  }

  function act(name) {
    switch (name) {
      case 'restart': if (S.drill) { if (S.drill.phase !== 'end') showDrillPosition(); } else restart(); break;
      case 'drill': startDrill(null, 'book'); break;
      case 'drill-latest': startDrill(null, 'latest'); break;
      case 'drill-next': nextDrillPosition(); break;
      case 'drill-stop': stopDrill(); break;
      case 'drill-line':
        S.mode = 'learn'; store.mode = 'learn';
        S.side = S.opening.side;
        delete store.sides[S.opening.id];
        selectLine(S.node.lines[0].id);
        break;
      case 'first': setView(0); break;
      case 'prev': setView(S.view - 1); break;
      case 'next': setView(S.view + 1); break;
      case 'live': setView(S.history.length - 1); break;
      case 'flip':
        S.flipped = !S.flipped;
        board.setOrientation(board.orientation === 'w' ? 'b' : 'w');
        renderBars();
        break;
      case 'hint':
        if (isLive() && myTurn() && mode() === 'practice' && S.hintLevel < 2) {
          S.hintLevel++; S.hints++;
          if (S.drill) drillMiss();
          render();
        }
        break;
      case 'next-line': nextLine(); break;
      case 'memory':
        S.mode = 'practice'; store.mode = 'practice'; save(); restart();
        break;
    }
  }

  /* ---------- phone tabs ---------- */

  // Keep in step with the media query in css/style.css. On wider screens everything is visible at once.
  var PHONE = window.matchMedia('(max-width: 600px), (max-height: 480px) and (max-width: 950px)');

  function showTab(name) {
    document.body.setAttribute('data-tab', name);
    renderTabs();
    if (PHONE.matches) window.scrollTo(0, 0);
  }
  function renderTabs() {
    var btns = $('tabbar').children, name = document.body.getAttribute('data-tab');
    for (var i = 0; i < btns.length; i++) {
      var on = btns[i].getAttribute('data-tab') === name;
      btns[i].classList.toggle('active', on);
      if (on) btns[i].setAttribute('aria-current', 'page'); else btns[i].removeAttribute('aria-current');
      if (btns[i].getAttribute('data-tab') === 'mistakes') btns[i].hidden = !Mistakes.analyse().items.length;
    }
  }

  /* ---------- rendering ---------- */

  function syncBoard(animate) {
    var h = S.history[S.view], pos = h.pos;
    board.setPosition(pos.board, animate);
    var hintSq = -1, arrows = [], dests = null;
    if (isLive() && myTurn()) {
      var exp = expected(), level = mode() === 'learn' ? 2 : S.hintLevel;
      if (level >= 1) hintSq = exp.from;
      if (level >= 2) arrows.push({ from: exp.from, to: exp.to });
      dests = {};
      pos.legalMoves().forEach(function (m) { (dests[m.from] = dests[m.from] || []).push(m.to); });
    }
    board.setMovable(dests ? S.side : null, dests);
    board.setHighlights({
      lastMove: S.view > 0 ? [h.from, h.to] : null,
      check: pos.inCheck() ? pos.kingSquare(pos.turn) : -1,
      hint: hintSq
    });
    board.setArrows(arrows);
  }

  function renderOpenings() {
    var html = '';
    [['w', 'For White'], ['b', 'For Black']].forEach(function (group) {
      html += '<div class="group-label">' + group[1] + '</div>';
      Book.openings.filter(function (o) { return o.side === group[0]; }).forEach(function (o) {
        var done = o.lines.filter(function (l) {
          return progressOf(o, l, 'w').learn || progressOf(o, l, 'b').learn;
        }).length;
        html += '<button type="button" class="opening' + (o === S.opening && !S.drill ? ' active' : '') + '" data-opening="' + o.id + '">' +
          '<span class="opening-name">' + esc(o.name) + '</span>' +
          '<span class="opening-moves">' + esc(o.moves) + '</span>' +
          '<span class="opening-tag">' + esc(o.tagline) + '</span>' +
          '<span class="opening-progress">' + done + ' / ' + o.lines.length + ' variations played</span>' +
          '</button>';
      });
    });
    $('openingList').innerHTML = html;
  }

  function renderOptions() {
    var i, btns = $('sideSeg').children;
    for (i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-side') === S.side);
    btns = $('modeSeg').children;
    for (i = 0; i < btns.length; i++) btns[i].classList.toggle('active', btns[i].getAttribute('data-mode') === mode());
    $('modeHelp').textContent = S.drill ? 'You are practising your own mistakes. Choose a mode, a colour or an opening to leave the drill.'
      : S.mode === 'learn'
      ? 'Learn: the next move is shown with an arrow and explained before you play it.'
      : 'Practice: play the moves from memory. Wrong moves are taken back; use Hint if you are stuck.';
    $('hintBtn').disabled = !(mode() === 'practice' && isLive() && myTurn() && S.hintLevel < 2);
    $('soundBtn').textContent = store.sound ? 'Sound: on' : 'Sound: off';
  }

  function badge(p) {
    if (p.perfect) return '<span class="badge gold" title="Played from memory without mistakes">&#9733;</span>';
    if (p.practice) return '<span class="badge green" title="Completed from memory">&#10003;</span>';
    if (p.learn) return '<span class="badge grey" title="Completed in Learn mode">&#10003;</span>';
    return '<span class="badge empty"></span>';
  }

  function lineHtml(l) {
    var o = S.opening, seen = S.side === o.side && l.seen ? l.seen : 0;
    return '<button type="button" class="line' + (S.lineId === l.id && !S.drill ? ' active' : '') + '" data-line="' + l.id + '">' +
      badge(progressOf(o, l, S.side)) +
      '<span class="line-body"><span class="line-name">' + esc(l.name) + '</span>' +
      '<span class="line-key">' + esc(l.key) + '</span>' +
      (seen ? '<span class="line-seen">Met in ' + seen + ' of your games</span>' : '') + '</span>' +
      '<span class="line-eco">' + esc(l.eco) + '</span></button>';
  }

  function renderLines() {
    var o = S.opening;
    var all = listedLines(o);
    var main = all.filter(function (l) { return l.group !== 'club'; });
    var club = all.filter(function (l) { return l.group === 'club'; });
    var html = '<button type="button" class="line' + (S.lineId === 'random' && !S.drill ? ' active' : '') + '" data-line="random">' +
      '<span class="badge dice">?</span>' +
      '<span class="line-body"><span class="line-name">Surprise me</span>' +
      '<span class="line-key">The book picks a variation at random</span></span></button>';
    if (club.length) html += '<div class="group-label">What club players play</div>' + club.map(lineHtml).join('') +
      '<div class="group-label">Main theory</div>';
    html += main.map(lineHtml).join('');
    $('lineList').innerHTML = html;
    $('lineCount').textContent = '(' + o.lines.length + ')';
  }

  function pips(n) {
    var html = '';
    for (var i = 0; i < MASTERED; i++) html += '<span class="pip' + (i < n ? ' on' : '') + '"></span>';
    return '<span class="pips" title="Right on the first try in ' + n + ' of ' + MASTERED + ' rounds">' + html + '</span>';
  }

  function openingOf(node) {
    while (node.parent) node = node.parent;
    for (var i = 0; i < Book.openings.length; i++) if (Book.openings[i].root === node) return Book.openings[i];
    return null;
  }

  function drillItemHtml(it, ref, name, seen) {
    return '<button type="button" class="drill-item' + (S.drill && S.drill.item === it && S.drill.phase !== 'end' ? ' active' : '') + '" data-drill="' + ref + '">' +
      '<span class="line-body"><span class="line-name">' + esc(name) + '</span><span class="line-seen">' + esc(seen) + '</span></span>' + pips(streakOf(it)) + '</button>';
  }

  /** "Italian Game, 1... d5: 2. exd5 (before 1 of 19 games, now 1 of 1)" */
  function changeHtml(c) {
    var it = c.item, book = it.book[0], total = function (x) { return x.right + x.away; };
    var where = '<b>' + esc(openingOf(it.node).name) + ', ' + esc(Book.moveLabel(it.node.ply, it.node.san)) + ':</b> ';
    var move = esc(Book.moveLabel(book.ply, book.san)), mine = esc(c.played.map(function (san) { return Book.moveLabel(book.ply, san); }).join(', '));
    if (c.kind === 'fixed') return where + 'you now play ' + move + ' (before: ' + it.before.right + ' of ' + total(it.before) + ' games, now: ' + it.now.right + ' of ' + total(it.now) + ')';
    return where + 'you played ' + mine + (c.sound ? ' - playable, but ' : ', but ') + move + ' is stronger';
  }

  function renderLatestCard() {
    var data = Mistakes.latest(), el = $('latestCard'), wasOpen = el.querySelector('details[open]');
    el.hidden = !data.items.length;
    if (el.hidden) return;
    var count = function (r) { return data.games.filter(function (g) { return g.r === r; }).length; };
    var onTime = data.games.filter(function (g) { return g.time; }).length;
    var mastered = data.items.length - openDrillItems('latest').length;
    var groups = [['fixed', 'Fixed since last time'], ['new', 'New in the opening'], ['again', 'Still the old way']].map(function (g) {
      var list = data.changes.filter(function (c) { return c.kind === g[0]; });
      return list.length ? '<div class="coach-sub">' + g[1] + '</div><ul class="plans change-' + g[0] + '">' +
        list.map(function (c) { return '<li>' + changeHtml(c) + '</li>'; }).join('') + '</ul>' : '';
    }).join('');
    if (!groups && data.games.length) groups = '<div class="coach-sub">Openings</div><ul class="plans change-fixed"><li>No weak moves in the positions of the opening book.</li></ul>';
    el.innerHTML = '<h2 class="card-title">My latest games</h2>' +
      '<p class="drill-intro">' + (data.games.length ? 'Your ' + data.games.length + ' newest games: ' + count('win') + ' won, ' + count('draw') + ' drawn, ' +
        count('loss') + ' lost' + (onTime ? ' - ' + onTime + ' of them on time' : '') + '. ' : '') +
      'Here are ' + data.items.length + ' positions where one move changed the game, the newest first: find the better one. ' + mastered + ' mastered.</p>' +
      (data.tip ? '<p class="drill-tip">' + esc(data.tip) + '</p>' : '') +
      '<div class="coach-actions">' + (S.drill && S.drill.set === 'latest'
        ? '<button type="button" class="btn" data-act="drill-stop">Stop the drill</button>'
        : '<button type="button" class="btn primary" data-act="drill-latest">Practise my latest games</button>') + '</div>' +
      '<details class="drill-details"' + (wasOpen ? ' open' : '') + '><summary>Show all positions</summary><div class="line-list">' +
      data.items.map(function (it, i) {
        return drillItemHtml(it, 'latest:' + i, it.title, 'Move ' + Math.ceil(it.book[0].ply / 2) + ' as ' + colorName(it.side) + ', ' + it.game.d);
      }).join('') + '</div></details>' + groups;
  }

  function renderDrillCard() {
    var data = Mistakes.analyse(), el = $('drillCard'), wasOpen = el.querySelector('details[open]');
    el.hidden = !data.items.length;
    if (el.hidden) return;
    var mastered = data.items.length - openDrillItems('book').length;
    var list = data.items.map(function (it, i) {
      return drillItemHtml(it, 'book:' + i, openingOf(it.node).name + ': after ' + Book.moveLabel(it.node.ply, it.node.san),
        'Left the book in ' + it.misses + ' of ' + it.met + (it.met === 1 ? ' game' : ' games'));
    }).join('');
    el.innerHTML = '<h2 class="card-title">My mistakes</h2>' +
      '<p class="drill-intro">' + data.items.length + ' positions from your ' + data.games + ' games where your move was weaker than the book move. ' + mastered + ' mastered.</p>' +
      '<div class="coach-actions">' + (S.drill && S.drill.set === 'book'
        ? '<button type="button" class="btn" data-act="drill-stop">Stop the drill</button>'
        : '<button type="button" class="btn primary" data-act="drill">Practise my mistakes</button>') + '</div>' +
      '<details class="drill-details"' + (wasOpen ? ' open' : '') + '><summary>Show all positions</summary><div class="line-list">' + list + '</div></details>';
  }

  /** The item being asked when it comes from one of the user's games, otherwise null. */
  function drillGame() {
    return S.drill && S.drill.phase !== 'end' && S.drill.item.kind === 'game' ? S.drill.item : null;
  }

  function barHtml(color, isUser) {
    var line = shownLine(), game = drillGame();
    var right = isUser ? '' : game ? '<span class="bar-line">Your game of ' + esc(game.game.d) + '</span>' :
      '<span class="bar-line">' + esc(S.opening.name) + (line ? ' &middot; ' + esc(line.name) : '') + '</span>';
    return '<span class="avatar pc-' + color + 'K"></span>' +
      '<span class="bar-name">' + (isUser ? 'You' : game ? 'Opponent (' + game.opponent + ')' : 'Opening book') + '</span>' +
      '<span class="bar-color">' + colorName(color) + '</span>' + right;
  }

  function renderBars() {
    var top = board.orientation === 'w' ? 'b' : 'w', bottom = board.orientation;
    $('topBar').innerHTML = barHtml(top, top === S.side);
    $('bottomBar').innerHTML = barHtml(bottom, bottom === S.side);
    var line = shownLine();
    $('phoneBar').innerHTML = '<span class="avatar pc-' + S.side + 'K"></span><span>You play <b>' + colorName(S.side) + '</b></span>' +
      '<span class="bar-line">' + (S.drill && S.drill.phase !== 'end'
        ? S.drill.title + ' &middot; ' + (S.drill.queue.length ? S.drill.queue.length + ' more' : 'last one')
        : esc(line ? line.name : S.opening.name)) + '</span>';
  }

  function coachBox(kind, title, body, extra) {
    return '<div class="coach-box ' + kind + '"><div class="coach-title">' + title + '</div>' +
      (body ? '<p class="coach-text">' + body + '</p>' : '') + (extra || '') + '</div>';
  }

  function alternativesHtml(exp) {
    var others = S.node.children.filter(function (c) { return c !== exp; });
    if (!others.length) return '';
    return '<p class="coach-alt">Also in the book here: ' + others.map(function (c) {
      return '<b>' + esc(Book.moveLabel(c.ply, c.san)) + '</b> (' + esc(lineNames(c)) + ')';
    }).join(', ') + '. Play one of them to switch variation.</p>';
  }

  function drillStats(item) {
    if (item.kind === 'game') {
      var miss = item.costly[0], game = item.game;
      return '<div class="coach-sub">In the game</div><ul class="plans"><li><b>You played ' + esc(Book.moveLabel(item.node.ply + 1, miss.san)) + '</b>' +
        (miss.loss >= 1000 ? ' - it turned the whole game around' : ' - it cost about ' + (miss.loss / 100).toFixed(1) + ' pawns') + '. ' + esc(item.bad) +
        ' <a href="' + esc(game.u) + '" target="_blank" rel="noopener">Open the game</a></li></ul>';
    }
    return '<div class="coach-sub">In your games</div><ul class="plans">' + item.costly.map(function (m) {
      var game = m.games[m.games.length - 1], grade = Mistakes.grade(m.loss);
      return '<li><b>' + esc(Book.moveLabel(item.node.ply + 1, m.san)) + '</b> played ' + timesPlayed(m) + ', you scored ' + m.score + '%' +
        (grade ? ' - ' + (grade === 'mistake' ? 'a mistake' : 'an inaccuracy') + ', costs about ' + (m.loss / 100).toFixed(1) + ' pawns' : '') +
        '. <a href="' + esc(game.u) + '" target="_blank" rel="noopener">Latest game</a></li>';
    }).join('') + '</ul>';
  }

  function drillHtml() {
    var d = S.drill, item = d.item, last = S.history[S.history.length - 1], opp = colorName(S.side === 'w' ? 'b' : 'w');
    if (d.phase === 'end') {
      var left = openDrillItems(d.set).length;
      return coachBox('done', 'Round complete', d.firstTry + ' of ' + d.total + ' right on the first try. ' +
        (left ? left + (left === 1 ? ' position' : ' positions') + ' still to master: each one needs ' + MASTERED + ' rounds without a mistake.' : 'You have mastered every position!'),
        '<div class="coach-actions"><button type="button" class="btn primary" data-act="' + (d.set === 'latest' ? 'drill-latest' : 'drill') + '">Another round</button>' +
        '<button type="button" class="btn" data-act="drill-stop">Back to the openings</button></div>');
    }
    var remaining = d.queue.length;
    var head = '<div class="coach-notice drill-head">' + d.title + ' &middot; ' + (item.kind === 'game' ? '' : esc(S.opening.name) + ' &middot; ') +
      (remaining ? remaining + ' more after this' : 'last one') + '</div>';
    if (d.phase === 'right') {
      return head + coachBox('good', '&#10003; ' + esc(label(last)), esc(commentOf(last)),
        drillStats(item) + '<div class="coach-actions"><button type="button" class="btn primary" data-act="drill-next">' +
        (remaining ? 'Next position' : 'Finish the round') + '</button>' +
        (item.kind === 'game' ? '' : '<button type="button" class="btn" data-act="drill-line">Learn this variation</button>') + '</div>');
    }
    var exp = expected(), text = 'You have had this position in ' + item.met + (item.met === 1 ? ' game' : ' games') +
      ' and played a weaker move in ' + item.misses + '.';
    if (item.kind === 'game') text = 'This is a position from your own game. The move you played there was a mistake.';
    if (S.hintLevel >= 2) text = (item.kind === 'game' ? 'The best move is ' : 'The book move is ') + Book.moveLabel(exp.ply, exp.san) + '.';
    else if (S.hintLevel === 1) text = 'Hint: the piece on ' + Chess.sqName(exp.from) + ' is the one to move.';
    return head + '<div class="coach-last"><b>' + opp + ' played ' + esc(label(last)) + '.</b> ' + esc(commentOf(last)) + '</div>' +
      (S.feedback ? coachBox(S.feedback.soft ? 'review' : 'wrong', esc(S.feedback.label), esc(S.feedback.text)) : '') +
      coachBox('prompt', item.kind === 'game' ? 'Your move - what is best here?' : 'Your move - what does the book play?', esc(text));
  }

  function renderCoach() {
    var html = '', last = S.history[S.history.length - 1], opp = colorName(S.side === 'w' ? 'b' : 'w');

    if (!isLive()) {
      var h = S.history[S.view];
      html = coachBox('review',
        S.view ? 'Reviewing ' + esc(label(h)) : 'Reviewing the starting position',
        S.view ? esc(commentOf(h)) : 'Step through the moves with the arrow buttons or the arrow keys.',
        '<div class="coach-actions"><button type="button" class="btn primary" data-act="live">Back to the current position</button></div>');
    } else if (S.drill) {
      html = drillHtml();
    } else if (S.done) {
      var line = S.target;
      var score = S.assisted
        ? 'Completed in Learn mode. Now try it from memory.'
        : (S.mistakes === 0 && S.hints === 0 ? 'Played from memory without a single mistake - perfect!'
          : 'Played from memory with ' + S.mistakes + (S.mistakes === 1 ? ' mistake' : ' mistakes') +
            (S.hints ? ' and ' + S.hints + (S.hints === 1 ? ' hint' : ' hints') : '') + '.');
      var plans = line.plans && line.plans.length
        ? '<div class="coach-sub">What to do from here</div><ul class="plans">' +
          line.plans.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '';
      html = coachBox('done', 'Line complete: ' + esc(line.name), esc(score),
        plans + '<div class="coach-actions">' +
        (S.assisted ? '<button type="button" class="btn primary" data-act="memory">Try it from memory</button>' +
                      '<button type="button" class="btn" data-act="next-line">Next variation</button>'
                    : '<button type="button" class="btn primary" data-act="next-line">Next variation</button>') +
        '<button type="button" class="btn" data-act="restart">Repeat this line</button></div>');
    } else {
      if (S.intro) html += '<div class="coach-notice">' + esc(S.intro) + '</div>';
      if (S.notice) html += '<div class="coach-notice">' + esc(S.notice) + '</div>';
      if (myTurn()) {
        var exp = expected();
        if (S.history.length > 1) {
          html += '<div class="coach-last"><b>' + opp + ' played ' + esc(label(last)) + '.</b> ' + esc(commentOf(last)) + '</div>';
        }
        if (S.feedback && S.feedback.soft) {
          html += coachBox('review', esc(S.feedback.label), esc(S.feedback.text));
        } else if (S.feedback) {
          var tip = S.feedback.text ||
            (S.mode === 'learn' ? 'Follow the arrow and play the book move.' : 'That move is not part of this opening. Try again.');
          html += coachBox('wrong', esc(S.feedback.label) + ' is not the book move', esc(tip));
        }
        if (S.mode === 'learn') {
          html += coachBox('prompt', 'Your move: play ' + esc(Book.moveLabel(exp.ply, exp.san)), esc(exp.comment), alternativesHtml(exp));
        } else {
          var hint = '';
          if (S.hintLevel >= 2) hint = 'The book move is ' + Book.moveLabel(exp.ply, exp.san) + '.';
          else if (S.hintLevel === 1) hint = 'Hint: the piece on ' + Chess.sqName(exp.from) + ' is the one to move.';
          html += coachBox('prompt', 'Your move - what does the book play?',
            esc(hint || (S.lineId !== 'random' && S.node.children.length > 1
              ? 'The book has several moves here. Find the one that leads to ' + S.target.name + '.'
              : S.history.length === 1 ? 'Play the first move of the ' + S.opening.name + '.' : 'Find the right move for ' + colorName(S.side) + '.')));
        }
      } else if (S.history.length === 1) {
        html += coachBox('wait', opp + ' (the opening book) moves first', 'You are playing ' + colorName(S.side) + ' in the ' + esc(S.opening.name) + '.');
      } else {
        html += coachBox('good', '&#10003; ' + esc(label(last)), esc(commentOf(last)),
          '<p class="coach-wait">' + opp + ' is replying&hellip;</p>');
      }
    }
    $('coach').innerHTML = html;
  }

  function renderMoves() {
    var el = $('moveList'), html = '';
    if (S.history.length === 1) {
      html = '<p class="empty">The moves you and the book play will be listed here, each with an explanation.</p>';
    }
    for (var i = 1; i < S.history.length; i++) {
      var h = S.history[i];
      html += '<button type="button" class="mv' + (h.byUser ? ' mine' : '') + (i === S.view ? ' current' : '') + '" data-view="' + i + '">' +
        '<span class="mv-label"><span class="dot ' + (h.node.ply % 2 ? 'white' : 'black') + '"></span>' + esc(label(h)) + '</span>' +
        '<span class="mv-text">' + esc(commentOf(h)) + '</span></button>';
    }
    el.innerHTML = html;
    var cur = el.querySelector('.current');
    if (cur) {
      // Keep the current row visible inside the scrolling list without moving the page.
      // (.move-list is position: relative, so offsetTop is measured from the list itself.)
      var top = cur.offsetTop, bottom = top + cur.offsetHeight;
      if (top < el.scrollTop) el.scrollTop = top;
      else if (bottom > el.scrollTop + el.clientHeight) el.scrollTop = bottom - el.clientHeight;
    }
  }

  function renderAbout() {
    var o = S.opening, line = shownLine(), game = drillGame(), html;
    if (game) {
      html = '<h2 class="card-title">About this game</h2><p>You were ' + colorName(game.side) + ' against a ' + game.opponent + ' rated opponent on ' +
        esc(game.game.d) + ' and ' + { win: 'won', draw: 'drew', loss: 'lost' }[game.game.r] + '.</p>';
    } else if (line) {
      html = '<h2 class="card-title">About this variation</h2>' +
        '<h3 class="about-name">' + esc(line.name) + ' <span class="eco">' + esc(line.eco) + '</span></h3>' +
        '<p>' + esc(line.summary) + '</p>' +
        (mode() === 'learn' || S.done || S.drill ? '<p class="about-moves">' + esc(Book.lineText(line)) + '</p>' : '') +
        (line.plans && line.plans.length ? '<div class="coach-sub">Typical plans</div><ul class="plans">' +
          line.plans.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' : '');
    } else {
      html = '<h2 class="card-title">About this variation</h2>' +
        '<p>' + (S.drill ? 'Find the move first - then the variation is explained here.'
          : 'A surprise variation: its name and ideas appear here as soon as the moves on the board identify it.') + '</p>';
    }
    $('lineAbout').innerHTML = html;

    $('openingAbout').innerHTML = '<h2 class="card-title">About the opening</h2>' +
      '<h3 class="about-name">' + esc(o.name) + ' <span class="eco">' + esc(o.eco) + '</span></h3>' +
      '<p>' + esc(o.about) + '</p>' +
      '<div class="coach-sub">Key ideas</div><ul class="plans">' +
      o.ideas.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
      '<div class="coach-sub">All variations in this trainer</div><ul class="var-list">' +
      o.lines.map(function (l) {
        return '<li><b>' + esc(l.name) + '</b> <span class="line-key">' + esc(l.key) + '</span><br>' + esc(l.summary) + '</li>';
      }).join('') + '</ul>';
  }

  function render(animate) {
    syncBoard(animate !== false);
    renderLatestCard();
    renderDrillCard();
    renderOpenings();
    renderOptions();
    renderLines();
    renderBars();
    renderCoach();
    renderMoves();
    renderAbout();
  }

  /* ---------- events ---------- */

  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('button[data-tab],[data-act],[data-opening],[data-line],[data-side],[data-mode],[data-view],[data-drill]') : null;
    if (!t) return;
    if (t.hasAttribute('data-tab')) showTab(t.getAttribute('data-tab'));
    else if (t.hasAttribute('data-act')) {
      act(t.getAttribute('data-act'));
      showTab(t.getAttribute('data-act') === 'drill-stop' ? 'openings' : 'play');
    } else if (t.hasAttribute('data-opening')) {
      selectOpening(t.getAttribute('data-opening'));
      if (PHONE.matches) $('linesCard').scrollIntoView();   // next step: choose a variation
    } else if (t.hasAttribute('data-line')) { selectLine(t.getAttribute('data-line')); showTab('play'); }
    else if (t.hasAttribute('data-view')) { setView(+t.getAttribute('data-view')); showTab('play'); }
    else if (t.hasAttribute('data-drill')) {
      var ref = t.getAttribute('data-drill').split(':');
      startDrill(drillItems(ref[0])[+ref[1]]);
      showTab('play');
    }
    else if (t.hasAttribute('data-side')) {
      S.side = t.getAttribute('data-side');
      S.flipped = false;
      store.sides[S.opening.id] = S.side;
      save();
      restart();
    } else if (t.hasAttribute('data-mode')) {
      S.mode = t.getAttribute('data-mode');
      store.mode = S.mode;
      save();
      if (S.drill) stopDrill(); else render();
    }
  });

  $('soundBtn').addEventListener('click', function () {
    store.sound = !store.sound;
    save();
    renderOptions();
    if (store.sound) sound('move');
  });

  document.addEventListener('keydown', function (e) {
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (e.key === 'ArrowLeft') { setView(S.view - 1); e.preventDefault(); }
    else if (e.key === 'ArrowRight') { setView(S.view + 1); e.preventDefault(); }
  });

  /* ---------- start ---------- */

  Mistakes.latest();
  if (Book.errors.length) {
    $('errorBar').hidden = false;
    $('errorBar').textContent = 'Opening data problem: ' + Book.errors.join(' | ');
    if (window.console) console.error(Book.errors);
  }
  Mistakes.analyse();
  selectOpening(store.openingId);
  renderTabs();

  // Handy for debugging from the browser console.
  window.Trainer = {
    state: S, board: board, restart: restart,
    selectOpening: selectOpening, selectLine: selectLine, bookMove: bookMove, userMove: onUserMove, startDrill: startDrill, act: act
  };
})();
