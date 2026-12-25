/*
 * Turns the opening definitions (window.OPENINGS) into move trees.
 *
 * Every variation is a list of moves; variations that share their first moves are merged,
 * so each opening becomes one tree. A node is the position after a move:
 *   { san, from, to, comment, alt, ply, parent, children[], lines[], pos }
 */
(function (global) {
  'use strict';

  var Position = global.Chess.Position;
  var errors = [];

  function build(def) {
    var root = { san: null, ply: 0, parent: null, children: [], lines: [], pos: new Position(), comment: '', alt: null };
    var byKey = {};
    byKey[root.pos.key()] = root;

    def.lines.forEach(function (line) {
      var node = root;
      line.nodes = [];
      line.opening = def;
      for (var i = 0; i < line.moves.length; i++) {
        var san = line.moves[i][0], comment = line.moves[i][1] || '', extra = line.moves[i][2] || {};
        var move = node.pos.moveFromSan(san);
        if (!move) {
          errors.push(def.id + ' / ' + line.id + ': illegal or ambiguous move "' + san + '" at ply ' + (i + 1));
          break;
        }
        var canon = node.pos.san(move), child = null;
        for (var k = 0; k < node.children.length; k++) if (node.children[k].san === canon) child = node.children[k];
        if (!child) {
          child = {
            san: canon, from: move.from, to: move.to, capture: !!move.captured,
            comment: comment, alt: extra.alt || null,
            ply: node.ply + 1, parent: node, children: [], lines: [], pos: node.pos.play(move)
          };
          node.children.push(child);
          var key = child.pos.key();
          if (!byKey[key]) byKey[key] = child;
        } else {
          if (!child.comment && comment) child.comment = comment;
          if (!child.alt && extra.alt) child.alt = extra.alt;
        }
        child.lines.push(line);
        line.nodes.push(child);
        node = child;
      }
    });

    def.root = root;
    def.byKey = byKey;
    return def;
  }

  /** "3. Bc4" for White's moves, "3... Bc5" for Black's. */
  function moveLabel(ply, san) {
    var n = Math.ceil(ply / 2);
    return n + (ply % 2 === 1 ? '. ' : '... ') + san;
  }

  /** Whole line as "1. e4 e5 2. Nf3 ..." */
  function lineText(line) {
    var out = [];
    line.nodes.forEach(function (node) {
      out.push((node.ply % 2 === 1 ? Math.ceil(node.ply / 2) + '. ' : '') + node.san);
    });
    return out.join(' ');
  }

  var openings = (global.OPENINGS || []).map(build);

  global.Book = {
    openings: openings,
    errors: errors,
    moveLabel: moveLabel,
    lineText: lineText,
    byId: function (id) {
      for (var i = 0; i < openings.length; i++) if (openings[i].id === id) return openings[i];
      return null;
    }
  };
})(window);
