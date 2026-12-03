import fs from "node:fs";
import path from "node:path";

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, f.name);
    if (f.isDirectory()) walk(p, out);
    else if (/\.(tsx?|css)$/.test(f.name)) out.push(p);
  }
  return out;
}

const c = (v) => Math.max(0, Math.min(255, Math.round(v)));
// Warm (red/gold) -> Doomsday green: swap channels with slight damping
const warmToGreen = (r, g, b) => [c(g * 0.85 + 10), c(r * 0.9), c(b * 0.9 + 12)];
const isWarm = (r, g, b) => r > b * 1.4 && r > g * 1.0 && r >= 60;

// Cinematic Environment: strip unused comic carousel
const envPath = "src/components/three/CinematicEnvironment.tsx";
let env = fs.readFileSync(envPath, "utf8");
env = env.replace("  COMIC_PANEL_FRAGMENT,\n  COMIC_PANEL_VERTEX,\n", "");
const a = env.indexOf("function ComicCarousel3D()");
const b = env.indexOf("export function CinematicEnvironment");
env = env.slice(0, a) + env.slice(b);
env = env.replace(/\s*\{\/\* Scene 01 Phase 2[^\n]*\n\s*<ComicCarousel3D \/>\n/, "\n");
fs.writeFileSync(envPath, env);

const specific = {
  "#050306": "#030604",
  "#060308": "#030604",
  "#07040a": "#040806",
  "#040205": "#030604",
  "#0c060c": "#050a06",
  "#1f1419": "#111c14",
};

for (const file of walk("src")) {
  let s = fs.readFileSync(file, "utf8");
  s = s.replace(/#([0-9a-fA-F]{6})(?![0-9a-fA-F])/g, (m, hex) => {
    const low = m.toLowerCase();
    if (specific[low]) return specific[low];
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const bl = parseInt(hex.slice(4, 6), 16);
    if (!isWarm(r, g, bl)) {
      // dark purple/rose neutrals -> dark green neutrals
      if (r < 70 && g < 40 && bl < 70 && r >= g) {
        return "#" + [c(g * 0.8), c(r * 1.1 + 8), c(g * 0.9)].map((x) => x.toString(16).padStart(2, "0")).join("");
      }
      return m;
    }
    const [nr, ng, nb] = warmToGreen(r, g, bl);
    return "#" + [nr, ng, nb].map((x) => x.toString(16).padStart(2, "0")).join("");
  });
  s = s.replace(/rgba\(\s*(\d+),\s*(\d+),\s*(\d+),/g, (m, r, g, bl) => {
    r = +r; g = +g; bl = +bl;
    if (r === 255 && g === 255 && bl === 255) return m;
    if (r < 40 && g < 40 && bl < 40) return `rgba(${c(g * 0.8)}, ${c(r + 6)}, ${c(g * 0.9)},`;
    if (!isWarm(r, g, bl)) return m;
    const [nr, ng, nb] = warmToGreen(r, g, bl);
    return `rgba(${nr}, ${ng}, ${nb},`;
  });
  // Tailwind shadow rgba without spaces handled above (regex tolerant). Writes back.
  fs.writeFileSync(file, s);
}
console.log("Retheme complete");
