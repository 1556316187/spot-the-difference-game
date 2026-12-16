// Small reusable SVG drawing pieces. Each painter returns an SVG fragment
// centred on (0,0); scene builders place them with transforms. Colours come
// from parameters so a difference can repaint one piece on the right panel.

export function lantern(c, glow = '#ffd98a') {
  return `<g>
    <line x1="0" y1="-26" x2="0" y2="-12" stroke="#3a2b4f" stroke-width="2"/>
    <ellipse cx="0" cy="2" rx="15" ry="17" fill="${c}"/>
    <ellipse cx="0" cy="2" rx="15" ry="17" fill="url(#lanternShade)"/>
    <path d="M-15 2 Q0 -4 15 2 M-13 -6 Q0 -11 13 -6 M-13 10 Q0 5 13 10" stroke="#00000033" fill="none" stroke-width="1.4"/>
    <rect x="-5" y="-15" width="10" height="4" rx="1.5" fill="#8a5a2b"/>
    <rect x="-5" y="18" width="10" height="4" rx="1.5" fill="#8a5a2b"/>
    <line x1="0" y1="22" x2="0" y2="30" stroke="#c33" stroke-width="2"/>
    <circle cx="0" cy="2" r="24" fill="${glow}" opacity="0.18"/>
  </g>`;
}

export function star(r = 5, c = '#ffe9a8') {
  return `<path d="M0 ${-r} L${r * 0.28} ${-r * 0.28} L${r} 0 L${r * 0.28} ${r * 0.28} L0 ${r} L${-r * 0.28} ${r * 0.28} L${-r} 0 L${-r * 0.28} ${-r * 0.28} Z" fill="${c}"/>`;
}

export function moon(c = '#f7ead0') {
  return `<g>
    <circle cx="0" cy="0" r="26" fill="${c}"/>
    <circle cx="-8" cy="-6" r="5" fill="#00000014"/>
    <circle cx="9" cy="8" r="4" fill="#00000014"/>
    <circle cx="4" cy="-12" r="3" fill="#00000012"/>
    <circle cx="0" cy="0" r="34" fill="${c}" opacity="0.16"/>
  </g>`;
}

export function cloud(c = '#ffffff') {
  return `<g fill="${c}">
    <ellipse cx="-16" cy="4" rx="18" ry="9"/>
    <ellipse cx="2" cy="-3" rx="20" ry="12"/>
    <ellipse cx="20" cy="4" rx="16" ry="8"/>
  </g>`;
}

export function tree(foliage, trunk = '#6b4632') {
  return `<g>
    <path d="M-3 34 Q-1 10 0 -6 Q2 12 4 34 Z" fill="${trunk}"/>
    <circle cx="-16" cy="-14" r="16" fill="${foliage}"/>
    <circle cx="14" cy="-16" r="18" fill="${foliage}"/>
    <circle cx="0" cy="-30" r="19" fill="${foliage}"/>
    <circle cx="-6" cy="-22" r="3" fill="#00000018"/>
    <circle cx="10" cy="-10" r="2.6" fill="#00000018"/>
  </g>`;
}

export function cat(c = '#2e2a3a', eye = '#ffd166') {
  return `<g>
    <ellipse cx="0" cy="8" rx="17" ry="11" fill="${c}"/>
    <circle cx="-14" cy="-2" r="9" fill="${c}"/>
    <path d="M-21 -8 L-19 -16 L-14 -10 Z M-9 -10 L-6 -17 L-4 -9 Z" fill="${c}"/>
    <path d="M16 6 Q28 2 26 -10" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="-17" cy="-3" r="1.7" fill="${eye}"/>
    <circle cx="-11" cy="-3" r="1.7" fill="${eye}"/>
  </g>`;
}

export function boat(hull, sail = '#f4ead8') {
  return `<g>
    <path d="M-30 10 L30 10 L20 24 L-20 24 Z" fill="${hull}"/>
    <line x1="0" y1="10" x2="0" y2="-30" stroke="#5b4232" stroke-width="3"/>
    <path d="M2 -30 L2 6 L24 6 Z" fill="${sail}"/>
    <path d="M-2 -24 L-2 6 L-18 6 Z" fill="${sail}" opacity="0.82"/>
    <path d="M0 -30 L12 -26 L0 -21 Z" fill="#e4572e"/>
  </g>`;
}

export function lighthouse(band) {
  return `<g>
    <path d="M-13 44 L-9 -30 L9 -30 L13 44 Z" fill="#f2ead9"/>
    <path d="M-11 16 L11 16 L12 30 L-12 30 Z" fill="${band}"/>
    <path d="M-10 -12 L10 -12 L11 2 L-11 2 Z" fill="${band}"/>
    <rect x="-8" y="-44" width="16" height="14" rx="2" fill="#ffe9a8"/>
    <rect x="-8" y="-44" width="16" height="14" rx="2" fill="none" stroke="#33404f" stroke-width="2"/>
    <path d="M-11 -44 L0 -56 L11 -44 Z" fill="#33404f"/>
    <rect x="-4" y="34" width="8" height="10" rx="3" fill="#33404f"/>
  </g>`;
}

export function stall(awning, body = '#7a4a2f') {
  return `<g>
    <rect x="-34" y="-4" width="68" height="34" rx="3" fill="${body}"/>
    <rect x="-30" y="2" width="60" height="6" fill="#00000022"/>
    <path d="M-40 -4 L40 -4 L32 -20 L-32 -20 Z" fill="${awning}"/>
    <path d="M-40 -4 L-20 -4 L-24 -20 L-32 -20 Z M0 -4 L20 -4 L16 -20 L-4 -20 Z" fill="#ffffff55"/>
    <line x1="-34" y1="-4" x2="-34" y2="30" stroke="#4a2f1d" stroke-width="3"/>
    <line x1="34" y1="-4" x2="34" y2="30" stroke="#4a2f1d" stroke-width="3"/>
  </g>`;
}

export function jar(c) {
  return `<g>
    <path d="M-8 -12 L8 -12 L11 10 Q10 16 0 16 Q-10 16 -11 10 Z" fill="${c}"/>
    <rect x="-9" y="-16" width="18" height="5" rx="2" fill="#8a5a2b"/>
    <ellipse cx="-3" cy="-2" rx="2.6" ry="6" fill="#ffffff66"/>
  </g>`;
}

export function teapot(c) {
  return `<g>
    <ellipse cx="0" cy="4" rx="16" ry="11" fill="${c}"/>
    <path d="M14 0 L24 -5 L25 -1 L15 5 Z" fill="${c}"/>
    <path d="M-14 -2 Q-24 2 -15 8" stroke="${c}" stroke-width="3.4" fill="none"/>
    <circle cx="0" cy="-9" r="3" fill="#33404f"/>
    <path d="M-4 -16 Q-2 -22 1 -24 M4 -16 Q6 -21 9 -23" stroke="#ffffff88" stroke-width="2" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function cup(c = '#f4ead8') {
  return `<g>
    <path d="M-9 -6 L9 -6 L7 7 Q0 10 -7 7 Z" fill="${c}"/>
    <path d="M9 -3 Q15 -1 9 4" stroke="${c}" stroke-width="2.4" fill="none"/>
    <ellipse cx="0" cy="10" rx="11" ry="2.4" fill="#00000022"/>
  </g>`;
}

export function bench(c = '#6b4632') {
  return `<g fill="${c}">
    <rect x="-30" y="-12" width="60" height="5" rx="2"/>
    <rect x="-30" y="-4" width="60" height="5" rx="2"/>
    <rect x="-28" y="6" width="56" height="5" rx="2"/>
    <rect x="-24" y="11" width="5" height="12"/>
    <rect x="19" y="11" width="5" height="12"/>
  </g>`;
}

export function suitcase(c) {
  return `<g>
    <rect x="-20" y="-12" width="40" height="26" rx="4" fill="${c}"/>
    <rect x="-20" y="-3" width="40" height="4" fill="#00000026"/>
    <path d="M-7 -12 L-7 -18 L7 -18 L7 -12" stroke="#3a2b20" stroke-width="3" fill="none"/>
    <rect x="-13" y="-1" width="6" height="5" fill="#ffd166"/>
    <rect x="8" y="-1" width="6" height="5" fill="#ffd166"/>
  </g>`;
}

export function clockFace(handAngle = -50) {
  return `<g>
    <circle cx="0" cy="0" r="17" fill="#f7ead0" stroke="#33404f" stroke-width="3"/>
    <g stroke="#33404f" stroke-width="2" stroke-linecap="round">
      <line x1="0" y1="-13" x2="0" y2="-10"/>
      <line x1="13" y1="0" x2="10" y2="0"/>
      <line x1="0" y1="13" x2="0" y2="10"/>
      <line x1="-13" y1="0" x2="-10" y2="0"/>
    </g>
    <g transform="rotate(${handAngle})"><line x1="0" y1="0" x2="0" y2="-10" stroke="#33404f" stroke-width="2.6" stroke-linecap="round"/></g>
    <g transform="rotate(120)"><line x1="0" y1="0" x2="0" y2="-13" stroke="#c0392b" stroke-width="2" stroke-linecap="round"/></g>
    <circle cx="0" cy="0" r="2.2" fill="#33404f"/>
  </g>`;
}

export function kite(c, tail = '#f2b134') {
  return `<g>
    <path d="M0 -20 L14 0 L0 24 L-14 0 Z" fill="${c}"/>
    <path d="M0 -20 L0 24 M-14 0 L14 0" stroke="#0000002b" stroke-width="1.4"/>
    <path d="M0 24 Q-8 34 0 42 Q8 50 0 58" stroke="${tail}" stroke-width="2" fill="none"/>
    <path d="M-4 36 L4 36 L0 41 Z M-4 50 L4 50 L0 55 Z" fill="${tail}"/>
  </g>`;
}

export function pumpkin(c = '#e07b39') {
  return `<g>
    <ellipse cx="0" cy="4" rx="17" ry="13" fill="${c}"/>
    <ellipse cx="0" cy="4" rx="8" ry="13" fill="none" stroke="#00000022" stroke-width="2"/>
    <path d="M-2 -9 Q0 -16 5 -17" stroke="#4a7c3a" stroke-width="3.4" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function flower(petal, centre = '#ffd166') {
  const petals = [0, 60, 120, 180, 240, 300]
    .map((a) => `<ellipse cx="0" cy="-7" rx="4" ry="7" fill="${petal}" transform="rotate(${a})"/>`)
    .join('');
  return `<g>${petals}<circle cx="0" cy="0" r="3.4" fill="${centre}"/></g>`;
}

export function signBoard(text, board = '#33404f', ink = '#f7ead0') {
  return `<g>
    <rect x="-30" y="-13" width="60" height="26" rx="4" fill="${board}"/>
    <rect x="-30" y="-13" width="60" height="26" rx="4" fill="none" stroke="#00000033" stroke-width="2"/>
    <text x="0" y="5" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="${ink}">${text}</text>
  </g>`;
}

export function window_(lit = '#ffd98a', frame = '#2c3550') {
  return `<g>
    <rect x="-11" y="-14" width="22" height="28" rx="2" fill="${lit}"/>
    <rect x="-11" y="-14" width="22" height="28" rx="2" fill="none" stroke="${frame}" stroke-width="3"/>
    <line x1="0" y1="-14" x2="0" y2="14" stroke="${frame}" stroke-width="2"/>
    <line x1="-11" y1="0" x2="11" y2="0" stroke="${frame}" stroke-width="2"/>
  </g>`;
}

export function bird(c = '#33404f') {
  return `<path d="M-12 0 Q-6 -6 0 0 Q6 -6 12 0" stroke="${c}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
}

export function umbrella(c) {
  return `<g>
    <path d="M-26 2 Q0 -26 26 2 Q13 -4 0 2 Q-13 -4 -26 2 Z" fill="${c}"/>
    <line x1="0" y1="-12" x2="0" y2="16" stroke="#3a2b20" stroke-width="3" stroke-linecap="round"/>
    <path d="M0 16 Q0 22 6 21" stroke="#3a2b20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </g>`;
}

export function balloon(c) {
  return `<g>
    <ellipse cx="0" cy="-8" rx="13" ry="16" fill="${c}"/>
    <ellipse cx="-4" cy="-14" rx="4" ry="7" fill="#ffffff55"/>
    <path d="M-2 8 L2 8 L0 12 Z" fill="${c}"/>
    <path d="M0 12 Q-5 20 0 28 Q5 36 0 44" stroke="#00000055" stroke-width="1.6" fill="none"/>
  </g>`;
}

export function trainCar(body, roof = '#33404f') {
  return `<g>
    <rect x="-52" y="-24" width="104" height="34" rx="6" fill="${body}"/>
    <rect x="-52" y="-30" width="104" height="8" rx="3" fill="${roof}"/>
    <g fill="#ffe9a8">
      <rect x="-44" y="-16" width="16" height="14" rx="2"/>
      <rect x="-22" y="-16" width="16" height="14" rx="2"/>
      <rect x="0" y="-16" width="16" height="14" rx="2"/>
      <rect x="22" y="-16" width="16" height="14" rx="2"/>
    </g>
    <circle cx="-34" cy="14" r="7" fill="#22262e"/>
    <circle cx="34" cy="14" r="7" fill="#22262e"/>
    <rect x="-52" y="6" width="104" height="4" fill="#00000030"/>
  </g>`;
}
