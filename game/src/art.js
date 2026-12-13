// Hand-drawn-in-code art: every card illustration and creature is an inline SVG,
// so the game ships no image files and makes no network requests.

const P = {
  shears:'<circle cx="34" cy="74" r="11"/><circle cx="66" cy="74" r="11"/><path d="M40 66 L72 14 M60 66 L28 14"/><circle cx="50" cy="46" r="4" fill="#fff8"/>',
  shield:'<path d="M50 8 L82 18 V48 C82 72 68 86 50 94 C32 86 18 72 18 48 V18 Z"/><path d="M50 18 V84 M28 34 H72"/>',
  lantern:'<path d="M50 6 v10 M34 20 h32 l6 12 v38 l-8 12 H36 l-8-12 V32 Z"/><circle cx="50" cy="52" r="13" fill="#ffe9a8"/><path d="M38 32 v44 M62 32 v44"/>',
  branch:'<path d="M50 94 C50 60 46 40 30 22 M50 70 C62 58 70 48 76 30 M50 52 C40 46 34 40 28 34"/><circle cx="28" cy="18" r="9"/><circle cx="78" cy="26" r="10"/><circle cx="58" cy="12" r="7"/>',
  shard:'<path d="M52 4 L76 38 L58 96 L30 62 L22 26 Z"/><path d="M52 4 L46 48 L58 96 M22 26 L46 48 L76 38"/>',
  hail:'<path d="M22 34 a16 14 0 0 1 30-10 a18 15 0 0 1 28 12 a12 10 0 0 1-6 12 H28 a12 12 0 0 1-6-14Z"/><path d="M30 60 l-6 14 M50 60 l-6 14 M70 60 l-6 14"/><circle cx="24" cy="86" r="4"/><circle cx="46" cy="88" r="4"/><circle cx="66" cy="86" r="4"/>',
  trellis:'<path d="M24 94 V18 M50 94 V10 M76 94 V18 M14 34 H86 M14 58 H86 M14 80 H86"/><path d="M24 80 C40 66 34 44 50 34 C66 24 62 58 76 44" stroke="#9fe8b0"/>',
  drop:'<path d="M50 6 C62 28 78 42 78 62 a28 28 0 0 1-56 0 C22 42 38 28 50 6Z"/><path d="M38 66 a12 12 0 0 0 10 12"/>',
  leaf:'<path d="M84 14 C44 16 18 40 16 84 C60 82 84 56 84 14Z"/><path d="M20 80 C38 56 56 38 80 20"/>',
  thorn:'<path d="M50 96 C48 66 52 36 50 8"/><path d="M50 76 L24 62 L48 58 M50 58 L78 44 L52 40 M50 38 L26 26 L48 22 M50 22 L72 12"/>',
  bee:'<ellipse cx="50" cy="58" rx="22" ry="28"/><path d="M30 48 h40 M29 66 h42"/><ellipse cx="28" cy="28" rx="17" ry="9" transform="rotate(-28 28 28)" fill="#fff7"/><ellipse cx="72" cy="28" rx="17" ry="9" transform="rotate(28 72 28)" fill="#fff7"/><circle cx="43" cy="42" r="3" fill="#123"/><circle cx="57" cy="42" r="3" fill="#123"/>',
  ladder:'<path d="M32 96 L42 6 M68 96 L58 6 M40 24 h20 M38 44 h24 M36 64 h28 M34 82 h32"/>',
  flask:'<path d="M42 8 h16 M46 8 v22 L26 74 a10 10 0 0 0 9 14 h30 a10 10 0 0 0 9-14 L54 30 V8"/><path d="M32 66 h36" /><circle cx="44" cy="76" r="4"/><circle cx="58" cy="70" r="3"/>',
  scare:'<circle cx="50" cy="26" r="15"/><path d="M22 18 h56 M36 18 l6-12 h16 l6 12 M50 41 v50 M16 54 L84 46 M30 91 L50 70 L72 91"/><circle cx="44" cy="24" r="2.5" fill="#123"/><circle cx="56" cy="24" r="2.5" fill="#123"/><path d="M42 33 h16"/>',
  apple:'<path d="M50 30 C38 16 14 24 14 50 C14 78 34 94 50 88 C66 94 86 78 86 50 C86 24 62 16 50 30Z"/><path d="M50 28 C50 16 56 10 66 6"/><path d="M54 18 C66 8 80 12 84 12 C82 26 68 30 54 18Z" fill="#8fe3a0"/>',
  moon:'<path d="M70 8 A42 42 0 1 0 92 70 A34 34 0 0 1 70 8Z"/><path d="M76 22 l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z" fill="#fff3b0"/>',
  glass:'<path d="M18 92 V44 L50 12 L82 44 V92 Z"/><path d="M18 44 h64 M50 12 v80 M34 92 V30 M66 92 V30 M34 66 h32"/>',
  roots:'<path d="M50 8 v34 M50 42 C36 50 26 62 20 88 M50 42 C46 62 48 76 42 94 M50 42 C64 50 74 62 82 86 M50 42 C56 60 54 78 62 94"/><circle cx="50" cy="8" r="5"/>',
  flower:'<g><ellipse cx="50" cy="24" rx="11" ry="18"/><ellipse cx="50" cy="24" rx="11" ry="18" transform="rotate(72 50 50)"/><ellipse cx="50" cy="24" rx="11" ry="18" transform="rotate(144 50 50)"/><ellipse cx="50" cy="24" rx="11" ry="18" transform="rotate(216 50 50)"/><ellipse cx="50" cy="24" rx="11" ry="18" transform="rotate(288 50 50)"/></g><circle cx="50" cy="50" r="11" fill="#ffe9a8"/>',
  mirror:'<ellipse cx="50" cy="42" rx="28" ry="34"/><path d="M50 76 v16 M38 92 h24 M36 58 L62 22 M44 64 L68 32"/>',
  basket:'<path d="M14 44 h72 l-8 46 H22 Z"/><path d="M26 44 C30 18 70 18 74 44 M14 62 h68 M34 44 l4 46 M66 44 l-4 46"/><circle cx="38" cy="34" r="9"/><circle cx="60" cy="32" r="10"/>',
  bell:'<path d="M50 12 a8 8 0 0 1 8 8 C70 28 74 42 74 62 l6 12 H20 l6-12 C26 42 30 28 42 20 a8 8 0 0 1 8-8Z"/><circle cx="50" cy="86" r="7"/>',
  heart:'<path d="M50 88 C18 62 12 40 22 24 C32 10 48 14 50 26 C52 14 68 10 78 24 C88 40 82 62 50 88Z"/><path d="M50 26 C48 44 54 58 50 84" stroke="#9fe8b0"/>',
  saw:'<path d="M10 30 L78 18 L84 44 L76 40 L72 50 L64 44 L60 54 L52 48 L48 58 L40 52 L36 62 L28 56 L24 66 L16 58 Z"/><path d="M78 18 l14 8-6 24-12-4"/>',
  sun:'<circle cx="50" cy="50" r="20" fill="#ffe9a8"/><path d="M50 6 v14 M50 80 v14 M6 50 h14 M80 50 h14 M18 18 l10 10 M72 72 l10 10 M82 18 L72 28 M28 72 L18 82"/>',
  seed:'<path d="M50 94 C26 78 20 44 50 10 C80 44 74 78 50 94Z"/><path d="M50 88 C50 62 44 44 50 20"/>',
  snow:'<path d="M50 6 v88 M12 28 l76 44 M88 28 L12 72 M50 6 l-10 12 M50 6 l10 12 M50 94 l-10-12 M50 94 l10-12"/>',
  tree:'<path d="M50 96 V52 M50 66 C36 60 28 48 24 34 M50 58 C64 52 72 42 78 28 M50 52 V24"/><circle cx="50" cy="22" r="17"/><circle cx="26" cy="36" r="13"/><circle cx="76" cy="32" r="14"/><circle cx="40" cy="14" r="4" fill="#c9f4ff"/><circle cx="66" cy="40" r="4" fill="#c9f4ff"/><circle cx="30" cy="48" r="4" fill="#c9f4ff"/>',
  storm:'<path d="M24 40 a18 15 0 0 1 34-12 a20 16 0 0 1 28 14 a12 11 0 0 1-8 12 H30 a13 13 0 0 1-6-14Z"/><path d="M54 52 L38 80 h12 L42 98 L72 66 H58 L68 52Z" fill="#ffe9a8"/>',
  clock:'<circle cx="50" cy="52" r="38"/><path d="M50 52 V28 M50 52 L68 62 M38 8 h24"/>',
  coin:'<circle cx="50" cy="50" r="38"/><circle cx="50" cy="50" r="28"/><path d="M50 30 v40 M36 42 C44 34 58 34 64 42 M64 58 C56 66 42 66 36 58"/>',
  well:'<path d="M20 92 V56 h60 v36 M14 56 h72 M28 56 V26 M72 56 V26 M18 26 L50 8 L82 26 M50 18 v22"/><circle cx="50" cy="46" r="7"/>',
};

export function iconSVG(name, hue = 160, cls = '') {
  const body = P[name] || P.tree;
  return `<svg class="art ${cls}" viewBox="0 0 100 100" aria-hidden="true">
    <defs><linearGradient id="g${name}${hue}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="hsl(${hue} 72% 72%)"/><stop offset="1" stop-color="hsl(${(hue+55)%360} 78% 46%)"/>
    </linearGradient></defs>
    <g fill="hsl(${hue} 65% 58% / .28)" stroke="url(#g${name}${hue})" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${body}</g></svg>`;
}

export function cardArt(def) {
  const h = def.hue;
  let stars = '';
  for (let i = 0; i < 14; i++) {
    const x = (i * 37 + h) % 100, y = (i * 23 + 11) % 62, r = (i % 3) * .7 + .8;
    stars += `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.35 + (i % 4) * .15}"/>`;
  }
  return `<div class="card-art" style="background:
      radial-gradient(circle at 50% 88%, hsl(${h} 85% 62% / .55), transparent 58%),
      radial-gradient(circle at 18% 8%, hsl(${(h+70)%360} 80% 60% / .5), transparent 46%),
      linear-gradient(165deg, hsl(${h} 58% 22%), hsl(${(h+40)%360} 64% 10%) 72%)">
    <svg class="card-stars" viewBox="0 0 100 66" preserveAspectRatio="none">${stars}
      <path d="M0 58 Q25 44 48 56 T100 52 V66 H0Z" fill="hsl(${h} 50% 7% / .85)"/>
      <path d="M6 66 C8 50 4 42 0 34 M94 66 C92 48 97 40 100 32" stroke="hsl(${h} 45% 6%)" stroke-width="3" fill="none"/>
    </svg>${iconSVG(def.icon, h, 'card-icon')}</div>`;
}

const EYES = (x,y,gap=13,r=3.4,c='#ffe9a8') =>
  `<circle cx="${x-gap}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x+gap}" cy="${y}" r="${r}" fill="${c}"/>`;

export function creatureSVG(kind, hue) {
  const c = `hsl(${hue} 62% 58%)`, d = `hsl(${hue} 55% 26%)`, l = `hsl(${hue} 85% 78%)`;
  const bodies = {
    moth:`<ellipse cx="52" cy="72" rx="52" ry="30" fill="${c}" opacity=".5" transform="rotate(-24 52 72)"/>
      <ellipse cx="148" cy="72" rx="52" ry="30" fill="${c}" opacity=".5" transform="rotate(24 148 72)"/>
      <ellipse cx="62" cy="122" rx="38" ry="20" fill="${d}" opacity=".8" transform="rotate(20 62 122)"/>
      <ellipse cx="138" cy="122" rx="38" ry="20" fill="${d}" opacity=".8" transform="rotate(-20 138 122)"/>
      <circle cx="48" cy="66" r="13" fill="none" stroke="${l}" stroke-width="4"/><circle cx="152" cy="66" r="13" fill="none" stroke="${l}" stroke-width="4"/>
      <ellipse cx="100" cy="104" rx="19" ry="52" fill="${d}"/><circle cx="100" cy="52" r="20" fill="${d}"/>
      <path d="M90 36 C74 12 58 8 44 14 M110 36 C126 12 142 8 156 14" stroke="${l}" stroke-width="4" fill="none"/>${EYES(100,50,9,5)}
      <circle cx="100" cy="118" r="14" fill="#ffe9a8" opacity=".9"/>`,
    imp:`<path d="M62 178 C58 120 66 92 100 88 C134 92 142 120 138 178Z" fill="${d}"/>
      <circle cx="100" cy="64" r="34" fill="${c}"/><path d="M72 46 L38 22 L66 68 M128 46 L162 22 L134 68" fill="${c}"/>
      <path d="M78 36 C84 14 96 8 104 16 C96 22 94 30 96 38" fill="#7ed491"/>${EYES(100,60,13,5,'#1c1020')}
      <path d="M82 82 Q100 94 120 80" stroke="#1c1020" stroke-width="4" fill="none"/><path d="M90 86 l5 10 6-9" fill="#fff"/>
      <path d="M136 110 L172 74" stroke="${c}" stroke-width="13" stroke-linecap="round"/>
      <g transform="rotate(24 176 62)"><rect x="164" y="34" width="24" height="58" rx="9" fill="#9fe8c9" opacity=".85"/><rect x="171" y="16" width="10" height="22" fill="#9fe8c9"/></g>
      <path d="M64 112 L34 140" stroke="${c}" stroke-width="13" stroke-linecap="round"/>`,
    hound:`<ellipse cx="104" cy="122" rx="66" ry="36" fill="${d}"/>
      <path d="M44 104 L18 62 L52 76 L44 40 L74 68 L82 34 L98 66 L118 38 L122 72 L150 52 L142 84 L172 78 L150 104Z" fill="${c}"/>
      <circle cx="46" cy="96" r="30" fill="${d}"/><path d="M24 96 L-2 108 L24 122Z" fill="${d}"/>
      <path d="M34 72 L22 34 L58 58 M62 70 L70 30 L86 64" fill="${c}"/>${EYES(44,92,11,5,'#ffb3c9')}
      <path d="M8 112 l8 12 7-10 7 12" fill="#fff"/><path d="M166 108 C192 96 196 66 184 44" stroke="${c}" stroke-width="9" fill="none"/>
      <path d="M66 150 v34 M92 154 v32 M132 154 v32 M156 148 v34" stroke="${d}" stroke-width="13" stroke-linecap="round"/>`,
    wisp:`<path d="M100 12 C138 48 152 82 146 122 L128 104 L118 140 L100 116 L82 146 L70 108 L52 128 C44 80 62 44 100 12Z" fill="${c}" opacity=".82"/>
      <path d="M100 38 C122 64 130 90 126 118 L110 102 L100 128 L86 104 L72 120 C68 82 78 58 100 38Z" fill="${l}" opacity=".75"/>
      ${EYES(100,84,15,6,'#10263d')}<ellipse cx="100" cy="108" rx="7" ry="11" fill="#10263d"/>
      <path d="M40 60 l6 14 14 2-12 8 4 14-12-8-12 8 4-14-12-8 14-2Z M168 34 l4 10 10 2-9 6 3 10-8-6-9 6 3-10-9-6 10-2Z" fill="#dff6ff"/>`,
    scare:`<path d="M100 62 v122 M24 92 L176 76" stroke="#6b4a2a" stroke-width="9" stroke-linecap="round"/>
      <path d="M66 184 L76 84 L124 84 L136 184 L116 172 L100 188 L84 172Z" fill="${d}"/>
      <path d="M76 92 L24 98 L30 118 L78 112 M124 90 L176 82 L172 104 L122 110" fill="${d}"/>
      <circle cx="100" cy="56" r="30" fill="#e8cf9a"/><path d="M48 40 h104 L126 22 H74Z" fill="#3a2c1c"/><rect x="74" y="2" width="52" height="24" rx="4" fill="#3a2c1c"/>
      ${EYES(100,54,12,5,'#241407')}<path d="M80 74 h40 M86 68 v12 M100 68 v12 M114 68 v12" stroke="#241407" stroke-width="3.5"/>
      <path d="M24 98 l-14 18 M30 104 l-8 20 M176 86 l16 12 M170 96 l18 20" stroke="#e8cf9a" stroke-width="5"/>
      <circle cx="100" cy="122" r="7" fill="${l}"/><path d="M78 140 h44" stroke="${l}" stroke-width="4"/>`,
    snail:`<path d="M18 178 C30 146 70 140 112 144 L168 138 C186 136 192 160 184 178Z" fill="${c}"/>
      <circle cx="92" cy="92" r="66" fill="${d}"/><circle cx="92" cy="92" r="48" fill="none" stroke="${l}" stroke-width="7"/>
      <circle cx="92" cy="92" r="30" fill="none" stroke="${c}" stroke-width="7"/><circle cx="92" cy="92" r="13" fill="${l}"/>
      <path d="M92 26 V6 M70 34 L52 12 M114 34 L132 12" stroke="${l}" stroke-width="5"/>
      <path d="M168 140 C176 104 172 82 182 58 M152 142 C152 110 142 92 146 66" stroke="${c}" stroke-width="9" fill="none"/>
      <circle cx="184" cy="52" r="11" fill="${l}"/><circle cx="146" cy="60" r="11" fill="${l}"/>
      <circle cx="184" cy="52" r="4.5" fill="#0c2422"/><circle cx="146" cy="60" r="4.5" fill="#0c2422"/>`,
    widow:`<path d="M100 54 C66 84 54 132 44 188 L156 188 C146 132 134 84 100 54Z" fill="${d}"/>
      <path d="M72 96 C38 84 20 58 14 22 M70 122 C34 122 14 104 4 76 M128 96 C162 84 180 58 186 22 M130 122 C166 122 186 104 196 76" stroke="${d}" stroke-width="8" fill="none"/>
      <circle cx="100" cy="48" r="27" fill="#eadcf5"/><path d="M70 48 C68 10 132 10 130 48 L142 112 C118 92 82 92 58 112Z" fill="${c}" opacity=".55"/>
      ${EYES(100,48,11,4.5,'#2a1038')}<path d="M90 68 Q100 62 110 68" stroke="#2a1038" stroke-width="3.5" fill="none"/>
      <circle cx="100" cy="118" r="10" fill="${l}"/><path d="M100 128 v42" stroke="${l}" stroke-width="3"/>`,
    knight:`<path d="M62 188 L70 96 h60 l8 92Z" fill="#8d9bb5"/><path d="M70 96 h60 l4 40 H66Z" fill="#c3cede"/>
      <circle cx="100" cy="58" r="40" fill="${c}"/><path d="M100 20 C100 6 110 2 124 0" stroke="#5a3a20" stroke-width="7" fill="none"/>
      <path d="M104 14 C126 0 148 6 154 6 C150 30 126 36 104 14Z" fill="#7ed491"/>
      <rect x="66" y="50" width="68" height="13" rx="6" fill="#2c3444"/>${EYES(100,56,15,4.5)}
      <path d="M132 104 L192 40" stroke="#d9e2f2" stroke-width="7" stroke-linecap="round"/><path d="M192 40 l-20 2 8 16Z" fill="#d9e2f2"/>
      <path d="M28 84 L66 74 V128 C66 156 50 170 28 178 C12 164 8 120 28 84Z" fill="${d}"/><circle cx="38" cy="122" r="14" fill="${l}"/>
      <path d="M78 188 v-34 M122 188 v-34" stroke="#2c3444" stroke-width="10"/>`,
    tree:`<path d="M78 196 C84 150 82 112 74 82 L92 92 L100 60 L112 92 L128 78 C120 116 120 152 128 196Z" fill="#2c1d14"/>
      <path d="M86 92 C56 78 34 54 24 22 M92 78 C70 58 62 36 64 10 M112 80 C142 68 164 46 178 16 M108 66 C128 48 136 28 134 4 M100 62 V8" stroke="#2c1d14" stroke-width="11" fill="none" stroke-linecap="round"/>
      <circle cx="100" cy="34" r="42" fill="${d}" opacity=".92"/><circle cx="40" cy="52" r="30" fill="${d}"/><circle cx="164" cy="46" r="32" fill="${d}"/>
      <circle cx="70" cy="18" r="24" fill="${c}" opacity=".8"/><circle cx="136" cy="16" r="22" fill="${c}" opacity=".8"/>
      ${[[52,44],[92,22],[132,40],[170,60],[30,74],[112,64],[74,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="#c9f4ff" opacity=".95"/><circle cx="${x-2}" cy="${y-2}" r="2.5" fill="#fff"/>`).join('')}
      <ellipse cx="101" cy="126" rx="20" ry="30" fill="#140c07"/>${EYES(101,116,10,5.5,'#9ff0c0')}
      <path d="M88 148 Q101 158 114 148" stroke="#9ff0c0" stroke-width="4" fill="none"/>
      <path d="M80 196 C56 188 40 192 22 198 M124 196 C150 186 168 192 186 198" stroke="#2c1d14" stroke-width="9" fill="none"/>`,
  };
  return `<svg class="creature" viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="190" rx="72" ry="10" fill="#000" opacity=".38"/>${bodies[kind] || bodies.wisp}</svg>`;
}

export function heroSVG() {
  return `<svg class="creature hero-art" viewBox="0 0 200 200" aria-hidden="true">
    <ellipse cx="100" cy="190" rx="62" ry="10" fill="#000" opacity=".4"/>
    <path d="M100 44 C66 66 56 122 48 190 L152 190 C144 122 134 66 100 44Z" fill="#173f3a"/>
    <path d="M100 44 C78 62 72 120 70 190 L100 190Z" fill="#1f5a50"/>
    <path d="M62 190 C76 150 124 150 140 190" fill="none" stroke="#d8b36a" stroke-width="4"/>
    <path d="M66 88 C58 34 74 8 100 8 C126 8 142 34 134 88 C120 70 80 70 66 88Z" fill="#0f2c2c"/>
    <circle cx="100" cy="46" r="24" fill="#e8c39a"/>
    <path d="M76 38 C80 18 120 18 124 38 C112 28 88 28 76 38Z" fill="#3a2a1c"/>
    <path d="M58 24 Q100 0 142 24 L134 12 Q100 -4 66 12Z" fill="#d8b36a"/>
    ${EYES(100,42,10,4,'#17302c')}<path d="M90 58 Q100 64 110 58" stroke="#17302c" stroke-width="3.5" fill="none"/>
    <path d="M128 96 L168 70" stroke="#e8c39a" stroke-width="11" stroke-linecap="round"/>
    <g stroke="#dfe9f5" stroke-width="6" stroke-linecap="round"><path d="M166 72 L196 30"/><path d="M166 72 L188 92"/></g>
    <circle cx="160" cy="78" r="9" fill="none" stroke="#d8b36a" stroke-width="5"/><circle cx="172" cy="60" r="9" fill="none" stroke="#d8b36a" stroke-width="5"/>
    <path d="M72 98 L38 126" stroke="#e8c39a" stroke-width="11" stroke-linecap="round"/>
    <rect x="22" y="120" width="30" height="38" rx="7" fill="#2a1c10"/><circle cx="37" cy="139" r="11" fill="#ffe9a8"/>
    <path d="M37 120 v-10" stroke="#d8b36a" stroke-width="4"/>
    <circle cx="100" cy="104" r="9" fill="#c9f4ff"/><path d="M100 72 v23" stroke="#d8b36a" stroke-width="3"/>
  </svg>`;
}

export function orchardBackdrop(mood = 'night') {
  let trees = '', stars = '', fruit = '';
  for (let i = 0; i < 70; i++) stars += `<circle cx="${(i*173)%1280}" cy="${(i*67)%340}" r="${(i%3)*.8+.7}" fill="#fff" opacity="${.25+(i%5)*.13}"/>`;
  for (let i = 0; i < 9; i++) {
    const x = i * 155 + 30, s = .72 + ((i * 29) % 40) / 80, y = 800;
    trees += `<g transform="translate(${x} ${y}) scale(${s})" opacity="${i%2?.82:.62}">
      <path d="M0 0 C-6-90 -4-150 -14-200 L8-190 L16-240 L28-188 C20-130 22-70 30 0Z" fill="#071a1c"/>
      <path d="M4-190 C-50-220 -80-260 -92-320 M14-210 C60-240 92-280 104-330 M10-240 V-340" stroke="#071a1c" stroke-width="13" fill="none" stroke-linecap="round"/>
      <circle cx="6" cy="-318" r="86" fill="#0a2a2c"/><circle cx="-72" cy="-282" r="58" fill="#0c3230"/><circle cx="88" cy="-290" r="62" fill="#092627"/></g>`;
    for (let j = 0; j < 7; j++) fruit += `<circle cx="${x + ((j*53+i*31)%170) - 70}" cy="${330 + ((j*41+i*17)%150)}" r="${4+(j%3)*2}" fill="${j%3?'#bdeeff':'#ffe1a0'}" opacity=".9"/>`;
  }
  const sky = mood === 'boss'
    ? ['#1c0f2e','#3d1740','#7a2b3d','#132a2c'] : ['#061426','#0b2b3d','#14504e','#0a2a28'];
  return `<svg class="backdrop" viewBox="0 0 1280 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${sky[0]}"/><stop offset=".48" stop-color="${sky[1]}"/>
      <stop offset=".74" stop-color="${sky[2]}"/><stop offset="1" stop-color="${sky[3]}"/></linearGradient>
      <radialGradient id="moonglow"><stop offset="0" stop-color="#fff3c4" stop-opacity=".85"/><stop offset="1" stop-color="#fff3c4" stop-opacity="0"/></radialGradient></defs>
    <rect width="1280" height="800" fill="url(#sky)"/>${stars}
    <circle cx="1052" cy="128" r="190" fill="url(#moonglow)"/><circle cx="1052" cy="128" r="66" fill="#f6ead0"/>
    <circle cx="1028" cy="108" r="12" fill="#e2d2b2"/><circle cx="1076" cy="150" r="9" fill="#e2d2b2"/><circle cx="1058" cy="96" r="6" fill="#e8dabf"/>
    <path d="M0 520 Q220 430 430 500 T900 478 T1280 510 V800 H0Z" fill="#0a2e2c"/>
    ${trees}${fruit}
    <path d="M0 660 Q320 600 640 648 T1280 632 V800 H0Z" fill="#061c1e"/>
    <path d="M470 800 C560 716 610 676 640 640 C676 680 740 724 840 800Z" fill="#123b38"/>
    ${Array.from({length:26},(_,i)=>`<circle cx="${(i*211)%1280}" cy="${560+(i*37)%210}" r="2.4" fill="#ffe9a8" opacity="${.35+(i%4)*.16}"/>`).join('')}
  </svg>`;
}
