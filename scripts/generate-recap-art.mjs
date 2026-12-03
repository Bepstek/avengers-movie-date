/**
 * Generates high-contrast Doomsday-themed 1280x540 visual banners for the
 * 15-chapter Marvel Universe Recap Archive (pure Node + zlib, zero deps).
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

const OUT_DIR = path.resolve(process.cwd(), "public/images/recap");
fs.mkdirSync(OUT_DIR, { recursive: true });

const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, "ascii");
  const cb = Buffer.alloc(4);
  const comb = Buffer.concat([t, data]);
  cb.writeUInt32BE(crc32(comb), 0);
  return Buffer.concat([len, comb, cb]);
}
function writePng(name, W, H, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  const stride = W * 4;
  const raw = Buffer.alloc((stride + 1) * H);
  for (let y = 0; y < H; y++) {
    raw[y * (stride + 1)] = 0;
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const out = Buffer.concat([
    sig,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", zlib.deflateSync(raw, { level: 6 })),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(path.join(OUT_DIR, name), out);
  console.log(`Generated public/images/recap/${name}`);
}
const clamp = (v) => (v < 0 ? 0 : v > 255 ? 255 : v | 0);

function renderBanner(filename, pixelFn) {
  const W = 960;
  const H = 400;
  const buf = Buffer.alloc(W * H * 4);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const [r, g, b] = pixelFn(x, y, W, H);
      const idx = (y * W + x) * 4;
      buf[idx] = clamp(r);
      buf[idx + 1] = clamp(g);
      buf[idx + 2] = clamp(b);
      buf[idx + 3] = 255;
    }
  }
  writePng(filename, W, H, buf);
}

// 1. Multiverse Tree & Branching Realities (Emerald Yggdrasil)
renderBanner("multiverse-tree.png", (x, y, W, H) => {
  const nx = (x - W * 0.5) / (W * 0.5);
  const ny = (y - H * 0.5) / (H * 0.5);
  const r = Math.hypot(nx * 1.4, ny);
  const wave1 = Math.exp(-Math.pow(ny - Math.sin(nx * 4.2) * 0.35, 2) * 42);
  const wave2 = Math.exp(-Math.pow(ny + Math.cos(nx * 3.1) * 0.42, 2) * 34);
  const trunk = Math.exp(-Math.pow(nx, 2) * 28) * Math.exp(-Math.pow(ny, 2) * 1.2);
  const stars = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  const star = (stars - Math.floor(stars)) > 0.996 ? 190 : 0;
  const R = 6 + (wave1 * 65 + wave2 * 95 + trunk * 85) + star * 0.7;
  const G = 16 + Math.exp(-r * 1.4) * 95 + wave1 * 215 + wave2 * 175 + trunk * 225 + star;
  const B = 10 + Math.exp(-r * 1.6) * 50 + wave1 * 90 + wave2 * 60 + trunk * 110 + star * 0.8;
  return [R, G, B];
});

// 2. Six Infinity Stones Cosmic Constellation
renderBanner("infinity-stones.png", (x, y, W, H) => {
  const stones = [
    { cx: 0.16, cy: 0.52, col: [85, 165, 255] }, // Space
    { cx: 0.30, cy: 0.36, col: [255, 215, 70] }, // Mind
    { cx: 0.44, cy: 0.58, col: [235, 55, 75] },  // Reality
    { cx: 0.58, cy: 0.38, col: [185, 75, 255] }, // Power
    { cx: 0.72, cy: 0.56, col: [60, 235, 115] }, // Time
    { cx: 0.85, cy: 0.42, col: [255, 145, 55] }, // Soul
  ];
  let R = 5;
  let G = 14;
  let B = 10;
  for (const s of stones) {
    const d = Math.hypot((x - s.cx * W) / 105, (y - s.cy * H) / 105);
    const glow = Math.exp(-d * d * 1.8) + Math.exp(-d * 4.5) * 0.9;
    R += s.col[0] * glow * 0.85;
    G += s.col[1] * glow * 0.85;
    B += s.col[2] * glow * 0.85;
  }
  const arc = Math.exp(-Math.pow((y - H * 0.48 - Math.sin(x * 0.012) * 32) / 16, 2));
  R += arc * 40;
  G += arc * 125;
  B += arc * 65;
  return [R, G, B];
});

// 3. Fantastic Four Earth-828 & Galactus Silhouette
renderBanner("fantastic-four-828.png", (x, y, W, H) => {
  const dx = x - W * 0.5;
  const dy = y - H * 0.52;
  const r = Math.hypot(dx, dy);
  const ring = Math.exp(-Math.pow((r - 125) / 12, 2));
  const ring2 = Math.exp(-Math.pow((r - 175) / 5, 2));
  const horizon = Math.exp(-Math.pow((y - H * 0.72) / 28, 2));
  const R = 8 + ring * 110 + ring2 * 70 + horizon * 45;
  const G = 20 + Math.exp(-r / 210) * 115 + ring * 235 + ring2 * 165 + horizon * 155;
  const B = 28 + Math.exp(-r / 190) * 145 + ring * 255 + ring2 * 195 + horizon * 120;
  return [R, G, B];
});

// 4. X-Men Cerebro Grid & Mutant Helix
renderBanner("xmen-cerebro.png", (x, y, W, H) => {
  const dx = x - W * 0.5;
  const dy = y - H * 0.5;
  const r = Math.hypot(dx, dy);
  const ang = Math.atan2(dy, dx);
  const grid = Math.abs(Math.sin(r * 0.075)) > 0.95 || Math.abs(Math.sin(ang * 12)) > 0.985 ? 1 : 0;
  const xCross =
    Math.exp(-Math.pow(Math.abs(dx - dy) / 14, 2)) +
    Math.exp(-Math.pow(Math.abs(dx + dy) / 14, 2));
  const mask = Math.exp(-r / 210);
  const R = 6 + grid * 45 * mask + xCross * 105 * mask;
  const G = 16 + grid * 165 * mask + xCross * 235 * mask + Math.exp(-r / 140) * 65;
  const B = 18 + grid * 115 * mask + xCross * 125 * mask + Math.exp(-r / 160) * 45;
  return [R, G, B];
});

// 5. Cosmic Hierarchy & Battleworld Incursion
renderBanner("secret-wars-incursion.png", (x, y, W, H) => {
  const d1 = Math.hypot(x - W * 0.38, y - H * 0.5);
  const d2 = Math.hypot(x - W * 0.62, y - H * 0.5);
  const p1 = d1 < 120 ? Math.exp(-(120 - d1) / 16) : Math.exp(-(d1 - 120) / 45) * 0.7;
  const p2 = d2 < 120 ? Math.exp(-(120 - d2) / 16) : Math.exp(-(d2 - 120) / 45) * 0.7;
  const clash = Math.exp(-Math.pow((x - W * 0.5) / 26, 2)) * Math.exp(-Math.pow((y - H * 0.5) / 135, 2));
  const R = 8 + p1 * 55 + p2 * 165 + clash * 215;
  const G = 14 + p1 * 215 + p2 * 225 + clash * 255;
  const B = 12 + p1 * 120 + p2 * 85 + clash * 140;
  return [R, G, B];
});

console.log("All Doomsday recap visual banners generated.");
