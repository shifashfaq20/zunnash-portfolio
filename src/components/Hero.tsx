



// 'use client';

// import { motion } from 'framer-motion';
// import { useEffect, useState } from 'react';
// import Image from 'next/image';
// import { LINKS } from '@/lib/links';

// const floatingPetals = Array.from({ length: 12 }, (_, i) => ({
//   id: i,
//   left: `${Math.random() * 100}%`,
//   delay: Math.random() * 8,
//   duration: 6 + Math.random() * 6,
//   size: 8 + Math.random() * 16,
//   color: ['#F8C8DC', '#D5B9F5', '#B5D8F7', '#FFDAB9', '#B5EAD7'][Math.floor(Math.random() * 5)],
// }));

// export default function Hero() {
//   const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

//   useEffect(() => {
//     const handleMouse = (e: MouseEvent) => {
//       setMousePos({
//         x: (e.clientX / window.innerWidth - 0.5) * 20,
//         y: (e.clientY / window.innerHeight - 0.5) * 20,
//       });
//     };
//     window.addEventListener('mousemove', handleMouse);
//     return () => window.removeEventListener('mousemove', handleMouse);
//   }, []);

//   return (
//     <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-pastel-cream pt-20">
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div animate={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }} transition={{ type: 'spring', stiffness: 50, damping: 30 }} className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-pastel-pink/30 blur-3xl" />
//         <motion.div animate={{ x: mousePos.x * -0.3, y: mousePos.y * -0.3 }} transition={{ type: 'spring', stiffness: 50, damping: 30 }} className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-pastel-lavender/25 blur-3xl" />
//       </div>

//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {floatingPetals.map((petal) => (
//           <motion.div key={petal.id} className="absolute petal" style={{ left: petal.left, top: '-5%', width: petal.size, height: petal.size, borderRadius: '50% 0 50% 50%', backgroundColor: petal.color, opacity: 0.4, animationDuration: `${petal.duration}s`, animationDelay: `${petal.delay}s` }} />
//         ))}
//       </div>

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
//         <div className="grid lg:grid-cols-2 gap-12 items-center">
//           <div className="text-center lg:text-left">
//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-block px-5 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-pastel-pink/30 text-xs font-semibold tracking-[0.3em] uppercase text-text-secondary mb-6">
//               Creative Marketing Head · Fashion & Brand
//             </motion.div>

//             <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-6xl sm:text-7xl lg:text-8xl font-bold text-text-primary leading-[0.9] mb-4">
//               <span className="block">Zunnash</span>
//               <span className="block text-gradient italic">Ashfaq</span>
//             </motion.h1>

//             <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="w-40 h-[2px] mx-auto lg:mx-0 mb-6 bg-gradient-to-r from-pastel-lavender-dark to-transparent" />

//             <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="max-w-xl mx-auto lg:mx-0 text-lg text-text-secondary font-light leading-relaxed mb-8">
//               Seven years directing creative for Pakistani fashion and apparel — from independent
//               consulting through senior in-house creative leadership. PR and media strategy sit
//               inside the work, not ahead of it.
//             </motion.p>

//             <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
//               <a href="#brands" className="px-8 py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-medium rounded-full shadow-pastel-lg flex items-center justify-center gap-2">View My Work ↓</a>
//               <a href="#contact" className="px-8 py-4 bg-white/60 backdrop-blur-sm border border-pastel-pink/40 text-text-primary font-medium rounded-full hover:bg-white/80 transition-all text-center">Get In Touch</a>
//             </motion.div>

//             <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="flex items-center gap-5 mt-6 justify-center lg:justify-start">
//               <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors underline underline-offset-4">Behance →</a>
//               <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors underline underline-offset-4">LinkedIn →</a>
//               <a href={LINKS.cv} download className="text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors underline underline-offset-4">Download CV →</a>
//             </motion.div>
//           </div>

//           <motion.div initial={{ opacity: 0, scale: 0.9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="relative flex justify-center lg:justify-end">
//             <div className="relative">
//               <div className="absolute -inset-6 bg-gradient-to-br from-pastel-pink/30 via-pastel-lavender/20 to-pastel-blue/30 rounded-[2.5rem] blur-2xl" />
//               <div className="relative w-[320px] h-[420px] lg:w-[420px] lg:h-[520px] rounded-[2rem] overflow-hidden bg-white p-3 shadow-pastel-lg">
//                 <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
//                   <Image src="/profile/profile-3.jpg" alt="Zunnash Ashfaq - Creative Marketing Head" fill className="object-cover" priority />
//                 </div>
//               </div>
//               <div className="absolute -bottom-4 -left-4 lg:-left-6 bg-white px-5 py-3 rounded-2xl shadow-lg border border-pastel-pink/10">
//                 <p className="font-serif font-bold text-text-primary leading-none">Zunnash Ashfaq</p>
//                 <p className="text-[10px] tracking-widest uppercase text-text-muted">7+ Years Experience</p>
//               </div>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// }



// 'use client';

// import { useEffect, useRef, useState } from 'react';
// import Image from 'next/image';
// import {
//   motion,
//   useScroll,
//   useSpring,
//   useTransform,
//   useMotionValue,
//   useReducedMotion,
// } from 'framer-motion';
// import type { MotionValue } from 'framer-motion';
// import { LINKS } from '@/lib/links';
// import HeroMoodboard from './HeroMoodboard';

// const EASE = [0.22, 1, 0.36, 1] as const;

// function PhaseCaption({ progress, range, text, hold }: {
//   progress: MotionValue<number>;
//   range: [number, number];
//   text: string;
//   hold?: boolean;
// }) {
//   const opacity = useTransform(
//     progress,
//     [range[0], range[0] + 0.06, range[1] - 0.06, range[1]],
//     hold ? [0, 1, 1, 1] : [0, 1, 1, 0]
//   );
//   return (
//     <motion.p
//       style={{ opacity }}
//       className="absolute bottom-0 left-0 whitespace-nowrap text-[10px] font-semibold tracking-[0.35em] uppercase text-text-muted"
//     >
//       {text}
//     </motion.p>
//   );
// }

// export default function Hero() {
//   const sectionRef = useRef<HTMLElement>(null);
//   const reduced = useReducedMotion() ?? false;
//   const [isMobile, setIsMobile] = useState(false);

//   useEffect(() => {
//     const mq = window.matchMedia('(max-width: 1023px)');
//     const update = () => setIsMobile(mq.matches);
//     update();
//     mq.addEventListener('change', update);
//     return () => mq.removeEventListener('change', update);
//   }, []);

//   // ── scroll progress through the pinned hero ──
//   const { scrollYProgress } = useScroll({
//     target: sectionRef,
//     offset: ['start start', 'end end'],
//   });
//   const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 20, mass: 0.5 });

//   // ── cursor (motion values → zero re-renders) ──
//   const rawMX = useMotionValue(0);
//   const rawMY = useMotionValue(0);
//   const mouseX = useSpring(rawMX, { stiffness: 60, damping: 18 });
//   const mouseY = useSpring(rawMY, { stiffness: 60, damping: 18 });

//   const handleMouse = (e: React.MouseEvent) => {
//     if (isMobile || reduced) return;
//     rawMX.set(e.clientX / window.innerWidth - 0.5);
//     rawMY.set(e.clientY / window.innerHeight - 0.5);
//   };

//   // reduced motion → static, already-organized board
//   const staticProgress = useMotionValue(0.55);
//   const board = reduced ? staticProgress : progress;

//   // central content settles as the story completes (never fades away)
//   const contentY = useTransform(board, [0.8, 1], [0, -24]);
//   const contentScale = useTransform(board, [0.8, 1], [1, 0.98]);
//   const portraitY = useTransform(board, [0, 1], [28, -28]);
//   const portraitR = useTransform(board, [0, 0.55], [-2.5, 0]);
//   const hintOpacity = useTransform(board, [0, 0.12], [1, 0]);

//   const tall = !reduced;

//   return (
//     <section
//       id="home"
//       ref={sectionRef}
//       className="relative bg-pastel-cream"
//       style={{ height: tall ? (isMobile ? '200vh' : '320vh') : undefined }}
//     >
//       <div
//         onMouseMove={handleMouse}
//         className={`${
//           tall ? 'sticky top-0 h-screen' : 'relative min-h-screen'
//         } flex items-center overflow-hidden`}
//       >
//         {/* layered moodboard */}
//         <HeroMoodboard progress={board} mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />

//         {/* ── central content ── */}
//         <motion.div
//           style={{ y: contentY, scale: contentScale }}
//           className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8 lg:pt-20"
//         >
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="text-center lg:text-left">
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
//                 className="mb-6 inline-block rounded-full border border-pastel-pink/30 bg-white/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary backdrop-blur-sm"
//               >
//                 Creative Marketing Head · Fashion &amp; Brand
//               </motion.div>

//               <h1 className="mb-4 font-serif text-6xl font-bold leading-[0.9] text-text-primary sm:text-7xl lg:text-8xl">
//                 <span className="block overflow-hidden pb-1">
//                   <motion.span
//                     initial={{ y: '110%' }}
//                     animate={{ y: 0 }}
//                     transition={{ delay: 0.45, duration: 0.9, ease: EASE }}
//                     className="block"
//                   >
//                     Zunnash
//                   </motion.span>
//                 </span>
//                 <span className="block overflow-hidden pb-2">
//                   <motion.span
//                     initial={{ y: '110%' }}
//                     animate={{ y: 0 }}
//                     transition={{ delay: 0.6, duration: 0.9, ease: EASE }}
//                     className="block text-gradient italic"
//                   >
//                     Ashfaq
//                   </motion.span>
//                 </span>
//               </h1>

//               <motion.div
//                 initial={{ scaleX: 0 }}
//                 animate={{ scaleX: 1 }}
//                 transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
//                 className="mx-auto mb-6 h-[2px] w-40 origin-left bg-gradient-to-r from-pastel-lavender-dark to-transparent lg:mx-0"
//               />

//               <motion.p
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
//                 className="mx-auto mb-8 max-w-xl text-lg font-light leading-relaxed text-text-secondary lg:mx-0"
//               >
//                 Seven years directing creative for Pakistani fashion and apparel — from independent
//                 consulting through senior in-house creative leadership. PR and media strategy sit
//                 inside the work, not ahead of it.
//               </motion.p>

//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
//                 className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
//               >
//                 <a href="#brands" className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark px-8 py-4 font-medium text-white shadow-pastel-lg">
//                   View My Work ↓
//                 </a>
//                 <a href="#contact" className="rounded-full border border-pastel-pink/40 bg-white/60 px-8 py-4 text-center font-medium text-text-primary backdrop-blur-sm transition-all hover:bg-white/80">
//                   Get In Touch
//                 </a>
//               </motion.div>

//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 1.4 }}
//                 className="mt-6 flex items-center justify-center gap-5 lg:justify-start"
//               >
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">Behance →</a>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">LinkedIn →</a>
//                 <a href={LINKS.cv} download className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">Download CV →</a>
//               </motion.div>
//             </div>

//             {/* portrait — part of the composition, slowest drift */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.94 }}
//               animate={{ opacity: 1, scale: 1 }}
//               transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
//               className="relative flex justify-center lg:justify-end"
//             >
//               <motion.div style={{ y: portraitY, rotate: portraitR }} className="relative">
//                 <div className="absolute -inset-4 rounded-[2.2rem] border border-pastel-lavender/30" />
//                 <div className="relative w-[300px] overflow-hidden rounded-[2rem] bg-white p-3 shadow-pastel-lg sm:w-[320px] lg:w-[420px]">
//                   <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
//                     <Image
//                       src="/profile/profile-3.jpg"
//                       alt="Zunnash Ashfaq — Creative Marketing Head"
//                       fill
//                       sizes="(max-width: 1024px) 80vw, 420px"
//                       className="object-cover"
//                       priority
//                     />
//                   </div>
//                 </div>
//                 <div className="absolute -bottom-4 -left-4 rounded-2xl border border-pastel-pink/10 bg-white px-5 py-3 shadow-lg lg:-left-6">
//                   <p className="font-serif font-bold leading-none text-text-primary">Zunnash Ashfaq</p>
//                   <p className="text-[10px] uppercase tracking-widest text-text-muted">7+ Years Experience</p>
//                 </div>
//               </motion.div>
//             </motion.div>
//           </div>
//         </motion.div>

//         {/* phase captions — bottom left */}
//         {!reduced && (
//           <div className="absolute bottom-8 left-6 z-20 h-4 lg:left-10">
//             <PhaseCaption progress={board} range={[0, 0.28]} text="01 — Ideas, scattered" />
//             <PhaseCaption progress={board} range={[0.28, 0.55]} text="02 — Strategy, taking shape" />
//             <PhaseCaption progress={board} range={[0.55, 0.8]} text="03 — Creation, in focus" />
//             <PhaseCaption progress={board} range={[0.8, 1]} text="04 — Impact, below ↓" hold />
//           </div>
//         )}

//         {/* scroll hint */}
//         {!reduced && (
//           <motion.div style={{ opacity: hintOpacity }} className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
//             <motion.p
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               transition={{ delay: 2 }}
//               className="text-[10px] font-semibold uppercase tracking-[0.35em] text-text-muted"
//             >
//               Scroll — the board comes together
//             </motion.p>
//           </motion.div>
//         )}
//       </div>
//     </section>
//   );
// }

//Hero.tsx 
'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { LINKS } from '@/lib/links';
import HeroMoodboard from './HeroMoodboard';

const EASE = [0.22, 1, 0.36, 1] as const;

function PhaseCaption({ progress, range, text, hold }: {
  progress: MotionValue<number>;
  range: [number, number];
  text: string;
  hold?: boolean;
}) {
  const opacity = useTransform(
    progress,
    [range[0], range[0] + 0.06, range[1] - 0.06, range[1]],
    hold ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );
  return (
    <motion.p
      style={{ opacity }}
      className="absolute bottom-0 left-0 whitespace-nowrap text-[10px] font-semibold tracking-[0.35em] uppercase text-text-muted"
    >
      {text}
    </motion.p>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // ── scroll progress through the pinned hero ──
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 20, mass: 0.5 });

  // ── cursor (motion values → zero re-renders) ──
  const rawMX = useMotionValue(0);
  const rawMY = useMotionValue(0);
  const mouseX = useSpring(rawMX, { stiffness: 60, damping: 18 });
  const mouseY = useSpring(rawMY, { stiffness: 60, damping: 18 });

  const handleMouse = (e: React.MouseEvent) => {
    if (isMobile || reduced) return;
    rawMX.set(e.clientX / window.innerWidth - 0.5);
    rawMY.set(e.clientY / window.innerHeight - 0.5);
  };

  // reduced motion → static, already-organized board
  const staticProgress = useMotionValue(0.5);
  const board = reduced ? staticProgress : progress;

  // portrait — part of the composition, slow drift, stays put
  const portraitY = useTransform(board, [0, 1], [24, -24]);
  const portraitR = useTransform(board, [0, 0.5], [-2.5, 0]);
  const hintOpacity = useTransform(board, [0, 0.12], [1, 0]);

  const tall = !reduced;

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative bg-pastel-cream"
      style={{ height: tall ? (isMobile ? '150vh' : '220vh') : undefined }}
    >
      <div
        onMouseMove={handleMouse}
        className={`${
          tall ? 'sticky top-0 h-screen' : 'relative min-h-screen'
        } flex items-center overflow-hidden`}
      >
        {/* layered moodboard */}
        <HeroMoodboard progress={board} mouseX={mouseX} mouseY={mouseY} isMobile={isMobile} />

        {/* ── central content ── */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-24 lg:px-8 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8, ease: EASE }}
                className="mb-6 inline-block rounded-full border border-pastel-pink/30 bg-white/50 px-5 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-text-secondary backdrop-blur-sm"
              >
                Creative Marketing Head · Fashion &amp; Brand
              </motion.div>

              <h1 className="mb-4 font-serif text-6xl font-bold leading-[0.9] text-text-primary sm:text-7xl lg:text-8xl">
                <span className="block overflow-hidden pb-1">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.45, duration: 0.9, ease: EASE }}
                    className="block"
                  >
                    Zunnash
                  </motion.span>
                </span>
                <span className="block overflow-hidden pb-2">
                  <motion.span
                    initial={{ y: '110%' }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.6, duration: 0.9, ease: EASE }}
                    className="block text-gradient italic"
                  >
                    Ashfaq
                  </motion.span>
                </span>
              </h1>

              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.9, duration: 0.7, ease: EASE }}
                className="mx-auto mb-6 h-[2px] w-40 origin-left bg-gradient-to-r from-pastel-lavender-dark to-transparent lg:mx-0"
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05, duration: 0.8, ease: EASE }}
                className="mx-auto mb-8 max-w-xl text-lg font-light leading-relaxed text-text-secondary lg:mx-0"
              >
                Seven years directing creative for Pakistani fashion and apparel — from independent
                consulting through senior in-house creative leadership. PR and media strategy sit
                inside the work, not ahead of it.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8, ease: EASE }}
                className="flex flex-col justify-center gap-4 sm:flex-row lg:justify-start"
              >
                <a href="#brands" className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark px-8 py-4 font-medium text-white shadow-pastel-lg">
                  View My Work ↓
                </a>
                <a href="#contact" className="rounded-full border border-pastel-pink/40 bg-white/60 px-8 py-4 text-center font-medium text-text-primary backdrop-blur-sm transition-all hover:bg-white/80">
                  Get In Touch
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4 }}
                className="mt-6 flex items-center justify-center gap-5 lg:justify-start"
              >
                <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">Behance →</a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">LinkedIn →</a>
                <a href={LINKS.cv} download className="text-sm font-medium text-text-secondary underline underline-offset-4 transition-colors hover:text-pastel-rose-dark">Download CV →</a>
              </motion.div>
            </div>

            {/* portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7, duration: 0.9, ease: EASE }}
              className="relative flex justify-center lg:justify-end"
            >
              <motion.div style={{ y: portraitY, rotate: portraitR }} className="relative">
                <div className="absolute -inset-4 rounded-[2.2rem] border border-pastel-lavender/30" />
                <div className="relative w-[300px] overflow-hidden rounded-[2rem] bg-white p-3 shadow-pastel-lg sm:w-[320px] lg:w-[420px]">
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                    <Image
                      src="/profile/profile-3.jpg"
                      alt="Zunnash Ashfaq — Creative Marketing Head"
                      fill
                      sizes="(max-width: 1024px) 80vw, 420px"
                      className="object-cover"
                      priority
                    />
                  </div>
                </div>
                <div className="absolute -bottom-4 -left-4 rounded-2xl border border-pastel-pink/10 bg-white px-5 py-3 shadow-lg lg:-left-6">
                  <p className="font-serif font-bold leading-none text-text-primary">Zunnash Ashfaq</p>
                  <p className="text-[10px] uppercase tracking-widest text-text-muted">7+ Years Experience</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* phase captions — bottom left */}
        {!reduced && (
          <div className="absolute bottom-8 left-6 z-20 h-4 lg:left-10">
            <PhaseCaption progress={board} range={[0, 0.3]} text="01 — Ideas, scattered" />
            <PhaseCaption progress={board} range={[0.3, 0.6]} text="02 — Strategy, taking shape" />
            <PhaseCaption progress={board} range={[0.6, 1]} text="03 — The campaign, in focus ↓" hold />
          </div>
        )}

        {/* scroll hint */}
        {!reduced && (
          <motion.div style={{ opacity: hintOpacity }} className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-[10px] font-semibold uppercase tracking-[0.35em] text-text-muted"
            >
              Scroll — the board comes together
            </motion.p>
          </motion.div>
        )}
      </div>
    </section>
  );
}