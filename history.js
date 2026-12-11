"use strict";

/* Back / forward through the moves already played on a lesson board.
   KnightlyHistory.attach(board, backButton, forwardButton) wraps the board so every position is remembered.
   Looking at an earlier position is view-only: the board is locked until you return to the latest one,
   and anything the lesson does to the board (a move, a new position) jumps back to the latest first. */
(function () {
  let current = null;

  function fenOf(b) {
    const place = b.grid.map(row => { let s = "", e = 0; for (const p of row) { if (p) { if (e) s += e; e = 0; s += p; } else e++; } return s + (e || ""); }).join("/");
    return place + " " + b.turn + " " + (b.castling || "-") + " " + (b.ep || "-") + " 0 1";
  }

  /* A hint line for keyboards and two small buttons for touch screens (CSS shows only the one that fits the device) */
  function mountBar(container, onBack, onFwd) {
    let bar = container.querySelector(":scope > .hist-bar");
    if (!bar) {
      bar = document.createElement("div"); bar.className = "hist-bar";
      const tip = document.createElement("p"); tip.className = "hist-tip"; tip.textContent = "Tip: press the left and right arrow keys to review moves.";
      const pad = document.createElement("div"); pad.className = "hist-pad";
      const b = document.createElement("button"), f = document.createElement("button");
      b.type = f.type = "button"; b.className = f.className = "btn btn-ghost btn-small";
      b.innerHTML = "&lsaquo; Back"; f.innerHTML = "Forward &rsaquo;";
      b.setAttribute("aria-label", "Previous move"); f.setAttribute("aria-label", "Next move");
      pad.append(b, f); bar.append(tip, pad); container.append(bar);
    }
    const [b, f] = bar.querySelectorAll("button");
    b.onclick = onBack; f.onclick = onFwd;
    return (canBack, canFwd) => { b.disabled = !canBack; f.disabled = !canFwd; };
  }

  function attach(board, backBtn, fwdBtn, firstBtn, lastBtn) {
    const origSet = board.setPosition, origMove = board.move, origInter = board.setInteractive;
    const h = { entries: [], at: -1, viewing: false, wantInteractive: !!board.interactive, board: board };
    const snap = () => ({ fen: fenOf(board), last: board.last ? { from: board.last.from, to: board.last.to } : null });
    const stack = board.el.closest(".board-stack");
    const setBar = stack && !backBtn ? mountBar(stack, () => h.back(), () => h.fwd()) : null;
    const update = () => {
      const canBack = h.at > 0, canFwd = h.at < h.entries.length - 1;
      if (backBtn) backBtn.disabled = !canBack;
      if (fwdBtn) fwdBtn.disabled = !canFwd;
      if (firstBtn) firstBtn.disabled = !canBack;
      if (lastBtn) lastBtn.disabled = !canFwd;
      if (setBar) setBar(canBack, canFwd);
    };
    function show(i) {
      if (i < 0 || i >= h.entries.length || i === h.at) return;
      h.at = i;
      const latest = i === h.entries.length - 1, e = h.entries[i];
      origSet.call(board, e.fen);
      board.last = e.last; board.refresh();
      if (latest) { h.viewing = false; origInter.call(board, h.wantInteractive); }
      else { h.viewing = true; origInter.call(board, false); }
      update();
    }
    board.setPosition = function () {
      h.viewing = false;
      const r = origSet.apply(board, arguments);
      h.entries = [snap()]; h.at = 0;
      update();
      return r;
    };
    board.move = function () {
      if (h.viewing) show(h.entries.length - 1);
      const r = origMove.apply(board, arguments);
      h.entries.push(snap()); h.at = h.entries.length - 1;
      update();
      return r;
    };
    board.setInteractive = function (on) {
      h.wantInteractive = !!on;
      return origInter.call(board, h.viewing ? false : on);
    };
    h.back = () => show(h.at - 1);
    h.fwd = () => show(h.at + 1);
    h.first = () => show(0); h.last = () => show(h.entries.length - 1);
    if (firstBtn) firstBtn.onclick = h.first;
    if (lastBtn) lastBtn.onclick = h.last;
    if (backBtn) backBtn.onclick = h.back;
    if (fwdBtn) fwdBtn.onclick = h.fwd;
    current = h;
    update();
    return h;
  }

  document.addEventListener("keydown", e => {
    if (!current || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest && e.target.closest("input, textarea, select")) return;
    if (!current.board.el || current.board.el.offsetParent === null) return;
    if (e.key === "ArrowLeft") { current.back(); e.preventDefault(); }
    else if (e.key === "ArrowRight") { current.fwd(); e.preventDefault(); }
  });

  globalThis.KnightlyHistory = { attach, mountBar };
})();
