/**
 * Custom GLSL Shaders for Volumetric Atmosphere, Comic Halftone Panels,
 * Holographic Fresnel Energy Shields, and Cinema Projector Beams.
 */

export const VOLUMETRIC_NEBULA_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`;

export const VOLUMETRIC_NEBULA_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uCrimson;
  uniform float uGold;
  uniform float uOpacity;
  uniform vec2 uPointer;

  varying vec2 vUv;
  varying vec3 vWorldPos;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.52;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.04 + vec2(1.7, 9.2);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv - 0.5;
    uv.x *= 1.65;
    vec2 p = uv * 2.4 + uPointer * 0.14;

    float t = uTime * 0.085;
    float n1 = fbm(p + vec2(t, -t * 0.65));
    float n2 = fbm(p * 1.65 + vec2(-t * 0.75, n1 * 1.4));
    float smoke = smoothstep(0.18, 0.88, n2);

    // Volumetric radial light shafts
    float angle = atan(uv.y, uv.x);
    float rays = pow(0.5 + 0.5 * sin(angle * 7.0 + uTime * 0.18 + n1 * 2.2), 3.0);
    float dist = length(uv);
    float centerFalloff = exp(-dist * 1.75);
    float edgeMask = smoothstep(1.15, 0.18, dist);

    vec3 deepObsidian = vec3(0.012, 0.025, 0.016);
    vec3 crimsonCol = vec3(0.12, 0.62, 0.22) * uCrimson;
    vec3 goldCol = vec3(0.62, 0.82, 0.36) * uGold;

    vec3 col = deepObsidian;
    col += crimsonCol * (smoke * 0.62 + rays * centerFalloff * 0.42);
    col += goldCol * (pow(smoke, 2.3) * centerFalloff * 0.55 + rays * centerFalloff * 0.18);

    float alpha = clamp((smoke * 0.58 + centerFalloff * 0.35) * edgeMask * uOpacity, 0.0, 0.92);
    gl_FragColor = vec4(col, alpha);
  }
`;

export const HOLOGRAM_FRESNEL_VERTEX = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    vUv = uv;
    vPos = position;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

export const HOLOGRAM_FRESNEL_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  uniform vec3 uAccent;

  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec2 vUv;
  varying vec3 vPos;

  void main() {
    float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewDir))), 2.6);
    float scanline = 0.55 + 0.45 * sin(vPos.y * 36.0 - uTime * 4.5);
    float sweep = smoothstep(0.92, 1.0, sin(vPos.y * 2.2 - uTime * 1.8));

    vec3 col = mix(uColor, uAccent, fresnel * 0.65 + sweep * 0.8);
    float alpha = (fresnel * 0.85 + 0.08) * scanline * uIntensity + sweep * 0.35 * uIntensity;
    gl_FragColor = vec4(col * (1.2 + sweep * 0.9), clamp(alpha, 0.0, 0.95));
  }
`;

export const PROJECTOR_BEAM_VERTEX = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vUv = uv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const PROJECTOR_BEAM_FRAGMENT = /* glsl */ `
  uniform float uTime;
  uniform float uIntensity;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(41.1, 289.7))) * 43758.5453);
  }

  void main() {
    // Soft cone edge attenuation via normal dot view
    float edgeFade = pow(abs(dot(normalize(vNormal), normalize(vViewDir))), 1.35);
    // Longitudinal fade from projector lens (top) to screen (bottom)
    float lengthFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
    // Subtle 24fps cinema projector flicker + drifting dust streaks
    float flicker = 0.92 + 0.08 * sin(uTime * 22.0) * sin(uTime * 7.3);
    float dustStreak = 0.82 + 0.18 * sin(vUv.x * 24.0 + uTime * 0.45) * cos(vUv.y * 14.0 - uTime * 0.3);

    vec3 warmBeam = mix(vec3(0.85, 1.0, 0.78), vec3(0.2, 0.8, 0.35), vUv.y * 0.35);
    float alpha = edgeFade * lengthFade * flicker * dustStreak * 0.26 * uIntensity;
    gl_FragColor = vec4(warmBeam, alpha);
  }
`;

export const COMIC_PANEL_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const COMIC_PANEL_FRAGMENT = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uOpacity;
  uniform float uRedTint;
  uniform float uBlurAmount;
  uniform float uTime;

  varying vec2 vUv;

  void main() {
    // Subtle chromatic edge split for fast-cut comic montage energy
    float chroma = 0.004 + uBlurAmount * 0.012;
    vec2 centerVec = vUv - 0.5;
    float r = texture2D(uTexture, vUv + centerVec * chroma).r;
    float g = texture2D(uTexture, vUv).g;
    float b = texture2D(uTexture, vUv - centerVec * chroma).b;
    vec3 col = vec3(r, g, b);

    // Subtle halftone & crimson movie-studio color grade
    float luma = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 crimsonGrade = mix(col, vec3(luma * 1.45, luma * 0.14, luma * 0.16), uRedTint);

    // Metallic rim glint sweep
    float sweep = smoothstep(0.88, 1.0, sin((vUv.x + vUv.y) * 3.5 - uTime * 2.2));
    crimsonGrade += vec3(1.0, 0.82, 0.45) * sweep * 0.22;

    // Vignette edge darkening
    float vig = smoothstep(0.95, 0.25, length(centerVec * vec2(1.15, 1.0)));
    gl_FragColor = vec4(crimsonGrade * (0.45 + 0.55 * vig), uOpacity);
  }
`;
