/* Мир «Экспедиция»: иконки слов, робот-компаньон, награды и интерфейсные значки. Всё векторное, без внешних файлов. */
(function () {
  'use strict';
  const S = function (inner, vb) { return '<svg viewBox="0 0 ' + (vb || 64) + ' ' + (vb || 64) + '" aria-hidden="true" focusable="false">' + inner + '</svg>'; };
  const LN = 'stroke-linecap="round" stroke-linejoin="round"';

  /* ---- иконки слов: плоские фигуры + мягкий блик/тень в едином стиле ---- */
  const eye = function (x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 2.8) + '" fill="#1c2340"/><circle cx="' + (x + 0.9) + '" cy="' + (y - 1) + '" r="' + ((r || 2.8) * 0.36) + '" fill="#fff"/>'; };
  const ICONS = {
    cat: S('<path d="M11 27L11 8l15 9z" fill="#f08a2a"/><path d="M53 27V8L38 17z" fill="#f08a2a"/><path d="M14.5 22v-9l7 4.5z" fill="#ffb3b8"/><path d="M49.5 22v-9l-7 4.5z" fill="#ffb3b8"/>' +
      '<ellipse cx="32" cy="36" rx="22" ry="19" fill="#f9a846"/><path d="M32 18v7M24 19.5l1.6 6M40 19.5l-1.6 6" stroke="#d9791c" stroke-width="2.6" ' + LN + ' fill="none"/>' +
      '<ellipse cx="32" cy="43.5" rx="10" ry="7" fill="#ffe7c4"/>' + eye(23.5, 35, 3.2) + eye(40.5, 35, 3.2) + '<path d="M29.4 40h5.2L32 43.2z" fill="#ff7b93"/>' +
      '<path d="M32 43.2v2.3m0 0q-2.8 2.6-5.6.8m5.6-.8q2.8 2.6 5.6.8" stroke="#6b3a1e" stroke-width="1.5" fill="none" ' + LN + '/><path d="M13 41l-8-1.5M13 45l-8 1.5M51 41l8-1.5M51 45l8 1.5" stroke="#fff" stroke-width="1.6" opacity=".75" ' + LN + '/>'),
    dog: S('<ellipse cx="13" cy="31" rx="7.5" ry="14.5" transform="rotate(14 13 31)" fill="#7e4d2a"/><ellipse cx="51" cy="31" rx="7.5" ry="14.5" transform="rotate(-14 51 31)" fill="#7e4d2a"/>' +
      '<ellipse cx="32" cy="34" rx="19.5" ry="19" fill="#e4ae70"/><ellipse cx="41" cy="27" rx="7.5" ry="8.5" fill="#c98a4e"/><ellipse cx="32" cy="43.5" rx="12" ry="8.5" fill="#fbe3c2"/>' +
      eye(23.5, 31, 3) + eye(40.5, 31, 3) + '<ellipse cx="32" cy="39.3" rx="4.6" ry="3.2" fill="#2a2036"/><path d="M32 42.5v3m0 0q-3 3-6 .6m6-.6q3 3 6 .6" stroke="#6b3a1e" stroke-width="1.5" fill="none" ' + LN + '/><path d="M29.4 47.6q2.6 7 5.2 0z" fill="#ff6f8a"/>'),
    rabbit: S('<ellipse cx="22.5" cy="17" rx="6.8" ry="15.5" transform="rotate(-6 22.5 17)" fill="#e9edf8"/><ellipse cx="22.5" cy="18" rx="3.3" ry="10.5" transform="rotate(-6 22.5 18)" fill="#ffb3c6"/>' +
      '<ellipse cx="41.5" cy="17" rx="6.8" ry="15.5" transform="rotate(8 41.5 17)" fill="#e9edf8"/><ellipse cx="41.5" cy="18" rx="3.3" ry="10.5" transform="rotate(8 41.5 18)" fill="#ffb3c6"/>' +
      '<circle cx="32" cy="42" r="19" fill="#f6f8fd"/><path d="M14 46q18 16 36 0q-2 12-18 12T14 46z" fill="#dfe5f5"/>' + eye(24.5, 39.5, 3) + eye(39.5, 39.5, 3) +
      '<circle cx="20" cy="46" r="3.4" fill="#ffb3c6" opacity=".7"/><circle cx="44" cy="46" r="3.4" fill="#ffb3c6" opacity=".7"/><path d="M29.6 44h4.8L32 46.6z" fill="#ff7b93"/><path d="M32 46.6v2m0 0q-2.4 2.2-4.6.6m4.6-.6q2.4 2.2 4.6.6" stroke="#8a93b4" stroke-width="1.4" fill="none" ' + LN + '/>'),
    fish: S('<path d="M45 32l14-13v26z" fill="#1e8de0"/><path d="M19 20q9-9 18 0z" fill="#1e8de0"/><ellipse cx="29" cy="32" rx="21" ry="14" fill="#35b5ff"/><ellipse cx="29" cy="39" rx="15" ry="6.5" fill="#8fdcff" opacity=".75"/>' +
      '<path d="M37 24q3 8 0 16M43 26q2 6 0 12" stroke="#1e8de0" stroke-width="2" fill="none" ' + LN + ' opacity=".6"/><circle cx="17.5" cy="29" r="4" fill="#fff"/><circle cx="16.8" cy="29.2" r="2.2" fill="#1c2340"/><path d="M10 35q2 2 5 1" stroke="#1e6cb8" stroke-width="1.8" fill="none" ' + LN + '/><circle cx="52" cy="13" r="2.4" fill="none" stroke="#8fdcff" stroke-width="1.5"/><circle cx="57" cy="8" r="1.6" fill="none" stroke="#8fdcff" stroke-width="1.3"/>'),
    bird: S('<path d="M45 34l15-7-4 15z" fill="#2478d8"/><circle cx="29" cy="35" r="19" fill="#3aa0ff"/><ellipse cx="29" cy="43" rx="12" ry="9" fill="#d3eaff"/><path d="M26 17q1-8 8-6-3 2-2 6z" fill="#2478d8"/>' +
      '<path d="M33 31q12-2 15 9-8 4-15-9z" fill="#2478d8"/><path d="M12 33L2 36.5 12 40z" fill="#ffb02e"/>' + eye(20, 30, 3) + '<path d="M25 54v6M33 54v6M22 60h6M30 60h6" stroke="#ffb02e" stroke-width="2.4" fill="none" ' + LN + '/>'),
    cow: S('<ellipse cx="9.5" cy="25" rx="7.5" ry="4.2" transform="rotate(-18 9.5 25)" fill="#fff"/><ellipse cx="54.5" cy="25" rx="7.5" ry="4.2" transform="rotate(18 54.5 25)" fill="#fff"/><ellipse cx="10" cy="25" rx="4" ry="2" transform="rotate(-18 10 25)" fill="#ffb8c6"/><ellipse cx="54" cy="25" rx="4" ry="2" transform="rotate(18 54 25)" fill="#ffb8c6"/>' +
      '<path d="M18 15q-4-7 2-10M46 15q4-7-2-10" stroke="#f1d8a0" stroke-width="4" fill="none" ' + LN + '/><ellipse cx="32" cy="31" rx="19" ry="21" fill="#fff"/><ellipse cx="22.5" cy="19" rx="6.5" ry="5" fill="#2a2e44"/><ellipse cx="45" cy="26" rx="4.5" ry="6" fill="#2a2e44"/>' +
      '<ellipse cx="32" cy="44" rx="13" ry="9" fill="#ffb8c6"/><ellipse cx="27.6" cy="44" rx="2" ry="2.8" fill="#c4476b"/><ellipse cx="36.4" cy="44" rx="2" ry="2.8" fill="#c4476b"/>' + eye(24, 31, 2.8) + eye(40, 31, 2.8)),
    horse: S('<path d="M19 19L15 4l12 9zM45 19l4-15-12 9z" fill="#c07a44"/><path d="M17 15q15-12 30 0-1 14-5 18-5-9-10-9t-10 9q-4-4-5-18z" fill="#3f2a20"/><ellipse cx="32" cy="31" rx="13.5" ry="19" fill="#c8864f"/>' +
      '<path d="M29.5 14h5l1.4 22h-7.8z" fill="#fff" opacity=".85"/><ellipse cx="32" cy="47" rx="11" ry="10" fill="#e8bb8e"/><ellipse cx="27.8" cy="48" rx="1.9" ry="2.6" fill="#7a4326"/><ellipse cx="36.2" cy="48" rx="1.9" ry="2.6" fill="#7a4326"/>' + eye(23.6, 30, 2.7) + eye(40.4, 30, 2.7) + '<path d="M28 54q4 2.6 8 0" stroke="#7a4326" stroke-width="1.5" fill="none" ' + LN + '/>'),
    pig: S('<path d="M13 23L11 8l15 8zM51 23l2-15-15 8z" fill="#ff8fae"/><circle cx="32" cy="35" r="21" fill="#ffaec3"/><ellipse cx="32" cy="41" rx="10" ry="7.6" fill="#ff8fae"/><ellipse cx="28.4" cy="41" rx="1.9" ry="2.7" fill="#c4476b"/><ellipse cx="35.6" cy="41" rx="1.9" ry="2.7" fill="#c4476b"/>' +
      eye(22.5, 30, 2.9) + eye(41.5, 30, 2.9) + '<circle cx="17" cy="38" r="3.6" fill="#ff7b9f" opacity=".6"/><circle cx="47" cy="38" r="3.6" fill="#ff7b9f" opacity=".6"/>'),
    frog: S('<ellipse cx="32" cy="40" rx="24" ry="17" fill="#4fd45a"/><ellipse cx="32" cy="50" rx="15" ry="6" fill="#b9f5b2" opacity=".8"/><circle cx="20.5" cy="23" r="9" fill="#4fd45a"/><circle cx="43.5" cy="23" r="9" fill="#4fd45a"/>' +
      '<circle cx="20.5" cy="23" r="5.8" fill="#fff"/><circle cx="43.5" cy="23" r="5.8" fill="#fff"/><circle cx="21.4" cy="23.6" r="3" fill="#1c2340"/><circle cx="42.6" cy="23.6" r="3" fill="#1c2340"/><circle cx="22.2" cy="22.4" r="1" fill="#fff"/><circle cx="43.4" cy="22.4" r="1" fill="#fff"/>' +
      '<path d="M15 41q17 13 34 0" stroke="#1f7a2e" stroke-width="2.6" fill="none" ' + LN + '/><circle cx="29" cy="35" r="1.3" fill="#1f7a2e"/><circle cx="35" cy="35" r="1.3" fill="#1f7a2e"/><circle cx="15" cy="39" r="3.2" fill="#ff9aa8" opacity=".6"/><circle cx="49" cy="39" r="3.2" fill="#ff9aa8" opacity=".6"/>'),
    lion: S('<g fill="#d96f14"><circle cx="32" cy="33" r="25"/><circle cx="32" cy="7.5" r="6.5"/><circle cx="50" cy="14" r="6.5"/><circle cx="57" cy="32" r="6.5"/><circle cx="50" cy="51" r="6.5"/><circle cx="32" cy="58" r="6.5"/><circle cx="14" cy="51" r="6.5"/><circle cx="7" cy="32" r="6.5"/><circle cx="14" cy="14" r="6.5"/></g>' +
      '<circle cx="32" cy="33" r="21" fill="#ec8a26"/><circle cx="19" cy="21" r="5.4" fill="#ffcb7a"/><circle cx="45" cy="21" r="5.4" fill="#ffcb7a"/><circle cx="32" cy="35" r="16.5" fill="#ffcb7a"/><ellipse cx="32" cy="42.5" rx="9" ry="6.4" fill="#fff0cf"/>' +
      eye(25.6, 31.5, 2.6) + eye(38.4, 31.5, 2.6) + '<path d="M28.6 37.4h6.8L32 41.4z" fill="#8a4a1e"/><path d="M32 41.4v2.4m0 0q-2.8 2.4-5.4.6m5.4-.6q2.8 2.4 5.4.6" stroke="#8a4a1e" stroke-width="1.5" fill="none" ' + LN + '/>'),
    elephant: S('<ellipse cx="11.5" cy="30" rx="10.5" ry="15" fill="#8aa0c8"/><ellipse cx="12.5" cy="30" rx="5.8" ry="10" fill="#b9c9e6"/><ellipse cx="52.5" cy="30" rx="10.5" ry="15" fill="#8aa0c8"/><ellipse cx="51.5" cy="30" rx="5.8" ry="10" fill="#b9c9e6"/>' +
      '<circle cx="32" cy="29" r="19" fill="#9fb3d8"/><path d="M32 36v13q0 9-9 9" stroke="#8aa0c8" stroke-width="10" fill="none" ' + LN + '/><path d="M32 37v12q0 7-7 8" stroke="#a9bbdc" stroke-width="2" fill="none" opacity=".8" ' + LN + '/>' +
      '<path d="M23.5 43q-3 7-9 6M40.5 43q3 7 9 6" stroke="#fff" stroke-width="3.6" fill="none" ' + LN + '/>' + eye(25, 26, 2.7) + eye(39, 26, 2.7)),
    monkey: S('<circle cx="10" cy="32" r="8.5" fill="#8c5a3a"/><circle cx="10" cy="32" r="5" fill="#f4d2ac"/><circle cx="54" cy="32" r="8.5" fill="#8c5a3a"/><circle cx="54" cy="32" r="5" fill="#f4d2ac"/>' +
      '<path d="M22 14q10-9 20 0 0 6-4 8H26q-4-2-4-8z" fill="#6f4429"/><circle cx="32" cy="31" r="20" fill="#8c5a3a"/><circle cx="25.5" cy="35" r="9.5" fill="#f4d2ac"/><circle cx="38.5" cy="35" r="9.5" fill="#f4d2ac"/><ellipse cx="32" cy="44" rx="12" ry="9" fill="#f4d2ac"/>' +
      eye(26, 33, 2.7) + eye(38, 33, 2.7) + '<circle cx="30" cy="41" r="1.1" fill="#6b3a1e"/><circle cx="34" cy="41" r="1.1" fill="#6b3a1e"/><path d="M25.5 47q6.5 5.5 13 0" stroke="#6b3a1e" stroke-width="1.9" fill="none" ' + LN + '/>'),

    apple: S('<path d="M32 20C20 13 7 22 10 37c2 13 12 22 22 18 10 4 20-5 22-18 3-15-10-24-22-17z" fill="#ff4d5e"/><path d="M32 20c8-4 17 1 20 11-3 3-7 4-11 3 5 8 1 17-9 21 10 4 20-5 22-18 3-15-10-24-22-17z" fill="#d93347" opacity=".55"/>' +
      '<ellipse cx="20.5" cy="31" rx="3" ry="7.5" transform="rotate(18 20.5 31)" fill="#fff" opacity=".5"/><path d="M32 20q0-8 5-11" stroke="#7a4a2a" stroke-width="3.4" fill="none" ' + LN + '/><path d="M35 14q8-6 15-1-4 8-15 1z" fill="#6fd45a"/>'),
    banana: S('<path d="M11 17C12 41 29 56 55 48l2-9C39 43 27 33 23 12z" fill="#ffd93b"/><path d="M23 12C27 33 39 43 57 39l-1.4 4.4C37 47 24 38 18 16z" fill="#f0b81f"/><path d="M11 17l9-5 3 3-3 6z" fill="#7a4a2a"/><path d="M55 48l5-3-1-7-5 1z" fill="#7a4a2a"/><path d="M17 26c3 12 12 20 26 22" stroke="#fff" stroke-width="2" fill="none" opacity=".4" ' + LN + '/>'),
    bread: S('<path d="M12 29q-6-14 8-17 12-4 24 0 14 3 8 17v21q0 5-5 5H17q-5 0-5-5z" fill="#cf8a43"/><path d="M17 31q-3-9 5-11 10-3 20 0 8 2 5 11v19H17z" fill="#f7dca2"/><path d="M17 31q-3-9 5-11 10-3 20 0 8 2 5 11" fill="#fff" opacity=".35"/><path d="M23 40h2M31 37h2M38 42h2M27 47h2M36 49h2" stroke="#e0b46d" stroke-width="2.4" ' + LN + '/>'),
    cheese: S('<path d="M5 46V33L59 16v30z" fill="#ffc928"/><path d="M5 33L59 16v7L5 41z" fill="#ffe46e"/><path d="M5 46h54v6H5z" fill="#e8a912"/><ellipse cx="18" cy="43" rx="4" ry="3" fill="#e0a210"/><ellipse cx="36" cy="38" rx="5" ry="3.8" fill="#e0a210"/><ellipse cx="50" cy="40" rx="3.2" ry="2.6" fill="#e0a210"/><ellipse cx="30" cy="28" rx="2.8" ry="1.6" fill="#f0b81f" transform="rotate(-18 30 28)"/>'),
    milk: S('<path d="M19 22l6-13h14l6 13z" fill="#cfd9fb"/><rect x="25" y="4" width="14" height="6" rx="2" fill="#aebcf2"/><rect x="17" y="21" width="30" height="36" rx="4" fill="#f4f7ff"/><path d="M39 21h8v32q0 4-4 4h-4z" fill="#dfe6fb"/>' +
      '<rect x="17" y="31" width="30" height="14" fill="#4ea6ff"/><path d="M32 33q-4 5-4 7.5a4 4 0 0 0 8 0Q36 38 32 33z" fill="#fff"/>'),
    egg: S('<path d="M32 6C44 6 53 26 53 38c0 12-9 20-21 20S11 50 11 38C11 26 20 6 32 6z" fill="#fff1dc"/><path d="M32 6c12 0 21 20 21 32 0 12-9 20-21 20 8-4 12-12 12-22C44 22 40 12 32 6z" fill="#f0d4ac" opacity=".7"/><ellipse cx="22" cy="26" rx="3.4" ry="8" transform="rotate(18 22 26)" fill="#fff" opacity=".85"/>'),
    cake: S('<ellipse cx="32" cy="57" rx="27" ry="3.4" fill="#cfd9fb" opacity=".6"/><rect x="9" y="30" width="46" height="25" rx="5" fill="#f2b970"/><rect x="9" y="42" width="46" height="5" fill="#fff3e0"/><path d="M9 32v-4q0-5 5-5h36q5 0 5 5v4q-4 8-8.4 0-4 8-8.4 0-4 8-8.4 0-4 8-8.4 0-4 8-8.4 0-2 3-3.6 0z" fill="#ff8fb8"/>' +
      '<circle cx="32" cy="17" r="5.4" fill="#ff3b55"/><path d="M32 12q1-5 5-6" stroke="#6fd45a" stroke-width="2" fill="none" ' + LN + '/><circle cx="30.4" cy="15.4" r="1.4" fill="#fff" opacity=".7"/>'),
    pizza: S('<path d="M32 60L6 17Q32 3 58 17z" fill="#ffc24a"/><path d="M6 17Q32 3 58 17l-3 6Q32 10 9 23z" fill="#dd8d44"/><circle cx="25" cy="29" r="5.4" fill="#e23b46"/><circle cx="39" cy="32" r="5.4" fill="#e23b46"/><circle cx="31" cy="44" r="4.6" fill="#e23b46"/>' +
      '<circle cx="23.6" cy="27.6" r="1.4" fill="#ff8a8f"/><circle cx="37.6" cy="30.6" r="1.4" fill="#ff8a8f"/><circle cx="46" cy="25" r="2.2" fill="#5fb85a"/><circle cx="20" cy="40" r="2.2" fill="#5fb85a"/>'),
    carrot: S('<g transform="rotate(32 32 32)"><path d="M32 61L21 22q11-8 22 0z" fill="#ff8a1f"/><path d="M32 61l11-39q-6-4-11-3l1 42z" fill="#e06a00" opacity=".45"/><path d="M25 31h8M28 41h8M30 50h5" stroke="#e06a00" stroke-width="2.2" ' + LN + '/>' +
      '<path d="M32 21q-9-5-7-14 8 2 7 14z" fill="#5fcf5a"/><path d="M32 21q0-11 5-14 4 7-5 14z" fill="#43b448"/><path d="M32 21q10-4 15-12-9-2-15 12z" fill="#6fd96a"/></g>'),
    'ice cream': S('<path d="M18 33h28L32 61z" fill="#f2b25d"/><path d="M24 34l8 20M32 34l-8 20 4 6M40 34l-8 20M22.6 42h18.8" stroke="#d98f35" stroke-width="1.8" fill="none" ' + LN + '/><circle cx="32" cy="27" r="14.5" fill="#ff9fc1"/><path d="M17.5 29q2 7 7 3 3 7 7.5 1 4 6 8 0 4 4 7-4 1-4 0-7z" fill="#ff9fc1"/><circle cx="32" cy="17" r="10.5" fill="#fff0c9"/><ellipse cx="26.6" cy="14.5" rx="2.6" ry="1.6" fill="#fff" opacity=".8" transform="rotate(-25 26.6 14.5)"/><circle cx="32" cy="5.6" r="3.6" fill="#ff3b55"/>'),
    cookie: S('<circle cx="32" cy="32" r="25" fill="#e5a85d"/><path d="M32 7a25 25 0 0 1 0 50 25 25 0 0 0 0-50z" fill="#cf8f44" opacity=".5"/><ellipse cx="22" cy="21" rx="7" ry="3" transform="rotate(-30 22 21)" fill="#fff" opacity=".35"/>' +
      '<g fill="#5a3320"><ellipse cx="24" cy="26" rx="3.8" ry="3"/><ellipse cx="40" cy="22" rx="3.4" ry="2.8"/><ellipse cx="38" cy="38" rx="4" ry="3.2"/><ellipse cx="22" cy="40" rx="3.2" ry="2.6"/><ellipse cx="32" cy="48" rx="3" ry="2.4"/><ellipse cx="48" cy="34" rx="2.8" ry="2.2"/><ellipse cx="31" cy="31" rx="2.6" ry="2"/></g>'),
    grapes: S('<path d="M32 17V9" stroke="#7a4a2a" stroke-width="3.2" ' + LN + '/><path d="M33 12q10-8 20-2-8 10-20 2z" fill="#5fcf5a"/><g fill="#8e5cff"><circle cx="21" cy="26" r="8"/><circle cx="43" cy="26" r="8"/><circle cx="32" cy="24" r="8"/><circle cx="26" cy="37" r="8"/><circle cx="38" cy="37" r="8"/><circle cx="32" cy="49" r="8"/></g>' +
      '<g fill="#6f3fe0" opacity=".5"><circle cx="45" cy="29" r="5"/><circle cx="40" cy="40" r="5"/><circle cx="34" cy="52" r="5"/></g><g fill="#fff" opacity=".6"><circle cx="18" cy="23" r="2"/><circle cx="29" cy="21" r="2"/><circle cx="40" cy="23" r="2"/><circle cx="23" cy="34" r="2"/><circle cx="35" cy="34" r="2"/><circle cx="29" cy="46" r="2"/></g>')
  };

  /* цветовые образцы: глянцевая фишка */
  function shade(hex, k) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const f = function (c) { return Math.max(0, Math.min(255, Math.round(k >= 0 ? c + (255 - c) * k : c * (1 + k)))); };
    return '#' + [f(r), f(g), f(b)].map(function (c) { return ('0' + c.toString(16)).slice(-2); }).join('');
  }
  function chip(hex) {
    const id = 'cg' + hex.slice(1);
    return S('<defs><linearGradient id="' + id + 'a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(hex, .35) + '"/><stop offset="1" stop-color="' + shade(hex, -.12) + '"/></linearGradient>' +
      '<linearGradient id="' + id + 'b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + shade(hex, -.05) + '"/><stop offset="1" stop-color="' + shade(hex, -.45) + '"/></linearGradient></defs>' +
      '<circle cx="32" cy="34" r="26" fill="url(#' + id + 'b)"/><circle cx="32" cy="31" r="22" fill="url(#' + id + 'a)"/><ellipse cx="24" cy="21" rx="11" ry="5.6" transform="rotate(-28 24 21)" fill="#fff" opacity=".5"/><path d="M18 40q14 12 28 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".18" ' + LN + '/>');
  }
  function wordIcon(w) { return w.isColor ? chip(w.pic) : (ICONS[w.en] || ''); }
  const THEME_ICON = { animals: ICONS.lion, colors: chip('#9b4dff'), food: ICONS.pizza };

  /* ---- робот-компаньон «Нова» ---- */
  const botSVG = '<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false"><ellipse class="bot-shadow" cx="60" cy="113" rx="24" ry="4.5" fill="#22e5ff" opacity=".32"/>' +
    '<g class="bot-all"><g class="bot-antenna"><path d="M60 24V13" stroke="#9fb0ff" stroke-width="3" stroke-linecap="round"/><circle class="bot-led" cx="60" cy="9.5" r="4.6" fill="#a3ff4f"/></g>' +
    '<rect x="42" y="76" width="36" height="30" rx="14" fill="url(#rb-body)"/><rect x="51" y="86" width="18" height="6" rx="3" fill="#22e5ff" opacity=".9"/>' +
    '<rect class="bot-arm bot-arm-l" x="29" y="80" width="10" height="20" rx="5" fill="#5662f0"/><rect class="bot-arm bot-arm-r" x="81" y="80" width="10" height="20" rx="5" fill="#5662f0"/>' +
    '<rect x="13" y="42" width="11" height="20" rx="5.5" fill="#22e5ff"/><rect x="96" y="42" width="11" height="20" rx="5.5" fill="#22e5ff"/>' +
    '<rect x="21" y="21" width="78" height="60" rx="23" fill="url(#rb-shell)"/><rect x="46" y="23.5" width="28" height="5" rx="2.5" fill="#ff9f1c"/>' +
    '<rect x="30" y="31" width="60" height="40" rx="16" fill="#0a0f2a"/><rect x="30" y="31" width="60" height="40" rx="16" fill="url(#rb-visor)"/>' +
    '<g class="f f-idle"><rect class="blink" x="41" y="42" width="10" height="17" rx="5" fill="#22e5ff"/><rect class="blink" x="69" y="42" width="10" height="17" rx="5" fill="#22e5ff"/></g>' +
    '<g class="f f-happy" fill="none" stroke="#a3ff4f" stroke-width="4.6" stroke-linecap="round"><path d="M40 55q6-12 12 0"/><path d="M68 55q6-12 12 0"/></g>' +
    '<g class="f f-wow"><circle cx="46" cy="50" r="8" fill="#22e5ff"/><circle cx="74" cy="50" r="8" fill="#22e5ff"/><circle cx="46" cy="50" r="3" fill="#0a0f2a"/><circle cx="74" cy="50" r="3" fill="#0a0f2a"/></g>' +
    '<g class="f f-oops"><rect x="40.5" y="47" width="11" height="11" rx="5.5" fill="#ff9f1c"/><rect x="68.5" y="47" width="11" height="11" rx="5.5" fill="#ff9f1c"/><path d="M38 44l14-4M82 44l-14-4" stroke="#ff9f1c" stroke-width="3.2" stroke-linecap="round"/></g>' +
    '</g></svg>';
  function bot(mood, cls) { return '<div class="bot ' + (cls || '') + '" data-mood="' + (mood || 'idle') + '">' + botSVG + '</div>'; }

  /* ---- награды ---- */
  const BADGES = [
    { id: 'first', t: 'Первый шаг', d: 'Пройди любой уровень', c: ['#22e5ff', '#1a7cff'], g: '<path d="M20 12v24" stroke="#fff" stroke-width="3" ' + LN + '/><path d="M20 13h14l-3 5 3 5H20z" fill="#fff"/>' },
    { id: 'theme', t: 'Первая тема', d: 'Пройди все 4 уровня одной темы', c: ['#a3ff4f', '#26b86a'], g: '<circle cx="24" cy="24" r="12" fill="none" stroke="#fff" stroke-width="3"/><path d="M24 14l4 10-4 10-4-10z" fill="#fff"/>' },
    { id: 'streak5', t: 'Серия ×5', d: '5 верных ответов подряд', c: ['#ffb02e', '#ff6a1f'], g: '<path d="M24 11c1 6 8 8 8 16a8 8 0 0 1-16 0c0-4 2-6 3-8 1 3 3 3 3 1 0-3-1-6 2-9z" fill="#fff"/>' },
    { id: 'flawless', t: 'Без ошибок', d: 'Уровень на три звезды', c: ['#b58cff', '#6a4bff'], g: '<path d="M24 11l11 4v9c0 7-5 11-11 13-6-2-11-6-11-13v-9z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M19 24l4 4 7-8" fill="none" stroke="#fff" stroke-width="3" ' + LN + '/>' },
    { id: 'listener', t: 'Чуткие уши', d: '2+ звезды на уровне «Слушай»', c: ['#22e5ff', '#6a4bff'], g: '<path d="M14 28v-4a10 10 0 0 1 20 0v4" fill="none" stroke="#fff" stroke-width="3" ' + LN + '/><rect x="12" y="27" width="6" height="10" rx="3" fill="#fff"/><rect x="30" y="27" width="6" height="10" rx="3" fill="#fff"/>' },
    { id: 'stars12', t: 'Звёздный путь', d: 'Собери 12 звёзд', c: ['#ffd23f', '#ff9f1c'], g: '<path d="M24 11l3.8 8 8.7 1.1-6.4 6 1.7 8.6L24 30.4l-7.8 4.3 1.7-8.6-6.4-6L20.2 19z" fill="#fff"/>' },
    { id: 'all', t: 'Полный маршрут', d: 'Пройди все три темы', c: ['#a3ff4f', '#1fb5d8'], g: '<path d="M16 12h16v9a8 8 0 0 1-16 0z" fill="#fff"/><path d="M16 15h-4q0 7 6 8M32 15h4q0 7-6 8" fill="none" stroke="#fff" stroke-width="2.6" ' + LN + '/><path d="M24 29v5M18 36h12" stroke="#fff" stroke-width="3" ' + LN + '/>' },
    { id: 'lvl5', t: 'Уровень 5', d: 'Достигни 5-го уровня игрока', c: ['#ff7ab0', '#ff4d5e'], g: '<path d="M26 10L15 27h8l-2 11 12-18h-8z" fill="#fff"/>' }
  ];
  function badge(b, on) {
    const id = 'bd' + b.id;
    return '<svg viewBox="0 0 48 48" class="bd' + (on ? '' : ' off') + '" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + (on ? b.c[0] : '#4b5478') + '"/><stop offset="1" stop-color="' + (on ? b.c[1] : '#2c3354') + '"/></linearGradient></defs>' +
      '<path d="M24 2l18 10v24L24 46 6 36V12z" fill="url(#' + id + ')"/><path d="M24 2l18 10v24L24 46 6 36V12z" fill="none" stroke="#fff" stroke-opacity="' + (on ? '.55' : '.15') + '" stroke-width="1.4"/>' +
      (on ? b.g : '<rect x="16" y="23" width="16" height="12" rx="3" fill="#8b95bd"/><path d="M19 23v-4a5 5 0 0 1 10 0v4" fill="none" stroke="#8b95bd" stroke-width="3" ' + LN + '/>') + '</svg>';
  }

  /* ---- интерфейсные значки (линейные, currentColor) ---- */
  const U = function (d, fill) { return '<svg viewBox="0 0 24 24" class="ui" aria-hidden="true" focusable="false" fill="' + (fill ? 'currentColor' : 'none') + '" stroke="' + (fill ? 'none' : 'currentColor') + '" stroke-width="2" ' + LN + '>' + d + '</svg>'; };
  const UI = {
    back: U('<path d="M15 5l-7 7 7 7"/>'),
    gear: U('<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>'),
    sound: U('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>'),
    mute: U('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>'),
    award: U('<path d="M7 4h10v6a5 5 0 0 1-10 0z"/><path d="M7 6H4q0 4 3.2 4.6M17 6h3q0 4-3.2 4.6M12 15v3.5M8.5 20h7"/>'),
    star: U('<path d="M12 3.2l2.6 5.5 6 .8-4.4 4.1 1.1 5.9L12 16.6 6.7 19.5l1.1-5.9L3.4 9.5l6-.8z"/>', true),
    flame: U('<path d="M12 2.5c.8 4.2 6 5.8 6 11.2a6 6 0 0 1-12 0c0-3 1.6-4.6 2.4-6.2.8 2.2 2.4 2.4 2.4.6 0-2-.8-3.4 1.2-5.6z"/>', true),
    bolt: U('<path d="M13.5 2.5L5 14h6l-1 7.5L19 10h-6z"/>', true),
    lock: U('<rect x="5" y="10.5" width="14" height="10" rx="2.4"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>'),
    check: U('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
    next: U('<path d="M9 5l7 7-7 7"/>'),
    arrow: U('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    headphones: U('<path d="M4.5 15v-3a7.5 7.5 0 0 1 15 0v3"/><rect x="3.5" y="14.5" width="4" height="6" rx="1.6" fill="currentColor"/><rect x="16.5" y="14.5" width="4" height="6" rx="1.6" fill="currentColor"/>'),
    book: U('<path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5 2-1.5 5-2 8-1.5V5c-3-.5-6 0-8 1.5zM12 6.5V19.5"/>'),
    eye: U('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>'),
    retry: U('<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5M4.5 4.5v4h4"/>'),
    map: U('<path d="M3.5 6.5l5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2z"/><path d="M9 4.5v13M15 6.5v13"/>'),
    flag: U('<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>'),
    trash: U('<path d="M5 7h14M9 7V4.5h6V7M7 7l1 13h8l1-13"/>'),
    user: U('<circle cx="12" cy="8.5" r="3.6"/><path d="M5 20c.8-4 3.8-6 7-6s6.2 2 7 6"/>')
  };

  /* ---- фон: звёзды, свечение, горизонт ---- */
  function bgExp() {
    let stars = '';
    for (let i = 0; i < 46; i++) {
      const sz = Math.random() < .2 ? 3 : 2, x = Math.random() * 100, y = Math.random() * 78, d = (Math.random() * 6).toFixed(1), t = (3 + Math.random() * 4).toFixed(1);
      stars += '<i class="st" style="left:' + x.toFixed(1) + '%;top:' + y.toFixed(1) + '%;width:' + sz + 'px;height:' + sz + 'px;animation-delay:-' + d + 's;animation-duration:' + t + 's"></i>';
    }
    return '<div class="aur a1"></div><div class="aur a2"></div><div class="aur a3"></div><div class="stars">' + stars + '</div>' +
      '<div class="ridge r1"><svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 70L50 40l40 28 50-46 60 52 50-34 60 44 50-30 40 22v50H0z" fill="#101a4f"/></svg></div>' +
      '<div class="ridge r2"><svg viewBox="0 0 400 100" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 60l60-30 50 34 60-40 70 46 60-30 100 36v44H0z" fill="#0b123b"/></svg></div>';
  }

  window.EX = { icon: wordIcon, themeIcon: THEME_ICON, bot: bot, badges: BADGES, badge: badge, ui: UI, bg: bgExp };
})();
