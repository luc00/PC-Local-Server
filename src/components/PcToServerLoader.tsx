import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  PC_KEYBOARD_QUAD,
  PC_MONITOR_QUAD,
  PC_STAND_BASE_QUAD,
  PC_STAND_NECK_QUAD,
  SERVER_BAY1_QUAD,
  SERVER_BAY2_QUAD,
  SERVER_BAY3_QUAD,
  SERVER_ROOF_QUAD,
  STAGE_HEIGHT,
  STAGE_WIDTH,
  TRANSFORM_DURATION_SEC,
  clamp01,
  computeTransformFrame,
  quadToRoundedPath,
} from '../utils/pcToServerTransform.ts';

interface PcToServerLoaderProps {
  onComplete: () => void;
  autoCloseOnEnd?: boolean;
}

const INK = '#181410';
const SEPIA_GUIDE = '#B8A890';
const TERRACOTTA = '#8B4513';
const PAPER = '#FAF8F5';

const DRAFTING_RAILS = [
  'M 222 128 C 360 72, 490 76, 616 154',
  'M 218 228 C 370 198, 495 190, 616 202',
  'M 186 250 C 345 302, 490 294, 616 248',
  'M 204 206 C 350 48, 515 36, 646 96',
];

const SHARD_CONFIG = [
  { x0: 256, y0: 152, x1: 602, y1: 146, w: 22, h: 6, arcY: -46, rot: 210 },
  { x0: 214, y0: 230, x1: 606, y1: 196, w: 18, h: 5, arcY: 28, rot: -185 },
  { x0: 170, y0: 248, x1: 608, y1: 246, w: 26, h: 6, arcY: 56, rot: 145 },
  { x0: 228, y0: 188, x1: 626, y1: 112, w: 16, h: 5, arcY: -78, rot: -240 },
  { x0: 244, y0: 120, x1: 590, y1: 174, w: 14, h: 4, arcY: -22, rot: 310 },
  { x0: 198, y0: 262, x1: 598, y1: 222, w: 20, h: 5, arcY: 38, rot: -135 },
];

function readInitialProgress(): number {
  if (typeof window === 'undefined') return 0;
  const tParam = new URLSearchParams(window.location.search).get('t');
  if (tParam === null) return 0;
  const parsed = Number.parseFloat(tParam);
  return Number.isFinite(parsed) ? clamp01(parsed) : 0;
}

function readInitialPlaying(): boolean {
  if (typeof window === 'undefined') return true;
  return new URLSearchParams(window.location.search).get('paused') !== '1';
}

export const PcToServerLoader: React.FC<PcToServerLoaderProps> = ({
  onComplete,
  autoCloseOnEnd = true,
}) => {
  const initialProgress = useMemo(() => readInitialProgress(), []);
  const [progress, setProgress] = useState<number>(initialProgress);
  const [isPlaying, setIsPlaying] = useState<boolean>(() => readInitialPlaying());
  const [isExiting, setIsExiting] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const progressRef = useRef<number>(initialProgress);
  const lastFrameRef = useRef<number | null>(null);
  const exitTimerRef = useRef<number | null>(null);
  const hasExitedRef = useRef<boolean>(false);

  const triggerExit = () => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    setIsPlaying(false);
    setIsExiting(true);
    exitTimerRef.current = window.setTimeout(() => {
      onComplete();
    }, 420);
  };

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(media.matches);
    const handler = (event: MediaQueryListEvent) => setReducedMotion(event.matches);
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  // Lock background scroll while intro is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
      }
    };
  }, []);

  // Smooth 60fps animation clock
  useEffect(() => {
    if (!isPlaying || isExiting) {
      lastFrameRef.current = null;
      return;
    }

    let rafId = 0;
    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const deltaSec = Math.min(0.08, (now - lastFrameRef.current) / 1000);
      lastFrameRef.current = now;

      const next = clamp01(progressRef.current + deltaSec / TRANSFORM_DURATION_SEC);
      progressRef.current = next;
      setProgress(next);

      if (next >= 1) {
        setIsPlaying(false);
        if (autoCloseOnEnd) {
          exitTimerRef.current = window.setTimeout(() => {
            triggerExit();
          }, 680);
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isPlaying, isExiting, autoCloseOnEnd]);

  // Allow Escape key to close immediately without cluttering the visual screen
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        triggerExit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const frame = useMemo(
    () => computeTransformFrame(progress, TRANSFORM_DURATION_SEC, reducedMotion),
    [progress, reducedMotion]
  );

  const staticPaths = useMemo(
    () => ({
      pcMonitor: quadToRoundedPath(PC_MONITOR_QUAD, 5),
      pcNeck: quadToRoundedPath(PC_STAND_NECK_QUAD, 2),
      pcBase: quadToRoundedPath(PC_STAND_BASE_QUAD, 5),
      pcKeyboard: quadToRoundedPath(PC_KEYBOARD_QUAD, 5),
      srvRoof: quadToRoundedPath(SERVER_ROOF_QUAD, 13),
      srvBay1: quadToRoundedPath(SERVER_BAY1_QUAD, 11),
      srvBay2: quadToRoundedPath(SERVER_BAY2_QUAD, 11),
      srvBay3: quadToRoundedPath(SERVER_BAY3_QUAD, 11),
    }),
    []
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Trasformazione da PC a Server AI locale"
      data-testid="pc-server-loader"
      data-phase={frame.phase.id}
      data-progress={frame.progress.toFixed(3)}
      className={`fixed inset-0 z-[100] bg-[#FAF8F5] text-[#241F1A] flex items-center justify-center p-4 sm:p-8 overflow-hidden select-none transition-opacity duration-400 paper-texture ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="w-full max-w-4xl rounded border border-[#D8CCB7] bg-[#FDFBF7] shadow-[0_8px_30px_rgba(36,31,26,0.06)] relative overflow-hidden p-2 sm:p-4">
        {/* Corner drafting registration marks */}
        <span aria-hidden="true" className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#B8A890]" />
        <span aria-hidden="true" className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#B8A890]" />
        <span aria-hidden="true" className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#B8A890]" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#B8A890]" />

        <svg
          viewBox={`0 0 ${STAGE_WIDTH} ${STAGE_HEIGHT}`}
          className="w-full h-auto block"
          role="img"
          aria-label="Animazione meccanica in stile Transformers che trasforma un PC desktop a sinistra in un server rack a tre unità a destra"
        >
          {/* Subtle drafting grid lines */}
          <g stroke="#EDE5D6" strokeWidth="1" aria-hidden="true">
            <line x1="20" y1="170" x2="860" y2="170" strokeDasharray="4 6" />
            <line x1="166" y1="24" x2="166" y2="306" strokeDasharray="3 6" />
            <line x1="440" y1="30" x2="440" y2="300" strokeDasharray="2 7" />
            <line x1="712" y1="24" x2="712" y2="306" strokeDasharray="3 6" />
          </g>

          {/* Station labels pinned under left PC and right Server */}
          <g className="font-typewriter" fontSize="12" letterSpacing="2" fill="#786A57">
            <text x="166" y="336" textAnchor="middle">
              PC LOCALE
            </text>
            <text
              x="440"
              y="336"
              textAnchor="middle"
              fill={frame.phase.index >= 2 && frame.phase.index <= 4 ? TERRACOTTA : '#A49681'}
            >
              {frame.phase.index >= 1 && frame.phase.index <= 4 ? 'TRASFORMAZIONE' : '→'}
            </text>
            <text x="712" y="336" textAnchor="middle" fill={frame.phase.index >= 4 ? INK : '#786A57'}>
              SERVER AI
            </text>
          </g>

          {/* Curved mechanical drafting guide rails (PC → Server) */}
          {frame.railOpacity > 0.01 && (
            <g fill="none" opacity={frame.railOpacity} aria-hidden="true">
              {DRAFTING_RAILS.map((d, idx) => (
                <path
                  key={idx}
                  d={d}
                  stroke={SEPIA_GUIDE}
                  strokeWidth="1.5"
                  strokeDasharray="6 6"
                  pathLength={1}
                  strokeDashoffset={Math.max(0, 1 - frame.railDrawProgress)}
                />
              ))}
            </g>
          )}

          {/* Subtle dashed blueprint ghost of the original PC left behind */}
          {frame.pcGhostOpacity > 0.01 && (
            <g
              fill="none"
              stroke="#9C8D77"
              strokeWidth="2.5"
              strokeDasharray="5 5"
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={frame.pcGhostOpacity}
              aria-hidden="true"
            >
              <path d={staticPaths.pcNeck} />
              <path d={staticPaths.pcBase} />
              <path d={staticPaths.pcKeyboard} />
              <path d={staticPaths.pcMonitor} />
            </g>
          )}

          {/* Faint target registration silhouette of the Server on the right */}
          {frame.serverGhostOpacity > 0.01 && (
            <g
              fill="none"
              stroke="#A89882"
              strokeWidth="2.5"
              strokeDasharray="5 6"
              strokeLinejoin="round"
              strokeLinecap="round"
              opacity={frame.serverGhostOpacity}
              aria-hidden="true"
            >
              <path d={staticPaths.srvBay3} />
              <path d={staticPaths.srvBay2} />
              <path d={staticPaths.srvBay1} />
              <path d={staticPaths.srvRoof} />
            </g>
          )}

          {/* Expanding vintage ink stamp ring on final lock-in */}
          {frame.lockStampOpacity > 0.01 && (
            <g
              transform={`translate(712, 176) scale(${frame.lockStampScale.toFixed(4)}) translate(-712, -176)`}
              opacity={frame.lockStampOpacity}
              fill="none"
              stroke={TERRACOTTA}
              strokeWidth="2"
              aria-hidden="true"
            >
              <rect x="602" y="72" width="220" height="208" rx="18" />
            </g>
          )}

          {/* Mid-air flying Transformers connector shards */}
          {frame.shardOpacity > 0.01 && (
            <g opacity={frame.shardOpacity} aria-hidden="true">
              {SHARD_CONFIG.map((s, idx) => {
                const t = frame.shardProgress;
                const x = s.x0 + (s.x1 - s.x0) * t;
                const y = s.y0 + (s.y1 - s.y0) * t + Math.sin(t * Math.PI) * s.arcY;
                const angle = s.rot * t;
                return (
                  <rect
                    key={idx}
                    x={x - s.w / 2}
                    y={y - s.h / 2}
                    width={s.w}
                    height={s.h}
                    rx="2"
                    fill={idx % 2 === 0 ? INK : TERRACOTTA}
                    transform={`rotate(${angle.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)})`}
                  />
                );
              })}
            </g>
          )}

          {/* Articulated PC stand neck (retracts upward during detach) */}
          {frame.neckAlpha > 0.01 && (
            <g
              opacity={frame.neckAlpha}
              transform={`translate(0, ${frame.neckOffsetY.toFixed(2)}) translate(188, 176) scale(1, ${frame.neckScaleY.toFixed(3)}) translate(-188, -176)`}
            >
              <path
                d={staticPaths.pcNeck}
                fill={PAPER}
                stroke={INK}
                strokeWidth="8.5"
                strokeLinejoin="round"
              />
            </g>
          )}

          {/* Primary morphing mechanical chassis plates (bay3 → bay2 → bay1 → roof) */}
          {frame.plates.map((plate) => {
            const d = quadToRoundedPath(plate.quad, plate.cornerRadius);
            return (
              <g key={plate.id} opacity={plate.opacity}>
                <path
                  d={d}
                  fill={PAPER}
                  stroke={INK}
                  strokeWidth={plate.strokeWidth.toFixed(2)}
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {plate.accentProgress > 0.08 && (
                  <path
                    d={d}
                    fill="none"
                    stroke={TERRACOTTA}
                    strokeWidth="2"
                    strokeDasharray="10 8"
                    opacity={(plate.accentProgress * 0.7).toFixed(3)}
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}

          {/* Server top bevel bars (1 long + 1 short) */}
          {frame.topBars.map((bar) =>
            bar.opacity > 0.01 ? (
              <rect
                key={bar.id}
                x={bar.x.toFixed(2)}
                y={bar.y.toFixed(2)}
                width={bar.width.toFixed(2)}
                height={bar.height.toFixed(2)}
                rx="3.2"
                fill={INK}
                opacity={bar.opacity.toFixed(3)}
              />
            ) : null
          )}

          {/* 15 vertical vent pills punched left-to-right across all 3 bays */}
          {frame.ventBars.map((bar) =>
            bar.opacity > 0.01 ? (
              <rect
                key={bar.id}
                x={bar.x.toFixed(2)}
                y={bar.y.toFixed(2)}
                width={bar.width.toFixed(2)}
                height={bar.height.toFixed(2)}
                rx="3.5"
                fill={INK}
                opacity={bar.opacity.toFixed(3)}
                transform={
                  bar.rotationDeg !== 0
                    ? `rotate(${bar.rotationDeg.toFixed(1)} ${(bar.x + bar.width / 2).toFixed(1)} ${(bar.y + bar.height / 2).toFixed(1)})`
                    : undefined
                }
              />
            ) : null
          )}

          {/* 3 horizontal slot bars */}
          {frame.slotBars.map((bar) =>
            bar.opacity > 0.01 ? (
              <rect
                key={bar.id}
                x={bar.x.toFixed(2)}
                y={bar.y.toFixed(2)}
                width={bar.width.toFixed(2)}
                height={bar.height.toFixed(2)}
                rx="3.5"
                fill={INK}
                opacity={bar.opacity.toFixed(3)}
              />
            ) : null
          )}

          {/* 3 circular power/status rings */}
          {frame.powerRings.map((ring) =>
            ring.opacity > 0.01 ? (
              <circle
                key={ring.id}
                cx={ring.cx}
                cy={ring.cy}
                r={(ring.r * ring.scale).toFixed(2)}
                fill={PAPER}
                stroke={INK}
                strokeWidth="6.5"
                opacity={ring.opacity.toFixed(3)}
              />
            ) : null
          )}

          {/* Brief kinetic terracotta ink sparks as bays lock together */}
          {frame.sparks.length > 0 && (
            <g stroke={TERRACOTTA} strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
              {frame.sparks.map((s) => (
                <line
                  key={s.id}
                  x1={s.x1.toFixed(1)}
                  y1={s.y1.toFixed(1)}
                  x2={s.x2.toFixed(1)}
                  y2={s.y2.toFixed(1)}
                  opacity={s.opacity.toFixed(3)}
                />
              ))}
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
