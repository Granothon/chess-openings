/*
 * Finds the places where the user's own games (window.MY_GAMES) left the opening book.
 *
 * Every game is replayed against the openings of the colour the user had. A position counts when it
 * is in the book, it is the user's turn and the move played is not a book move. The first move of
 * each side is skipped: choosing another opening is not a mistake.
 *
 * window.MY_EVALS tells how much such a move costs, in hundredths of a pawn. Moves that are as good
 * as the book move are left out of the drill, so that sound alternatives are not marked as errors.
 */
(function (global) {
  'use strict';

  var FINE = 40;        // costs less than this: a sound alternative, not a mistake
  var SERIOUS = 65;     // costs at least this: a mistake rather than an inaccuracy
  var EQUAL = 20;       // costs less than this: as good as the book move, not worth mentioning
  var UNKNOWN = 60;     // assumed cost of a move that has not been evaluated (for sorting only)
  var cache = null, costs = null, latestCache = null;

  function score(games) {
    var s = 0;
    games.forEach(function (g) { s += g.r === 'win' ? 1 : g.r === 'draw' ? 0.5 : 0; });
    return Math.round(100 * s / games.length);
  }

  function loadCosts() {
    costs = {};
    (global.MY_EVALS || []).forEach(function (row) {
      var pos = new global.Chess.Position();
      row[0].split(' ').forEach(function (san) { pos = pos.play(pos.moveFromSan(san)); });
      costs[pos.key()] = row[1];
    });
  }
  /** Cost of a move in hundredths of a pawn, or null when it has not been evaluated. */
  function lossOf(key, san) {
    if (!costs) loadCosts();
    var row = costs[key];
    return row && row[san] !== undefined ? row[san] : null;
  }

  function analyse() {
    if (cache) return cache;
    var data = global.MY_GAMES, byKey = {};
    cache = { items: [], fine: 0, games: 0, info: data || null, changes: [] };
    if (!data || !data.games || !data.games.length) return cache;
    cache.games = data.games.length;

    data.games.forEach(function (game) {
      var openings = global.Book.openings.filter(function (o) { return o.side === game.s; });
      var pos = new global.Chess.Position(), sans = game.m.split(' '), away = 0;
      for (var i = 0; i < sans.length; i++) {
        var key = pos.key(), nodes = [];
        openings.forEach(function (o) { if (o.byKey[key]) nodes.push(o.byKey[key]); });
        // A game can return to the book by another move order, but not after a long detour.
        away = nodes.length ? 0 : away + 1;
        if (away > 6) break;

        var move = pos.moveFromSan(sans[i]);
        if (!move) break;
        var san = pos.san(move), next = pos.play(move);
        if (nodes.length) {
          nodes.forEach(function (n) {
            if (!n.seen) n.seen = [];
            if (n.seen.indexOf(game) < 0) n.seen.push(game);
          });
          var withMoves = nodes.filter(function (n) { return n.children.length; });
          if (i >= 2 && pos.turn === game.s && withMoves.length) {
            var item = byKey[key] = byKey[key] || { key: key, nodes: withMoves, met: 0, right: 0, played: {}, before: { right: 0, away: 0 }, now: { right: 0, away: 0 } };
            var nextKey = next.key();
            item.met++;
            var inBook = openings.some(function (o) { return o.byKey[nextKey]; });
            (game['new'] ? item.now : item.before)[inBook ? 'right' : 'away']++;
            if (inBook) item.right++;
            else (item.played[san] = item.played[san] || []).push(game);
          }
        }
        pos = next;
      }
    });

    Object.keys(byKey).forEach(function (key) {
      var item = byKey[key], seenSan = {};
      item.node = item.nodes[0];
      item.book = [];
      item.nodes.forEach(function (n) {
        n.children.forEach(function (c) { if (!seenSan[c.san]) { seenSan[c.san] = true; item.book.push(c); } });
      });
      item.costly = [];
      Object.keys(item.played).forEach(function (san) {
        var games = item.played[san], loss = lossOf(key, san);
        if (loss !== null && loss < FINE) { cache.fine++; return; }
        item.costly.push({ san: san, games: games, count: games.length, score: score(games), loss: loss });
      });
      noteChange(item);
      item.costly.sort(function (a, b) { return b.count - a.count || (b.loss || 0) - (a.loss || 0); });
      item.misses = item.costly.reduce(function (n, m) { return n + m.count; }, 0);
      item.cost = item.costly.reduce(function (n, m) { return n + m.count * (m.loss === null ? UNKNOWN : m.loss); }, 0);
      if (item.costly.length) cache.items.push(item);
    });
    // Most expensive habits first: how often it happened times how much it cost.
    cache.items.sort(function (a, b) { return b.cost - a.cost; });

    // How many games reached each variation: count them where the variation becomes unique.
    global.Book.openings.forEach(function (o) {
      o.lines.forEach(function (line) {
        var node = line.nodes[line.nodes.length - 1];
        for (var i = 0; i < line.nodes.length; i++) if (line.nodes[i].lines.length === 1) { node = line.nodes[i]; break; }
        var same = o.byKey[node.pos.key()];
        line.seen = same && same.seen ? same.seen.length : 0;
      });
    });
    return cache;
  }

  /**
   * Did the latest games go better than the older ones in this position?
   *   fixed: a costly habit before, the book move now
   *   again: away from the book before and now
   *   new:   a costly move in a position that caused no trouble before
   */
  function noteChange(item) {
    var isNew = function (g) { return g['new']; }, isOld = function (g) { return !g['new']; };
    var costlyBefore = item.costly.some(function (m) { return m.games.some(isOld); });
    var costlyNow = item.costly.some(function (m) { return m.games.some(isNew); });
    var kind = null;
    if (item.now.right && !item.now.away && costlyBefore && item.before.right < item.before.away) kind = 'fixed';
    else if (item.now.away && item.before.away) kind = 'again';
    else if (costlyNow) kind = 'new';
    var played = Object.keys(item.played).filter(function (san) {
      var loss = lossOf(item.key, san);
      return item.played[san].some(isNew) && (loss === null || loss >= EQUAL);
    });
    if (!kind || (kind !== 'fixed' && !played.length)) return;
    cache.changes.push({ kind: kind, item: item, played: played, sound: !costlyNow });
  }

  /** Positions from the latest games, picked and explained in js/data/latest-games.js. */
  function latest() {
    if (latestCache) return latestCache;
    var data = global.MY_LATEST, all = (global.MY_GAMES && global.MY_GAMES.games) || [];
    latestCache = { items: [], tip: (data && data.tip) || '', games: all.filter(function (g) { return g['new']; }), changes: analyse().changes };
    if (!data) return latestCache;

    function child(parent, san, comment) {
      var move = parent.pos.moveFromSan(san);
      if (!move) throw new Error('illegal move ' + san + ' at ply ' + (parent.ply + 1));
      return {
        san: parent.pos.san(move), from: move.from, to: move.to, capture: !!move.captured, comment: comment || '', alt: null,
        ply: parent.ply + 1, parent: parent, children: [], lines: [], pos: parent.pos.play(move)
      };
    }
    data.positions.forEach(function (p) {
      var game = all.filter(function (g) { return g.u.slice(-p.game.length) === p.game; })[0];
      if (!game) return;      // the game is no longer among the saved ones
      try {
        var node = { san: null, ply: 0, parent: null, children: [], lines: [], pos: new global.Chess.Position(), comment: '', alt: null };
        p.moves.split(' ').forEach(function (san) { node = child(node, san); });
        var best = child(node, p.best, p.why);
        var others = (p.also || []).map(function (san) {
          return child(node, san, 'That works too. The move to remember is ' + global.Book.moveLabel(best.ply, best.san) + ': ' + p.why);
        });
        latestCache.items.push({
          kind: 'game', key: 'game/' + p.game + '/' + node.ply, node: node, side: game.s, game: game, opponent: p.opponent, title: p.title,
          book: [best].concat(others), bad: p.bad, met: 1, misses: 1, right: 0,
          costly: [{ san: child(node, p.played).san, games: [game], count: 1, score: score([game]), loss: p.cost }]
        });
      } catch (e) { global.Book.errors.push('latest games / ' + p.game + ': ' + e.message); }
    });
    return latestCache;
  }

  global.Mistakes = {
    analyse: analyse,
    latest: latest,
    lossOf: lossOf,
    isFine: function (loss) { return loss !== null && loss < FINE; },
    grade: function (loss) { return loss === null ? '' : loss >= SERIOUS ? 'mistake' : 'inaccuracy'; }
  };
})(window);
