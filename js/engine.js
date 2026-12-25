/*
 * Minimal chess rules engine: legal move generation, SAN in/out, FEN.
 * No dependencies. Squares are indexed 0..63 with 0 = a8 and 63 = h1.
 * Pieces are FEN letters: uppercase = White, lowercase = Black.
 */
(function (global) {
  'use strict';

  var FILES = 'abcdefgh';
  var START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  var KNIGHT = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
  var KING = [[-1, -1], [-1, 0], [-1, 1], [0, -1], [0, 1], [1, -1], [1, 0], [1, 1]];
  var DIAG = [[-1, -1], [-1, 1], [1, -1], [1, 1]];
  var ORTH = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  function sqIndex(name) {
    return (8 - parseInt(name.charAt(1), 10)) * 8 + FILES.indexOf(name.charAt(0));
  }
  function sqName(i) {
    return FILES.charAt(i & 7) + (8 - (i >> 3));
  }
  function colorOf(piece) {
    return piece === piece.toUpperCase() ? 'w' : 'b';
  }

  function Position(fen) {
    this.load(fen || START_FEN);
  }

  Position.prototype.load = function (fen) {
    var parts = fen.trim().split(/\s+/);
    var rows = parts[0].split('/');
    this.board = [];
    for (var i = 0; i < 64; i++) this.board.push(null);
    for (var r = 0; r < 8; r++) {
      var c = 0;
      for (var j = 0; j < rows[r].length; j++) {
        var ch = rows[r].charAt(j);
        if (ch >= '1' && ch <= '8') c += parseInt(ch, 10);
        else this.board[r * 8 + c++] = ch;
      }
    }
    this.turn = parts[1] || 'w';
    this.castling = parts[2] && parts[2] !== '-' ? parts[2] : '';
    this.ep = parts[3] && parts[3] !== '-' ? sqIndex(parts[3]) : -1;
    this.halfmove = parseInt(parts[4], 10) || 0;
    this.fullmove = parseInt(parts[5], 10) || 1;
    this._legal = null;
  };

  Position.prototype.clone = function () {
    var p = Object.create(Position.prototype);
    p.board = this.board.slice();
    p.turn = this.turn;
    p.castling = this.castling;
    p.ep = this.ep;
    p.halfmove = this.halfmove;
    p.fullmove = this.fullmove;
    p._legal = null;
    return p;
  };

  /** Is square `sq` attacked by any piece of colour `by`? */
  Position.prototype.attacked = function (sq, by) {
    var b = this.board;
    var r = sq >> 3, c = sq & 7, i, rr, cc, p, d;
    var white = by === 'w';
    var pawn = white ? 'P' : 'p', knight = white ? 'N' : 'n', king = white ? 'K' : 'k';
    var bishop = white ? 'B' : 'b', rook = white ? 'R' : 'r', queen = white ? 'Q' : 'q';

    // A white pawn attacks "up" the board (towards row 0), so it sits one row below.
    var pr = white ? r + 1 : r - 1;
    if (pr >= 0 && pr < 8) {
      if (c > 0 && b[pr * 8 + c - 1] === pawn) return true;
      if (c < 7 && b[pr * 8 + c + 1] === pawn) return true;
    }
    for (i = 0; i < 8; i++) {
      rr = r + KNIGHT[i][0]; cc = c + KNIGHT[i][1];
      if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === knight) return true;
      rr = r + KING[i][0]; cc = c + KING[i][1];
      if (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 && b[rr * 8 + cc] === king) return true;
    }
    for (i = 0; i < 4; i++) {
      d = DIAG[i]; rr = r + d[0]; cc = c + d[1];
      while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
        p = b[rr * 8 + cc];
        if (p) { if (p === bishop || p === queen) return true; break; }
        rr += d[0]; cc += d[1];
      }
      d = ORTH[i]; rr = r + d[0]; cc = c + d[1];
      while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
        p = b[rr * 8 + cc];
        if (p) { if (p === rook || p === queen) return true; break; }
        rr += d[0]; cc += d[1];
      }
    }
    return false;
  };

  Position.prototype.kingSquare = function (color) {
    return this.board.indexOf(color === 'w' ? 'K' : 'k');
  };

  Position.prototype.inCheck = function () {
    var k = this.kingSquare(this.turn);
    return k >= 0 && this.attacked(k, this.turn === 'w' ? 'b' : 'w');
  };

  /**
   * Pseudo-legal moves (own king may be left in check; castling is fully checked).
   * Move: { from, to, piece, captured, promotion, flag }
   * flag: '' normal, 'b' double pawn push, 'e' en passant, 'k' / 'q' castling.
   */
  Position.prototype.pseudoMoves = function () {
    var self = this, b = this.board, us = this.turn, them = us === 'w' ? 'b' : 'w';
    var moves = [];

    function add(from, to, flag, promotion) {
      moves.push({
        from: from,
        to: to,
        piece: b[from],
        captured: flag === 'e' ? (us === 'w' ? 'p' : 'P') : b[to],
        promotion: promotion || null,
        flag: flag || ''
      });
    }
    function addPawn(from, to, promote) {
      if (promote) { add(from, to, '', 'Q'); add(from, to, '', 'R'); add(from, to, '', 'B'); add(from, to, '', 'N'); }
      else add(from, to, '');
    }
    function steps(from, r, c, table) {
      for (var i = 0; i < table.length; i++) {
        var rr = r + table[i][0], cc = c + table[i][1];
        if (rr < 0 || rr > 7 || cc < 0 || cc > 7) continue;
        var t = b[rr * 8 + cc];
        if (!t || colorOf(t) !== us) add(from, rr * 8 + cc, '');
      }
    }
    function slides(from, r, c, table) {
      for (var i = 0; i < table.length; i++) {
        var rr = r + table[i][0], cc = c + table[i][1];
        while (rr >= 0 && rr < 8 && cc >= 0 && cc < 8) {
          var t = b[rr * 8 + cc];
          if (!t) add(from, rr * 8 + cc, '');
          else { if (colorOf(t) !== us) add(from, rr * 8 + cc, ''); break; }
          rr += table[i][0]; cc += table[i][1];
        }
      }
    }

    for (var from = 0; from < 64; from++) {
      var p = b[from];
      if (!p || colorOf(p) !== us) continue;
      var r = from >> 3, c = from & 7;
      switch (p.toUpperCase()) {
        case 'P': {
          var dir = us === 'w' ? -1 : 1;
          var startRow = us === 'w' ? 6 : 1;
          var r1 = r + dir;
          if (r1 < 0 || r1 > 7) break;
          var promote = r1 === 0 || r1 === 7;
          if (!b[r1 * 8 + c]) {
            addPawn(from, r1 * 8 + c, promote);
            if (r === startRow && !b[(r + 2 * dir) * 8 + c]) add(from, (r + 2 * dir) * 8 + c, 'b');
          }
          for (var dc = -1; dc <= 1; dc += 2) {
            var cc = c + dc;
            if (cc < 0 || cc > 7) continue;
            var to = r1 * 8 + cc, t = b[to];
            if (t && colorOf(t) !== us) addPawn(from, to, promote);
            else if (!t && to === self.ep) add(from, to, 'e');
          }
          break;
        }
        case 'N': steps(from, r, c, KNIGHT); break;
        case 'B': slides(from, r, c, DIAG); break;
        case 'R': slides(from, r, c, ORTH); break;
        case 'Q': slides(from, r, c, DIAG); slides(from, r, c, ORTH); break;
        case 'K': {
          steps(from, r, c, KING);
          var home = us === 'w' ? 60 : 4;
          var rookCh = us === 'w' ? 'R' : 'r';
          var kSide = us === 'w' ? 'K' : 'k', qSide = us === 'w' ? 'Q' : 'q';
          if (from === home && !self.attacked(home, them)) {
            if (self.castling.indexOf(kSide) >= 0 && !b[home + 1] && !b[home + 2] && b[home + 3] === rookCh &&
                !self.attacked(home + 1, them) && !self.attacked(home + 2, them)) add(home, home + 2, 'k');
            if (self.castling.indexOf(qSide) >= 0 && !b[home - 1] && !b[home - 2] && !b[home - 3] && b[home - 4] === rookCh &&
                !self.attacked(home - 1, them) && !self.attacked(home - 2, them)) add(home, home - 2, 'q');
          }
          break;
        }
      }
    }
    return moves;
  };

  /** Apply a move in place. */
  Position.prototype.make = function (m) {
    var b = this.board, us = this.turn, p = b[m.from];
    var isCapture = !!b[m.to] || m.flag === 'e';
    b[m.from] = null;
    if (m.flag === 'e') b[m.to + (us === 'w' ? 8 : -8)] = null;
    b[m.to] = m.promotion ? (us === 'w' ? m.promotion : m.promotion.toLowerCase()) : p;
    if (m.flag === 'k') { b[m.to - 1] = b[m.to + 1]; b[m.to + 1] = null; }
    if (m.flag === 'q') { b[m.to + 1] = b[m.to - 2]; b[m.to - 2] = null; }

    var cr = this.castling;
    if (p === 'K') cr = cr.replace(/[KQ]/g, '');
    if (p === 'k') cr = cr.replace(/[kq]/g, '');
    if (m.from === 63 || m.to === 63) cr = cr.replace('K', '');
    if (m.from === 56 || m.to === 56) cr = cr.replace('Q', '');
    if (m.from === 7 || m.to === 7) cr = cr.replace('k', '');
    if (m.from === 0 || m.to === 0) cr = cr.replace('q', '');
    this.castling = cr;

    this.ep = m.flag === 'b' ? (m.from + m.to) / 2 : -1;
    this.halfmove = (p.toUpperCase() === 'P' || isCapture) ? 0 : this.halfmove + 1;
    if (us === 'b') this.fullmove++;
    this.turn = us === 'w' ? 'b' : 'w';
    this._legal = null;
    return this;
  };

  /** New position after `m`; the receiver is left untouched. */
  Position.prototype.play = function (m) {
    return this.clone().make(m);
  };

  Position.prototype.legalMoves = function () {
    if (this._legal) return this._legal;
    var us = this.turn, them = us === 'w' ? 'b' : 'w';
    var pseudo = this.pseudoMoves(), out = [];
    for (var i = 0; i < pseudo.length; i++) {
      var next = this.play(pseudo[i]);
      var k = next.kingSquare(us);
      if (k < 0 || !next.attacked(k, them)) out.push(pseudo[i]);
    }
    this._legal = out;
    return out;
  };

  /** Standard Algebraic Notation for a legal move in this position. */
  Position.prototype.san = function (m) {
    var s;
    if (m.flag === 'k') s = 'O-O';
    else if (m.flag === 'q') s = 'O-O-O';
    else {
      var type = m.piece.toUpperCase();
      var dest = sqName(m.to);
      var capture = !!m.captured;
      if (type === 'P') {
        s = (capture ? FILES.charAt(m.from & 7) + 'x' : '') + dest + (m.promotion ? '=' + m.promotion : '');
      } else {
        var legal = this.legalMoves(), sameFile = false, sameRank = false, clash = false;
        for (var i = 0; i < legal.length; i++) {
          var o = legal[i];
          if (o.piece === m.piece && o.to === m.to && o.from !== m.from) {
            clash = true;
            if ((o.from & 7) === (m.from & 7)) sameFile = true;
            if ((o.from >> 3) === (m.from >> 3)) sameRank = true;
          }
        }
        var dis = '';
        if (clash) {
          var name = sqName(m.from);
          if (!sameFile) dis = name.charAt(0);
          else if (!sameRank) dis = name.charAt(1);
          else dis = name;
        }
        s = type + dis + (capture ? 'x' : '') + dest;
      }
    }
    var next = this.play(m);
    if (next.inCheck()) s += next.legalMoves().length ? '+' : '#';
    return s;
  };

  /** Find the legal move described by a SAN string (tolerant of +, #, !, ? and extra disambiguation). */
  Position.prototype.moveFromSan = function (san) {
    var clean = String(san).replace(/[+#!?]/g, '').replace(/0/g, 'O');
    var legal = this.legalMoves(), i;
    if (clean === 'O-O' || clean === 'O-O-O') {
      var flag = clean === 'O-O' ? 'k' : 'q';
      for (i = 0; i < legal.length; i++) if (legal[i].flag === flag) return legal[i];
      return null;
    }
    var m = /^([KQRBN])?([a-h])?([1-8])?x?([a-h][1-8])(?:=?([QRBN]))?$/.exec(clean);
    if (!m) return null;
    var type = m[1] || 'P', to = sqIndex(m[4]), found = [];
    for (i = 0; i < legal.length; i++) {
      var mv = legal[i], from = sqName(mv.from);
      if (mv.piece.toUpperCase() !== type || mv.to !== to) continue;
      if (m[2] && from.charAt(0) !== m[2]) continue;
      if (m[3] && from.charAt(1) !== m[3]) continue;
      if ((mv.promotion || '') !== (m[5] || '')) continue;
      found.push(mv);
    }
    return found.length === 1 ? found[0] : null;
  };

  Position.prototype.fen = function () {
    var rows = [];
    for (var r = 0; r < 8; r++) {
      var row = '', empty = 0;
      for (var c = 0; c < 8; c++) {
        var p = this.board[r * 8 + c];
        if (!p) empty++;
        else { if (empty) { row += empty; empty = 0; } row += p; }
      }
      if (empty) row += empty;
      rows.push(row);
    }
    return rows.join('/') + ' ' + this.turn + ' ' + (this.castling || '-') + ' ' +
      (this.ep >= 0 ? sqName(this.ep) : '-') + ' ' + this.halfmove + ' ' + this.fullmove;
  };

  /**
   * Identity of the position for transposition detection: placement, side to move,
   * castling rights, and the en-passant square only when a capture is really possible.
   */
  Position.prototype.key = function () {
    var ep = '-';
    if (this.ep >= 0) {
      var legal = this.legalMoves();
      for (var i = 0; i < legal.length; i++) if (legal[i].flag === 'e') { ep = sqName(this.ep); break; }
    }
    return this.fen().split(' ')[0] + ' ' + this.turn + ' ' + (this.castling || '-') + ' ' + ep;
  };

  /** Count leaf nodes to a given depth - used by the self-test page. */
  Position.prototype.perft = function (depth) {
    if (depth === 0) return 1;
    var legal = this.legalMoves(), n = 0;
    if (depth === 1) return legal.length;
    for (var i = 0; i < legal.length; i++) n += this.play(legal[i]).perft(depth - 1);
    return n;
  };

  global.Chess = {
    Position: Position,
    START_FEN: START_FEN,
    sqIndex: sqIndex,
    sqName: sqName,
    colorOf: colorOf
  };
})(window);
