/**
 * Pure-Node PNG Generator for Original Comic-Book Panels & 3D PBR Textures
 * Zero external dependencies (uses Node built-in zlib).
 */
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

fs.mkdirSync(path.resolve(process.cwd(), "public/images"), { recursive: true });
fs.mkdirSync(path.resolve(process.cwd(), "public/textures"), { recursive: true });

// CRC32 table for PNG chunks
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  crcTable[n] = c >>> 0;
}

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, "ascii");
  const crcBuf = Buffer.alloc(4);
  const combined = Buffer.concat([typeBuf, data]);
  crcBuf.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crcBuf]);
}

function writePngRGBA(filePath, width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4;
  const raw = Buffer.alloc((stride + 1) * height);
  for (let y = 0; y < height; y++) {
    raw[y * (stride + 1)] = 0; // filter None
    rgba.copy(raw, y * (stride + 1) + 1, y * stride, (y + 1) * stride);
  }
  const compressed = zlib.deflateSync(raw, { level: 6 });

  const out = Buffer.concat([
    signature,
    pngChunk("IHDR", ihdr),
    pngChunk("IDAT", compressed),
    pngChunk("IEND", Buffer.alloc(0)),
  ]);
  fs.writeFileSync(filePath, out);
  console.log(`Generated ${path.relative(process.cwd(), filePath)} (${(out.length / 1024).toFixed(1)} KB)`);
}

function clamp(v, lo = 0, hi = 255) {
  return v < lo ? lo : v > hi ? hi : v;
}

function halftone(x, y, spacing, lum) {
  const gx = ((x % spacing) / spacing) - 0.5;
  const gy = ((y % spacing) / spacing) - 0.5;
  const d = Math.hypot(gx, gy);
  const radius = Math.sqrt(Math.max(0, Math.min(1, lum))) * 0.52;
  return d < radius ? 1 : 0;
}

function hash2d(x, y) {
  const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

// Comic 4: Starlight Energy Shield & Dimensional Speed-Lines
function generateComic4() {
  const W = 960;
  const H = 540;
  const buf = Buffer.alloc(W * H * 4);
  const cx = W * 0.52;
  const cy = H * 0.48;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      // Dramatic speed lines
      const ray = Math.pow(0.5 + 0.5 * Math.sin(ang * 28 + Math.sin(r * 0.015)), 5);
      const speedFade = Math.min(1, r / 140);

      // Base obsidian-crimson gradient
      let R = 16 + 150 * Math.exp(-r / 240) + ray * 90 * speedFade;
      let G = 8 + 22 * Math.exp(-r / 180) + ray * 25 * speedFade;
      let B = 14 + 32 * Math.exp(-r / 260) + ray * 12 * speedFade;

      // Concentric Starlight Shield rings
      const ring1 = Math.exp(-Math.pow((r - 125) / 11, 2));
      const ring2 = Math.exp(-Math.pow((r - 168) / 6, 2));
      const ring3 = Math.exp(-Math.pow((r - 78) / 8, 2));
      const hexMod = 0.65 + 0.35 * Math.cos(ang * 6);
      const coreGlow = Math.exp(-r / 68);

      R += (ring1 * 235 + ring2 * 255 + ring3 * 220 + coreGlow * 255) * hexMod;
      G += (ring1 * 165 + ring2 * 195 + ring3 * 75 + coreGlow * 205) * hexMod;
      B += (ring1 * 55 + ring2 * 95 + ring3 * 45 + coreGlow * 120) * hexMod;

      // Diagonal shattered obsidian prism shards
      const shard1 = Math.abs((x - cx) * 0.6 - (y - cy) * 0.8 + 40) < 22 && r > 110 && r < 290;
      const shard2 = Math.abs((x - cx) * 0.85 + (y - cy) * 0.5 - 65) < 18 && r > 95 && r < 260;
      if (shard1 || shard2) {
        R = R * 0.25 + 185;
        G = G * 0.2 + 40;
        B = B * 0.25 + 30;
      }

      // Comic Ben-Day Halftone overlay
      const dot = halftone(x + y * 0.25, y - x * 0.25, 8, Math.min(1, r / 420));
      if (dot && r > 145) {
        R *= 0.68;
        G *= 0.62;
        B *= 0.65;
      }

      // Crisp graphic-novel ink panel frame & gutter
      const border = x < 14 || x > W - 15 || y < 14 || y > H - 15;
      const innerLine =
        ((x >= 18 && x <= 21) || (x >= W - 22 && x <= W - 19) || (y >= 18 && y <= 21) || (y >= H - 22 && y <= H - 19)) &&
        x >= 18 && x <= W - 19 && y >= 18 && y <= H - 19;
      if (border) {
        R = 8; G = 7; B = 10;
      } else if (innerLine) {
        R = 235; G = 185; B = 85;
      }

      const idx = (y * W + x) * 4;
      buf[idx] = clamp(R);
      buf[idx + 1] = clamp(G);
      buf[idx + 2] = clamp(B);
      buf[idx + 3] = 255;
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/images/comic-4.png"), W, H, buf);
}

// Comic 5: Crimson Eclipse & Twin Golden Energy Ribbons
function generateComic5() {
  const W = 960;
  const H = 540;
  const buf = Buffer.alloc(W * H * 4);
  const cx = W * 0.5;
  const cy = H * 0.44;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - cx;
      const dy = y - cy;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      // Deep space crimson nebula backdrop
      const neb = 0.5 + 0.5 * Math.sin(x * 0.011 + Math.cos(y * 0.015) * 2.2);
      let R = 14 + neb * 88 * Math.exp(-Math.abs(dy) / 240);
      let G = 6 + neb * 16 * Math.exp(-Math.abs(dy) / 180);
      let B = 16 + (1 - neb) * 24;

      // Blazing eclipse corona
      const corona = Math.exp(-Math.pow((r - 112) / 18, 2)) * (0.75 + 0.25 * Math.sin(ang * 14));
      const outerHalo = Math.exp(-Math.max(0, r - 110) / 115);
      R += corona * 255 + outerHalo * 135;
      G += corona * 170 + outerHalo * 36;
      B += corona * 65 + outerHalo * 24;

      // Twin sweeping golden energy ribbons
      const ribY1 = cy + Math.sin(x * 0.012 - 0.8) * 105 + (x - cx) * 0.12;
      const ribY2 = cy - Math.sin(x * 0.014 + 0.5) * 95 - (x - cx) * 0.09;
      const dRib1 = Math.abs(y - ribY1);
      const dRib2 = Math.abs(y - ribY2);
      const gRib = Math.exp(-dRib1 / 9) + Math.exp(-dRib2 / 8);
      R += gRib * 245;
      G += gRib * 185;
      B += gRib * 75;

      // Dark obsidian eclipse disc
      if (r < 104) {
        const rim = Math.exp(-(104 - r) / 5);
        R = 8 + rim * 220;
        G = 6 + rim * 90;
        B = 10 + rim * 35;
      }

      // Hero silhouette standing at lower foreground overlooking eclipse
      const bodyDist = Math.abs(x - cx) / (18 + Math.max(0, y - 340) * 0.42);
      const headDist = Math.hypot(x - cx, y - 332);
      if ((y > 345 && bodyDist < 1) || headDist < 18) {
        const edge = Math.abs(bodyDist - 0.92) < 0.08 || Math.abs(headDist - 16) < 2.2;
        R = edge ? 245 : 7;
        G = edge ? 185 : 6;
        B = edge ? 90 : 9;
      }

      // Halftone comic shading
      if (halftone(x, y, 7, Math.min(1, r / 380)) && r > 120) {
        R *= 0.72;
        G *= 0.68;
        B *= 0.7;
      }

      // Comic frame
      if (x < 14 || x > W - 15 || y < 14 || y > H - 15) {
        R = 8; G = 7; B = 10;
      }

      const idx = (y * W + x) * 4;
      buf[idx] = clamp(R);
      buf[idx + 1] = clamp(G);
      buf[idx + 2] = clamp(B);
      buf[idx + 3] = 255;
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/images/comic-5.png"), W, H, buf);
}

// Comic 6: Orbital Star-Citadel Against Crimson Supernova
function generateComic6() {
  const W = 960;
  const H = 540;
  const buf = Buffer.alloc(W * H * 4);
  const sunX = W * 0.5;
  const sunY = H * 0.62;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - sunX;
      const dy = y - sunY;
      const r = Math.hypot(dx, dy);
      const ang = Math.atan2(dy, dx);

      // Dramatic golden-crimson sunrise/supernova sky
      const skyT = y / H;
      const rays = Math.pow(0.5 + 0.5 * Math.sin(ang * 20), 6) * 0.55;
      let R = 28 + (1 - Math.abs(skyT - 0.55)) * 165 + Math.exp(-r / 190) * 170 + rays * 95;
      let G = 8 + Math.exp(-r / 150) * 135 + rays * 42;
      let B = 18 + (1 - skyT) * 28 + Math.exp(-r / 110) * 55;

      // Diagonal comic speed-beam slash
      const slash = Math.exp(-Math.pow((x * 0.35 + y - 470) / 14, 2));
      R += slash * 240;
      G += slash * 190;
      B += slash * 95;

      // Futuristic Citadel skyline silhouettes (symmetrical futuristic spires)
      const col = Math.floor(x / 32);
      const hSeed = Math.abs(Math.sin(col * 3.17 + 0.7));
      const centerBoost = Math.exp(-Math.pow((x - W * 0.5) / 160, 2)) * 185;
      const buildingTop = H - 75 - hSeed * 145 - centerBoost;
      // Central iconic spire
      const spire = Math.abs(x - W * 0.5) < Math.max(4, (y - 95) * 0.14) && y > 95;

      if (y > buildingTop || spire) {
        const edgeRim = Math.abs(y - buildingTop) < 3;
        R = edgeRim ? 255 : 12;
        G = edgeRim ? 190 : 10;
        B = edgeRim ? 95 : 15;
        // Lit crimson/gold citadel windows
        if (!edgeRim && x % 12 > 3 && x % 12 < 8 && y % 16 > 5 && y % 16 < 10 && hash2d(Math.floor(x / 12), Math.floor(y / 16)) > 0.65) {
          R = 245; G = 165; B = 65;
        }
      } else if (halftone(x, y, 8, skyT * 0.85)) {
        R *= 0.76;
        G *= 0.7;
        B *= 0.74;
      }

      // Comic frame
      if (x < 14 || x > W - 15 || y < 14 || y > H - 15) {
        R = 8; G = 7; B = 10;
      }

      const idx = (y * W + x) * 4;
      buf[idx] = clamp(R);
      buf[idx + 1] = clamp(G);
      buf[idx + 2] = clamp(B);
      buf[idx + 3] = 255;
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/images/comic-6.png"), W, H, buf);
}

// PBR Texture 1: Brushed Obsidian Metal
function generateBrushedMetal() {
  const S = 512;
  const buf = Buffer.alloc(S * S * 4);
  for (let y = 0; y < S; y++) {
    const streak = hash2d(0, y) * 38;
    for (let x = 0; x < S; x++) {
      const fine = hash2d(x * 0.08, y * 1.4) * 24;
      const v = clamp(115 + streak + fine + Math.sin(x * 0.05) * 12);
      const idx = (y * S + x) * 4;
      buf[idx] = v;
      buf[idx + 1] = v;
      buf[idx + 2] = clamp(v + 6);
      buf[idx + 3] = 255;
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/textures/brushed-metal.png"), S, S, buf);
}

// PBR Texture 2: Plush Red Velvet Weave
function generateVelvetTexture() {
  const S = 256;
  const buf = Buffer.alloc(S * S * 4);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const weave = Math.sin(x * 0.6) * Math.cos(y * 0.6) * 14;
      const nap = hash2d(x, y) * 18;
      const idx = (y * S + x) * 4;
      buf[idx] = clamp(18 + nap * 0.25); buf[idx + 1] = clamp(120 + weave + nap); buf[idx + 2] = clamp(34 + nap * 0.35);
      buf[idx + 3] = 255;
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/textures/velvet-fabric.png"), S, S, buf);
}

// Texture 3: Soft Bokeh Particle Glow Sprite
function generateParticleGlow() {
  const S = 128;
  const buf = Buffer.alloc(S * S * 4);
  const c = S / 2;
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const d = Math.hypot(x - c, y - c) / c;
      const a = d >= 1 ? 0 : Math.pow(1 - d, 2.2);
      const idx = (y * S + x) * 4;
      buf[idx] = 255;
      buf[idx + 1] = 255;
      buf[idx + 2] = 255;
      buf[idx + 3] = clamp(a * 255);
    }
  }
  writePngRGBA(path.resolve(process.cwd(), "public/textures/particle-glow.png"), S, S, buf);
}

generateComic4();
generateComic5();
generateComic6();
generateBrushedMetal();
generateVelvetTexture();
generateParticleGlow();
console.log("All comic panels & PBR textures generated.");

