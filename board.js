"use strict";

/* Interactive chessboard (original code).
   - drag and drop, or click a piece and click a square
   - dots on legal squares, rings on captures
   - last-move highlight and sliding piece animation
   - full move rules: castling, en passant and promotion
   Needs pieces.js (makePiece) to be loaded first. */
(function () {
  const FILES = "abcdefgh";
  const isWhite = p => p === p.toUpperCase();
  const inb = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const nameOf = (r, c) => FILES[c] + (8 - r);
  const rcOf = n => ({ r: 8 - +n[1], c: FILES.indexOf(n[0]) });

  /* FEN: "pieces turn castling enPassant". Missing castling or en passant fields mean none. */
  function parseFen(fen) {
    const f = fen.split(" ");
    const grid = f[0].split("/").map(row => {
      const out = [];
      for (const ch of row) {
        if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) out.push(null);
        else out.push(ch);
      }
      return out;
    });
    return {
      grid: grid,
      turn: f[1] || "w",
      castling: f[2] && f[2] !== "-" ? f[2] : "",
      ep: f[3] && f[3] !== "-" ? f[3] : null
    };
  }

  /* ----- Move rules ----- */
  const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const LINE = [[1, 0], [-1, 0], [0, 1], [0, -1]];

  // squares a piece attacks, whether or not they are occupied
  function attacks(grid, r, c) {
    const p = grid[r][c], t = p.toLowerCase(), out = [];
    if (t === "p") {
      const d = isWhite(p) ? -1 : 1;
      [-1, 1].forEach(dc => { if (inb(r + d, c + dc)) out.push([r + d, c + dc]); });
    } else if (t === "n" || t === "k") {
      (t === "n" ? KNIGHT : DIAG.concat(LINE)).forEach(([dr, dc]) => { if (inb(r + dr, c + dc)) out.push([r + dr, c + dc]); });
    } else {
      const dirs = t === "b" ? DIAG : t === "r" ? LINE : DIAG.concat(LINE);
      dirs.forEach(([dr, dc]) => {
        let rr = r + dr, cc = c + dc;
        while (inb(rr, cc)) { out.push([rr, cc]); if (grid[rr][cc]) break; rr += dr; cc += dc; }
      });
    }
    return out;
  }

  function squareAttacked(grid, r, c, byWhite) {
    for (let rr = 0; rr < 8; rr++) {
      for (let cc = 0; cc < 8; cc++) {
        const p = grid[rr][cc];
        if (p && isWhite(p) === byWhite && attacks(grid, rr, cc).some(([a, b]) => a === r && b === c)) return true;
      }
    }
    return false;
  }

  function inCheck(grid, white) {
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) if (grid[r][c] === (white ? "K" : "k")) return squareAttacked(grid, r, c, !white);
    }
    return false;
  }

  // st = { castling: "KQkq", ep: "d6" or null }
  function pseudoMoves(grid, r, c, st) {
    const p = grid[r][c], w = isWhite(p), t = p.toLowerCase(), out = [];
    if (t === "p") {
      const d = w ? -1 : 1, start = w ? 6 : 1;
      if (inb(r + d, c) && !grid[r + d][c]) {
        out.push([r + d, c]);
        if (r === start && !grid[r + 2 * d][c]) out.push([r + 2 * d, c]);
      }
      [-1, 1].forEach(dc => {
        const rr = r + d, cc = c + dc;
        if (!inb(rr, cc)) return;
        if (grid[rr][cc] && isWhite(grid[rr][cc]) !== w) out.push([rr, cc]);
        else if (!grid[rr][cc] && st.ep === nameOf(rr, cc)) out.push([rr, cc]);   // en passant
      });
      return out;
    }
    attacks(grid, r, c).forEach(([rr, cc]) => { if (!grid[rr][cc] || isWhite(grid[rr][cc]) !== w) out.push([rr, cc]); });
    if (t === "k") {                                                               // castling
      const home = w ? 7 : 0, rook = w ? "R" : "r", rights = st.castling || "";
      if (r === home && c === 4 && !squareAttacked(grid, home, 4, !w)) {
        if (rights.includes(w ? "K" : "k") && grid[home][7] === rook && !grid[home][5] && !grid[home][6] &&
            !squareAttacked(grid, home, 5, !w)) out.push([home, 6]);
        if (rights.includes(w ? "Q" : "q") && grid[home][0] === rook && !grid[home][1] && !grid[home][2] && !grid[home][3] &&
            !squareAttacked(grid, home, 3, !w)) out.push([home, 2]);
      }
    }
    return out;
  }

  // the grid after a move, including the rook hop in castling and the pawn removed by en passant
  function simulate(grid, a, b) {
    const g = grid.map(row => row.slice()), p = g[a.r][a.c], t = p.toLowerCase();
    if (t === "p" && a.c !== b.c && !g[b.r][b.c]) g[a.r][b.c] = null;
    if (t === "k" && Math.abs(b.c - a.c) === 2) {
      const from = b.c > a.c ? 7 : 0, to = b.c > a.c ? 5 : 3;
      g[a.r][to] = g[a.r][from]; g[a.r][from] = null;
    }
    g[b.r][b.c] = p; g[a.r][a.c] = null;
    return g;
  }

  // legal destination squares (names) for the piece on r,c
  function legalMoves(grid, r, c, st) {
    st = st || { castling: "", ep: null };
    const w = isWhite(grid[r][c]);
    return pseudoMoves(grid, r, c, st).filter(([rr, cc]) => !inCheck(simulate(grid, { r: r, c: c }, { r: rr, c: cc }), w))
      .map(([rr, cc]) => nameOf(rr, cc));
  }

  const isPromotion = (piece, toRow) => piece.toLowerCase() === "p" && (isWhite(piece) ? toRow === 0 : toRow === 7);

  /* ----- The board ----- */
  function ChessBoard(el, opts) {
    this.el = el;
    this.opts = opts || {};
    this.interactive = !!this.opts.interactive;
    this.grid = null; this.turn = "w"; this.castling = ""; this.ep = null;
    this.pieces = {};
    this.selected = null; this.legal = [];
    this.last = null; this.marks = {};
    this.drag = null; this.promo = null;
    this.sqEls = {};
    this.flipped = !!this.opts.flipped;     // true: Black at the bottom
    const F = this.flipped;
    this.disp = (r, c) => F ? { r: 7 - r, c: 7 - c } : { r: r, c: c };

    el.textContent = "";
    for (let dr = 0; dr < 8; dr++) {
      for (let dc = 0; dc < 8; dc++) {
        const r = F ? 7 - dr : dr, c = F ? 7 - dc : dc;
        const s = document.createElement("div");
        s.className = "sq " + ((r + c) % 2 === 0 ? "light" : "dark");
        if (dc === 0) { const t = document.createElement("span"); t.className = "co rank"; t.textContent = String(8 - r); s.append(t); }
        if (dr === 7) { const t = document.createElement("span"); t.className = "co file"; t.textContent = "abcdefgh"[c]; s.append(t); }
        el.append(s);
        this.sqEls[nameOf(r, c)] = s;
      }
    }
    this.layer = document.createElement("div");
    this.layer.className = "pieces";
    el.append(this.layer);
    this.lit = [];
    this.arrowLayer = null;
    if (document.createElementNS) {
      this.arrowLayer = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      this.arrowLayer.setAttribute("viewBox", "0 0 8 8");
      this.arrowLayer.setAttribute("class", "arrows");
      this.arrowLayer.setAttribute("aria-hidden", "true");
      el.append(this.arrowLayer);
    }
    if (this.interactive) el.classList.add("interactive");

    el.addEventListener("pointerdown", e => this.onDown(e));
    el.addEventListener("pointermove", e => this.onMove(e));
    el.addEventListener("pointerup", e => this.onUp(e));
    el.addEventListener("pointercancel", e => this.onUp(e, true));
  }

  const P = ChessBoard.prototype;

  P.state = function () { return { castling: this.castling, ep: this.ep }; };

  P.setInteractive = function (on) {
    this.interactive = !!on;
    this.el.classList.toggle("interactive", this.interactive);
    if (!on) this.clearSelection();
  };

  P.setPosition = function (fen) {
    const pos = parseFen(fen);
    this.closePromotion();
    this.grid = pos.grid; this.turn = pos.turn; this.castling = pos.castling; this.ep = pos.ep;
    this.layer.textContent = "";
    this.pieces = {};
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const ch = this.grid[r][c];
        if (!ch) continue;
        const el = makePiece(ch);
        this.place(el, r, c);
        this.layer.append(el);
        this.pieces[nameOf(r, c)] = el;
      }
    }
    this.selected = null; this.legal = []; this.last = null; this.marks = {}; this.drag = null;
    this.clearNotes();
    this.refresh();
  };

  P.place = function (el, r, c) {
    const d = this.disp(r, c);
    el.style.transform = "translate(" + d.c * 100 + "%, " + d.r * 100 + "%)";
  };

  P.refresh = function () {
    for (const n in this.sqEls) {
      const cl = this.sqEls[n].classList, p = rcOf(n);
      const legal = this.legal.includes(n), occupied = !!(this.grid && this.grid[p.r][p.c]);
      const epCapture = legal && !occupied && this.selected && this.ep === n &&
        this.grid[rcOf(this.selected).r][rcOf(this.selected).c].toLowerCase() === "p";
      cl.toggle("sel", this.selected === n);
      cl.toggle("last", !!this.last && (this.last.from === n || this.last.to === n));
      cl.toggle("hint", this.marks.hint === n);
      cl.toggle("good", this.marks.good === n);
      cl.toggle("wrong", this.marks.wrong === n);
      cl.toggle("lit", this.lit.includes(n));
      cl.toggle("dot", legal && !occupied && !epCapture);
      cl.toggle("cap", legal && (occupied || !!epCapture));
    }
  };

  P.mark = function (kind, sq) { this.marks[kind] = sq; this.refresh(); };
  /* Teaching notes: soft highlights on squares and arrows between squares */
  P.highlight = function (list) { this.lit = list || []; if (this.grid) this.refresh(); };
  P.arrow = function (from, to) {
    if (!this.arrowLayer) return;
    const a = this.disp(rcOf(from).r, rcOf(from).c), b = this.disp(rcOf(to).r, rcOf(to).c);
    const x1 = a.c + .5, y1 = a.r + .5, x2 = b.c + .5, y2 = b.r + .5;
    const len = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / len, uy = (y2 - y1) / len;
    const head = .36, bx = x2 - ux * head, by = y2 - uy * head, px = -uy * .2, py = ux * .2;
    const NS = "http://www.w3.org/2000/svg";
    const line = document.createElementNS(NS, "line");
    line.setAttribute("x1", x1 + ux * .25); line.setAttribute("y1", y1 + uy * .25);
    line.setAttribute("x2", bx); line.setAttribute("y2", by);
    const tip = document.createElementNS(NS, "polygon");
    tip.setAttribute("points", [x2 - ux * .08, y2 - uy * .08, bx + px, by + py, bx - px, by - py].join(" "));
    this.arrowLayer.append(line); this.arrowLayer.append(tip);
  };
  P.clearNotes = function () {
    this.lit = [];
    if (this.arrowLayer) this.arrowLayer.textContent = "";
  };
  P.clearMarks = function () { this.marks = {}; this.refresh(); };

  P.select = function (sq) {
    const p = rcOf(sq);
    this.selected = sq;
    this.legal = legalMoves(this.grid, p.r, p.c, this.state());
    this.refresh();
  };
  P.clearSelection = function () {
    this.selected = null; this.legal = [];
    if (this.grid) this.refresh();
  };

  P.squareAt = function (e) {
    const rect = this.el.getBoundingClientRect();
    const c = Math.floor((e.clientX - rect.left) / rect.width * 8);
    const r = Math.floor((e.clientY - rect.top) / rect.height * 8);
    if (!inb(r, c)) return null;
    return this.flipped ? nameOf(7 - r, 7 - c) : nameOf(r, c);
  };

  /* Whose turn it is, whether they are in check, and whether the game is over */
  P.status = function () {
    const white = this.turn === "w", check = inCheck(this.grid, white);
    let any = false;
    for (let r = 0; r < 8 && !any; r++) {
      for (let c = 0; c < 8 && !any; c++) {
        const p = this.grid[r][c];
        if (p && isWhite(p) === white && legalMoves(this.grid, r, c, this.state()).length) any = true;
      }
    }
    return { turn: this.turn, check: check, over: any ? null : (check ? "checkmate" : "stalemate") };
  };

  /* Play a move on the board with a sliding animation. promo is "q", "r", "b" or "n". */
  P.move = function (from, to, promo) {
    const a = rcOf(from), b = rcOf(to);
    const piece = this.grid[a.r][a.c], white = isWhite(piece), t = piece.toLowerCase();

    // a pawn that moves sideways onto an empty square is capturing en passant
    const capSq = (t === "p" && a.c !== b.c && !this.grid[b.r][b.c]) ? nameOf(a.r, b.c) : to;
    const captured = this.pieces[capSq];
    if (captured) {
      captured.classList.add("captured");
      setTimeout(() => captured.remove(), 200);
    }
    if (capSq !== to) delete this.pieces[capSq];

    // castling: the rook hops over the king
    if (t === "k" && Math.abs(b.c - a.c) === 2) {
      const rookFrom = nameOf(a.r, b.c > a.c ? 7 : 0), rookTo = nameOf(a.r, b.c > a.c ? 5 : 3);
      const rookEl = this.pieces[rookFrom];
      delete this.pieces[rookFrom];
      this.pieces[rookTo] = rookEl;
      const rt = rcOf(rookTo);
      this.place(rookEl, rt.r, rt.c);
    }

    // castling rights and the en passant square for the next move
    let rights = this.castling;
    const strip = s => { rights = rights.split("").filter(x => !s.includes(x)).join(""); };
    if (piece === "K") strip("KQ");
    if (piece === "k") strip("kq");
    const corners = { a1: "Q", h1: "K", a8: "q", h8: "k" };
    if (corners[from]) strip(corners[from]);
    if (corners[to]) strip(corners[to]);
    this.castling = rights;
    this.ep = (t === "p" && Math.abs(b.r - a.r) === 2) ? nameOf((a.r + b.r) / 2, a.c) : null;

    this.grid = simulate(this.grid, a, b);
    const el = this.pieces[from];
    delete this.pieces[from];
    this.pieces[to] = el;
    this.place(el, b.r, b.c);

    if (isPromotion(piece, b.r)) {
      const ch = white ? (promo || "q").toUpperCase() : (promo || "q").toLowerCase();
      this.grid[b.r][b.c] = ch;
      const promoted = makePiece(ch);
      this.place(promoted, b.r, b.c);
      this.layer.append(promoted);
      el.remove();
      this.pieces[to] = promoted;
    }

    this.last = { from: from, to: to };
    this.selected = null; this.legal = [];
    if (this.opts.flipTurn) this.turn = this.turn === "w" ? "b" : "w";
    this.refresh();
    if (typeof KnightlySound !== "undefined") {
      const st = this.status(), promoted = isPromotion(piece, b.r);
      KnightlySound.play(st.over === "checkmate" ? "mate" : st.check ? "check" : promoted ? "promote"
        : (t === "k" && Math.abs(b.c - a.c) === 2) ? "castle" : captured ? "capture" : "move");
    }
    if (this.opts.onChange) this.opts.onChange({ from: from, to: to, promo: promo || null });
  };

  /* ----- Promotion chooser ----- */
  P.askPromotion = function (from, to, white, done) {
    const b = rcOf(to);
    const wrap = document.createElement("div");
    wrap.className = "promo-wrap";
    const col = document.createElement("div");
    col.className = "promo-col" + (white !== this.flipped ? "" : " from-bottom");
    col.style.left = this.disp(b.r, b.c).c * 12.5 + "%";
    const choices = [];
    ["q", "n", "r", "b"].forEach(letter => {
      const btn = document.createElement("div");
      btn.className = "promo-choice";
      btn.setAttribute("aria-label", "Promote to " + { q: "queen", n: "knight", r: "rook", b: "bishop" }[letter]);
      btn.append(makePiece(white ? letter.toUpperCase() : letter));
      btn.addEventListener("click", e => { if (e.stopPropagation) e.stopPropagation(); this.closePromotion(); done(letter); });
      col.append(btn);
      choices.push({ letter: letter, el: btn });
    });
    wrap.append(col);
    wrap.addEventListener("click", () => { this.closePromotion(); done(null); });
    this.el.append(wrap);
    this.promo = { wrap: wrap, choices: choices };
  };

  P.closePromotion = function () {
    if (this.promo) { this.promo.wrap.remove(); this.promo = null; }
  };

  P.cancelMove = function (from) {
    const a = rcOf(from);
    if (this.pieces[from]) this.place(this.pieces[from], a.r, a.c);   // slide back
    this.clearSelection();
  };

  P.attempt = function (from, to) {
    const a = rcOf(from), b = rcOf(to);
    if (isPromotion(this.grid[a.r][a.c], b.r)) {
      this.place(this.pieces[from], b.r, b.c);                         // show the pawn on the last rank while choosing
      this.askPromotion(from, to, isWhite(this.grid[a.r][a.c]), letter => {
        if (letter) this.commit(from, to, letter); else this.cancelMove(from);
      });
      return;
    }
    this.commit(from, to, null);
  };

  P.commit = function (from, to, promo) {
    const ok = this.opts.onMove ? this.opts.onMove(from, to, promo) : true;
    if (ok === false) {
      this.cancelMove(from);
      if (typeof KnightlySound !== "undefined") KnightlySound.play("wrong");
      this.marks.wrong = to;
      this.refresh();
      setTimeout(() => { if (this.marks.wrong === to) { this.marks.wrong = null; this.refresh(); } }, 600);
    } else {
      this.move(from, to, promo);
    }
  };

  /* ----- Pointer handling ----- */
  P.onDown = function (e) {
    if (!this.interactive || !this.grid || this.promo) return;
    const sq = this.squareAt(e);
    if (!sq) return;
    if (this.selected && this.legal.includes(sq)) { this.attempt(this.selected, sq); return; }
    const p = rcOf(sq), piece = this.grid[p.r][p.c];
    if (piece && isWhite(piece) === (this.turn === "w")) {
      this.select(sq);
      this.drag = { from: sq, el: this.pieces[sq], x: e.clientX, y: e.clientY, moved: false, id: e.pointerId };
      try { this.el.setPointerCapture(e.pointerId); } catch (err) { /* not supported */ }
    } else {
      this.clearSelection();
    }
    if (e.preventDefault) e.preventDefault();
  };

  P.onMove = function (e) {
    const d = this.drag;
    if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
    d.moved = true;
    d.el.classList.add("drag");
    const rect = this.el.getBoundingClientRect(), s = rect.width / 8;
    d.el.style.transform = "translate(" + (e.clientX - rect.left - s / 2) + "px, " + (e.clientY - rect.top - s / 2) + "px)";
  };

  P.onUp = function (e, cancelled) {
    const d = this.drag;
    this.drag = null;
    if (!d) return;
    try { this.el.releasePointerCapture(d.id); } catch (err) { /* ignore */ }
    d.el.classList.remove("drag");
    if (!d.moved) return;                         // a plain click keeps the piece selected
    const target = cancelled ? null : this.squareAt(e);
    if (target && target !== d.from && this.legal.includes(target)) {
      this.attempt(d.from, target);
    } else {
      const a = rcOf(d.from);
      this.place(d.el, a.r, a.c);                 // dropped somewhere illegal: slide back
    }
  };

  ChessBoard.parseFen = parseFen;
  ChessBoard.legalMoves = legalMoves;
  ChessBoard.inCheck = inCheck;          // used by tools/build-skill.js to search for mates
  ChessBoard.simulate = simulate;
  globalThis.ChessBoard = ChessBoard;
})();
