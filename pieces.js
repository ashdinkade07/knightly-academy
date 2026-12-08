"use strict";

/* Original flat piece artwork, drawn for this project.
   Colours come from CSS (.pc-w / .pc-b) so one shape serves both sides. */
const PLATE = '<path d="M9.5 38.5 C9.5 35.3 13.5 33.5 16 33.5 H29 C31.5 33.5 35.5 35.3 35.5 38.5 Z"/>';
const wrap = inner => '<svg viewBox="5 3 35 37" aria-hidden="true" focusable="false"><g>' + inner + "</g></svg>";

const PIECE_SVG = {
  p: wrap(
    '<path d="M22.5 17.5 C19 17.5 18.8 21.5 19.2 24.5 C19.4 28 17.2 31 15 33.5 H30 C27.8 31 25.6 28 25.8 24.5 C26.2 21.5 26 17.5 22.5 17.5 Z"/>' +
    '<circle cx="22.5" cy="12.5" r="5"/>' +
    '<rect x="17" y="17.2" width="11" height="3.2" rx="1.6"/>' +
    '<path class="hl" d="M19.6 11 C20 9.6 21 8.9 22.3 8.8 M20.6 24 C20.5 26.5 19.8 28.8 18.6 30.6"/>' + PLATE),
  r: wrap(
    '<path d="M13 10 H18 V13.5 H20.5 V10 H24.5 V13.5 H27 V10 H32 V19.5 L29.5 22 L30.5 29.5 L32.5 33.5 H12.5 L14.5 29.5 L15.5 22 L13 19.5 Z"/>' +
    '<path class="line" d="M15.4 22 H29.6"/>' +
    '<path class="hl" d="M14.6 12 V17.5 M17.6 24.5 V29"/>' + PLATE),
  n: wrap(
    '<path d="M15 33.5 C15 28 18 25 20 22 C18 22 15.5 23.5 13 24 L11.5 21.5 C13 18 16 15 19 12.5 L20 8.5 L23 11 C28.5 11 33 15.5 33 24 C33 27 32.5 30 32 33.5 Z"/>' +
    '<circle class="dot" cx="20.5" cy="15.5" r="1.4"/>' +
    '<path class="line" d="M24.5 12.5 C28 15 28.5 20 27.5 27"/>' +
    '<path class="hl" d="M21 10.5 L19 13 M16.8 29.5 C17 27.5 17.8 26 18.8 24.8"/>' + PLATE),
  b: wrap(
    '<path d="M22.5 11 C16.5 15 15.5 22 18.5 26.5 C19.6 28.2 19 30.5 16 33.5 H29 C26 30.5 25.4 28.2 26.5 26.5 C29.5 22 28.5 15 22.5 11 Z"/>' +
    '<circle cx="22.5" cy="8.6" r="2.6"/>' +
    '<path class="cut" d="M25.4 14.5 C21.8 17 21.6 20.6 24.6 22.8"/>' +
    '<path class="hl" d="M19.4 21 C19.5 18.6 20.4 16.8 21.4 15.6"/>' + PLATE),
  q: wrap(
    '<path d="M14 33.5 C14 29 12 22 9.5 15.5 L16 23 L16.5 12 L21 22 L22.5 10.5 L24 22 L28.5 12 L29 23 L35.5 15.5 C33 22 31 29 31 33.5 Z"/>' +
    '<circle cx="9.5" cy="13.3" r="2.2"/><circle cx="16.5" cy="9.8" r="2.2"/><circle cx="22.5" cy="8.3" r="2.2"/><circle cx="28.5" cy="9.8" r="2.2"/><circle cx="35.5" cy="13.3" r="2.2"/>' +
    '<path class="line" d="M14.6 29 H30.4"/>' +
    '<path class="hl" d="M14.8 30 L12.8 19 M19.6 25 L20 17"/>' + PLATE),
  k: wrap(
    '<path d="M21 3.8 H24 V6.3 H26.5 V9.3 H24 V11.8 H21 V9.3 H18.5 V6.3 H21 Z"/>' +
    '<path d="M22.5 13 C18 11 11 13 12.5 20.5 C13.5 24.5 15.5 26 15.5 29 L14.5 33.5 H30.5 L29.5 29 C29.5 26 31.5 24.5 32.5 20.5 C34 13 27 11 22.5 13 Z"/>' +
    '<path class="line" d="M22.5 13 V20 M15.5 29 H29.5"/>' +
    '<path class="hl" d="M15.6 20.5 C16 18 17.4 16.4 19.2 15.6"/>' + PLATE)
};

/* Build a piece element from a FEN letter (upper case = White) */
function makePiece(ch) {
  const span = document.createElement("span");
  span.className = "pc " + (ch === ch.toUpperCase() ? "pc-w" : "pc-b");
  span.innerHTML = PIECE_SVG[ch.toLowerCase()];
  return span;
}

/* Shared gradients give the pieces a soft, shaded look */
(function addDefs() {
  if (typeof document === "undefined" || !document.body || !document.body.insertAdjacentHTML) return;
  document.body.insertAdjacentHTML("afterbegin",
    '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="pg-w" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d7d6d0"/></linearGradient>' +
    '<linearGradient id="pg-b" x1="0" y1="0" x2="0.35" y2="1"><stop offset="0" stop-color="#6d6d76"/><stop offset="1" stop-color="#303036"/></linearGradient>' +
    "</defs></svg>");
})();
