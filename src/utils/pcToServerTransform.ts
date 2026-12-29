export interface Point2D {
  x: number;
  y: number;
}

export type Quad = [Point2D, Point2D, Point2D, Point2D];

export type TransformPhaseId =
  | 'pc_ready'
  | 'detach'
  | 'transform'
  | 'lock_bays'
  | 'deploy_details'
  | 'server_ready';

export interface TransformPhaseInfo {
  id: TransformPhaseId;
  label: string;
  caption: string;
  index: number;
}

export interface MovingPlateState {
  id: 'bay1' | 'bay2' | 'bay3' | 'roof';
  quad: Quad;
  cornerRadius: number;
  strokeWidth: number;
  fillOpacity: number;
  opacity: number;
  accentProgress: number;
}

export interface DetailBarState {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotationDeg: number;
  opacity: number;
}

export interface DetailRingState {
  id: string;
  cx: number;
  cy: number;
  r: number;
  scale: number;
  opacity: number;
  dashProgress: number;
}

export interface SparkTickState {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export interface TransformFrameState {
  progress: number;
  timeSec: number;
  durationSec: number;
  phase: TransformPhaseInfo;
  // Exact static reference ghosts
  pcGhostOpacity: number;
  serverGhostOpacity: number;
  // Articulated PC sub-parts that fold/retract during unlock
  neckAlpha: number;
  neckOffsetY: number;
  neckScaleY: number;
  // Primary morphing chassis plates (TL, TR, BR, BL)
  plates: MovingPlateState[];
  // Split mid-air hinge shards for Transformers feel
  shardOpacity: number;
  shardProgress: number;
  // Blueprint drafting tracks & rails across stage
  railOpacity: number;
  railDrawProgress: number;
  // Server interior details punched in during deploy phase
  ventBars: DetailBarState[];
  slotBars: DetailBarState[];
  topBars: DetailBarState[];
  powerRings: DetailRingState[];
  // Brief kinetic terracotta ink sparks on lock-in
  sparks: SparkTickState[];
  lockStampScale: number;
  lockStampOpacity: number;
  isComplete: boolean;
}

export const TRANSFORM_DURATION_SEC = 4.8;

// Stage coordinates inside SVG viewBox="0 0 880 356"
export const STAGE_WIDTH = 880;
export const STAGE_HEIGHT = 356;

// Exact silhouette of attached PC icon (left side, center ≈ x=165, y=170)
// Ordered clockwise: TL, TR, BR, BL
export const PC_MONITOR_QUAD: Quad = [
  { x: 118, y: 74 },
  { x: 256, y: 114 },
  { x: 256, y: 196 },
  { x: 118, y: 155 },
];

export const PC_STAND_BASE_QUAD: Quad = [
  { x: 164, y: 196 },
  { x: 230, y: 215 },
  { x: 204, y: 232 },
  { x: 138, y: 213 },
];

export const PC_STAND_NECK_QUAD: Quad = [
  { x: 178, y: 173 },
  { x: 198, y: 179 },
  { x: 198, y: 206 },
  { x: 178, y: 200 },
];

export const PC_KEYBOARD_QUAD: Quad = [
  { x: 96, y: 210 },
  { x: 214, y: 245 },
  { x: 178, y: 268 },
  { x: 60, y: 233 },
];

// Split halves of the keyboard (front deck becomes bay2, rear deck becomes bay3)
export const PC_KEYBOARD_UPPER_HALF: Quad = [
  { x: 96, y: 210 },
  { x: 214, y: 245 },
  { x: 196, y: 256.5 },
  { x: 78, y: 221.5 },
];

export const PC_KEYBOARD_LOWER_HALF: Quad = [
  { x: 78, y: 221.5 },
  { x: 196, y: 256.5 },
  { x: 178, y: 268 },
  { x: 60, y: 233 },
];

// Exact silhouette of attached 3-tier Server icon (right side, center ≈ x=712, y=170)
const SRV_LEFT = 616;
const SRV_RIGHT = 808;
const SRV_TOP_ROOF = 84;
const SRV_BAY_TOP = 136;
const SRV_BAY_H = 44;

export const SERVER_ROOF_QUAD: Quad = [
  { x: SRV_LEFT + 22, y: SRV_TOP_ROOF },
  { x: SRV_RIGHT - 22, y: SRV_TOP_ROOF },
  { x: SRV_RIGHT, y: SRV_BAY_TOP },
  { x: SRV_LEFT, y: SRV_BAY_TOP },
];

export const SERVER_BAY1_QUAD: Quad = [
  { x: SRV_LEFT, y: SRV_BAY_TOP },
  { x: SRV_RIGHT, y: SRV_BAY_TOP },
  { x: SRV_RIGHT, y: SRV_BAY_TOP + SRV_BAY_H },
  { x: SRV_LEFT, y: SRV_BAY_TOP + SRV_BAY_H },
];

export const SERVER_BAY2_QUAD: Quad = [
  { x: SRV_LEFT, y: SRV_BAY_TOP + SRV_BAY_H },
  { x: SRV_RIGHT, y: SRV_BAY_TOP + SRV_BAY_H },
  { x: SRV_RIGHT, y: SRV_BAY_TOP + SRV_BAY_H * 2 },
  { x: SRV_LEFT, y: SRV_BAY_TOP + SRV_BAY_H * 2 },
];

export const SERVER_BAY3_QUAD: Quad = [
  { x: SRV_LEFT, y: SRV_BAY_TOP + SRV_BAY_H * 2 },
  { x: SRV_RIGHT, y: SRV_BAY_TOP + SRV_BAY_H * 2 },
  { x: SRV_RIGHT, y: SRV_BAY_TOP + SRV_BAY_H * 3 },
  { x: SRV_LEFT, y: SRV_BAY_TOP + SRV_BAY_H * 3 },
];

export const TRANSFORM_PHASES: TransformPhaseInfo[] = [
  {
    id: 'pc_ready',
    index: 0,
    label: '01 · Calcolatore',
    caption: 'Riconoscimento telaio PC locale',
  },
  {
    id: 'detach',
    index: 1,
    label: '02 · Sgancio',
    caption: 'Separazione monitor, base e tastiera',
  },
  {
    id: 'transform',
    index: 2,
    label: '03 · Conversione',
    caption: 'Rotazione e scomposizione meccanica dei pannelli',
  },
  {
    id: 'lock_bays',
    index: 3,
    label: '04 · Assemblaggio',
    caption: 'Innesto dei tre moduli rack e coperchio superiore',
  },
  {
    id: 'deploy_details',
    index: 4,
    label: '05 · Configurazione',
    caption: 'Apertura feritoie di aerazione e comandi frontali',
  },
  {
    id: 'server_ready',
    index: 5,
    label: '06 · Server AI Pronto',
    caption: 'Trasformazione completata',
  },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

export function windowProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutBack(t: number, overshoot = 1.45): number {
  const c = clamp01(t);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + overshoot * Math.pow(c - 1, 2);
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpQuad(from: Quad, to: Quad, t: number): Quad {
  return [
    { x: lerp(from[0].x, to[0].x, t), y: lerp(from[0].y, to[0].y, t) },
    { x: lerp(from[1].x, to[1].x, t), y: lerp(from[1].y, to[1].y, t) },
    { x: lerp(from[2].x, to[2].x, t), y: lerp(from[2].y, to[2].y, t) },
    { x: lerp(from[3].x, to[3].x, t), y: lerp(from[3].y, to[3].y, t) },
  ];
}

export function offsetQuad(quad: Quad, dx: number, dy: number): Quad {
  return [
    { x: quad[0].x + dx, y: quad[0].y + dy },
    { x: quad[1].x + dx, y: quad[1].y + dy },
    { x: quad[2].x + dx, y: quad[2].y + dy },
    { x: quad[3].x + dx, y: quad[3].y + dy },
  ];
}

export function rotateScaleQuad(
  quad: Quad,
  angleDeg: number,
  scaleX = 1,
  scaleY = 1
): Quad {
  const cx = (quad[0].x + quad[1].x + quad[2].x + quad[3].x) / 4;
  const cy = (quad[0].y + quad[1].y + quad[2].y + quad[3].y) / 4;
  const rad = (angleDeg * Math.PI) / 180;
  const cos = Math.cos(rad);
  const sin = Math.sin(rad);

  return quad.map((pt) => {
    const sx = (pt.x - cx) * scaleX;
    const sy = (pt.y - cy) * scaleY;
    return {
      x: cx + sx * cos - sy * sin,
      y: cy + sx * sin + sy * cos,
    };
  }) as Quad;
}

export function quadToRoundedPath(quad: Quad, radius = 6): string {
  const pts = quad;
  const safeR = Math.max(0, radius);
  if (safeR === 0) {
    return `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)} L ${pts[1].x.toFixed(2)} ${pts[1].y.toFixed(2)} L ${pts[2].x.toFixed(2)} ${pts[2].y.toFixed(2)} L ${pts[3].x.toFixed(2)} ${pts[3].y.toFixed(2)} Z`;
  }

  const segments: string[] = [];
  for (let i = 0; i < 4; i++) {
    const prev = pts[(i + 3) % 4];
    const curr = pts[i];
    const next = pts[(i + 1) % 4];

    const v1x = prev.x - curr.x;
    const v1y = prev.y - curr.y;
    const len1 = Math.hypot(v1x, v1y) || 1;
    const v2x = next.x - curr.x;
    const v2y = next.y - curr.y;
    const len2 = Math.hypot(v2x, v2y) || 1;

    const r = Math.min(safeR, len1 * 0.42, len2 * 0.42);
    const p1x = curr.x + (v1x / len1) * r;
    const p1y = curr.y + (v1y / len1) * r;
    const p2x = curr.x + (v2x / len2) * r;
    const p2y = curr.y + (v2y / len2) * r;

    segments.push(
      i === 0
        ? `M ${p1x.toFixed(2)} ${p1y.toFixed(2)}`
        : `L ${p1x.toFixed(2)} ${p1y.toFixed(2)}`
    );
    segments.push(
      `Q ${curr.x.toFixed(2)} ${curr.y.toFixed(2)} ${p2x.toFixed(2)} ${p2y.toFixed(2)}`
    );
  }
  segments.push('Z');
  return segments.join(' ');
}

export function getPhaseForProgress(progress: number): TransformPhaseInfo {
  const p = clamp01(progress);
  if (p < 0.14) return TRANSFORM_PHASES[0];
  if (p < 0.32) return TRANSFORM_PHASES[1];
  if (p < 0.58) return TRANSFORM_PHASES[2];
  if (p < 0.78) return TRANSFORM_PHASES[3];
  if (p < 0.93) return TRANSFORM_PHASES[4];
  return TRANSFORM_PHASES[5];
}

export function computeTransformFrame(
  rawProgress: number,
  durationSec: number = TRANSFORM_DURATION_SEC,
  reducedMotion = false
): TransformFrameState {
  const p = clamp01(rawProgress);
  const timeSec = p * durationSec;
  const phase = getPhaseForProgress(p);

  // Subtle ghost reference of the starting PC on the left once it begins detaching
  const pcGhostOpacity =
    p < 0.14
      ? 0
      : Math.min(0.2, windowProgress(p, 0.14, 0.28) * 0.2);

  // Faint alignment guide of the target Server on the right (always faintly legible)
  const serverGhostOpacity =
    p > 0.78
      ? Math.max(0, 0.16 * (1 - windowProgress(p, 0.78, 0.92)))
      : 0.11 + windowProgress(p, 0.18, 0.45) * 0.05;

  // Drafting rail guides bridging left PC → right Server
  const railDrawProgress = easeInOutCubic(windowProgress(p, 0.16, 0.56));
  const railOpacity =
    p < 0.14
      ? 0
      : p > 0.88
      ? (1 - windowProgress(p, 0.88, 0.98)) * 0.65
      : windowProgress(p, 0.14, 0.26) * 0.65;

  // Mechanical stand neck retracts into Bay 1 / Roof pivot during detach
  const neckDetach = easeInOutCubic(windowProgress(p, 0.16, 0.34));
  const neckAlpha = 1 - neckDetach;
  const neckOffsetY = reducedMotion ? 0 : -18 * neckDetach;
  const neckScaleY = Math.max(0.05, 1 - neckDetach * 0.85);

  // Transformers-style staggered windows for each articulated armor plate
  const detachP = easeOutCubic(windowProgress(p, 0.14, 0.31));

  // Intermediate exploded mid-air Transformers positions across the center stage
  const midBay1 = rotateScaleQuad(
    offsetQuad(
      lerpQuad(PC_MONITOR_QUAD, SERVER_BAY1_QUAD, 0.52),
      reducedMotion ? 0 : 12,
      reducedMotion ? 0 : -34
    ),
    reducedMotion ? 0 : -11,
    reducedMotion ? 1 : 0.95,
    reducedMotion ? 1 : 0.88
  );

  const midRoof = rotateScaleQuad(
    offsetQuad(
      lerpQuad(PC_STAND_BASE_QUAD, SERVER_ROOF_QUAD, 0.52),
      reducedMotion ? 0 : -14,
      reducedMotion ? 0 : -122
    ),
    reducedMotion ? 0 : 22,
    reducedMotion ? 1 : 1.08,
    reducedMotion ? 1 : 1.05
  );

  const midBay2 = rotateScaleQuad(
    offsetQuad(
      lerpQuad(PC_KEYBOARD_UPPER_HALF, SERVER_BAY2_QUAD, 0.5),
      reducedMotion ? 0 : -4,
      reducedMotion ? 0 : -22
    ),
    reducedMotion ? 0 : 14,
    reducedMotion ? 1 : 1.06,
    reducedMotion ? 1 : 1.25
  );

  const midBay3 = rotateScaleQuad(
    offsetQuad(
      lerpQuad(PC_KEYBOARD_LOWER_HALF, SERVER_BAY3_QUAD, 0.48),
      reducedMotion ? 0 : -22,
      reducedMotion ? 0 : 8
    ),
    reducedMotion ? 0 : -11,
    reducedMotion ? 1 : 1.02,
    reducedMotion ? 1 : 1.22
  );

  // Staggered travel from PC → mid-air explode → Server snap-lock
  const buildPlateQuad = (
    startQuad: Quad,
    detachDx: number,
    detachDy: number,
    midQuad: Quad,
    endQuad: Quad,
    tStart: number,
    tMid: number,
    tLock: number
  ): { quad: Quad; accent: number } => {
    const explodedStart = reducedMotion
      ? startQuad
      : offsetQuad(startQuad, detachDx * detachP, detachDy * detachP);

    if (p <= tStart) {
      return { quad: explodedStart, accent: detachP * 0.45 };
    }
    if (p <= tMid) {
      const m = easeInOutCubic(windowProgress(p, tStart, tMid));
      return {
        quad: lerpQuad(explodedStart, midQuad, m),
        accent: 0.45 + m * 0.55,
      };
    }
    if (p <= tLock) {
      const rawL = windowProgress(p, tMid, tLock);
      const l = reducedMotion ? easeInOutCubic(rawL) : easeOutBack(rawL, 1.35);
      return {
        quad: lerpQuad(midQuad, endQuad, l),
        accent: 1 - rawL * 0.65,
      };
    }
    const settle = windowProgress(p, tLock, Math.min(1, tLock + 0.08));
    return {
      quad: endQuad,
      accent: Math.max(0, 0.35 * (1 - settle)),
    };
  };

  // Monitor splits cleanly into Bay 1; stand base flips up over top to become slanted Roof;
  // keyboard splits into Bay 2 & Bay 3 which sweep upward from bottom-left into right stack!
  const bay1Build = buildPlateQuad(
    PC_MONITOR_QUAD,
    -6,
    -12,
    midBay1,
    SERVER_BAY1_QUAD,
    0.26,
    0.49,
    0.72
  );
  const bay2Build = buildPlateQuad(
    PC_KEYBOARD_UPPER_HALF,
    6,
    -4,
    midBay2,
    SERVER_BAY2_QUAD,
    0.28,
    0.52,
    0.74
  );
  const bay3Build = buildPlateQuad(
    PC_KEYBOARD_LOWER_HALF,
    -10,
    12,
    midBay3,
    SERVER_BAY3_QUAD,
    0.30,
    0.55,
    0.77
  );
  const roofBuild = buildPlateQuad(
    PC_STAND_BASE_QUAD,
    8,
    10,
    midRoof,
    SERVER_ROOF_QUAD,
    0.24,
    0.46,
    0.70
  );

  // Corner radius morphs cleanly from tight PC corners to plush server bay corners
  const radiusBlend = easeInOutCubic(windowProgress(p, 0.48, 0.76));
  const bayRadius = lerp(5, 11, radiusBlend);

  const plates: MovingPlateState[] = [
    {
      id: 'bay3',
      quad: bay3Build.quad,
      cornerRadius: bayRadius,
      strokeWidth: lerp(8.5, 9.5, radiusBlend),
      fillOpacity: 1,
      opacity: 1,
      accentProgress: bay3Build.accent,
    },
    {
      id: 'bay2',
      quad: bay2Build.quad,
      cornerRadius: bayRadius,
      strokeWidth: lerp(8.5, 9.5, radiusBlend),
      fillOpacity: 1,
      opacity: 1,
      accentProgress: bay2Build.accent,
    },
    {
      id: 'bay1',
      quad: bay1Build.quad,
      cornerRadius: bayRadius,
      strokeWidth: lerp(9, 9.5, radiusBlend),
      fillOpacity: 1,
      opacity: 1,
      accentProgress: bay1Build.accent,
    },
    {
      id: 'roof',
      quad: roofBuild.quad,
      cornerRadius: lerp(5, 13, radiusBlend),
      strokeWidth: lerp(8, 9.5, radiusBlend),
      fillOpacity: 1,
      opacity: 1,
      accentProgress: roofBuild.accent,
    },
  ];

  // Brief mid-air flying mechanical connector shards bridging the Transformers split
  const shardProgress = windowProgress(p, 0.24, 0.72);
  const shardOpacity =
    reducedMotion || shardProgress <= 0 || shardProgress >= 1
      ? 0
      : Math.sin(shardProgress * Math.PI) * 0.85;

  // Server interior details: 5 vertical vents + 1 horizontal slot + 1 circular ring per bay
  const bayYs = [
    SRV_BAY_TOP + SRV_BAY_H * 0.5,
    SRV_BAY_TOP + SRV_BAY_H * 1.5,
    SRV_BAY_TOP + SRV_BAY_H * 2.5,
  ];
  const ventBars: DetailBarState[] = [];
  const slotBars: DetailBarState[] = [];
  const powerRings: DetailRingState[] = [];

  bayYs.forEach((cy, bayIdx) => {
    const bayDelay = bayIdx * 0.025;

    for (let v = 0; v < 5; v++) {
      const vp = windowProgress(p, 0.75 + bayDelay + v * 0.012, 0.84 + bayDelay + v * 0.012);
      const eased = reducedMotion ? easeOutCubic(vp) : easeOutBack(vp, 1.8);
      const targetX = SRV_LEFT + 26 + v * 19;
      const barH = 14 * Math.max(0.01, eased);
      ventBars.push({
        id: `vent-${bayIdx}-${v}`,
        x: targetX - 3.5,
        y: cy - barH / 2 + (reducedMotion ? 0 : (1 - easeOutCubic(vp)) * -10),
        width: 7,
        height: barH,
        rotationDeg: reducedMotion ? 0 : (1 - easeOutCubic(vp)) * -18,
        opacity: vp > 0.01 ? Math.min(1, vp * 2) : 0,
      });
    }

    const sp = windowProgress(p, 0.80 + bayDelay, 0.89 + bayDelay);
    const sEased = easeOutCubic(sp);
    const slotW = 28 * Math.max(0.01, sEased);
    slotBars.push({
      id: `slot-${bayIdx}`,
      x: SRV_LEFT + 123,
      y: cy - 3.5,
      width: slotW,
      height: 7,
      rotationDeg: 0,
      opacity: sp > 0.01 ? Math.min(1, sp * 2) : 0,
    });

    const rp = windowProgress(p, 0.82 + bayDelay, 0.92 + bayDelay);
    const rScale = reducedMotion ? 1 : easeOutBack(rp, 1.55);
    powerRings.push({
      id: `ring-${bayIdx}`,
      cx: SRV_LEFT + 168,
      cy,
      r: 9,
      scale: Math.max(0.01, rScale),
      opacity: rp > 0.01 ? Math.min(1, rp * 2.2) : 0,
      dashProgress: easeOutCubic(rp),
    });
  });

  // Top roof bevel bars (1 long bar + 1 short bar) matching attached server icon
  const t1 = easeOutCubic(windowProgress(p, 0.78, 0.87));
  const t2 = easeOutCubic(windowProgress(p, 0.84, 0.91));
  const topBars: DetailBarState[] = [
    {
      id: 'top-long',
      x: SRV_LEFT + 34,
      y: SRV_TOP_ROOF + 16,
      width: Math.max(0.1, 98 * t1),
      height: 6.5,
      rotationDeg: 0,
      opacity: t1 > 0.01 ? Math.min(1, t1 * 2) : 0,
    },
    {
      id: 'top-short',
      x: SRV_LEFT + 144,
      y: SRV_TOP_ROOF + 16,
      width: Math.max(0.1, 18 * t2),
      height: 6.5,
      rotationDeg: 0,
      opacity: t2 > 0.01 ? Math.min(1, t2 * 2) : 0,
    },
  ];

  // Crisp terracotta kinetic ink sparks at the moment the bays lock in
  const sparkP = windowProgress(p, 0.68, 0.86);
  const sparks: SparkTickState[] = [];
  if (!reducedMotion && sparkP > 0 && sparkP < 1) {
    const fade = Math.sin(sparkP * Math.PI);
    const origins = [
      { x: SRV_LEFT - 8, y: SRV_BAY_TOP, angle: 162 },
      { x: SRV_LEFT - 10, y: SRV_BAY_TOP + SRV_BAY_H * 1.5, angle: 184 },
      { x: SRV_LEFT - 8, y: SRV_BAY_TOP + SRV_BAY_H * 3, angle: 204 },
      { x: SRV_RIGHT + 8, y: SRV_BAY_TOP, angle: 18 },
      { x: SRV_RIGHT + 10, y: SRV_BAY_TOP + SRV_BAY_H * 1.5, angle: -4 },
      { x: SRV_RIGHT + 8, y: SRV_BAY_TOP + SRV_BAY_H * 3, angle: -24 },
      { x: (SRV_LEFT + SRV_RIGHT) / 2, y: SRV_TOP_ROOF - 8, angle: -90 },
    ];
    origins.forEach((o, i) => {
      const rad = (o.angle * Math.PI) / 180;
      const d0 = 4 + sparkP * 14;
      const d1 = d0 + 14 * (1 - sparkP * 0.4);
      sparks.push({
        id: `spark-${i}`,
        x1: o.x + Math.cos(rad) * d0,
        y1: o.y + Math.sin(rad) * d0,
        x2: o.x + Math.cos(rad) * d1,
        y2: o.y + Math.sin(rad) * d1,
        opacity: fade * 0.9,
      });
    });
  }

  // Final stamp ring ripple once server locks in
  const stampP = windowProgress(p, 0.89, 1.0);
  const lockStampScale = 0.94 + stampP * 0.16;
  const lockStampOpacity =
    reducedMotion || stampP <= 0 || stampP >= 1 ? 0 : (1 - stampP) * 0.55;

  return {
    progress: p,
    timeSec,
    durationSec,
    phase,
    pcGhostOpacity,
    serverGhostOpacity,
    neckAlpha,
    neckOffsetY,
    neckScaleY,
    plates,
    shardOpacity,
    shardProgress,
    railOpacity,
    railDrawProgress,
    ventBars,
    slotBars,
    topBars,
    powerRings,
    sparks,
    lockStampScale,
    lockStampOpacity,
    isComplete: p >= 1,
  };
}
