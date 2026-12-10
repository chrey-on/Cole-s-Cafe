import sharp from 'sharp';
import path from 'node:path';

const OUT_DIR = path.resolve('public', 'assets');
const INK = '#5c3d2e';

const plateBase = (body = '') => `
  <ellipse cx="256" cy="348" rx="176" ry="52" fill="#fffaf2" stroke="${INK}" stroke-width="10"/>
  <ellipse cx="256" cy="344" rx="136" ry="34" fill="#f6e6cf" opacity="0.7"/>
  ${body}
`;

const bowlBase = (inner = '', rimColor = '#fffaf2', bodyColor = '#fef3c7') => `
  <path d="M 96 232 Q 108 388 256 388 Q 404 388 416 232 Z" fill="${bodyColor}" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
  <ellipse cx="256" cy="232" rx="160" ry="34" fill="${rimColor}" stroke="${INK}" stroke-width="10"/>
  ${inner}
`;

const cupBase = (body = '', stripe = '#fb7185') => `
  <path d="M 164 218 L 186 382 Q 192 398 256 398 Q 320 398 326 382 L 348 218 Z" fill="#fffaf2" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
  <path d="M 173 272 L 339 272 L 335 304 L 177 304 Z" fill="${stripe}" opacity="0.85"/>
  <ellipse cx="256" cy="218" rx="92" ry="18" fill="#f6e6cf" stroke="${INK}" stroke-width="9"/>
  ${body}
`;

const DISH_SVGS = {
  // PINOY ULAM (8)
  'dish-adobo.png': bowlBase(`
    <ellipse cx="256" cy="236" rx="142" ry="26" fill="#78350f"/>
    <ellipse cx="212" cy="222" rx="46" ry="30" fill="#92400e" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="294" cy="224" rx="44" ry="28" fill="#78350f" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="254" cy="242" rx="42" ry="24" fill="#b45309" stroke="${INK}" stroke-width="7"/>
    <ellipse cx="312" cy="196" rx="28" ry="20" fill="#fffaf2" stroke="${INK}" stroke-width="7"/>
    <circle cx="312" cy="196" r="10" fill="#fbbf24"/>
    <path d="M 188 196 Q 214 176 234 196 Q 210 212 188 196 Z" fill="#4d7c0f" stroke="${INK}" stroke-width="5"/>
    <circle cx="242" cy="214" r="5" fill="#fde68a"/><circle cx="272" cy="232" r="4" fill="#fde68a"/>
  `, '#92400e', '#fde68a'),

  'dish-sinigang.png': bowlBase(`
    <ellipse cx="256" cy="236" rx="144" ry="26" fill="#fb923c" opacity="0.88"/>
    <path d="M 164 226 Q 186 184 224 218 Q 204 236 164 226 Z" fill="#16a34a" stroke="${INK}" stroke-width="6"/>
    <path d="M 278 214 Q 308 176 340 216 Q 312 232 278 214 Z" fill="#22c55e" stroke="${INK}" stroke-width="6"/>
    <path d="M 218 228 C 218 196 276 196 276 226 C 276 244 246 246 238 234" fill="#fb7185" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>
    <circle cx="198" cy="244" r="15" fill="#fffaf2" stroke="${INK}" stroke-width="6"/>
    <circle cx="312" cy="242" r="14" fill="#ef4444" stroke="${INK}" stroke-width="6"/>
    <path d="M 210 156 Q 200 132 214 114 M 262 150 Q 254 126 266 108" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.75"/>
  `, '#fed7aa', '#fffaf2'),

  'dish-sisig.png': `
    <ellipse cx="256" cy="322" rx="174" ry="74" fill="#292524" stroke="${INK}" stroke-width="10"/>
    <ellipse cx="256" cy="316" rx="146" ry="54" fill="#44403c" stroke="#1c1917" stroke-width="6"/>
    <ellipse cx="256" cy="300" rx="122" ry="42" fill="#d97706" stroke="${INK}" stroke-width="7"/>
    <circle cx="204" cy="292" r="14" fill="#b45309"/><circle cx="294" cy="310" r="13" fill="#92400e"/>
    <circle cx="232" cy="316" r="12" fill="#f59e0b"/><circle cx="318" cy="292" r="12" fill="#b45309"/>
    <ellipse cx="256" cy="276" rx="44" ry="26" fill="#fffaf2" stroke="${INK}" stroke-width="7"/>
    <circle cx="256" cy="272" r="16" fill="#fbbf24" stroke="#d97706" stroke-width="4"/>
    <circle cx="176" cy="296" r="14" fill="#22c55e" stroke="${INK}" stroke-width="5"/>
    <path d="M 326 274 Q 344 264 352 280" fill="none" stroke="#ef4444" stroke-width="8" stroke-linecap="round"/>
  `,

  'dish-tapsilog.png': plateBase(`
    <path d="M 148 318 Q 152 238 214 238 Q 276 238 280 318 Z" fill="#fffbeb" stroke="${INK}" stroke-width="8"/>
    <circle cx="196" cy="264" r="4" fill="#d97706"/><circle cx="222" cy="276" r="4" fill="#d97706"/><circle cx="204" cy="290" r="4" fill="#d97706"/>
    <rect x="242" y="276" width="112" height="44" rx="18" fill="#78350f" stroke="${INK}" stroke-width="8"/>
    <rect x="256" y="262" width="96" height="36" rx="14" fill="#92400e" stroke="${INK}" stroke-width="7"/>
    <ellipse cx="296" cy="242" rx="46" ry="26" fill="#ffffff" stroke="${INK}" stroke-width="7"/>
    <circle cx="296" cy="238" r="16" fill="#fbbf24" stroke="#d97706" stroke-width="4"/>
    <circle cx="164" cy="318" r="18" fill="#ef4444" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-pancit.png': plateBase(`
    <ellipse cx="256" cy="284" rx="126" ry="54" fill="#fbbf24" stroke="${INK}" stroke-width="9"/>
    <path d="M 164 282 Q 214 248 264 282 T 348 278 M 176 300 Q 226 268 278 302 T 340 296" fill="none" stroke="#d97706" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="212" cy="252" rx="18" ry="12" fill="#22c55e" stroke="${INK}" stroke-width="5"/>
    <ellipse cx="292" cy="256" rx="18" ry="12" fill="#f97316" stroke="${INK}" stroke-width="5"/>
    <path d="M 234 246 C 234 222 280 222 280 246" fill="#fb7185" stroke="${INK}" stroke-width="6"/>
    <circle cx="348" cy="314" r="18" fill="#22c55e" stroke="${INK}" stroke-width="6"/>
    <circle cx="348" cy="314" r="11" fill="#bef264"/>
  `),

  'dish-arrozcaldo.png': bowlBase(`
    <ellipse cx="256" cy="234" rx="144" ry="28" fill="#fde047"/>
    <ellipse cx="214" cy="228" rx="34" ry="24" fill="#fffaf2" stroke="${INK}" stroke-width="7"/>
    <circle cx="214" cy="228" r="14" fill="#f59e0b"/>
    <circle cx="288" cy="222" r="8" fill="#b45309"/><circle cx="308" cy="236" r="7" fill="#92400e"/><circle cx="272" cy="240" r="6" fill="#b45309"/>
    <rect x="248" y="216" width="16" height="6" rx="3" fill="#16a34a"/><rect x="266" y="226" width="16" height="6" rx="3" fill="#22c55e"/>
    <path d="M 218 156 Q 210 132 222 114 M 272 150 Q 264 126 276 108" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" opacity="0.8"/>
  `, '#fef9c3', '#fde68a'),

  'dish-lumpia.png': plateBase(`
    <g transform="rotate(-10 218 286)">
      <rect x="134" y="256" width="150" height="44" rx="18" fill="#f59e0b" stroke="${INK}" stroke-width="8"/>
      <rect x="148" y="266" width="122" height="14" rx="6" fill="#fde68a" opacity="0.5"/>
    </g>
    <g transform="rotate(8 266 266)">
      <rect x="176" y="232" width="150" height="44" rx="18" fill="#fbbf24" stroke="${INK}" stroke-width="8"/>
    </g>
    <g transform="rotate(-4 246 232)">
      <rect x="164" y="204" width="150" height="44" rx="18" fill="#d97706" stroke="${INK}" stroke-width="8"/>
    </g>
    <ellipse cx="348" cy="316" rx="34" ry="18" fill="#ef4444" stroke="${INK}" stroke-width="7"/>
  `),

  'dish-karekare.png': bowlBase(`
    <ellipse cx="256" cy="234" rx="144" ry="28" fill="#ea580c"/>
    <ellipse cx="222" cy="224" rx="36" ry="24" fill="#92400e" stroke="${INK}" stroke-width="7"/>
    <ellipse cx="294" cy="226" rx="32" ry="20" fill="#a855f7" stroke="${INK}" stroke-width="7"/>
    <path d="M 176 238 Q 204 206 234 238 Z" fill="#16a34a" stroke="${INK}" stroke-width="6"/>
    <circle cx="344" cy="252" r="24" fill="#7c2d12" stroke="${INK}" stroke-width="6"/>
  `, '#fed7aa', '#fbbf24'),

  // STREET FOOD (8)
  'dish-kwekkwek.png': cupBase(`
    <line x1="256" y1="88" x2="256" y2="256" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
    <circle cx="256" cy="128" r="28" fill="#f97316" stroke="${INK}" stroke-width="8"/>
    <circle cx="256" cy="176" r="28" fill="#ea580c" stroke="${INK}" stroke-width="8"/>
    <circle cx="256" cy="222" r="28" fill="#f97316" stroke="${INK}" stroke-width="8"/>
    <circle cx="246" cy="120" r="6" fill="#fed7aa" opacity="0.7"/>
    <circle cx="246" cy="168" r="6" fill="#fed7aa" opacity="0.7"/>
  `, '#f97316'),

  'dish-fishball.png': cupBase(`
    <line x1="224" y1="96" x2="246" y2="246" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
    <line x1="292" y1="98" x2="266" y2="246" stroke="#92400e" stroke-width="9" stroke-linecap="round"/>
    <circle cx="230" cy="134" r="24" fill="#fef08a" stroke="${INK}" stroke-width="8"/>
    <circle cx="238" cy="182" r="24" fill="#fde047" stroke="${INK}" stroke-width="8"/>
    <rect x="266" y="114" width="44" height="32" rx="14" transform="rotate(14 288 130)" fill="#d97706" stroke="${INK}" stroke-width="8"/>
    <rect x="256" y="164" width="44" height="32" rx="14" transform="rotate(10 278 180)" fill="#b45309" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="256" cy="224" rx="68" ry="12" fill="#78350f"/>
  `, '#fbbf24'),

  'dish-bbq.png': plateBase(`
    <g transform="rotate(-18 232 260)">
      <line x1="120" y1="264" x2="366" y2="264" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
      <rect x="156" y="236" width="154" height="54" rx="22" fill="#9a3412" stroke="${INK}" stroke-width="8"/>
      <line x1="198" y1="242" x2="198" y2="284" stroke="#451a03" stroke-width="6"/>
      <line x1="248" y1="242" x2="248" y2="284" stroke="#451a03" stroke-width="6"/>
    </g>
    <g transform="rotate(12 268 292)">
      <line x1="136" y1="296" x2="380" y2="296" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
      <rect x="174" y="268" width="154" height="54" rx="22" fill="#b45309" stroke="${INK}" stroke-width="8"/>
      <line x1="220" y1="274" x2="220" y2="316" stroke="#451a03" stroke-width="6"/>
      <line x1="272" y1="274" x2="272" y2="316" stroke="#451a03" stroke-width="6"/>
    </g>
  `),

  'dish-siomai.png': plateBase(`
    <g>
      <path d="M 164 294 Q 168 238 212 238 Q 256 238 260 294 Z" fill="#fef08a" stroke="${INK}" stroke-width="8"/>
      <circle cx="212" cy="242" r="14" fill="#fb923c" stroke="${INK}" stroke-width="5"/>
    </g>
    <g>
      <path d="M 252 294 Q 256 238 300 238 Q 344 238 348 294 Z" fill="#fef08a" stroke="${INK}" stroke-width="8"/>
      <circle cx="300" cy="242" r="14" fill="#fb923c" stroke="${INK}" stroke-width="5"/>
    </g>
    <g>
      <path d="M 208 320 Q 212 264 256 264 Q 300 264 304 320 Z" fill="#fde047" stroke="${INK}" stroke-width="8"/>
      <circle cx="256" cy="268" r="14" fill="#ea580c" stroke="${INK}" stroke-width="5"/>
    </g>
    <circle cx="348" cy="316" r="18" fill="#22c55e" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-dirtyicecream.png': `
    <polygon points="194,234 318,234 256,412" fill="#f59e0b" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
    <line x1="216" y1="256" x2="294" y2="316" stroke="#b45309" stroke-width="6"/>
    <line x1="296" y1="256" x2="218" y2="316" stroke="#b45309" stroke-width="6"/>
    <circle cx="222" cy="214" r="46" fill="#a855f7" stroke="${INK}" stroke-width="9"/>
    <circle cx="290" cy="214" r="46" fill="#fbbf24" stroke="${INK}" stroke-width="9"/>
    <circle cx="256" cy="166" r="48" fill="#fef9c3" stroke="${INK}" stroke-width="9"/>
    <circle cx="242" cy="150" r="8" fill="#ffffff" opacity="0.65"/>
  `,

  'dish-bananacue.png': plateBase(`
    <g transform="rotate(-16 256 266)">
      <line x1="112" y1="268" x2="394" y2="268" stroke="#92400e" stroke-width="10" stroke-linecap="round"/>
      <ellipse cx="212" cy="268" rx="48" ry="34" fill="#b45309" stroke="${INK}" stroke-width="8"/>
      <ellipse cx="300" cy="268" rx="48" ry="34" fill="#92400e" stroke="${INK}" stroke-width="8"/>
      <ellipse cx="204" cy="254" rx="18" ry="7" fill="#fde68a" opacity="0.65"/>
      <ellipse cx="292" cy="254" rx="18" ry="7" fill="#fde68a" opacity="0.65"/>
    </g>
  `),

  'dish-cheesesticks.png': cupBase(`
    <rect x="200" y="108" width="26" height="122" rx="12" transform="rotate(-12 213 169)" fill="#fbbf24" stroke="${INK}" stroke-width="8"/>
    <rect x="242" y="96" width="26" height="130" rx="12" fill="#f59e0b" stroke="${INK}" stroke-width="8"/>
    <rect x="284" y="108" width="26" height="122" rx="12" transform="rotate(12 297 169)" fill="#fde047" stroke="${INK}" stroke-width="8"/>
  `, '#38bdf8'),

  'dish-sweetcorn.png': cupBase(`
    <ellipse cx="256" cy="210" rx="84" ry="34" fill="#fde047" stroke="${INK}" stroke-width="8"/>
    <circle cx="222" cy="198" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="4"/>
    <circle cx="256" cy="188" r="12" fill="#fef08a" stroke="#b45309" stroke-width="4"/>
    <circle cx="288" cy="198" r="12" fill="#fbbf24" stroke="#b45309" stroke-width="4"/>
    <circle cx="238" cy="214" r="12" fill="#facc15" stroke="#b45309" stroke-width="4"/>
    <circle cx="272" cy="214" r="12" fill="#fef08a" stroke="#b45309" stroke-width="4"/>
    <rect x="246" y="170" width="26" height="16" rx="5" fill="#fffbeb" stroke="${INK}" stroke-width="5"/>
  `, '#22c55e')
};

async function run() {
  const names = Object.keys(DISH_SVGS);
  for (const name of names) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${DISH_SVGS[name]}</svg>`;
    await sharp(Buffer.from(svg))
      .resize(256, 256)
      .png()
      .toFile(path.join(OUT_DIR, name));
  }

  // Build 4x4 contact sheet in scratch for quick visual QA
  const composites = [];
  for (let i = 0; i < names.length; i++) {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const buf = await sharp(path.join(OUT_DIR, names[i])).resize(160, 160).toBuffer();
    composites.push({ input: buf, left: col * 170 + 10, top: row * 170 + 10 });
  }
  await sharp({
    create: { width: 690, height: 690, channels: 4, background: '#fdf6ec' }
  })
    .composite(composites)
    .png()
    .toFile('C:\\Users\\Admin\\.gemini\\antigravity\\brain\\c1c823d5-3758-418a-9f2e-ed9f56bcdd41\\scratch\\v6-dishes-contact.png');

  console.log(`Generated ${names.length} v6 dish sprites + contact sheet.`);
}

run();
