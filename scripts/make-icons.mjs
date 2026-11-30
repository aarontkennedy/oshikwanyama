// Generates the app icons as PNGs with no dependencies. Flat design: a speech bubble filled
// with the Namibian flag's diagonal (a blue corner, a red band edged in white, a green
// corner), outlined in white, on dark navy. Run with `npm run icons`.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';

const OUT = new URL('../public/icons/', import.meta.url);
const NAVY = [0x0a, 0x11, 0x20];
const BLUE = [0x00, 0x35, 0x80];
const RED = [0xd2, 0x10, 0x34];
const GREEN = [0x00, 0x95, 0x43];
const WHITE = [0xff, 0xff, 0xff];
const SAMPLES = 4; // supersampling per axis for clean edges

// Drawn in a 100 by 100 space, the bubble inside the middle 80% so it survives a phone
// cropping the icon to a circle.
const BOX = { x0: 16, y0: 24, x1: 84, y1: 70, r: 12 };
// The tail: from two points along the box's bottom edge down to its tip.
const TAIL = [
  [32, 70],
  [44, 70],
  [26, 84],
];
const OUTLINE = 1.5; // half the white outline's width
// The flag's band runs corner to corner through the bubble's middle (x + y = 97), 20 wide
// in red and 30 with its white edges.
const BAND = { at: 97, red: 10, white: 15 };

/** Signed distance from (x, y) to the rounded box: negative inside. */
function toBox(x, y) {
  const { x0, y0, x1, y1, r } = BOX;
  const cx = (x0 + x1) / 2;
  const cy = (y0 + y1) / 2;
  const qx = Math.abs(x - cx) - ((x1 - x0) / 2 - r);
  const qy = Math.abs(y - cy) - ((y1 - y0) / 2 - r);
  return (
    Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) +
    Math.min(Math.max(qx, qy), 0) -
    r
  );
}

/** Distance from (x, y) to the line segment a to b. */
function toSegment(x, y, [ax, ay], [bx, by]) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(
    0,
    Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)),
  );
  return Math.hypot(x - ax - t * dx, y - ay - t * dy);
}

/** Whether (x, y) is inside the triangle a, b, c. */
function inTriangle(x, y, [a, b, c]) {
  const side = (p, q) =>
    (q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]);
  const s = [side(a, b), side(b, c), side(c, a)];
  return s.every((v) => v >= 0) || s.every((v) => v <= 0);
}

/** The color at (u, v), each 0 to 1 across the icon. */
function colorAt(u, v) {
  const x = u * 100;
  const y = v * 100;
  const box = toBox(x, y);
  const tail = inTriangle(x, y, TAIL);
  // Where the tail meets the box, neither outline shows: the bubble is one shape.
  const join = x > TAIL[0][0] && x < TAIL[1][0] && y > BOX.y1 - OUTLINE * 2;
  const boxEdge = Math.abs(box) <= OUTLINE && !(join && box > -OUTLINE * 2);
  const tailEdge =
    Math.min(
      toSegment(x, y, TAIL[0], TAIL[2]),
      toSegment(x, y, TAIL[1], TAIL[2]),
    ) <= OUTLINE && box > -OUTLINE;
  if (boxEdge || tailEdge) return WHITE;
  if (box > 0 && !tail) return NAVY;
  const across = Math.abs(x + y - BAND.at) / Math.SQRT2;
  if (across <= BAND.red) return RED;
  if (across <= BAND.white) return WHITE;
  return x + y < BAND.at ? BLUE : GREEN;
}

const CRC_TABLE = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});

function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

function png(size) {
  const stride = size * 3 + 1;
  const raw = Buffer.alloc(stride * size);
  for (let y = 0; y < size; y++) {
    raw[y * stride] = 0; // filter: none
    for (let x = 0; x < size; x++) {
      const sum = [0, 0, 0];
      for (let sy = 0; sy < SAMPLES; sy++) {
        for (let sx = 0; sx < SAMPLES; sx++) {
          const c = colorAt(
            (x + (sx + 0.5) / SAMPLES) / size,
            (y + (sy + 0.5) / SAMPLES) / size,
          );
          for (let ch = 0; ch < 3; ch++) sum[ch] += c[ch];
        }
      }
      const o = y * stride + 1 + x * 3;
      for (let ch = 0; ch < 3; ch++)
        raw[o + ch] = Math.round(sum[ch] / (SAMPLES * SAMPLES));
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // color type: RGB
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

for (const [name, size] of [
  ['apple-touch-icon.png', 180],
  ['icon-192.png', 192],
  ['icon-512.png', 512],
]) {
  writeFileSync(new URL(name, OUT), png(size));
  console.log(`wrote public/icons/${name}`);
}
