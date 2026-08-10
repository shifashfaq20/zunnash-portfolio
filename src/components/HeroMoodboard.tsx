// 'use client';

// import { motion, useTransform } from 'framer-motion';
// import type { MotionValue } from 'framer-motion';
// import Image from 'next/image';

// interface Vec { x: number; y: number; r: number }

// interface Piece {
//   id: string;
//   type: 'image' | 'label' | 'stat' | 'note' | 'shape' | 'arrow';
//   className: string;
//   depth: number;              // mouse + layer responsiveness (0–1.2)
//   scatter: Vec;
//   focus: Vec;
//   exit: Vec;
//   appear?: [number, number];  // progress window to fade in
//   hideOnMobile?: boolean;
//   z?: number;
//   src?: string;
//   caption?: string;
//   text?: string;
//   variant?: 'chip' | 'script' | 'plain' | 'ring' | 'arch' | 'asterisk' | 'dots' | 'curve' | 'straight';
//   lines?: string[];
// }

// const PIECES: Piece[] = [
//   // ── CREATIVE WORK layer ─────────────────────────────────────────
//   { id: 'shoot-a', type: 'image', src: '/shoots/shoot-33.jpg', caption: 'Campaign — Direction',
//     className: 'left-[4%] top-[16%]', depth: 0.9, z: 3,
//     scatter: { x: -90, y: 60, r: -14 }, focus: { x: 0, y: 0, r: -4 }, exit: { x: -380, y: 120, r: -20 } },
//   { id: 'shoot-b', type: 'image', src: '/shoots/shoot-34.jpg', caption: 'Editorial — Styling',
//     className: 'right-[5%] top-[13%]', depth: 1, z: 3,
//     scatter: { x: 120, y: -40, r: 12 }, focus: { x: 0, y: 0, r: 3 }, exit: { x: 420, y: -80, r: 18 } },
//   { id: 'shoot-c', type: 'image', src: '/shoots/shoot-35.jpg', caption: 'Set Design — BTS',
//     className: 'left-[9%] bottom-[11%]', depth: 0.8, z: 3, hideOnMobile: true,
//     scatter: { x: -60, y: 100, r: 9 }, focus: { x: 0, y: 0, r: 2 }, exit: { x: -260, y: 260, r: 14 } },
//   { id: 'brief', type: 'note', className: 'right-[9%] bottom-[15%]', depth: 0.85, z: 3,
//     lines: ['objective — launch narrative', 'audience — the modern muse', 'tone — quiet luxury'],
//     scatter: { x: 80, y: 90, r: -10 }, focus: { x: 0, y: 0, r: -2 }, exit: { x: 340, y: 240, r: -16 } },

//   // ── AMBIENT layer ───────────────────────────────────────────────
//   { id: 'l-direction', type: 'label', text: 'Creative Direction', variant: 'chip',
//     className: 'left-[17%] top-[11%]', depth: 0.5,
//     scatter: { x: -40, y: -30, r: -6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -140, y: -160, r: -8 } },
//   { id: 'l-strategy', type: 'label', text: 'Brand Strategy', variant: 'chip',
//     className: 'right-[19%] top-[10%]', depth: 0.5,
//     scatter: { x: 50, y: -20, r: 5 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 160, y: -140, r: 8 } },
//   { id: 'l-story', type: 'label', text: 'Storytelling', variant: 'script',
//     className: 'left-[5%] top-[47%]', depth: 0.55, hideOnMobile: true,
//     scatter: { x: -50, y: 20, r: -8 }, focus: { x: 0, y: 0, r: -3 }, exit: { x: -200, y: 0, r: -12 } },
//   { id: 'l-digital', type: 'label', text: 'Digital', variant: 'script',
//     className: 'right-[6%] top-[45%]', depth: 0.55, hideOnMobile: true,
//     scatter: { x: 60, y: 10, r: 7 }, focus: { x: 0, y: 0, r: 2 }, exit: { x: 220, y: -20, r: 10 } },
//   { id: 'l-culture', type: 'label', text: 'Culture', variant: 'chip',
//     className: 'left-[23%] bottom-[8%]', depth: 0.5, hideOnMobile: true,
//     scatter: { x: -30, y: 40, r: 6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -80, y: 180, r: 8 } },
//   { id: 'l-impact', type: 'label', text: 'Impact', variant: 'chip',
//     className: 'right-[23%] bottom-[9%]', depth: 0.5,
//     scatter: { x: 40, y: 50, r: -5 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 100, y: 200, r: -8 } },
//   { id: 's-years', type: 'stat', text: '7+', caption: 'Years', className: 'left-[16%] top-[63%]',
//     depth: 0.6, hideOnMobile: true,
//     scatter: { x: -40, y: 30, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -160, y: 120, r: 0 } },
//   { id: 's-partners', type: 'stat', text: '15+', caption: 'Creator Partners', className: 'right-[15%] top-[61%]',
//     depth: 0.6, hideOnMobile: true,
//     scatter: { x: 50, y: 30, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 180, y: 110, r: 0 } },
//   { id: 's-campaigns', type: 'stat', text: '06', caption: 'Celebrity Campaigns', className: 'left-[44%] top-[9%]',
//     depth: 0.55, hideOnMobile: true,
//     scatter: { x: 0, y: -40, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: -180, r: 0 } },
//   { id: 'arrow-a', type: 'arrow', variant: 'curve', className: 'left-[29%] top-[28%]',
//     depth: 0.45, hideOnMobile: true,
//     scatter: { x: -30, y: 30, r: -20 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -120, y: 60, r: -30 } },
//   { id: 'arrow-b', type: 'arrow', variant: 'straight', className: 'right-[28%] bottom-[30%]',
//     depth: 0.45, hideOnMobile: true,
//     scatter: { x: 30, y: -20, r: 15 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 140, y: -60, r: 25 } },

//   // ── BACKGROUND shapes ───────────────────────────────────────────
//   { id: 'ring', type: 'shape', variant: 'ring', className: 'right-[6%] top-[18%]',
//     depth: 0.15, appear: [0, 0.02],
//     scatter: { x: 0, y: 40, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: -60, r: 0 } },
//   { id: 'arch', type: 'shape', variant: 'arch', className: 'left-[10%] top-[22%]',
//     depth: 0.2, appear: [0, 0.02], hideOnMobile: true,
//     scatter: { x: -30, y: 50, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -60, y: -50, r: 0 } },
//   { id: 'asterisk', type: 'shape', variant: 'asterisk', className: 'left-[45%] bottom-[13%]',
//     depth: 0.25, appear: [0, 0.02], hideOnMobile: true,
//     scatter: { x: 20, y: 40, r: -30 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: 140, r: 45 } },
//   { id: 'dots', type: 'shape', variant: 'dots', className: 'right-[31%] top-[17%]',
//     depth: 0.2, appear: [0, 0.02], hideOnMobile: true,
//     scatter: { x: 30, y: -20, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 60, y: -120, r: 0 } },

//   // ── FOREGROUND tag ──────────────────────────────────────────────
//   { id: 'tag', type: 'label', text: 'Creative Head — Lahore', variant: 'plain',
//     className: 'right-[13%] bottom-[23%]', depth: 1.2, z: 4, hideOnMobile: true,
//     scatter: { x: 70, y: 40, r: 6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 260, y: 160, r: 10 } },
// ];

// function PieceContent({ piece }: { piece: Piece }) {
//   switch (piece.type) {
//     case 'image':
//       return (
//         <div className="w-36 lg:w-44 bg-white p-2 pb-5 rounded-xl border border-pastel-pink/10 shadow-pastel-lg">
//           <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-pastel-lavender-light/80 rotate-[-4deg] rounded-sm" />
//           <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
//             <Image src={piece.src!} alt={piece.caption ?? 'Campaign shoot'} fill sizes="180px" className="object-cover" priority />
//           </div>
//           <p className="mt-2 text-center text-[9px] tracking-[0.25em] uppercase text-text-muted">{piece.caption}</p>
//         </div>
//       );
//     case 'note':
//       return (
//         <div className="w-44 lg:w-52 rounded-xl border border-pastel-peach/50 bg-pastel-cream-dark/70 p-3.5 shadow-pastel">
//           <p className="mb-2 text-[9px] font-semibold tracking-[0.3em] uppercase text-pastel-rose-dark">Creative Brief — 07</p>
//           {piece.lines?.map((l) => (
//             <p key={l} className="text-[10px] leading-relaxed text-text-secondary">— {l}</p>
//           ))}
//           <p className="mt-2 rotate-[-2deg] font-serif italic text-xs text-pastel-rose-dark">“push the idea further →”</p>
//         </div>
//       );
//     case 'stat':
//       return (
//         <div className="text-center">
//           <div className="font-serif text-3xl font-bold text-text-primary/80">{piece.text}</div>
//           <div className="text-[9px] tracking-[0.3em] uppercase text-text-muted">{piece.caption}</div>
//         </div>
//       );
//     case 'label':
//       if (piece.variant === 'script')
//         return <span className="font-serif italic text-xl lg:text-2xl text-pastel-rose-dark/70">{piece.text}</span>;
//       if (piece.variant === 'plain')
//         return <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-text-muted">{piece.text}</span>;
//       return (
//         <span className="inline-block rounded-full border border-pastel-lavender/50 bg-white/70 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.3em] uppercase text-text-secondary backdrop-blur-sm">
//           {piece.text}
//         </span>
//       );
//     case 'arrow':
//       if (piece.variant === 'curve')
//         return (
//           <svg width="70" height="50" viewBox="0 0 70 50" fill="none" className="text-pastel-lavender-dark/50">
//             <path d="M4 6C24 2 52 8 60 34M60 34l-8-3m8 3l-2-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//           </svg>
//         );
//       return (
//         <svg width="60" height="24" viewBox="0 0 60 24" fill="none" className="text-pastel-rose-dark/50">
//           <path d="M2 12h50m0 0l-8-7m8 7l-8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
//         </svg>
//       );
//     case 'shape':
//       if (piece.variant === 'ring')
//         return <div className="h-[300px] w-[300px] lg:h-[420px] lg:w-[420px] rounded-full border border-pastel-pink/30" />;
//       if (piece.variant === 'arch')
//         return <div className="h-64 w-44 rounded-t-full border border-pastel-lavender/40" />;
//       if (piece.variant === 'asterisk')
//         return <span className="font-serif text-6xl text-pastel-lavender-dark/50 select-none">✳</span>;
//       return (
//         <div className="grid grid-cols-3 gap-2">
//           {Array.from({ length: 9 }).map((_, i) => (
//             <span key={i} className="h-1.5 w-1.5 rounded-full bg-pastel-rose/50" />
//           ))}
//         </div>
//       );
//   }
// }

// function MoodPiece({ piece, progress, mouseX, mouseY, isMobile }: {
//   piece: Piece;
//   progress: MotionValue<number>;
//   mouseX: MotionValue<number>;
//   mouseY: MotionValue<number>;
//   isMobile: boolean;
// }) {
//   const d = isMobile ? 0.4 : 1;   // scatter intensity
//   const e = isMobile ? 0.7 : 1;   // exit distance
//   const x = useTransform(progress, [0, 0.55, 1], [piece.scatter.x * d, piece.focus.x, piece.exit.x * e]);
//   const y = useTransform(progress, [0, 0.55, 1], [piece.scatter.y * d, piece.focus.y, piece.exit.y * e]);
//   const rotate = useTransform(progress, [0, 0.55, 1], [piece.scatter.r * d, piece.focus.r, piece.exit.r]);
//   const [a0, a1] = piece.appear ?? [0, 0.15];
//   const opacity = useTransform(progress, [a0, a1, 0.9, 1], [0, 1, 1, 0]);
//   const mx = useTransform(mouseX, (v) => v * piece.depth * 36);
//   const my = useTransform(mouseY, (v) => v * piece.depth * 24);

//   return (
//     <motion.div style={{ x, y, rotate, opacity, zIndex: piece.z ?? 1 }} className={`absolute ${piece.className}`}>
//       <motion.div style={{ x: mx, y: my }} className="relative">
//         <PieceContent piece={piece} />
//       </motion.div>
//     </motion.div>
//   );
// }

// function Layer({ progress, speed, className, children }: {
//   progress: MotionValue<number>;
//   speed: number;
//   className?: string;
//   children: React.ReactNode;
// }) {
//   const y = useTransform(progress, [0, 1], [0, speed]);
//   return (
//     <motion.div style={{ y }} className={`pointer-events-none absolute inset-0 ${className ?? ''}`}>
//       {children}
//     </motion.div>
//   );
// }

// export default function HeroMoodboard({ progress, mouseX, mouseY, isMobile }: {
//   progress: MotionValue<number>;
//   mouseX: MotionValue<number>;
//   mouseY: MotionValue<number>;
//   isMobile: boolean;
// }) {
//   const f = isMobile ? 0.5 : 1;
//   const visible = PIECES.filter((p) => !(isMobile && p.hideOnMobile));
//   const byIds = (ids: string[]) => visible.filter((p) => ids.includes(p.id));

//   const render = (list: Piece[]) =>
//     list.map((p) => (
//       <MoodPiece key={p.id} piece={p} progress={progress} mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />
//     ));

//   return (
//     <>
//       {/* 1 · BACKGROUND — grid, grain, large shapes · slowest */}
//       <Layer progress={progress} speed={-40 * f} className="z-0">
//         <div
//           className="absolute inset-0 opacity-60"
//           style={{
//             backgroundImage:
//               'linear-gradient(to right, rgba(60,40,60,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,40,60,0.045) 1px, transparent 1px)',
//             backgroundSize: '72px 72px',
//           }}
//         />
//         <div
//           className="absolute inset-0 opacity-[0.05]"
//           style={{
//             backgroundImage:
//               "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
//           }}
//         />
//         {render(byIds(['ring', 'arch', 'asterisk', 'dots']))}
//       </Layer>

//       {/* 2 · AMBIENT — labels, stats, arrows · slow-medium */}
//       <Layer progress={progress} speed={-120 * f} className="z-[1]">
//         {render(byIds(['l-direction', 'l-strategy', 'l-story', 'l-digital', 'l-culture', 'l-impact', 's-years', 's-partners', 's-campaigns', 'arrow-a', 'arrow-b']))}
//       </Layer>

//       {/* 3 · CREATIVE WORK — shoot cards, brief · medium-fast */}
//       <Layer progress={progress} speed={-220 * f} className="z-[2]">
//         {render(byIds(['shoot-a', 'shoot-b', 'shoot-c', 'brief']))}
//       </Layer>

//       {/* 4 · FOREGROUND · strongest */}
//       <Layer progress={progress} speed={-320 * f} className="z-[3]">
//         {render(byIds(['tag']))}
//       </Layer>
//     </>
//   );
// }


//HeroMoardboard.tsx
'use client';

import { motion, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import Image from 'next/image';

interface Vec { x: number; y: number; r: number }

interface Piece {
  id: string;
  type: 'image' | 'label' | 'stat' | 'note' | 'shape' | 'arrow';
  className: string;
  depth: number;              // mouse + layer responsiveness (0–1.2)
  scatter: Vec;
  focus: Vec;
  exit: Vec;                  // reused at low strength as the post-focus "drift"
  appear?: [number, number];  // progress window to fade in
  hideOnMobile?: boolean;
  z?: number;
  src?: string;
  caption?: string;
  text?: string;
  variant?: 'chip' | 'script' | 'plain' | 'ring' | 'arch' | 'asterisk' | 'dots' | 'curve' | 'straight';
  lines?: string[];
}

const PIECES: Piece[] = [
  // ── CREATIVE WORK layer ─────────────────────────────────────────
  { id: 'shoot-a', type: 'image', src: '/shoots/shoot-33.jpg', caption: 'Campaign — Direction',
    className: 'left-[4%] top-[16%]', depth: 0.9, z: 3,
    scatter: { x: -90, y: 60, r: -14 }, focus: { x: 0, y: 0, r: -4 }, exit: { x: -380, y: 120, r: -20 } },
  { id: 'shoot-b', type: 'image', src: '/shoots/shoot-34.jpg', caption: 'Editorial — Styling',
    className: 'right-[5%] top-[13%]', depth: 1, z: 3,
    scatter: { x: 120, y: -40, r: 12 }, focus: { x: 0, y: 0, r: 3 }, exit: { x: 420, y: -80, r: 18 } },
  { id: 'shoot-c', type: 'image', src: '/shoots/shoot-35.jpg', caption: 'Set Design — BTS',
    className: 'left-[5%] bottom-[6%]', depth: 0.8, z: 3, hideOnMobile: true,
    scatter: { x: -70, y: 120, r: 9 }, focus: { x: 0, y: 0, r: 2 }, exit: { x: -260, y: 260, r: 14 } },
  { id: 'brief', type: 'note', className: 'right-[9%] bottom-[15%]', depth: 0.85, z: 3,
    lines: ['objective — launch narrative', 'audience — the modern muse', 'tone — quiet luxury'],
    scatter: { x: 80, y: 90, r: -10 }, focus: { x: 0, y: 0, r: -2 }, exit: { x: 340, y: 240, r: -16 } },

  // ── AMBIENT layer ───────────────────────────────────────────────
  { id: 'l-direction', type: 'label', text: 'Creative Direction', variant: 'chip',
    className: 'left-[17%] top-[11%]', depth: 0.5,
    scatter: { x: -40, y: -30, r: -6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -140, y: -160, r: -8 } },
  { id: 'l-strategy', type: 'label', text: 'Brand Strategy', variant: 'chip',
    className: 'right-[19%] top-[10%]', depth: 0.5,
    scatter: { x: 50, y: -20, r: 5 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 160, y: -140, r: 8 } },
  { id: 'l-story', type: 'label', text: 'Storytelling', variant: 'script',
    className: 'left-[3%] top-[42%]', depth: 0.55, hideOnMobile: true,
    scatter: { x: -70, y: 20, r: -8 }, focus: { x: 0, y: 0, r: -3 }, exit: { x: -200, y: 0, r: -12 } },
  { id: 'l-digital', type: 'label', text: 'Digital', variant: 'script',
    className: 'right-[6%] top-[45%]', depth: 0.55, hideOnMobile: true,
    scatter: { x: 60, y: 10, r: 7 }, focus: { x: 0, y: 0, r: 2 }, exit: { x: 220, y: -20, r: 10 } },
  { id: 'l-culture', type: 'label', text: 'Culture', variant: 'chip',
    className: 'left-[23%] bottom-[8%]', depth: 0.5, hideOnMobile: true,
    scatter: { x: -30, y: 40, r: 6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -80, y: 180, r: 8 } },
  { id: 'l-impact', type: 'label', text: 'Impact', variant: 'chip',
    className: 'right-[23%] bottom-[9%]', depth: 0.5,
    scatter: { x: 40, y: 50, r: -5 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 100, y: 200, r: -8 } },
  { id: 's-years', type: 'stat', text: '7+', caption: 'Years', className: 'left-[16%] top-[63%]',
    depth: 0.6, hideOnMobile: true,
    scatter: { x: -40, y: 30, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -160, y: 120, r: 0 } },
  { id: 's-partners', type: 'stat', text: '15+', caption: 'Creator Partners', className: 'right-[15%] top-[61%]',
    depth: 0.6, hideOnMobile: true,
    scatter: { x: 50, y: 30, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 180, y: 110, r: 0 } },
  { id: 's-campaigns', type: 'stat', text: '06', caption: 'Celebrity Campaigns', className: 'left-[44%] top-[9%]',
    depth: 0.55, hideOnMobile: true,
    scatter: { x: 0, y: -40, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: -180, r: 0 } },
  { id: 'arrow-a', type: 'arrow', variant: 'curve', className: 'left-[29%] top-[28%]',
    depth: 0.45, hideOnMobile: true,
    scatter: { x: -30, y: 30, r: -20 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -120, y: 60, r: -30 } },
  { id: 'arrow-b', type: 'arrow', variant: 'straight', className: 'right-[28%] bottom-[30%]',
    depth: 0.45, hideOnMobile: true,
    scatter: { x: 30, y: -20, r: 15 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 140, y: -60, r: 25 } },

  // ── BACKGROUND shapes ───────────────────────────────────────────
  { id: 'ring', type: 'shape', variant: 'ring', className: 'right-[6%] top-[18%]',
    depth: 0.15, appear: [0, 0.02],
    scatter: { x: 0, y: 40, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: -60, r: 0 } },
  { id: 'arch', type: 'shape', variant: 'arch', className: 'left-[10%] top-[22%]',
    depth: 0.2, appear: [0, 0.02], hideOnMobile: true,
    scatter: { x: -30, y: 50, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: -60, y: -50, r: 0 } },
  { id: 'asterisk', type: 'shape', variant: 'asterisk', className: 'left-[45%] bottom-[13%]',
    depth: 0.25, appear: [0, 0.02], hideOnMobile: true,
    scatter: { x: 20, y: 40, r: -30 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 0, y: 140, r: 45 } },
  { id: 'dots', type: 'shape', variant: 'dots', className: 'right-[31%] top-[17%]',
    depth: 0.2, appear: [0, 0.02], hideOnMobile: true,
    scatter: { x: 30, y: -20, r: 0 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 60, y: -120, r: 0 } },

  // ── FOREGROUND tag ──────────────────────────────────────────────
  { id: 'tag', type: 'label', text: 'Creative Head — Lahore', variant: 'plain',
    className: 'right-[13%] bottom-[23%]', depth: 1.2, z: 4, hideOnMobile: true,
    scatter: { x: 70, y: 40, r: 6 }, focus: { x: 0, y: 0, r: 0 }, exit: { x: 260, y: 160, r: 10 } },
];

function PieceContent({ piece }: { piece: Piece }) {
  switch (piece.type) {
    case 'image':
      return (
        <div className="w-36 lg:w-44 bg-white p-2 pb-5 rounded-xl border border-pastel-pink/10 shadow-pastel-lg">
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-pastel-lavender-light/80 rotate-[-4deg] rounded-sm" />
          <div className="relative aspect-[4/5] rounded-lg overflow-hidden">
            <Image src={piece.src!} alt={piece.caption ?? 'Campaign shoot'} fill sizes="180px" className="object-cover" priority />
          </div>
          <p className="mt-2 text-center text-[9px] tracking-[0.25em] uppercase text-text-muted">{piece.caption}</p>
        </div>
      );
    case 'note':
      return (
        <div className="w-44 lg:w-52 rounded-xl border border-pastel-peach/50 bg-pastel-cream-dark/70 p-3.5 shadow-pastel">
          <p className="mb-2 text-[9px] font-semibold tracking-[0.3em] uppercase text-pastel-rose-dark">Creative Brief — 07</p>
          {piece.lines?.map((l) => (
            <p key={l} className="text-[10px] leading-relaxed text-text-secondary">— {l}</p>
          ))}
          <p className="mt-2 rotate-[-2deg] font-serif italic text-xs text-pastel-rose-dark">“push the idea further →”</p>
        </div>
      );
    case 'stat':
      return (
        <div className="text-center">
          <div className="font-serif text-3xl font-bold text-text-primary/80">{piece.text}</div>
          <div className="text-[9px] tracking-[0.3em] uppercase text-text-muted">{piece.caption}</div>
        </div>
      );
    case 'label':
      if (piece.variant === 'script')
        return <span className="font-serif italic text-xl lg:text-2xl text-pastel-rose-dark/70">{piece.text}</span>;
      if (piece.variant === 'plain')
        return <span className="text-[10px] font-semibold tracking-[0.35em] uppercase text-text-muted">{piece.text}</span>;
      return (
        <span className="inline-block rounded-full border border-pastel-lavender/50 bg-white/70 px-3.5 py-1.5 text-[10px] font-semibold tracking-[0.3em] uppercase text-text-secondary backdrop-blur-sm">
          {piece.text}
        </span>
      );
    case 'arrow':
      if (piece.variant === 'curve')
        return (
          <svg width="70" height="50" viewBox="0 0 70 50" fill="none" className="text-pastel-lavender-dark/50">
            <path d="M4 6C24 2 52 8 60 34M60 34l-8-3m8 3l-2-8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        );
      return (
        <svg width="60" height="24" viewBox="0 0 60 24" fill="none" className="text-pastel-rose-dark/50">
          <path d="M2 12h50m0 0l-8-7m8 7l-8 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'shape':
      if (piece.variant === 'ring')
        return <div className="h-[300px] w-[300px] lg:h-[420px] lg:w-[420px] rounded-full border border-pastel-pink/30" />;
      if (piece.variant === 'arch')
        return <div className="h-64 w-44 rounded-t-full border border-pastel-lavender/40" />;
      if (piece.variant === 'asterisk')
        return <span className="font-serif text-6xl text-pastel-lavender-dark/50 select-none">✳</span>;
      return (
        <div className="grid grid-cols-3 gap-2">
          {Array.from({ length: 9 }).map((_, i) => (
            <span key={i} className="h-1.5 w-1.5 rounded-full bg-pastel-rose/50" />
          ))}
        </div>
      );
  }
}

function MoodPiece({ piece, progress, mouseX, mouseY, isMobile }: {
  piece: Piece;
  progress: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  isMobile: boolean;
}) {
  const d = isMobile ? 0.4 : 1; // scatter intensity

  // scatter → focus → gentle continued drift (never leaves the board)
  const x = useTransform(progress, [0, 0.5, 1], [piece.scatter.x * d, piece.focus.x, piece.exit.x * 0.08]);
  const y = useTransform(progress, [0, 0.5, 1], [piece.scatter.y * d, piece.focus.y, piece.exit.y * 0.08]);
  const rotate = useTransform(progress, [0, 0.5, 1], [piece.scatter.r * d, piece.focus.r, piece.exit.r * 0.15]);
  const scale = useTransform(progress, [0, 0.5], [1.04, 1]); // subtle "settle" as it finds its place

  // fade in once — never fade out
  const [a0, a1] = piece.appear ?? [0, 0.15];
  const opacity = useTransform(progress, [a0, a1], [0, 1]);

  const mx = useTransform(mouseX, (v) => v * piece.depth * 36);
  const my = useTransform(mouseY, (v) => v * piece.depth * 24);

  return (
    <motion.div style={{ x, y, rotate, scale, opacity, zIndex: piece.z ?? 1 }} className={`absolute ${piece.className}`}>
      <motion.div style={{ x: mx, y: my }} className="relative">
        <PieceContent piece={piece} />
      </motion.div>
    </motion.div>
  );
}

function Layer({ progress, speed, className, children }: {
  progress: MotionValue<number>;
  speed: number;
  className?: string;
  children: React.ReactNode;
}) {
  const y = useTransform(progress, [0, 1], [0, speed]);
  return (
    <motion.div style={{ y }} className={`pointer-events-none absolute inset-0 ${className ?? ''}`}>
      {children}
    </motion.div>
  );
}

export default function HeroMoodboard({ progress, mouseX, mouseY, isMobile }: {
  progress: MotionValue<number>;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  isMobile: boolean;
}) {
  const f = isMobile ? 0.5 : 1;
  const visible = PIECES.filter((p) => !(isMobile && p.hideOnMobile));
  const byIds = (ids: string[]) => visible.filter((p) => ids.includes(p.id));

  const render = (list: Piece[]) =>
    list.map((p) => (
      <MoodPiece key={p.id} piece={p} progress={progress} mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />
    ));

  return (
    <>
      {/* 1 · BACKGROUND — grid, grain, large shapes · slowest */}
      <Layer progress={progress} speed={-24 * f} className="z-0">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(60,40,60,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(60,40,60,0.045) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
          }}
        />
        {render(byIds(['ring', 'arch', 'asterisk', 'dots']))}
      </Layer>

      {/* 2 · AMBIENT — labels, stats, arrows · slow-medium */}
      <Layer progress={progress} speed={-60 * f} className="z-[1]">
        {render(byIds(['l-direction', 'l-strategy', 'l-story', 'l-digital', 'l-culture', 'l-impact', 's-years', 's-partners', 's-campaigns', 'arrow-a', 'arrow-b']))}
      </Layer>

      {/* 3 · CREATIVE WORK — shoot cards, brief · medium-fast */}
      <Layer progress={progress} speed={-110 * f} className="z-[2]">
        {render(byIds(['shoot-a', 'shoot-b', 'shoot-c', 'brief']))}
      </Layer>

      {/* 4 · FOREGROUND · strongest */}
      <Layer progress={progress} speed={-160 * f} className="z-[3]">
        {render(byIds(['tag']))}
      </Layer>
    </>
  );
}