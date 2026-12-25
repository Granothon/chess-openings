/*
 * Interactive chess board: drag & drop, click-to-move, legal-move dots, last-move and
 * check highlights, animated piece movement, hint arrows and right-click arrows/marks.
 * The board knows nothing about chess rules - the app supplies positions and legal targets.
 */
(function (global) {
  'use strict';

  var FILES = 'abcdefgh';
  var ANIM_MS = 160;

  function Board(root, opts) {
    this.root = root;
    this.opts = opts || {};
    this.orientation = 'w';
    this.position = emptyBoard();
    this.pieces = [];                 // { el, sq, letter }
    this.movableColor = null;
    this.dests = {};                  // from square -> [to squares]
    this.selected = -1;
    this.lastMove = null;
    this.checkSq = -1;
    this.hintSq = -1;
    this.flashes = {};                // sq -> css class
    this.arrows = [];                 // set by the app
    this.userArrows = [];             // drawn with the right mouse button
    this.userMarks = [];
    this.drag = null;
    this.over = -1;                   // square under a dragged piece
    this.rightFrom = -1;

    root.classList.add('cb');
    root.innerHTML =
      '<div class="cb-squares"></div>' +
      '<div class="cb-pieces"></div>' +
      '<svg class="cb-arrows" viewBox="0 0 800 800" aria-hidden="true"></svg>';
    this.squaresEl = root.querySelector('.cb-squares');
    this.piecesEl = root.querySelector('.cb-pieces');
    this.arrowsEl = root.querySelector('.cb-arrows');
    this.sqEls = [];
    this._buildSquares();
    this._bind();
  }

  function emptyBoard() {
    var a = [];
    for (var i = 0; i < 64; i++) a.push(null);
    return a;
  }
  function colorOf(letter) {
    return letter === letter.toUpperCase() ? 'w' : 'b';
  }

  /* ---------- geometry ---------- */

  Board.prototype._xy = function (sq) {
    var file = sq & 7, row = sq >> 3;
    return this.orientation === 'w' ? { x: file, y: row } : { x: 7 - file, y: 7 - row };
  };

  Board.prototype._squareAt = function (clientX, clientY) {
    var rect = this.root.getBoundingClientRect();
    var x = Math.floor((clientX - rect.left) / (rect.width / 8));
    var y = Math.floor((clientY - rect.top) / (rect.height / 8));
    if (x < 0 || x > 7 || y < 0 || y > 7) return -1;
    return this.orientation === 'w' ? y * 8 + x : (7 - y) * 8 + (7 - x);
  };

  /* ---------- squares ---------- */

  Board.prototype._buildSquares = function () {
    var html = '';
    for (var sq = 0; sq < 64; sq++) {
      var p = this._xy(sq);
      var light = ((sq >> 3) + (sq & 7)) % 2 === 0;
      var coords = '';
      if (p.x === 0) coords += '<span class="cb-rank">' + (8 - (sq >> 3)) + '</span>';
      if (p.y === 7) coords += '<span class="cb-file">' + FILES.charAt(sq & 7) + '</span>';
      html += '<div class="cb-sq ' + (light ? 'light' : 'dark') + '" data-sq="' + sq + '" style="left:' +
        (p.x * 12.5) + '%;top:' + (p.y * 12.5) + '%">' + coords + '</div>';
    }
    this.squaresEl.innerHTML = html;
    this.sqEls = [];
    var els = this.squaresEl.children;
    for (var i = 0; i < els.length; i++) this.sqEls[+els[i].getAttribute('data-sq')] = els[i];
    this._paint();
  };

  Board.prototype._paint = function () {
    var targets = this.selected >= 0 ? (this.dests[this.selected] || []) : [];
    for (var sq = 0; sq < 64; sq++) {
      var el = this.sqEls[sq];
      var cls = 'cb-sq ' + (((sq >> 3) + (sq & 7)) % 2 === 0 ? 'light' : 'dark');
      if (this.lastMove && (this.lastMove[0] === sq || this.lastMove[1] === sq)) cls += ' last';
      if (this.selected === sq) cls += ' selected';
      if (this.hintSq === sq) cls += ' hint';
      if (this.checkSq === sq) cls += ' check';
      if (this.userMarks.indexOf(sq) >= 0) cls += ' mark';
      if (targets.indexOf(sq) >= 0) cls += this.position[sq] ? ' dest capture' : ' dest';
      if (this.over === sq) cls += ' over';
      if (this.flashes[sq]) cls += ' ' + this.flashes[sq];
      if (el.className !== cls) el.className = cls;
    }
  };

  /* ---------- pieces ---------- */

  Board.prototype._place = function (pc, animate) {
    var p = this._xy(pc.sq);
    var el = pc.el;
    if (!animate) el.classList.add('cb-noanim');
    else {
      el.classList.add('cb-moving');
      setTimeout(function () { el.classList.remove('cb-moving'); }, ANIM_MS + 40);
    }
    el.classList.remove('cb-dragging');
    el.style.transform = 'translate(' + (p.x * 100) + '%,' + (p.y * 100) + '%)';
    if (!animate) { void el.offsetWidth; el.classList.remove('cb-noanim'); }
  };

  Board.prototype._pieceAt = function (sq) {
    for (var i = 0; i < this.pieces.length; i++) if (this.pieces[i].sq === sq) return this.pieces[i];
    return null;
  };

  Board.prototype._removePiece = function (pc, animate) {
    var i = this.pieces.indexOf(pc);
    if (i >= 0) this.pieces.splice(i, 1);
    var el = pc.el;
    if (animate) {
      el.classList.add('cb-gone');
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, ANIM_MS);
    } else if (el.parentNode) el.parentNode.removeChild(el);
  };

  /** Show a position (array of 64 FEN letters / null). Existing piece elements are reused and slide. */
  Board.prototype.setPosition = function (board, animate) {
    var self = this, old = this.pieces.slice(), kept = [], need = [], sq, i;

    for (sq = 0; sq < 64; sq++) {
      if (!board[sq]) continue;
      var same = null;
      for (i = 0; i < old.length; i++) if (old[i].sq === sq && old[i].letter === board[sq]) { same = old[i]; break; }
      if (same) { kept.push(same); old.splice(old.indexOf(same), 1); }
      else need.push(sq);
    }
    need.forEach(function (target) {
      var best = null, bestDist = 1e9;
      for (var k = 0; k < old.length; k++) {
        if (old[k].letter !== board[target]) continue;
        var d = Math.abs((old[k].sq >> 3) - (target >> 3)) + Math.abs((old[k].sq & 7) - (target & 7));
        if (d < bestDist) { bestDist = d; best = old[k]; }
      }
      if (best) {
        old.splice(old.indexOf(best), 1);
        best.sq = target;
        self._place(best, animate);
        kept.push(best);
      } else {
        var el = document.createElement('div');
        el.className = 'cb-piece pc-' + global.Pieces.codeOf(board[target]);
        self.piecesEl.appendChild(el);
        var pc = { el: el, sq: target, letter: board[target] };
        self._place(pc, false);
        kept.push(pc);
      }
    });
    this.pieces = kept.concat(old);
    old.forEach(function (pc) { self._removePiece(pc, animate); });
    this.position = board.slice();
    this.selected = -1;
    this._paint();
  };

  Board.prototype.setOrientation = function (color) {
    if (color === this.orientation) return;
    this.orientation = color;
    this._buildSquares();
    for (var i = 0; i < this.pieces.length; i++) this._place(this.pieces[i], false);
    this._drawArrows();
  };

  /** color: 'w' | 'b' | null.  dests: { fromSquare: [toSquare, ...] } */
  Board.prototype.setMovable = function (color, dests) {
    this.movableColor = color;
    this.dests = dests || {};
    if (this.selected >= 0 && !this.dests[this.selected]) this.selected = -1;
    this.root.classList.toggle('cb-interactive', !!color);
    this._paint();
  };

  Board.prototype.setHighlights = function (h) {
    this.lastMove = h.lastMove || null;
    this.checkSq = typeof h.check === 'number' ? h.check : -1;
    this.hintSq = typeof h.hint === 'number' ? h.hint : -1;
    this._paint();
  };

  Board.prototype.setArrows = function (arrows) {
    this.arrows = arrows || [];
    this._drawArrows();
  };

  Board.prototype.flash = function (sq, cls) {
    var self = this;
    this.flashes[sq] = cls;
    this._paint();
    setTimeout(function () { delete self.flashes[sq]; self._paint(); }, 650);
  };

  Board.prototype.clearUserShapes = function () {
    if (!this.userArrows.length && !this.userMarks.length) return;
    this.userArrows = [];
    this.userMarks = [];
    this._paint();
    this._drawArrows();
  };

  /* ---------- arrows ---------- */

  Board.prototype._arrowPath = function (from, to, color) {
    var a = this._xy(from), b = this._xy(to);
    var x1 = a.x * 100 + 50, y1 = a.y * 100 + 50, x2 = b.x * 100 + 50, y2 = b.y * 100 + 50;
    var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    if (!len) return '';
    var ux = dx / len, uy = dy / len, px = -uy, py = ux;
    var w = 11, hw = 27, head = 44, start = 30;
    var sx = x1 + ux * start, sy = y1 + uy * start;
    var ex = x2 - ux * head, ey = y2 - uy * head;
    var tx = x2 + ux * 6, ty = y2 + uy * 6;
    var pts = [
      [sx + px * w, sy + py * w], [ex + px * w, ey + py * w], [ex + px * hw, ey + py * hw],
      [tx, ty],
      [ex - px * hw, ey - py * hw], [ex - px * w, ey - py * w], [sx - px * w, sy - py * w]
    ].map(function (p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }).join(' ');
    return '<polygon points="' + pts + '" fill="' + color + '"/>';
  };

  Board.prototype._drawArrows = function () {
    var html = '', i;
    for (i = 0; i < this.arrows.length; i++)
      html += this._arrowPath(this.arrows[i].from, this.arrows[i].to, this.arrows[i].color || 'rgba(255,170,0,0.85)');
    for (i = 0; i < this.userArrows.length; i++)
      html += this._arrowPath(this.userArrows[i][0], this.userArrows[i][1], 'rgba(72,144,226,0.8)');
    this.arrowsEl.innerHTML = html;
  };

  /* ---------- interaction ---------- */

  Board.prototype._canPick = function (sq) {
    var letter = this.position[sq];
    return !!letter && this.movableColor === colorOf(letter);
  };

  Board.prototype._isDest = function (from, to) {
    return from >= 0 && (this.dests[from] || []).indexOf(to) >= 0;
  };

  /** Move the piece on the board straight away, then let the app decide whether it stands. */
  Board.prototype._commit = function (from, to, animate) {
    var pc = this._pieceAt(from), victim = this._pieceAt(to);
    if (victim) this._removePiece(victim, false);
    this.position = this.position.slice();
    this.position[to] = this.position[from];
    this.position[from] = null;
    if (pc) { pc.sq = to; this._place(pc, animate); }
    this.selected = -1;
    this._paint();
    if (this.opts.onMove) this.opts.onMove(from, to);
  };

  Board.prototype._bind = function () {
    var self = this, root = this.root;

    root.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    root.addEventListener('pointerdown', function (e) {
      if (!e.isPrimary) return;       // a second finger on the board
      var sq = self._squareAt(e.clientX, e.clientY);
      if (sq < 0) return;
      if (e.button === 2) { self.rightFrom = sq; return; }
      if (e.button !== 0) return;
      self.clearUserShapes();

      if (self.selected >= 0 && sq !== self.selected && self._isDest(self.selected, sq)) {
        self._commit(self.selected, sq, true);
        return;
      }
      if (!self._canPick(sq)) {
        if (self.selected >= 0) { self.selected = -1; self._paint(); }
        return;
      }
      var pc = self._pieceAt(sq);
      self.drag = { sq: sq, pc: pc, x: e.clientX, y: e.clientY, moved: false, wasSelected: self.selected === sq, touch: e.pointerType === 'touch' };
      self.selected = sq;
      self._paint();
      try { root.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      e.preventDefault();
    });

    root.addEventListener('pointermove', function (e) {
      var d = self.drag;
      if (!d || !d.pc || !e.isPrimary) return;
      if (!d.moved && Math.abs(e.clientX - d.x) + Math.abs(e.clientY - d.y) < 5) return;
      d.moved = true;
      var rect = root.getBoundingClientRect(), size = rect.width / 8;
      var x = Math.max(-size / 2, Math.min(rect.width - size / 2, e.clientX - rect.left - size / 2));
      var y = Math.max(-size / 2, Math.min(rect.height - size / 2, e.clientY - rect.top - size / 2));
      d.pc.el.classList.add('cb-dragging');
      // Under a finger the piece is larger and a little higher, so that it can be seen.
      d.pc.el.style.transform = 'translate(' + x + 'px,' + (d.touch ? y - size * 0.5 : y) + 'px)' + (d.touch ? ' scale(1.7)' : '');
      var over = self._squareAt(e.clientX, e.clientY);
      if (over !== self.over) { self.over = over; self._paint(); }
    });

    function endDrag(e, cancelled) {
      var d = self.drag;
      if (!d) return;
      self.drag = null;
      self.over = -1;
      try { root.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      if (!d.moved) {
        // A plain click: second click on the same piece deselects it.
        if (d.wasSelected) { self.selected = -1; self._paint(); }
        return;
      }
      var to = cancelled ? -1 : self._squareAt(e.clientX, e.clientY);
      if (to >= 0 && to !== d.sq && self._isDest(d.sq, to)) {
        self._commit(d.sq, to, false);
      } else {
        if (d.pc) self._place(d.pc, true);
        if (to !== d.sq) self.selected = -1;
        self._paint();
      }
    }

    root.addEventListener('pointerup', function (e) {
      if (e.button === 2) {
        var from = self.rightFrom, to = self._squareAt(e.clientX, e.clientY);
        self.rightFrom = -1;
        if (from < 0 || to < 0) return;
        if (from === to) {
          var i = self.userMarks.indexOf(to);
          if (i >= 0) self.userMarks.splice(i, 1); else self.userMarks.push(to);
          self._paint();
        } else {
          var found = -1;
          for (var k = 0; k < self.userArrows.length; k++)
            if (self.userArrows[k][0] === from && self.userArrows[k][1] === to) found = k;
          if (found >= 0) self.userArrows.splice(found, 1); else self.userArrows.push([from, to]);
          self._drawArrows();
        }
        return;
      }
      if (e.isPrimary) endDrag(e, false);
    });
    root.addEventListener('pointercancel', function (e) { if (e.isPrimary) endDrag(e, true); });
  };

  global.Board = Board;
})(window);
