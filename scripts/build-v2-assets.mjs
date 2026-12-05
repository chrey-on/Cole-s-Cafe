import sharp from 'sharp';
import path from 'node:path';

const UPLOAD_DIR = 'C:\\Users\\Admin\\.gemini\\antigravity\\brain\\c1c823d5-3758-418a-9f2e-ed9f56bcdd41\\.user_uploaded';
const OUT_DIR = path.resolve('public', 'assets');

const PHOTOS = [
  { src: 'media_1796480211116_d22d283a.jpg', out: 'cole-1.jpg' },
  { src: 'media_1796480211128_e7f73431.jpg', out: 'cole-2.jpg' },
  { src: 'media_1796480211140_ebd908ed.jpg', out: 'cole-3.jpg' }
];

const INK = '#5c3d2e';

const plateBase = (body = '') => `
  <ellipse cx="256" cy="348" rx="176" ry="52" fill="#fffaf2" stroke="${INK}" stroke-width="10"/>
  <ellipse cx="256" cy="344" rx="136" ry="34" fill="#f6e6cf" opacity="0.65"/>
  ${body}
`;

const cupBase = (liquidSvg = '', rimY = 166) => `
  <path d="M 142 ${rimY} L 166 368 Q 174 396 256 396 Q 338 396 346 368 L 370 ${rimY} Z" fill="#f8fafc" fill-opacity="0.55" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
  ${liquidSvg}
  <ellipse cx="256" cy="${rimY}" rx="114" ry="20" fill="none" stroke="${INK}" stroke-width="9"/>
`;

const bowlBase = (inner = '') => `
  <path d="M 96 232 Q 108 388 256 388 Q 404 388 416 232 Z" fill="#fef3c7" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
  <ellipse cx="256" cy="232" rx="160" ry="32" fill="#fffaf2" stroke="${INK}" stroke-width="10"/>
  ${inner}
`;

const DISH_SVGS = {
  'dish-ensaymada.png': plateBase(`
    <ellipse cx="256" cy="276" rx="112" ry="62" fill="#fbbf24" stroke="${INK}" stroke-width="10"/>
    <path d="M 184 268 Q 256 226 326 268 Q 302 308 242 292 Q 214 278 254 252 Q 282 246 286 270" fill="none" stroke="#d97706" stroke-width="10" stroke-linecap="round"/>
    <path d="M 176 254 Q 256 218 336 256 Q 300 282 256 272 Q 212 284 176 254 Z" fill="#fffbeb" opacity="0.82"/>
    <rect x="206" y="232" width="26" height="9" rx="4" transform="rotate(-18 219 236)" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
    <rect x="248" y="220" width="28" height="9" rx="4" transform="rotate(14 262 224)" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
    <rect x="280" y="242" width="24" height="9" rx="4" transform="rotate(-12 292 246)" fill="#fde047" stroke="#ca8a04" stroke-width="3"/>
  `),

  'dish-croissant.png': plateBase(`
    <path d="M 134 294 Q 178 218 256 212 Q 334 218 378 294 Q 344 316 312 294 Q 284 314 256 300 Q 228 314 200 294 Q 168 316 134 294 Z" fill="#f59e0b" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>
    <path d="M 206 222 Q 200 264 202 294 M 256 212 L 256 298 M 306 222 Q 312 264 310 294" fill="none" stroke="#b45309" stroke-width="7" stroke-linecap="round"/>
    <path d="M 226 232 Q 256 224 286 232" fill="none" stroke="#fef3c7" stroke-width="6" stroke-linecap="round" opacity="0.7"/>
  `),

  'dish-pandesal.png': plateBase(`
    <ellipse cx="198" cy="284" rx="64" ry="44" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="310" cy="284" rx="64" ry="44" fill="#d97706" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="256" cy="250" rx="68" ry="46" fill="#fbbf24" stroke="${INK}" stroke-width="9"/>
    <path d="M 220 236 Q 256 224 290 236" fill="none" stroke="#fef3c7" stroke-width="6" stroke-linecap="round" opacity="0.75"/>
    <circle cx="238" cy="252" r="3" fill="#92400e"/><circle cx="272" cy="248" r="3" fill="#92400e"/><circle cx="254" cy="264" r="3" fill="#92400e"/>
  `),

  'dish-garlicbread.png': plateBase(`
    <g transform="rotate(-10 210 278)">
      <rect x="136" y="232" width="132" height="84" rx="22" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
      <rect x="148" y="244" width="108" height="60" rx="14" fill="#fde047"/>
      <circle cx="182" cy="266" r="6" fill="#16a34a"/><circle cx="218" cy="282" r="6" fill="#16a34a"/><circle cx="228" cy="260" r="5" fill="#16a34a"/>
    </g>
    <g transform="rotate(12 308 280)">
      <rect x="240" y="236" width="132" height="84" rx="22" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
      <rect x="252" y="248" width="108" height="60" rx="14" fill="#fde047"/>
      <circle cx="286" cy="272" r="6" fill="#16a34a"/><circle cx="322" cy="284" r="6" fill="#16a34a"/><circle cx="316" cy="262" r="5" fill="#16a34a"/>
    </g>
  `),

  'dish-bananabread.png': plateBase(`
    <path d="M 152 306 L 152 224 Q 152 178 242 178 Q 332 178 332 224 L 332 306 Z" fill="#b45309" stroke="${INK}" stroke-width="9"/>
    <path d="M 166 306 L 166 230 Q 166 194 242 194 Q 318 194 318 230 L 318 306 Z" fill="#fde68a"/>
    <circle cx="212" cy="248" r="8" fill="#5c280a"/><circle cx="268" cy="264" r="9" fill="#5c280a"/><circle cx="240" cy="226" r="7" fill="#5c280a"/>
    <ellipse cx="322" cy="306" rx="34" ry="22" fill="#fef08a" stroke="${INK}" stroke-width="7"/>
  `),

  'dish-muffin.png': plateBase(`
    <polygon points="184,264 328,264 306,336 206,336" fill="#93c5fd" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <line x1="224" y1="264" x2="230" y2="336" stroke="${INK}" stroke-width="5"/>
    <line x1="256" y1="264" x2="256" y2="336" stroke="${INK}" stroke-width="5"/>
    <line x1="288" y1="264" x2="282" y2="336" stroke="${INK}" stroke-width="5"/>
    <path d="M 168 264 Q 166 192 256 186 Q 346 192 344 264 Z" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
    <circle cx="218" cy="228" r="14" fill="#3b82f6" stroke="${INK}" stroke-width="5"/>
    <circle cx="272" cy="216" r="14" fill="#3b82f6" stroke="${INK}" stroke-width="5"/>
    <circle cx="298" cy="244" r="12" fill="#3b82f6" stroke="${INK}" stroke-width="5"/>
  `),

  'dish-donut.png': plateBase(`
    <ellipse cx="256" cy="272" rx="112" ry="74" fill="#fbbf24" stroke="${INK}" stroke-width="10"/>
    <path d="M 148 266 Q 166 200 256 198 Q 346 200 364 266 Q 342 292 316 274 Q 288 296 256 278 Q 224 296 196 274 Q 170 292 148 266 Z" fill="#6b3e26" stroke="${INK}" stroke-width="7"/>
    <ellipse cx="256" cy="264" rx="32" ry="18" fill="#f6e6cf" stroke="${INK}" stroke-width="8"/>
    <rect x="188" y="232" width="18" height="7" rx="3" transform="rotate(24 197 235)" fill="#fbcfe8"/>
    <rect x="278" y="218" width="18" height="7" rx="3" transform="rotate(-18 287 221)" fill="#fde047"/>
    <rect x="314" y="246" width="18" height="7" rx="3" transform="rotate(14 323 249)" fill="#bae6fd"/>
  `),

  'dish-waffle.png': plateBase(`
    <rect x="156" y="212" width="200" height="118" rx="22" fill="#f59e0b" stroke="${INK}" stroke-width="10"/>
    <g stroke="#b45309" stroke-width="6">
      <line x1="206" y1="216" x2="206" y2="326"/><line x1="256" y1="216" x2="256" y2="326"/><line x1="306" y1="216" x2="306" y2="326"/>
      <line x1="160" y1="252" x2="352" y2="252"/><line x1="160" y1="290" x2="352" y2="290"/>
    </g>
    <rect x="228" y="236" width="56" height="32" rx="8" fill="#fef08a" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-pancake.png': plateBase(`
    <ellipse cx="256" cy="306" rx="112" ry="30" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="256" cy="274" rx="108" ry="28" fill="#fbbf24" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="256" cy="242" rx="102" ry="26" fill="#fcd34d" stroke="${INK}" stroke-width="9"/>
    <path d="M 192 240 Q 256 254 316 238 L 302 276 Q 290 258 274 278 Q 256 260 238 284 Q 214 260 192 240 Z" fill="#b45309"/>
    <rect x="234" y="214" width="44" height="22" rx="6" fill="#fef08a" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-swissroll.png': plateBase(`
    <rect x="164" y="214" width="184" height="106" rx="46" fill="#4d7c0f" stroke="${INK}" stroke-width="9"/>
    <circle cx="302" cy="267" r="52" fill="#84cc16" stroke="${INK}" stroke-width="9"/>
    <path d="M 302 267 m -32 0 a 32 32 0 1 0 64 0 a 20 20 0 1 0 -40 0 a 10 10 0 1 0 20 0" fill="none" stroke="#fffbeb" stroke-width="10" stroke-linecap="round"/>
  `),

  'dish-halohalo.png': cupBase(`
    <path d="M 152 258 L 360 258 L 344 366 Q 256 392 168 366 Z" fill="#e9d5ff"/>
    <path d="M 156 296 Q 256 314 356 296 L 348 358 Q 256 382 164 358 Z" fill="#f472b6" opacity="0.65"/>
    <rect x="182" y="308" width="28" height="28" rx="6" fill="#f59e0b" stroke="${INK}" stroke-width="5"/>
    <rect x="266" y="314" width="28" height="28" rx="6" fill="#4ade80" stroke="${INK}" stroke-width="5"/>
    <circle cx="256" cy="146" r="56" fill="#a855f7" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="298" cy="176" rx="42" ry="22" fill="#fde047" stroke="${INK}" stroke-width="8"/>
  `, 188),

  'dish-maja.png': plateBase(`
    <polygon points="158,286 256,222 354,286 256,336" fill="#fffbeb" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <polygon points="158,286 256,336 256,356 158,306" fill="#fef3c7" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <polygon points="354,286 256,336 256,356 354,306" fill="#fde68a" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <circle cx="236" cy="276" r="9" fill="#facc15"/><circle cx="272" cy="284" r="9" fill="#facc15"/><circle cx="258" cy="264" r="9" fill="#facc15"/>
  `),

  'dish-ube.png': bowlBase(`
    <ellipse cx="256" cy="228" rx="134" ry="24" fill="#9333ea"/>
    <circle cx="256" cy="188" r="56" fill="#a855f7" stroke="${INK}" stroke-width="9"/>
    <rect x="228" y="148" width="52" height="18" rx="5" fill="#fef08a" stroke="${INK}" stroke-width="5"/>
  `),

  'dish-turon.png': plateBase(`
    <g transform="rotate(-16 226 274)">
      <rect x="134" y="242" width="184" height="58" rx="20" fill="#d97706" stroke="${INK}" stroke-width="9"/>
      <path d="M 156 266 Q 220 250 292 268" fill="none" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
    </g>
    <g transform="rotate(14 274 294)">
      <rect x="184" y="264" width="184" height="58" rx="20" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
      <path d="M 206 286 Q 270 272 342 290" fill="none" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
    </g>
  `),

  'dish-taho.png': cupBase(`
    <path d="M 152 216 L 360 216 L 344 366 Q 256 392 168 366 Z" fill="#fffbeb"/>
    <path d="M 162 292 Q 256 318 350 292 L 344 366 Q 256 392 168 366 Z" fill="#78350f"/>
    <circle cx="204" cy="264" r="12" fill="#fffaf2" stroke="${INK}" stroke-width="4"/>
    <circle cx="242" cy="274" r="12" fill="#fffaf2" stroke="${INK}" stroke-width="4"/>
    <circle cx="282" cy="266" r="12" fill="#fffaf2" stroke="${INK}" stroke-width="4"/>
    <circle cx="312" cy="276" r="11" fill="#fffaf2" stroke="${INK}" stroke-width="4"/>
  `, 176),

  'dish-cassava.png': plateBase(`
    <polygon points="154,282 256,226 358,282 256,334" fill="#fde047" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <polygon points="154,282 256,334 256,356 154,304" fill="#f59e0b" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <polygon points="358,282 256,334 256,356 358,304" fill="#d97706" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M 218 274 Q 256 260 294 274" fill="none" stroke="#fffbeb" stroke-width="8" stroke-linecap="round"/>
  `),

  'dish-bibingka.png': plateBase(`
    <ellipse cx="256" cy="296" rx="136" ry="38" fill="#4ade80" stroke="${INK}" stroke-width="8"/>
    <ellipse cx="256" cy="272" rx="108" ry="48" fill="#fbbf24" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="256" cy="260" rx="88" ry="34" fill="#fef08a"/>
    <ellipse cx="256" cy="252" rx="22" ry="14" fill="#fb923c" stroke="${INK}" stroke-width="5"/>
  `),

  'dish-lavacake.png': plateBase(`
    <path d="M 164 314 L 182 214 Q 256 202 330 214 L 348 314 Q 256 334 164 314 Z" fill="#5c280a" stroke="${INK}" stroke-width="9"/>
    <path d="M 216 210 Q 256 226 296 210 L 314 318 Q 282 288 266 322 Q 246 286 222 320 Z" fill="#78350f"/>
    <circle cx="256" cy="196" r="24" fill="#fffbeb" stroke="${INK}" stroke-width="7"/>
  `),

  'dish-cheesecake.png': plateBase(`
    <polygon points="154,296 346,210 346,296" fill="#fef3c7" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <rect x="154" y="296" width="192" height="22" rx="4" fill="#d97706" stroke="${INK}" stroke-width="9"/>
    <path d="M 250 250 Q 302 220 346 210 L 346 244 Q 302 246 250 250 Z" fill="#3b82f6"/>
    <circle cx="310" cy="214" r="14" fill="#2563eb" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-crepe.png': plateBase(`
    <polygon points="146,296 256,216 366,296" fill="#84cc16" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>
    <path d="M 176 282 Q 256 238 336 282" fill="none" stroke="#fffbeb" stroke-width="14" stroke-linecap="round"/>
    <circle cx="256" cy="236" r="20" fill="#4d7c0f" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-mousse.png': cupBase(`
    <path d="M 152 240 L 360 240 L 344 366 Q 256 392 168 366 Z" fill="#5c280a"/>
    <path d="M 186 218 Q 256 172 326 218 Q 300 246 256 242 Q 212 246 186 218 Z" fill="#fffbeb" stroke="${INK}" stroke-width="8"/>
  `, 200),

  'dish-bananasplit.png': plateBase(`
    <path d="M 122 284 Q 256 322 390 284 Q 372 254 338 264 Q 256 290 174 264 Q 140 254 122 284 Z" fill="#fef08a" stroke="${INK}" stroke-width="8"/>
    <circle cx="192" cy="242" r="42" fill="#fffbeb" stroke="${INK}" stroke-width="8"/>
    <circle cx="256" cy="234" r="44" fill="#fbcfe8" stroke="${INK}" stroke-width="8"/>
    <circle cx="320" cy="242" r="42" fill="#78350f" stroke="${INK}" stroke-width="8"/>
    <circle cx="256" cy="186" r="14" fill="#ef4444" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-fondue.png': plateBase(`
    <path d="M 188 228 L 324 228 L 312 318 Q 256 336 200 318 Z" fill="#f87171" stroke="${INK}" stroke-width="9"/>
    <ellipse cx="256" cy="228" rx="68" ry="18" fill="#5c280a" stroke="${INK}" stroke-width="8"/>
    <circle cx="144" cy="316" r="18" fill="#ef4444" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="364" cy="316" rx="22" ry="14" fill="#fef08a" stroke="${INK}" stroke-width="6"/>
  `),

  'dish-matchasundae.png': cupBase(`
    <path d="M 156 246 L 356 246 L 344 366 Q 256 392 168 366 Z" fill="#84cc16"/>
    <circle cx="256" cy="166" r="56" fill="#65a30d" stroke="${INK}" stroke-width="9"/>
    <circle cx="212" cy="296" r="14" fill="#292524"/><circle cx="256" cy="312" r="14" fill="#292524"/><circle cx="298" cy="296" r="14" fill="#292524"/>
  `, 196),

  'dish-icedmatcha.png': cupBase(`
    <path d="M 152 246 L 360 246 L 344 366 Q 256 392 168 366 Z" fill="#84cc16"/>
    <path d="M 148 188 L 364 188 L 360 250 L 152 250 Z" fill="#fffbeb" opacity="0.9"/>
    <rect x="196" y="198" width="38" height="38" rx="8" fill="#e0f2fe" stroke="${INK}" stroke-width="6"/>
    <rect x="268" y="206" width="38" height="38" rx="8" fill="#e0f2fe" stroke="${INK}" stroke-width="6"/>
    <rect x="292" y="96" width="18" height="160" rx="8" transform="rotate(14 301 176)" fill="#4d7c0f" stroke="${INK}" stroke-width="6"/>
  `, 166),

  'dish-boba.png': cupBase(`
    <path d="M 150 202 L 362 202 L 344 366 Q 256 392 168 366 Z" fill="#fed7aa"/>
    <circle cx="196" cy="342" r="13" fill="#292524"/><circle cx="228" cy="352" r="13" fill="#292524"/>
    <circle cx="262" cy="344" r="13" fill="#292524"/><circle cx="296" cy="350" r="13" fill="#292524"/><circle cx="320" cy="336" r="13" fill="#292524"/>
    <rect x="247" y="92" width="22" height="180" rx="8" fill="#4a3222" stroke="${INK}" stroke-width="5"/>
  `, 166),

  'dish-mangoshake.png': cupBase(`
    <path d="M 150 204 L 362 204 L 344 366 Q 256 392 168 366 Z" fill="#fbbf24"/>
    <path d="M 178 168 Q 256 106 334 168 Z" fill="#fffbeb" stroke="${INK}" stroke-width="8"/>
    <rect x="234" y="114" width="26" height="26" rx="6" fill="#f59e0b" stroke="${INK}" stroke-width="5"/>
  `, 176),

  'dish-lycheetea.png': cupBase(`
    <path d="M 152 202 L 360 202 L 344 366 Q 256 392 168 366 Z" fill="#fbcfe8" opacity="0.88"/>
    <circle cx="212" cy="296" r="22" fill="#fffaf2" stroke="#f472b6" stroke-width="6"/>
    <circle cx="288" cy="316" r="22" fill="#fffaf2" stroke="#f472b6" stroke-width="6"/>
    <rect x="284" y="96" width="16" height="160" rx="6" transform="rotate(14 292 176)" fill="#fb7185" stroke="${INK}" stroke-width="5"/>
  `, 166),

  'dish-milkshake.png': cupBase(`
    <path d="M 152 204 L 360 204 L 344 366 Q 256 392 168 366 Z" fill="#78350f"/>
    <path d="M 176 172 Q 256 102 336 172 Z" fill="#fffbeb" stroke="${INK}" stroke-width="8"/>
    <rect x="280" y="102" width="20" height="72" rx="6" transform="rotate(18 290 138)" fill="#d97706" stroke="${INK}" stroke-width="5"/>
  `, 178),

  'dish-macchiato.png': cupBase(`
    <path d="M 152 246 L 360 246 L 344 366 Q 256 392 168 366 Z" fill="#fffbeb"/>
    <path d="M 150 200 L 362 200 L 358 256 L 154 256 Z" fill="#b45309"/>
    <path d="M 184 176 Q 256 154 328 176" fill="none" stroke="#d97706" stroke-width="9" stroke-linecap="round"/>
  `, 166),

  'dish-honeydewsago.png': bowlBase(`
    <ellipse cx="256" cy="228" rx="134" ry="24" fill="#bbf7d0"/>
    <circle cx="216" cy="214" r="22" fill="#4ade80" stroke="${INK}" stroke-width="6"/>
    <circle cx="294" cy="218" r="22" fill="#4ade80" stroke="${INK}" stroke-width="6"/>
    <circle cx="254" cy="228" r="10" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
    <circle cx="278" cy="236" r="10" fill="#ffffff" stroke="${INK}" stroke-width="4"/>
  `),

  'dish-applepie.png': plateBase(`
    <path d="M 156 296 Q 170 218 256 218 Q 342 218 356 296 Z" fill="#f59e0b" stroke="${INK}" stroke-width="9"/>
    <g stroke="#b45309" stroke-width="8" stroke-linecap="round">
      <line x1="192" y1="240" x2="320" y2="278"/><line x1="320" y1="240" x2="192" y2="278"/>
    </g>
    <circle cx="256" cy="214" r="24" fill="#fffbeb" stroke="${INK}" stroke-width="7"/>
  `)
};

async function run() {
  for (const p of PHOTOS) {
    await sharp(path.join(UPLOAD_DIR, p.src))
      .resize(360, 360, { fit: 'cover', position: 'attention' })
      .jpeg({ quality: 88 })
      .toFile(path.join(OUT_DIR, p.out));
    console.log(`Processed ${p.out}`);
  }

  for (const [filename, body] of Object.entries(DISH_SVGS)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">${body}</svg>`;
    await sharp(Buffer.from(svg))
      .resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT_DIR, filename));
    console.log(`Rendered ${filename}`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
