// Generates minimalist xuan-paper & cinnabar-seal PNG icons for One Verse (zero external dependencies).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function u32(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([u32(data.length), input, u32(crc32(input))]);
}

function blend(bg, fg, alpha) {
  const a = Math.max(0, Math.min(1, alpha));
  return [
    Math.round(bg[0] * (1 - a) + fg[0] * a),
    Math.round(bg[1] * (1 - a) + fg[1] * a),
    Math.round(bg[2] * (1 - a) + fg[2] * a)
  ];
}

function sdRoundedBox(px, py, bx, by, r) {
  const qx = Math.abs(px) - bx + r;
  const qy = Math.abs(py) - by + r;
  return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - r;
}

function sdSegment(px, py, ax, ay, bx, by) {
  const pax = px - ax, pay = py - ay;
  const bax = bx - ax, bay = by - ay;
  const h = Math.max(0, Math.min(1, (pax * bax + pay * bay) / (bax * bax + bay * bay)));
  return Math.hypot(pax - bax * h, pay - bay * h);
}

const bgSumi = [0x2a, 0x24, 0x20];     // deep pine-soot ink cover
const paperBack = [0xe4, 0xd8, 0xc2];  // warm aged rice paper behind
const paperFront = [0xf8, 0xf2, 0xe4]; // luminous xuan paper slip
const ink = [0x24, 0x1f, 0x1a];        // charcoal ink strokes
const seal = [0x98, 0x3e, 0x30];       // restrained cinnabar seal

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const raw = Buffer.alloc((n * 3 + 1) * n);
  const aa = 1.6 / n;
  for (let y = 0; y < n; y++) {
    const rowOffset = y * (n * 3 + 1);
    raw[rowOffset] = 0;
    for (let x = 0; x < n; x++) {
      const u = (x + 0.5) / n - 0.5;
      const v = (y + 0.5) / n - 0.5;
      let col = bgSumi;

      // Subtle rotated back slip for hand-bound folio depth
      const cos = Math.cos(0.095), sin = Math.sin(0.095);
      const bu = u * cos - v * sin - 0.012;
      const bv = u * sin + v * cos + 0.012;
      const dBack = sdRoundedBox(bu, bv, 0.25, 0.32, 0.032);
      if (dBack < aa) col = blend(col, paperBack, 0.48 * (0.5 - dBack / aa + 0.5));

      // Front xuan-paper slip
      const dCard = sdRoundedBox(u, v, 0.25, 0.32, 0.032);
      col = blend(col, paperFront, 0.5 - dCard / (aa * 1.2));

      // Fine vertical framing rule (thread-bound anthology feel)
      const dFrame = Math.abs(sdRoundedBox(u, v, 0.215, 0.285, 0.018)) - 0.004;
      if (dFrame < aa) col = blend(col, ink, 0.14 * (0.5 - dFrame / aa));

      // Two balanced vertical verse brush lines (classic couplet)
      const dRight = sdSegment(u, v, 0.068, -0.175, 0.068, 0.125) - 0.013;
      const dLeft = sdSegment(u, v, -0.025, -0.155, -0.025, 0.095) - 0.012;
      if (dRight < aa) col = blend(col, ink, 0.9 * (0.5 - dRight / aa));
      if (dLeft < aa) col = blend(col, ink, 0.78 * (0.5 - dLeft / aa));

      // Crisp small vermilion seal chop in lower-left
      const su = u + 0.115;
      const sv = v - 0.165;
      const dSeal = sdRoundedBox(su, sv, 0.045, 0.045, 0.008);
      if (dSeal < aa) col = blend(col, seal, 0.5 - dSeal / aa);
      // Tiny horizontal bar inside seal hinting at character 「一」
      const dCarve = sdSegment(su, sv, -0.022, 0, 0.022, 0) - 0.007;
      if (dSeal < 0 && dCarve < aa) col = blend(col, paperFront, 0.85 * (0.5 - dCarve / aa));

      const px = rowOffset + 1 + x * 3;
      raw[px] = col[0];
      raw[px + 1] = col[1];
      raw[px + 2] = col[2];
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([u32(n), u32(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync(`icons/app-${n}.png`, png);
}
console.log('Generated icons/app-180.png, app-192.png, app-512.png');
