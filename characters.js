/* Персонажи, сцены и фоны для миров «Лесная сказка» и «Кошки-мышки».
   Всё нарисовано вручную в SVG — оригинальные герои, без внешних файлов. */
(function () {
  'use strict';
  const svg = function (body) { return '<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">' + body + '</svg>'; };
  const shadow = '<ellipse cx="100" cy="193" rx="58" ry="7" fill="rgba(40,20,10,.22)"/>';
  // лицо: каждый «настрой» — отдельная группа, показывается по data-mood
  const f = function (mood, inner) { return '<g class="f f-' + mood + '">' + inner + '</g>'; };

  /* ---------------- Медведь Бруно ---------------- */
  const BF = '#b8793f', BF2 = '#9a6030', BM = '#f3d3a8';
  function bear() {
    return svg(shadow +
      '<g class="feet"><ellipse class="o" cx="68" cy="184" rx="25" ry="13" fill="' + BF + '"/><ellipse class="o" cx="132" cy="184" rx="25" ry="13" fill="' + BF + '"/>' +
      '<ellipse cx="68" cy="187" rx="12" ry="6" fill="' + BM + '"/><ellipse cx="132" cy="187" rx="12" ry="6" fill="' + BM + '"/></g>' +
      '<path class="o" d="M50 150C46 112 68 96 100 96s54 16 50 54c-2 28-26 40-50 40s-48-12-50-40z" fill="' + BF + '"/>' +
      '<ellipse cx="100" cy="152" rx="30" ry="32" fill="' + BM + '"/>' +
      '<path class="o" d="M56 150C52 126 62 108 80 102l9 5-2 78c-18-3-30-16-31-35z" fill="#2bb0a0"/>' +
      '<path class="o" d="M144 150c4-24-6-42-24-48l-9 5 2 78c18-3 30-16 31-35z" fill="#2bb0a0"/>' +
      '<circle cx="79" cy="146" r="4.5" fill="#ffd23f"/><circle cx="79" cy="164" r="4.5" fill="#ffd23f"/>' +
      '<path class="o" d="M58 106Q100 132 142 106L146 124Q100 150 54 124z" fill="#ffc233"/>' +
      '<path class="o" d="M118 130l18 32-20 6-12-32z" fill="#ffb01f"/>' +
      '<g class="arm arm-l"><ellipse class="o" cx="44" cy="138" rx="13" ry="26" transform="rotate(16 44 138)" fill="' + BF + '"/></g>' +
      '<g class="arm arm-r"><ellipse class="o" cx="156" cy="138" rx="13" ry="26" transform="rotate(-16 156 138)" fill="' + BF + '"/></g>' +
      '<g class="head">' +
        '<circle class="o" cx="62" cy="40" r="18" fill="' + BF + '"/><circle cx="62" cy="41" r="9" fill="#e9b987"/>' +
        '<circle class="o" cx="138" cy="40" r="18" fill="' + BF + '"/><circle cx="138" cy="41" r="9" fill="#e9b987"/>' +
        '<ellipse class="o" cx="100" cy="68" rx="49" ry="43" fill="' + BF + '"/>' +
        '<ellipse cx="80" cy="44" rx="15" ry="7" transform="rotate(-24 80 44)" fill="#fff" opacity=".28"/>' +
        '<ellipse class="o2" cx="100" cy="87" rx="26" ry="19" fill="' + BM + '"/>' +
        '<circle cx="66" cy="82" r="8" fill="#ff8f9c" opacity=".55"/><circle cx="134" cy="82" r="8" fill="#ff8f9c" opacity=".55"/>' +
        '<ellipse cx="100" cy="77" rx="10" ry="7" fill="#3a2214"/><ellipse cx="97" cy="75" rx="3.2" ry="1.8" fill="#fff" opacity=".7"/>' +
        f('idle', '<g class="blink"><ellipse class="o2" cx="80" cy="60" rx="9.5" ry="11.5" fill="#fff"/><ellipse class="o2" cx="120" cy="60" rx="9.5" ry="11.5" fill="#fff"/>' +
          '<circle cx="82" cy="62" r="6" fill="#2b1a10"/><circle cx="122" cy="62" r="6" fill="#2b1a10"/><circle cx="84.5" cy="59" r="2.2" fill="#fff"/><circle cx="124.5" cy="59" r="2.2" fill="#fff"/></g>' +
          '<path class="o2" fill="none" d="M100 84v5M88 90q12 10 24 0"/>') +
        f('happy', '<path class="o" fill="none" d="M69 63q11-15 22 0M109 63q11-15 22 0"/>' +
          '<path class="o2" d="M86 90q14 26 28 0z" fill="#8a2f3a"/><ellipse cx="100" cy="102" rx="8" ry="4.5" fill="#ff8da1"/>') +
        f('wow', '<ellipse class="o2" cx="80" cy="60" rx="11.5" ry="14" fill="#fff"/><ellipse class="o2" cx="120" cy="60" rx="11.5" ry="14" fill="#fff"/>' +
          '<circle cx="80" cy="61" r="4.2" fill="#2b1a10"/><circle cx="120" cy="61" r="4.2" fill="#2b1a10"/>' +
          '<path class="o2" fill="none" d="M67 41q13-8 26 0M107 41q13-8 26 0"/><ellipse class="o2" cx="100" cy="96" rx="7" ry="9" fill="#8a2f3a"/>') +
        f('cheer', '<ellipse class="o2" cx="80" cy="61" rx="10" ry="12" fill="#fff"/><ellipse class="o2" cx="120" cy="61" rx="10" ry="12" fill="#fff"/>' +
          '<circle cx="81" cy="63" r="7" fill="#2b1a10"/><circle cx="121" cy="63" r="7" fill="#2b1a10"/><circle cx="84" cy="60" r="2.6" fill="#fff"/><circle cx="124" cy="60" r="2.6" fill="#fff"/>' +
          '<path class="o2" fill="none" d="M69 47l22-6M131 47l-22-6M100 84v5M91 91q9 6 18 0"/>') +
      '</g>');
  }

  /* ---------------- Енотик Шнырик ---------------- */
  const RF = '#b9ab9d', RD = '#4e4357', RL = '#f1e9de';
  function raccoon() {
    return svg(shadow +
      '<g class="tail"><path d="M138 168C176 172 192 140 176 108" fill="none" stroke="var(--line)" stroke-width="40" stroke-linecap="round"/>' +
      '<path d="M138 168C176 172 192 140 176 108" fill="none" stroke="' + RF + '" stroke-width="30" stroke-linecap="round"/>' +
      '<path d="M138 168C176 172 192 140 176 108" fill="none" stroke="' + RD + '" stroke-width="30" stroke-dasharray="9 15" stroke-dashoffset="-6"/></g>' +
      '<g class="feet"><ellipse class="o" cx="74" cy="184" rx="20" ry="11" fill="' + RD + '"/><ellipse class="o" cx="126" cy="184" rx="20" ry="11" fill="' + RD + '"/></g>' +
      '<path class="o" d="M58 152C56 122 74 108 100 108s44 14 42 44c-2 24-20 36-42 36s-40-12-42-36z" fill="' + RF + '"/>' +
      '<ellipse cx="100" cy="156" rx="22" ry="26" fill="' + RL + '"/>' +
      '<g class="arm arm-l"><ellipse class="o" cx="56" cy="146" rx="11" ry="22" transform="rotate(14 56 146)" fill="' + RF + '"/><circle cx="52" cy="164" r="7" fill="' + RD + '"/></g>' +
      '<g class="arm arm-r"><ellipse class="o" cx="144" cy="146" rx="11" ry="22" transform="rotate(-14 144 146)" fill="' + RF + '"/><circle cx="148" cy="164" r="7" fill="' + RD + '"/></g>' +
      '<g class="head">' +
        '<g class="ear"><ellipse class="o" cx="58" cy="52" rx="15" ry="19" transform="rotate(-22 58 52)" fill="' + RF + '"/><ellipse cx="59" cy="54" rx="7" ry="10" transform="rotate(-22 59 54)" fill="' + RD + '"/></g>' +
        '<g class="ear"><ellipse class="o" cx="142" cy="52" rx="15" ry="19" transform="rotate(22 142 52)" fill="' + RF + '"/><ellipse cx="141" cy="54" rx="7" ry="10" transform="rotate(22 141 54)" fill="' + RD + '"/></g>' +
        '<path class="o" d="M48 84L32 92l17 7z" fill="' + RF + '"/><path class="o" d="M152 84l16 8-17 7z" fill="' + RF + '"/>' +
        '<ellipse class="o" cx="100" cy="80" rx="53" ry="41" fill="' + RF + '"/>' +
        '<ellipse cx="100" cy="56" rx="9" ry="14" fill="' + RL + '"/>' +
        '<path d="M50 76Q68 62 92 72L100 77L108 72Q132 62 150 76Q150 98 126 94Q108 92 100 86Q92 92 74 94Q50 98 50 76z" fill="' + RD + '"/>' +
        '<ellipse class="o2" cx="100" cy="101" rx="25" ry="17" fill="' + RL + '"/>' +
        '<ellipse cx="100" cy="92" rx="9" ry="6.5" fill="#2b2230"/><ellipse cx="97" cy="90" rx="3" ry="1.7" fill="#fff" opacity=".7"/>' +
        f('idle', '<g class="blink"><ellipse cx="80" cy="77" rx="9.5" ry="10.5" fill="#fff"/><ellipse cx="120" cy="77" rx="9.5" ry="10.5" fill="#fff"/>' +
          '<circle cx="82" cy="79" r="6" fill="#1c1624"/><circle cx="122" cy="79" r="6" fill="#1c1624"/><circle cx="84.5" cy="76" r="2.2" fill="#fff"/><circle cx="124.5" cy="76" r="2.2" fill="#fff"/></g>' +
          '<path class="o2" fill="none" d="M100 98v4M90 103q10 8 20 0"/>') +
        f('happy', '<path fill="none" stroke="#fff" stroke-width="5.5" stroke-linecap="round" d="M70 80q10-13 20 0M110 80q10-13 20 0"/>' +
          '<path class="o2" d="M88 102q12 22 24 0z" fill="#8a2f3a"/><ellipse cx="100" cy="112" rx="7" ry="4" fill="#ff8da1"/>') +
        f('wow', '<ellipse cx="80" cy="77" rx="11.5" ry="13" fill="#fff"/><ellipse cx="120" cy="77" rx="11.5" ry="13" fill="#fff"/>' +
          '<circle cx="80" cy="78" r="4" fill="#1c1624"/><circle cx="120" cy="78" r="4" fill="#1c1624"/>' +
          '<path fill="none" stroke="' + RL + '" stroke-width="4.5" stroke-linecap="round" d="M68 55q12-7 24 0M108 55q12-7 24 0"/><ellipse class="o2" cx="100" cy="108" rx="6" ry="8" fill="#8a2f3a"/>') +
        f('cheer', '<ellipse cx="80" cy="77" rx="10" ry="12" fill="#fff"/><ellipse cx="120" cy="77" rx="10" ry="12" fill="#fff"/>' +
          '<circle cx="81" cy="79" r="7" fill="#1c1624"/><circle cx="121" cy="79" r="7" fill="#1c1624"/><circle cx="84" cy="76" r="2.6" fill="#fff"/><circle cx="124" cy="76" r="2.6" fill="#fff"/>' +
          '<path fill="none" stroke="' + RL + '" stroke-width="4.5" stroke-linecap="round" d="M68 62l22-6M132 62l-22-6"/><path class="o2" fill="none" d="M100 98v4M92 106q8 6 16 0"/>') +
      '</g>');
  }

  /* ---------------- Кот Мурлыш (рыжий, полосатый) ---------------- */
  const CF = '#ff9a3c', CD = '#e06d17', CL = '#ffe9c9';
  function cat() {
    return svg(shadow +
      '<g class="tail"><path d="M140 176C186 182 192 132 164 112" fill="none" stroke="var(--line)" stroke-width="34" stroke-linecap="round"/>' +
      '<path d="M140 176C186 182 192 132 164 112" fill="none" stroke="' + CF + '" stroke-width="24" stroke-linecap="round"/>' +
      '<path d="M140 176C186 182 192 132 164 112" fill="none" stroke="' + CD + '" stroke-width="24" stroke-dasharray="8 14" stroke-dashoffset="-4"/></g>' +
      '<g class="feet"><ellipse class="o" cx="76" cy="185" rx="21" ry="10" fill="' + CF + '"/><ellipse class="o" cx="124" cy="185" rx="21" ry="10" fill="' + CF + '"/>' +
      '<path d="M68 187v5M76 187v5M84 187v5M116 187v5M124 187v5M132 187v5" stroke="' + CD + '" stroke-width="2.6" stroke-linecap="round"/></g>' +
      '<path class="o" d="M54 158C50 118 72 102 100 102s50 16 46 56c-2 26-22 34-46 34s-44-8-46-34z" fill="' + CF + '"/>' +
      '<ellipse cx="100" cy="156" rx="25" ry="30" fill="' + CL + '"/>' +
      '<path d="M58 132q9 2 13 9M57 148q9 1 14 8M142 132q-9 2-13 9M143 148q-9 1-14 8" fill="none" stroke="' + CD + '" stroke-width="5" stroke-linecap="round"/>' +
      '<g class="arm arm-l"><ellipse class="o" cx="56" cy="148" rx="11" ry="22" transform="rotate(12 56 148)" fill="' + CF + '"/><ellipse cx="54" cy="166" rx="8" ry="6" fill="' + CL + '"/></g>' +
      '<g class="arm arm-r"><ellipse class="o" cx="144" cy="148" rx="11" ry="22" transform="rotate(-12 144 148)" fill="' + CF + '"/><ellipse cx="146" cy="166" rx="8" ry="6" fill="' + CL + '"/></g>' +
      '<path class="o" d="M64 106Q100 124 136 106L140 118Q100 136 60 118z" fill="#e8404f"/><circle class="o" cx="100" cy="128" r="8" fill="#ffd23f"/><path d="M96 128h8" stroke="var(--line)" stroke-width="2.6"/>' +
      '<g class="head">' +
        '<path class="o" d="M56 52L50 12l38 22z" fill="' + CF + '"/><path d="M60 42l-3-17 17 10z" fill="#ffb0b8"/>' +
        '<path class="o" d="M144 52l6-40-38 22z" fill="' + CF + '"/><path d="M140 42l3-17-17 10z" fill="#ffb0b8"/>' +
        '<path class="o" d="M50 78L34 86l16 8z" fill="' + CF + '"/><path class="o" d="M150 78l16 8-16 8z" fill="' + CF + '"/>' +
        '<ellipse class="o" cx="100" cy="70" rx="52" ry="42" fill="' + CF + '"/>' +
        '<path d="M100 31v13M87 33l3 12M113 33l-3 12" stroke="' + CD + '" stroke-width="5" stroke-linecap="round" fill="none"/>' +
        '<ellipse cx="80" cy="46" rx="14" ry="6" transform="rotate(-22 80 46)" fill="#fff" opacity=".3"/>' +
        '<ellipse cx="100" cy="87" rx="27" ry="18" fill="' + CL + '"/>' +
        '<path class="o2" d="M93 76h14l-7 8z" fill="#ff6f91"/>' +
        '<path d="M70 86l-24-4M70 92l-24 3M130 86l24-4M130 92l24 3" stroke="var(--line)" stroke-width="2.6" stroke-linecap="round"/>' +
        f('idle', '<g class="blink"><ellipse class="o2" cx="79" cy="62" rx="13" ry="15" fill="#fff"/><ellipse class="o2" cx="121" cy="62" rx="13" ry="15" fill="#fff"/>' +
          '<circle cx="81" cy="64" r="8.5" fill="#53c46a"/><circle cx="123" cy="64" r="8.5" fill="#53c46a"/><circle cx="81" cy="64" r="5" fill="#1f1424"/><circle cx="123" cy="64" r="5" fill="#1f1424"/>' +
          '<circle cx="84" cy="60" r="2.4" fill="#fff"/><circle cx="126" cy="60" r="2.4" fill="#fff"/></g>' +
          '<path class="o2" fill="none" d="M100 84v5M100 89q-7 7-14 2M100 89q7 7 14 2"/>') +
        f('happy', '<path class="o" fill="none" d="M66 66q13-17 26 0M108 66q13-17 26 0"/>' +
          '<path class="o2" d="M88 90q12 22 24 0z" fill="#8a2f3a"/><ellipse cx="100" cy="100" rx="7" ry="4" fill="#ff8da1"/>') +
        f('wow', '<ellipse class="o2" cx="79" cy="62" rx="14.5" ry="17" fill="#fff"/><ellipse class="o2" cx="121" cy="62" rx="14.5" ry="17" fill="#fff"/>' +
          '<circle cx="79" cy="63" r="5" fill="#1f1424"/><circle cx="121" cy="63" r="5" fill="#1f1424"/>' +
          '<path class="o2" fill="none" d="M64 38q15-9 30 0M106 38q15-9 30 0"/><ellipse class="o2" cx="100" cy="95" rx="6" ry="8" fill="#8a2f3a"/>') +
        f('cheer', '<ellipse class="o2" cx="79" cy="62" rx="13" ry="15" fill="#fff"/><ellipse class="o2" cx="121" cy="62" rx="13" ry="15" fill="#fff"/>' +
          '<circle cx="80" cy="64" r="9" fill="#53c46a"/><circle cx="122" cy="64" r="9" fill="#53c46a"/><circle cx="80" cy="64" r="5.5" fill="#1f1424"/><circle cx="122" cy="64" r="5.5" fill="#1f1424"/><circle cx="83" cy="60" r="2.4" fill="#fff"/><circle cx="125" cy="60" r="2.4" fill="#fff"/>' +
          '<path class="o2" fill="none" d="M66 44l24-7M134 44l-24-7M100 84v5M92 94q8 5 16 0"/>') +
        f('oops', '<path class="o2" fill="none" d="M69 62q10-9 20 0M111 62q10-9 20 0"/>' +
          '<path class="o2" fill="none" d="M88 94q6-6 12 0t12 0"/><path class="o2" fill="none" d="M74 74h0"/>' +
          '<ellipse cx="66" cy="76" rx="7" ry="4.5" fill="#ff7a8a" opacity=".6"/><ellipse cx="134" cy="76" rx="7" ry="4.5" fill="#ff7a8a" opacity=".6"/>') +
        '<g class="stars-spin"><path class="st" d="M52 24l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f"/><path class="st" d="M148 22l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f"/><path class="st" d="M100 8l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="#ffd23f"/></g>' +
      '</g>');
  }

  /* ---------------- Мышонок Пискун (белый, большие уши) ---------------- */
  const MF = '#fffaf1', MP = '#ffb3c6';
  function mouse() {
    return svg(shadow +
      '<g class="tail"><path d="M66 178C30 186 18 150 40 130" fill="none" stroke="var(--line)" stroke-width="16" stroke-linecap="round"/>' +
      '<path d="M66 178C30 186 18 150 40 130" fill="none" stroke="' + MP + '" stroke-width="8" stroke-linecap="round"/></g>' +
      '<g class="feet"><ellipse class="o" cx="80" cy="186" rx="17" ry="9" fill="' + MP + '"/><ellipse class="o" cx="120" cy="186" rx="17" ry="9" fill="' + MP + '"/></g>' +
      '<path class="o" d="M62 152C60 126 78 114 100 114s40 12 38 38c-2 26-18 36-38 36s-36-10-38-36z" fill="' + MF + '"/>' +
      '<ellipse cx="100" cy="160" rx="20" ry="22" fill="#ffe3ec"/>' +
      '<path class="o" d="M70 122Q100 140 130 122L132 134Q100 152 68 134z" fill="#7d62ff"/><path class="o" d="M112 138l12 24-14 4-8-22z" fill="#6a4ff0"/>' +
      '<g class="arm arm-l"><ellipse class="o" cx="60" cy="146" rx="9" ry="19" transform="rotate(16 60 146)" fill="' + MF + '"/></g>' +
      '<g class="arm arm-r"><ellipse class="o" cx="140" cy="146" rx="9" ry="19" transform="rotate(-16 140 146)" fill="' + MF + '"/></g>' +
      '<g class="head">' +
        '<g class="ear"><circle class="o" cx="54" cy="52" r="29" fill="' + MF + '"/><circle cx="54" cy="53" r="19" fill="' + MP + '"/></g>' +
        '<g class="ear"><circle class="o" cx="146" cy="52" r="29" fill="' + MF + '"/><circle cx="146" cy="53" r="19" fill="' + MP + '"/></g>' +
        '<ellipse class="o" cx="100" cy="88" rx="42" ry="36" fill="' + MF + '"/>' +
        '<ellipse cx="82" cy="66" rx="12" ry="6" transform="rotate(-22 82 66)" fill="#fff" opacity=".7"/>' +
        '<circle cx="68" cy="98" r="7" fill="#ff9cb4" opacity=".6"/><circle cx="132" cy="98" r="7" fill="#ff9cb4" opacity=".6"/>' +
        '<ellipse class="o2" cx="100" cy="94" rx="6.5" ry="5" fill="#ff6f91"/>' +
        '<path d="M70 96l-24-5M70 102l-24 4M130 96l24-5M130 102l24 4" stroke="var(--line)" stroke-width="2.6" stroke-linecap="round"/>' +
        f('idle', '<g class="blink"><ellipse class="o2" cx="82" cy="78" rx="10" ry="12.5" fill="#fff"/><ellipse class="o2" cx="118" cy="78" rx="10" ry="12.5" fill="#fff"/>' +
          '<circle cx="84" cy="80" r="6.5" fill="#241a2e"/><circle cx="116" cy="80" r="6.5" fill="#241a2e"/><circle cx="86.5" cy="77" r="2.4" fill="#fff"/><circle cx="118.5" cy="77" r="2.4" fill="#fff"/></g>' +
          '<path class="o2" fill="none" d="M100 99v3M91 104q9 8 18 0"/><path class="o2" d="M96 106h8v7h-8z" fill="#fff"/>') +
        f('happy', '<path class="o" fill="none" d="M72 80q10-14 20 0M108 80q10-14 20 0"/>' +
          '<path class="o2" d="M88 103q12 20 24 0z" fill="#8a2f3a"/><path class="o2" d="M95 103h10v7H95z" fill="#fff"/>') +
        f('wow', '<ellipse class="o2" cx="82" cy="77" rx="11.5" ry="14.5" fill="#fff"/><ellipse class="o2" cx="118" cy="77" rx="11.5" ry="14.5" fill="#fff"/>' +
          '<circle cx="82" cy="78" r="4.5" fill="#241a2e"/><circle cx="118" cy="78" r="4.5" fill="#241a2e"/>' +
          '<path class="o2" fill="none" d="M70 55q12-7 24 0M106 55q12-7 24 0"/><ellipse class="o2" cx="100" cy="108" rx="5.5" ry="7" fill="#8a2f3a"/>') +
        f('cheer', '<ellipse class="o2" cx="82" cy="78" rx="10.5" ry="13" fill="#fff"/><ellipse class="o2" cx="118" cy="78" rx="10.5" ry="13" fill="#fff"/>' +
          '<circle cx="83" cy="80" r="7.5" fill="#241a2e"/><circle cx="117" cy="80" r="7.5" fill="#241a2e"/><circle cx="86" cy="77" r="2.8" fill="#fff"/><circle cx="120" cy="77" r="2.8" fill="#fff"/>' +
          '<path class="o2" fill="none" d="M70 62l22-6M130 62l-22-6M100 99v3M92 106q8 5 16 0"/>') +
      '</g>');
  }

  /* ---------------- Предметы ---------------- */
  const cheese = '<svg viewBox="0 0 100 80" aria-hidden="true" focusable="false"><path class="o" d="M6 66V42L60 14l34 16v36z" fill="#ffd23f"/><path class="o" d="M6 42L60 14l34 16-54 24z" fill="#ffe680"/>' +
    '<path d="M40 54l54-24v36H40z" fill="#ffc21a"/><path class="o" fill="none" d="M6 42l34 12v12H6M40 54l54-24"/>' +
    '<ellipse cx="20" cy="58" rx="5" ry="4" fill="#e9a400"/><ellipse cx="62" cy="52" rx="6" ry="5" fill="#e0a000"/><ellipse cx="80" cy="44" rx="4" ry="3.5" fill="#e0a000"/></svg>';
  const yarn = '<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><circle class="o" cx="30" cy="30" r="24" fill="#6fc3ff"/>' +
    '<path d="M12 22q18 8 36-2M10 32q20 10 40 0M14 44q16 6 32-4" fill="none" stroke="#3a8fe0" stroke-width="3.6" stroke-linecap="round"/><path d="M48 36q10 6 8 16" fill="none" stroke="var(--line)" stroke-width="3.4" stroke-linecap="round"/></svg>';

  /* ---------------- Сцены внутри окошка (за героями) ---------------- */
  const sceneForest = '<svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    '<circle cx="312" cy="30" r="17" fill="#ffd23f" stroke="#e0a000" stroke-width="3"/>' +
    '<g fill="#fff" opacity=".95"><ellipse cx="60" cy="30" rx="26" ry="10"/><ellipse cx="78" cy="24" rx="16" ry="10"/><ellipse cx="236" cy="48" rx="22" ry="8"/><ellipse cx="250" cy="43" rx="13" ry="8"/></g>' +
    '<path d="M0 98Q60 62 130 92T250 86T360 90V150H0z" fill="#a9e08f" stroke="#5aa35a" stroke-width="3"/>' +
    '<g stroke="#2d6e3c" stroke-width="3" stroke-linejoin="round"><path d="M28 98l-14 0 14-34 14 34z" fill="#37a05a"/><path d="M28 86l-12 0 12-26 12 26z" fill="#41b266"/><path d="M62 104l-12 0 12-30 12 30z" fill="#37a05a"/></g>' +
    '<g stroke="#5c3418" stroke-width="3" stroke-linejoin="round"><rect x="168" y="70" width="46" height="34" rx="3" fill="#d4934f"/><path d="M162 72l29-26 29 26z" fill="#b5502f"/><rect x="198" y="48" width="9" height="14" fill="#c46a3c"/><rect x="184" y="84" width="14" height="20" rx="2" fill="#7a4220"/><rect x="172" y="78" width="9" height="9" fill="#ffe27a"/><rect x="201" y="78" width="9" height="9" fill="#ffe27a"/></g>' +
    '<path d="M0 118Q90 102 180 116T360 112V150H0z" fill="#63c860" stroke="#3a8c43" stroke-width="3"/>' +
    '<g><circle cx="26" cy="132" r="4" fill="#ff6f91"/><circle cx="46" cy="138" r="4" fill="#ffd23f"/><circle cx="322" cy="130" r="4" fill="#ff6f91"/><circle cx="296" cy="140" r="4" fill="#fff"/></g></svg>';
  const sceneCats = '<svg viewBox="0 0 360 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
    '<g stroke="#5a3340" stroke-width="3" stroke-linejoin="round"><rect x="262" y="12" width="64" height="52" rx="5" fill="#b9e6ff"/><path d="M294 12v52M262 38h64" stroke-width="3"/><path d="M256 10h76v8H256z" fill="#ff7a8a"/>' +
    '<path d="M258 18q8 22 2 46h16q-6-24 0-46z" fill="#ff9ca8"/><path d="M330 18q-8 22-2 46h-16q6-24 0-46z" fill="#ff9ca8"/>' +
    '<rect x="116" y="18" width="46" height="36" rx="4" fill="#ffe8a3"/><circle cx="139" cy="36" r="9" fill="#ff9a3c"/></g>' +
    '<path d="M0 112h360v12H0z" fill="#fff3df" stroke="#5a3340" stroke-width="3"/>' +
    '<path d="M0 124h360v26H0z" fill="#e0a265" stroke="#5a3340" stroke-width="3"/><path d="M0 136h360M60 124v26M170 136v14M280 124v26" stroke="#b9794a" stroke-width="3"/>' +
    '<path d="M10 112q0-30 26-30t26 30z" fill="#3b2230" stroke="#5a3340" stroke-width="3"/><path d="M4 112h64" stroke="#5a3340" stroke-width="3"/></svg>';

  /* ---------------- Фоны на весь экран ---------------- */
  const bgForest =
    '<div class="sky"></div>' +
    '<div class="sun"><svg viewBox="0 0 120 120" aria-hidden="true"><g class="rays" stroke="#ffd23f" stroke-width="7" stroke-linecap="round"><path d="M60 6v14M60 100v14M6 60h14M100 60h14M22 22l10 10M88 88l10 10M98 22L88 32M32 88L22 98"/></g><circle cx="60" cy="60" r="30" fill="#ffe14d" stroke="#f0a500" stroke-width="4"/><ellipse cx="50" cy="50" rx="10" ry="6" transform="rotate(-30 50 50)" fill="#fff" opacity=".6"/></svg></div>' +
    '<div class="cloud c1"><svg viewBox="0 0 120 50"><path d="M14 44a14 14 0 0 1 4-27 20 20 0 0 1 38-6 18 18 0 0 1 34 8 14 14 0 0 1 14 25z" fill="#fff" stroke="#9cc9e8" stroke-width="3"/></svg></div>' +
    '<div class="cloud c2"><svg viewBox="0 0 120 50"><path d="M14 44a14 14 0 0 1 4-27 20 20 0 0 1 38-6 18 18 0 0 1 34 8 14 14 0 0 1 14 25z" fill="#fff" stroke="#9cc9e8" stroke-width="3"/></svg></div>' +
    '<div class="cloud c3"><svg viewBox="0 0 120 50"><path d="M14 44a14 14 0 0 1 4-27 20 20 0 0 1 38-6 18 18 0 0 1 34 8 14 14 0 0 1 14 25z" fill="#fff" stroke="#9cc9e8" stroke-width="3"/></svg></div>' +
    '<div class="layer far"><svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice"><path d="M0 120Q70 60 150 110T300 90T400 110V220H0z" fill="#b6e79c" stroke="#6fb26c" stroke-width="3"/>' +
      '<g stroke="#4d9a5a" stroke-width="3" stroke-linejoin="round" fill="#5fbf78"><path d="M310 96l-9 0 9-24 9 24z"/><path d="M332 100l-8 0 8-20 8 20z"/><path d="M50 108l-8 0 8-20 8 20z"/></g></svg></div>' +
    '<div class="layer mid"><svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMax slice"><path d="M0 130Q90 80 190 128T400 110V220H0z" fill="#86d86d" stroke="#3f9a4a" stroke-width="3"/>' +
      '<g stroke="#2d6e3c" stroke-width="3" stroke-linejoin="round"><path d="M34 128l-20 0 20-48 20 48z" fill="#34a158"/><path d="M34 106l-17 0 17-38 17 38z" fill="#43b869"/><path d="M78 134l-16 0 16-38 16 38z" fill="#34a158"/>' +
      '<path d="M360 118l-18 0 18-44 18 44z" fill="#34a158"/><path d="M360 98l-15 0 15-34 15 34z" fill="#43b869"/></g>' +
      '<g stroke="#5c3418" stroke-width="3.5" stroke-linejoin="round"><rect x="236" y="92" width="68" height="46" rx="4" fill="#d89a55"/><path d="M228 96l42-38 42 38z" fill="#b8532f"/><rect x="288" y="62" width="12" height="20" fill="#c46a3c"/>' +
      '<rect x="262" y="108" width="18" height="30" rx="3" fill="#7a4220"/><rect x="244" y="102" width="12" height="12" fill="#ffe27a"/><rect x="286" y="102" width="12" height="12" fill="#ffe27a"/><path d="M236 108h68M236 122h68" stroke-width="2.5"/></g>' +
      '<g class="smoke" fill="#fff" opacity=".85"><circle cx="294" cy="52" r="6"/><circle cx="300" cy="42" r="8"/><circle cx="308" cy="30" r="9"/></g></svg></div>' +
    '<div class="layer near"><svg viewBox="0 0 400 140" preserveAspectRatio="xMidYMax slice"><path d="M0 70Q100 30 210 66T400 56V140H0z" fill="#54c35a" stroke="#2f8c3d" stroke-width="3"/>' +
      '<g stroke="#2f6e2f" stroke-width="2.5"><path d="M40 92v-16M36 80q4-8 8 0" fill="none" stroke-linecap="round"/></g>' +
      '<g><circle cx="40" cy="78" r="6" fill="#ff6f91" stroke="#c43a63" stroke-width="2.5"/><circle cx="92" cy="96" r="5" fill="#ffd23f" stroke="#c99600" stroke-width="2.5"/><circle cx="330" cy="86" r="6" fill="#fff" stroke="#9aa" stroke-width="2.5"/><circle cx="372" cy="104" r="5" fill="#ff6f91" stroke="#c43a63" stroke-width="2.5"/></g>' +
      '<g stroke="#5c3418" stroke-width="3" stroke-linejoin="round"><path d="M150 100q0-18 20-18t20 18z" fill="#ff5b5b"/><rect x="164" y="100" width="12" height="14" rx="3" fill="#f6e6c6"/><circle cx="162" cy="92" r="3" fill="#fff" stroke="none"/><circle cx="176" cy="88" r="3" fill="#fff" stroke="none"/></g></svg></div>';

  const bgCats =
    '<div class="wall"></div>' +
    '<div class="lamp"><svg viewBox="0 0 80 140" aria-hidden="true"><path d="M40 0v52" stroke="#5a3340" stroke-width="4"/><path d="M12 100Q14 56 40 52t28 48z" fill="#ffcf5a" stroke="#5a3340" stroke-width="4" stroke-linejoin="round"/><ellipse cx="40" cy="102" rx="30" ry="7" fill="#fff3b0" stroke="#5a3340" stroke-width="4"/></svg></div>' +
    '<div class="frame"><svg viewBox="0 0 90 76" aria-hidden="true"><rect x="3" y="3" width="84" height="70" rx="6" fill="#ffd9a0" stroke="#5a3340" stroke-width="4"/><rect x="11" y="11" width="68" height="54" rx="3" fill="#bde9ff" stroke="#5a3340" stroke-width="3"/><circle cx="58" cy="28" r="9" fill="#ffd23f" stroke="#5a3340" stroke-width="3"/><path d="M11 65l22-24 18 16 12-10 16 18z" fill="#6fcf7a" stroke="#5a3340" stroke-width="3" stroke-linejoin="round"/></svg></div>' +
    '<div class="window"><svg viewBox="0 0 120 150" aria-hidden="true"><rect x="12" y="14" width="96" height="120" rx="6" fill="#bde9ff" stroke="#5a3340" stroke-width="4"/><path d="M60 14v120M12 74h96" stroke="#5a3340" stroke-width="4"/><circle cx="84" cy="40" r="11" fill="#ffd23f" stroke="#5a3340" stroke-width="3"/>' +
      '<g class="curt"><path d="M4 8h112v10H4z" fill="#ff7a8a" stroke="#5a3340" stroke-width="4" stroke-linejoin="round"/><path d="M8 18q12 40 0 100h22q-14-60 0-100z" fill="#ff9ca8" stroke="#5a3340" stroke-width="4" stroke-linejoin="round"/><path d="M112 18q-12 40 0 100H90q14-60 0-100z" fill="#ff9ca8" stroke="#5a3340" stroke-width="4" stroke-linejoin="round"/></g></svg></div>' +
    '<div class="floor"><div class="plank"></div></div>' +
    '<div class="base"><svg class="hole" viewBox="0 0 80 52" aria-hidden="true"><path d="M5 52q0-46 35-46t35 46z" fill="#3b2230" stroke="#5a3340" stroke-width="4" stroke-linejoin="round"/><ellipse cx="40" cy="48" rx="20" ry="3" fill="#6b3f50"/></svg></div>' +
    '<div class="rug"><svg viewBox="0 0 200 40" aria-hidden="true"><ellipse cx="100" cy="20" rx="96" ry="17" fill="#7d62ff" stroke="#5a3340" stroke-width="4"/><ellipse cx="100" cy="20" rx="66" ry="10" fill="#a592ff"/></svg></div>' +
    '<div class="bgcheese">' + cheese + '</div>';

  /* ---------------- Сборка ---------------- */
  function ch(kind, extra) { return '<div class="ch ' + kind + '" data-role="' + kind + '" data-mood="idle"' + (extra || '') + '>' + ({ bear: bear, raccoon: raccoon, cat: cat, mouse: mouse })[kind]() + '</div>'; }

  const WORLDS = {
    forest: { title: 'Лесная сказка', hint: 'Медведь и енотик', roles: ['bear', 'raccoon'], host: 'bear' },
    cats:   { title: 'Кошки-мышки', hint: 'Кот и мышонок', roles: ['mouse', 'cat'], host: 'mouse' },
    classic:{ title: 'Классика', hint: 'Дракончик', roles: [], host: 'dragon' }
  };
  // какое настроение у героя при каком «действии» на сцене
  const ACT_MOODS = {
    forest: { idle: { bear: 'idle', raccoon: 'idle' }, correct: { bear: 'happy', raccoon: 'happy' }, wrong: { bear: 'cheer', raccoon: 'wow' }, party: { bear: 'happy', raccoon: 'happy' }, listen: { bear: 'idle', raccoon: 'wow' } },
    cats:   { idle: { mouse: 'idle', cat: 'idle' }, correct: { mouse: 'happy', cat: 'wow' }, wrong: { mouse: 'cheer', cat: 'oops' }, party: { mouse: 'happy', cat: 'happy' }, listen: { mouse: 'idle', cat: 'idle' } }
  };

  function stage(world, opts) {
    opts = opts || {};
    const cls = 'stage w-' + world + (opts.big ? ' big' : '') + (opts.game ? ' game' : '');
    let inner = '<div class="scene">' + (world === 'forest' ? sceneForest : sceneCats) + '</div>';
    if (world === 'forest') inner += ch('bear') + ch('raccoon');
    else inner += '<div class="prop cheese">' + cheese + '</div><div class="prop yarn">' + yarn + '</div>' + ch('mouse') + ch('cat');
    if (opts.bubble) inner += '<div class="bubble stage-bubble pop" id="bubble">' + opts.bubble + '</div>';
    return '<div class="' + cls + '" data-act="' + (opts.act || 'idle') + '" data-world="' + world + '">' + inner + '</div>';
  }
  function setAct(root, act) {
    const st = root.classList && root.classList.contains('stage') ? root : root.querySelector('.stage');
    if (!st) return;
    const w = st.dataset.world, map = (ACT_MOODS[w] || {})[act] || (ACT_MOODS[w] || {}).idle || {};
    st.dataset.act = act;
    st.querySelectorAll('.ch').forEach(function (c) { c.dataset.mood = map[c.dataset.role] || 'idle'; });
    // перезапуск анимаций действия
    st.classList.remove('replay'); void st.offsetWidth; st.classList.add('replay');
  }
  function host(world, mood) { const k = WORLDS[world].host; return '<div class="ch host ' + k + '" data-role="' + k + '" data-mood="' + (mood || 'idle') + '">' + ({ bear: bear, mouse: mouse })[k]() + '</div>'; }
  function preview(world) {
    if (world === 'classic') return '<div class="wp wp-classic"></div>';
    const k = WORLDS[world].host === 'bear' ? 'bear' : 'mouse';
    const second = world === 'forest' ? 'raccoon' : 'cat';
    return '<div class="wp wp-' + world + '"><div class="ch ' + second + ' p2" data-role="' + second + '" data-mood="idle">' + ({ raccoon: raccoon, cat: cat })[second]() + '</div>' +
      '<div class="ch ' + k + ' p1" data-role="' + k + '" data-mood="idle">' + ({ bear: bear, mouse: mouse })[k]() + '</div></div>';
  }
  // слои холмов повторяются зеркально, чтобы фон выглядел цельным и на широком экране
  function strips(html) {
    return html.replace(/<div class="layer (\w+)">(<svg[\s\S]*?<\/svg>)<\/div>/g, function (_, name, svgStr) {
      let row = '';
      for (let i = 0; i < 5; i++) row += i % 2 === 0 ? svgStr.replace('<svg ', '<svg class="flip" ') : svgStr;
      return '<div class="layer ' + name + '"><div class="strip">' + row + '</div></div>';
    });
  }
  function bg(world) { return world === 'forest' ? strips(bgForest) : bgCats; }

  window.KE = { WORLDS: WORLDS, stage: stage, setAct: setAct, host: host, preview: preview, bg: bg, ch: ch, svgs: { bear: bear, raccoon: raccoon, cat: cat, mouse: mouse, cheese: cheese, yarn: yarn } };
})();
