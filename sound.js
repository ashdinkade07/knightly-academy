"use strict";
/* Sound effects, synthesized with the Web Audio API (no audio files).
   KnightlySound.play("move" | "capture" | "castle" | "check" | "mate" | "promote" | "wrong" | "correct" | "win")
   A small speaker button (bottom-right) mutes everything; the choice is saved. */
(function () {
  const KEY = "knightly-sound";
  let ctx = null, muted = false;
  try { muted = localStorage.getItem(KEY) === "off"; } catch (e) {}

  function audio() {
    if (ctx) return ctx;
    const AC = typeof window !== "undefined" && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { ctx = null; }
    return ctx;
  }

  /* a short tone: frequency, start offset, length, wave, volume, optional slide to freq2 */
  function tone(c, f, at, len, type, vol, f2) {
    const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + len);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + len);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + len + 0.02);
  }
  /* a short burst of noise, filtered: gives the wooden "clack" of a piece */
  function clack(c, at, len, freq, vol) {
    const n = Math.floor(c.sampleRate * len), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(), t = c.currentTime + at;
    s.buffer = buf; f.type = "bandpass"; f.frequency.value = freq; f.Q.value = 1.2;
    g.gain.value = vol; s.connect(f); f.connect(g); g.connect(c.destination); s.start(t);
  }

  /* a wooden "tock" built like a struck block: a tiny click plus a few quickly dying resonances,
     which is what a piece landing on a board sounds like. pitch scales the whole thing. */
  function thock(c, at, vol, pitch) {
    clack(c, at, 0.012, 2600, vol * 0.5);                       // the click of contact
    [[1, 1, 0.075], [2.3, 0.55, 0.05], [3.9, 0.3, 0.035]].forEach(m => {
      tone(c, 175 * pitch * m[0], at, m[2], "sine", 0.34 * vol * m[1]);
    });
    clack(c, at, 0.05, 700 * pitch, vol * 0.35);                // soft body of the hit
  }
  const SOUNDS = {
    castle: c => { thock(c, 0, 0.8, 1); thock(c, 0.13, 0.9, 0.9); },
    promote: c => { thock(c, 0, 0.8, 1); [659, 880, 1175].forEach((f, i) => tone(c, f, 0.08 + i * 0.07, 0.14, "triangle", 0.1)); },
    check: c => { thock(c, 0, 0.9, 1); tone(c, 988, 0.05, 0.1, "square", 0.045); tone(c, 988, 0.15, 0.12, "square", 0.045); },
    mate: c => { thock(c, 0, 1.1, 0.8); tone(c, 330, 0.1, 0.4, "triangle", 0.14); tone(c, 247, 0.25, 0.55, "triangle", 0.14); },
    wrong: c => { tone(c, 180, 0, 0.2, "sawtooth", 0.08, 110); },
    correct: c => { tone(c, 660, 0, 0.1, "sine", 0.14); tone(c, 880, 0.08, 0.16, "sine", 0.14); },
    win: c => { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(c, f, i * 0.09, 0.22, "triangle", 0.14)); }
  };

  /* recorded clips (sounds/*.mp3). Plain <audio> elements work from file:// too.
     Anything missing or blocked falls back to the synthesized version above. */
  const FILES = { move: "Move", capture: "Capture", castle: "Move", promote: "Move", check: "Check",
                  mate: "Checkmate", correct: "Confirmation", win: "Victory" };
  /* for each sound, the first file that loads wins: your own clip in sounds/my-sounds/
     (Name.mp3 or chesscom-<event>.mp3), then the bundled Lichess clip */
  /* Every clip is loaded as soon as the page opens, so the first move sounds exactly like the rest.
     Each sound keeps a few ready-made players and rotates through them (no cloning, no delay). */
  const clips = {};          // name -> array of Audio players, or null when no file could be loaded
  const turn = {};
  function candidates(name) {
    if (name === "castle" || name === "promote")   // their own clip if you have one, else the normal move clip
      return ["sounds/my-sounds/" + name + ".mp3"].concat(candidates("move"));
    const f = FILES[name];
    const alt = { move: ["move-self", "move-opponent"], capture: ["capture"], castle: ["castle"], promote: ["promote"],
                  check: ["move-check"], mate: ["game-end", "checkmate"], correct: ["notify"], win: ["game-win", "game-end"] }[name] || [];
    return ["sounds/my-sounds/" + f + ".mp3", "sounds/my-sounds/chesscom-" + name + ".mp3"]
      .concat(alt.map(a => "sounds/my-sounds/" + a + ".mp3"), ["sounds/" + f + ".mp3"]);
  }
  function preload(name) {
    if (typeof Audio === "undefined") return;
    const list = candidates(name).slice();
    const tryNext = () => {
      if (!list.length) { clips[name] = null; return; }
      const src = list.shift() + "?v=2", probe = new Audio(src);
      probe.preload = "auto"; probe.volume = 0.8;
      probe.addEventListener("error", tryNext, { once: true });
      probe.addEventListener("canplaythrough", () => {
        const more = [1, 2].map(() => { const a = new Audio(src); a.preload = "auto"; a.volume = 0.8; return a; });
        clips[name] = [probe].concat(more);
      }, { once: true });
      probe.load();
    };
    tryNext();
  }
  Object.keys(FILES).forEach(preload);

  function play(name) {
    if (muted) return;
    const players = clips[name];
    if (players) {
      const i = turn[name] = ((turn[name] || 0) + 1) % players.length, a = players[i];
      try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      return;
    }
    if (clips[name] === null || !(name in FILES)) synth(name);   // no file at all: generated sound
    /* a clip that is still loading stays silent rather than playing a different-sounding stand-in */
  }
  function synth(name) {
    if (!SOUNDS[name]) return;
    const c = audio(); if (!c) return;
    if (c.state === "suspended") c.resume();
    try { SOUNDS[name](c); } catch (e) {}
  }

  function mountToggle() {
    if (typeof document === "undefined" || !document.body || !document.body.appendChild) return;
    const b = document.createElement("button");
    b.type = "button"; b.className = "sound-toggle";
    const paint = () => { b.textContent = muted ? "🔇" : "🔊"; b.setAttribute("aria-label", muted ? "Turn sound on" : "Turn sound off"); b.title = muted ? "Sound is off" : "Sound is on"; };
    b.addEventListener("click", () => {
      muted = !muted;
      try { localStorage.setItem(KEY, muted ? "off" : "on"); } catch (e) {}
      paint(); if (!muted) play("correct");
    });
    paint(); document.body.appendChild(b);
  }
  if (typeof document !== "undefined" && document.addEventListener) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mountToggle); else mountToggle();
  }

  globalThis.KnightlySound = { play: play, isMuted: () => muted };
})();
