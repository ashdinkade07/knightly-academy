"use strict";
/* Engine evaluations for the course player, from the free Lichess cloud evaluation
   (lichess.org/api/cloud-eval). Only the board position (a FEN) is sent. Positions the cloud does not know
   return nothing, and the player then falls back to its plain messages.
   Gives: an evaluation bar beside the board, and an explanation of why a wrong move is wrong. */
(function () {
  const FILES = "abcdefgh";
  const nameOf = (r, c) => FILES[c] + (8 - r);
  const rcOf = sq => ({ r: 8 - +sq[1], c: FILES.indexOf(sq[0]) });

  /* ---------- positions ---------- */
  function fenOf(b) {
    const place = b.grid.map(row => { let s = "", e = 0; for (const p of row) { if (p) { if (e) s += e; e = 0; s += p; } else e++; } return s + (e || ""); }).join("/");
    /* only name the en passant square when a pawn can really take there, as Lichess does */
    let ep = "-";
    if (b.ep) {
      const t = rcOf(b.ep), pawn = b.turn === "w" ? "P" : "p", r = b.turn === "w" ? t.r + 1 : t.r - 1;
      if ([t.c - 1, t.c + 1].some(c => c >= 0 && c < 8 && b.grid[r] && b.grid[r][c] === pawn)) ep = b.ep;
    }
    return place + " " + b.turn + " " + (b.castling || "-") + " " + ep + " 0 1";
  }
  function scratch(fen) {
    const b = new ChessBoard(document.createElement("div"), { flipTurn: true });
    b.setPosition(fen);
    return b;
  }
  /* Lichess writes castling as "king takes own rook" (e1h1); the board wants e1g1 */
  function normUci(b, u) {
    const a = rcOf(u.slice(0, 2)), t = rcOf(u.slice(2, 4)), p = b.grid[a.r][a.c], q = b.grid[t.r][t.c];
    if (p && p.toLowerCase() === "k" && q && q.toLowerCase() === "r" && (q === q.toUpperCase()) === (p === p.toUpperCase()))
      return u.slice(0, 2) + (t.c > a.c ? "g" : "c") + u[3];
    return u;
  }
  function san(b, u) {
    const a = rcOf(u.slice(0, 2)), t = rcOf(u.slice(2, 4)), p = b.grid[a.r][a.c];
    if (!p) return u;
    const kind = p.toUpperCase(), capture = !!b.grid[t.r][t.c] || (kind === "P" && a.c !== t.c);
    let s;
    if (kind === "K" && Math.abs(t.c - a.c) === 2) s = t.c > a.c ? "O-O" : "O-O-O";
    else if (kind === "P") s = (capture ? FILES[a.c] + "x" : "") + u.slice(2, 4) + (u[4] ? "=" + u[4].toUpperCase() : "");
    else {
      /* add the file or rank when another piece of the same kind can go there too */
      const others = [];
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++)
        if ((r !== a.r || c !== a.c) && b.grid[r][c] === p && ChessBoard.legalMoves(b.grid, r, c, b.state()).includes(u.slice(2, 4))) others.push({ r, c });
      let dis = "";
      if (others.length) dis = others.every(o => o.c !== a.c) ? FILES[a.c] : others.every(o => o.r !== a.r) ? String(8 - a.r) : FILES[a.c] + (8 - a.r);
      s = kind + dis + (capture ? "x" : "") + u.slice(2, 4);
    }
    const after = scratch(fenOf(b));
    after.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined);
    const st = after.status();
    return s + (st.over === "checkmate" ? "#" : st.check ? "+" : "");
  }

  /* ---------- the cloud ---------- */
  const mem = new Map();
  let pausedUntil = 0;
  function cloud(fen) {
    const key = fen.split(" ").slice(0, 4).join(" ");
    if (mem.has(key)) return mem.get(key);
    let stored = null;
    try { stored = sessionStorage.getItem("knightly-eval " + key); } catch (e) { /* ignore */ }
    if (stored) { const v = Promise.resolve(JSON.parse(stored)); mem.set(key, v); return v; }
    if (Date.now() < pausedUntil || typeof fetch !== "function") return Promise.resolve(null);
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), 6000) : 0;
    const v = fetch("https://lichess.org/api/cloud-eval?fen=" + encodeURIComponent(key + " 0 1"), ctrl ? { signal: ctrl.signal } : {})
      .then(r => {
        clearTimeout(timer);
        if (r.status === 429) { pausedUntil = Date.now() + 60000; mem.delete(key); return null; }
        return r.ok ? r.json() : null;
      })
      .then(j => {
        if (!j || !j.pvs || !j.pvs[0]) return null;
        const pv = j.pvs[0], out = { cp: pv.cp, mate: pv.mate, depth: j.depth, pv: (pv.moves || "").split(" ").filter(Boolean) };
        try { sessionStorage.setItem("knightly-eval " + key, JSON.stringify(out)); } catch (e) { /* ignore */ }
        return out;
      })
      .catch(() => { mem.delete(key); return null; });
    mem.set(key, v);
    return v;
  }
  /* a score in centipawns for White; mates count as very large */
  const score = e => e.mate != null ? (e.mate > 0 ? 10000 - e.mate : -10000 - e.mate) : e.cp;
  function fmt(e, side) {
    const s = side === "b" ? -1 : 1;
    if (e.mate != null) { const m = e.mate * s; return (m > 0 ? "mate in " : "getting mated in ") + Math.abs(m); }
    const v = e.cp * s / 100;
    return (v > 0 ? "+" : v < 0 ? "−" : "") + Math.abs(v).toFixed(1);
  }

  /* ---------- the bar ---------- */
  const PREF = "knightly-evalbar";
  function barOn() { try { return localStorage.getItem(PREF) !== "off"; } catch (e) { return true; } }
  function attachBar(board, wrap, toggle) {
    const bar = document.createElement("div");
    bar.className = "eval-bar";
    bar.setAttribute("role", "img");
    const fill = document.createElement("div"); fill.className = "eval-fill";
    const label = document.createElement("span"); label.className = "eval-label";
    bar.append(fill, label);
    wrap.classList.add("with-eval");
    wrap.prepend(bar);
    let tok = 0, timer = 0, retries = 0, retryTimer = 0;
    const show = on => {
      bar.hidden = !on;
      wrap.classList.toggle("with-eval", on);
      if (toggle) { toggle.setAttribute("aria-pressed", String(on)); toggle.textContent = on ? "Evaluation: on" : "Evaluation: off"; }
    };
    const update = () => {
      if (bar.hidden || !board.grid) return;
      const t = ++tok, fen = fenOf(board);
      bar.classList.add("waiting");
      cloud(fen).then(e => {
        if (t !== tok) return;
        bar.classList.remove("waiting");
        bar.classList.toggle("unknown", !e);
        const flipped = !!board.flipped;
        if (!e && retries < 4) { retries++; clearTimeout(retryTimer); retryTimer = setTimeout(update, 20000); }   // busy or offline: try again shortly
        else if (e) retries = 0;
        if (!e) { fill.style.height = "50%"; label.textContent = "?"; bar.setAttribute("aria-label", "No engine evaluation for this position"); bar.title = "The cloud engine has not analysed this position."; return; }
        const s = score(e);
        const white = e.mate != null ? (e.mate > 0 ? 100 : 0) : 50 + 50 * (2 / (1 + Math.exp(-0.004 * s)) - 1);
        /* the fill is White's share, drawn from White's side of the board */
        fill.style.height = (flipped ? 100 - white : white) + "%";
        fill.classList.toggle("from-top", flipped);
        const txt = e.mate != null ? "M" + Math.abs(e.mate) : (Math.abs(s) / 100).toFixed(1);
        label.textContent = txt;
        label.classList.toggle("for-black", s < 0);          // light text on the dark part
        label.classList.toggle("top", (s < 0) !== flipped);  // shown at the end of the side that is better
        const words = e.mate != null ? (e.mate > 0 ? "White mates in " : "Black mates in ") + Math.abs(e.mate) : (s === 0 ? "Equal" : (s > 0 ? "White" : "Black") + " is better by " + (Math.abs(s) / 100).toFixed(1) + " pawns");
        bar.setAttribute("aria-label", "Engine evaluation: " + words);
        bar.title = words + " (Lichess cloud engine, depth " + e.depth + ")";
      });
    };
    const later = () => { clearTimeout(timer); clearTimeout(retryTimer); retries = 0; timer = setTimeout(update, 250); };
    ["move", "setPosition"].forEach(fn => {
      const orig = board[fn].bind(board);
      board[fn] = function () { const r = orig.apply(null, arguments); later(); return r; };
    });
    if (toggle) toggle.addEventListener("click", () => {
      const on = bar.hidden;
      try { localStorage.setItem(PREF, on ? "on" : "off"); } catch (e) { /* ignore */ }
      show(on); if (on) update();
    });
    show(barOn());
    later();
    return { update };
  }

  /* ---------- why a move is wrong ----------
     before: the board before the move; book: the course move; wrong: what the student played.
     Resolves to a sentence, or null when the cloud does not know the positions. */
  function explainMiss(before, book, wrong) {
    const side = before.turn, opp = side === "w" ? "Black" : "White";
    const fen0 = fenOf(before);
    const play = u => { const b = scratch(fen0); b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined); return b; };
    const wb = play(wrong), bb = play(book);
    const wrongSan = san(before, wrong);
    if (wb.status().over === "stalemate") return Promise.resolve(wrongSan + " is stalemate, which throws the game away.");
    return Promise.all([cloud(fenOf(wb)), cloud(fenOf(bb))]).then(([ew, eb]) => {
      if (!ew) return null;
      const mine = e => score(e) * (side === "w" ? 1 : -1);
      const ref = eb ? mine(eb) : null;
      const drop = ref == null ? null : ref - mine(ew);
      /* a move about as good as the book move: say so, then ask for the course move */
      if (drop != null && drop < 50) return wrongSan + " is a good move too (engine " + fmt(ew, side) + " for you), but this course plays a different move here.";
      /* the punishing reply and a few moves after it */
      const b = scratch(fenOf(wb)), words = [];
      for (const raw of ew.pv.slice(0, 3)) {
        const u = normUci(b, raw);
        const a = rcOf(u.slice(0, 2));
        if (!b.grid[a.r] || !b.grid[a.r][a.c] || !ChessBoard.legalMoves(b.grid, a.r, a.c, b.state()).includes(u.slice(2, 4))) break;
        words.push(san(b, u));
        b.move(u.slice(0, 2), u.slice(2, 4), u[4] || undefined);
      }
      if (!words.length) return null;
      const size = drop == null ? "" : drop >= 300 ? "a serious mistake" : drop >= 150 ? "a mistake" : "an inaccuracy";
      const reply = opp + " answers " + words[0] + (words.length > 1 ? " (then " + words.slice(1).join(" ") + ")" : "");
      const scoreTxt = ref == null ? "The engine then scores it " + fmt(ew, side) + " for you."
        : "Your engine score goes from " + fmt(eb, side) + " to " + fmt(ew, side) + ".";
      return (size ? wrongSan + " is " + size + ". " : "") + reply + ". " + scoreTxt;
    });
  }

  globalThis.KnightlyEval = { fenOf, san, cloud, attachBar, explainMiss, normUci, score };
})();
