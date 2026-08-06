// 'use client';

// import { motion } from 'framer-motion';
// import { useEffect, useState } from 'react';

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
//     <section
//       id="home"
//       className="relative min-h-screen flex items-center justify-center overflow-hidden bg-pastel-cream"
//     >
//       {/* Animated background blobs */}
//       <div className="absolute inset-0 overflow-hidden">
//         <motion.div
//           animate={{
//             x: mousePos.x * 0.5,
//             y: mousePos.y * 0.5,
//           }}
//           transition={{ type: 'spring', stiffness: 50, damping: 30 }}
//           className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-pastel-pink/30 blur-3xl animate-blob"
//         />
//         <motion.div
//           animate={{
//             x: mousePos.x * -0.3,
//             y: mousePos.y * -0.3,
//           }}
//           transition={{ type: 'spring', stiffness: 50, damping: 30 }}
//           className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-pastel-lavender/25 blur-3xl animate-blob"
//           style={{ animationDelay: '2s' }}
//         />
//         <motion.div
//           animate={{
//             x: mousePos.x * 0.2,
//             y: mousePos.y * 0.2,
//           }}
//           transition={{ type: 'spring', stiffness: 50, damping: 30 }}
//           className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-pastel-blue/20 blur-3xl animate-blob"
//           style={{ animationDelay: '4s' }}
//         />
//       </div>

//       {/* Falling petals */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         {floatingPetals.map((petal) => (
//           <motion.div
//             key={petal.id}
//             className="absolute petal"
//             style={{
//               left: petal.left,
//               top: '-5%',
//               width: petal.size,
//               height: petal.size,
//               borderRadius: '50% 0 50% 50%',
//               backgroundColor: petal.color,
//               opacity: 0.4,
//               animationDuration: `${petal.duration}s`,
//               animationDelay: `${petal.delay}s`,
//             }}
//           />
//         ))}
//       </div>

//       {/* Content */}
//       <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
//         {/* Decorative top element */}
//         <motion.div
//           initial={{ opacity: 0, scale: 0.5 }}
//           animate={{ opacity: 1, scale: 1 }}
//           transition={{ duration: 1, ease: 'easeOut' }}
//           className="flex justify-center mb-8"
//         >
//           <div className="relative">
//             <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue p-[2px] animate-spin-slow">
//               <div className="w-full h-full rounded-full bg-pastel-cream flex items-center justify-center">
//                 <span className="font-serif text-3xl font-bold text-gradient">Z</span>
//               </div>
//             </div>
//             <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-pastel-pink/20 via-pastel-lavender/20 to-pastel-blue/20 blur-xl -z-10" />
//           </div>
//         </motion.div>

//         {/* Subtitle */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.3, duration: 0.7 }}
//           className="mb-6"
//         >
//           <span className="inline-block px-5 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-pastel-pink/30 text-xs font-semibold tracking-[0.3em] uppercase text-text-secondary">
//             ✿ Creative Head &amp; PR Manager ✿
//           </span>
//         </motion.div>

//         {/* Name */}
//         <motion.h1
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 0.5, duration: 0.8 }}
//           className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold text-text-primary mb-4 leading-[0.9]"
//         >
//           <span className="block">Zunnash</span>
//           <span className="block text-gradient italic">Ashfaq</span>
//         </motion.h1>

//         {/* Decorative line */}
//         <motion.div
//           initial={{ scaleX: 0 }}
//           animate={{ scaleX: 1 }}
//           transition={{ delay: 0.8, duration: 0.8 }}
//           className="w-40 h-[2px] mx-auto mb-6 bg-gradient-to-r from-transparent via-pastel-lavender-dark to-transparent"
//         />

//         {/* Tagline */}
//         <motion.p
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1, duration: 0.7 }}
//           className="max-w-2xl mx-auto text-lg md:text-xl text-text-secondary font-light leading-relaxed mb-10"
//         >
//           Shaping brand narratives across{' '}
//           <span className="font-medium text-pastel-rose-dark">fashion</span>,{' '}
//           <span className="font-medium text-pastel-lavender-dark">beauty</span>, &amp;{' '}
//           <span className="font-medium text-pastel-pink-dark">lifestyle</span> — through strategic
//           PR, authentic storytelling, and creative direction.
//         </motion.p>

//         {/* CTA Buttons */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: 1.2, duration: 0.7 }}
//           className="flex flex-col sm:flex-row gap-4 justify-center items-center"
//         >
//           <motion.a
//             href="#experience"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-8 py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-medium rounded-full shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center gap-2"
//           >
//             <span>View My Work</span>
//             <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
//             </svg>
//           </motion.a>
//           <motion.a
//             href="#contact"
//             whileHover={{ scale: 1.05 }}
//             whileTap={{ scale: 0.95 }}
//             className="px-8 py-4 bg-white/60 backdrop-blur-sm border border-pastel-pink/40 text-text-primary font-medium rounded-full hover:bg-white/80 transition-all duration-300"
//           >
//             Get In Touch
//           </motion.a>
//         </motion.div>

//         {/* Scroll indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           transition={{ delay: 2 }}
//           className="absolute bottom-10 left-1/2 -translate-x-1/2"
//         >
//           <motion.div
//             animate={{ y: [0, 10, 0] }}
//             transition={{ repeat: Infinity, duration: 2 }}
//             className="flex flex-col items-center gap-2"
//           >
//             <span className="text-xs text-text-muted tracking-widest uppercase">Scroll</span>
//             <div className="w-6 h-10 rounded-full border-2 border-pastel-pink-dark/40 flex items-start justify-center p-1.5">
//               <motion.div
//                 animate={{ y: [0, 12, 0] }}
//                 transition={{ repeat: Infinity, duration: 2 }}
//                 className="w-1.5 h-1.5 rounded-full bg-pastel-pink-dark/60"
//               />
//             </div>
//           </motion.div>
//         </motion.div>
//       </div>
//     </section>
//   );
// }


'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';

const floatingPetals = Array.from({ length: 12 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 6,
  size: 8 + Math.random() * 16,
  color: ['#F8C8DC', '#D5B9F5', '#B5D8F7', '#FFDAB9', '#B5EAD7'][Math.floor(Math.random() * 5)],
}));

export default function Hero() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouse);
    return () => window.removeEventListener('mousemove', handleMouse);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-pastel-cream pt-20">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div animate={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }} transition={{ type: 'spring', stiffness: 50, damping: 30 }} className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-pastel-pink/30 blur-3xl" />
        <motion.div animate={{ x: mousePos.x * -0.3, y: mousePos.y * -0.3 }} transition={{ type: 'spring', stiffness: 50, damping: 30 }} className="absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full bg-pastel-lavender/25 blur-3xl" />
      </div>

      {/* Petals */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingPetals.map((petal) => (
          <motion.div key={petal.id} className="absolute petal" style={{ left: petal.left, top: '-5%', width: petal.size, height: petal.size, borderRadius: '50% 0 50% 50%', backgroundColor: petal.color, opacity: 0.4, animationDuration: `${petal.duration}s`, animationDelay: `${petal.delay}s` }} />
        ))}
      </div>

      {/* Content - TEXT LEFT, PICTURE RIGHT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* LEFT: Name & Text */}
          <div className="text-center lg:text-left">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="inline-block px-5 py-2 rounded-full bg-white/50 backdrop-blur-sm border border-pastel-pink/30 text-xs font-semibold tracking-[0.3em] uppercase text-text-secondary mb-6">
              ✿ Creative Head & PR Manager ✿
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="font-serif text-6xl sm:text-7xl lg:text-8xl font-bold text-text-primary leading-[0.9] mb-4">
              <span className="block">Zunnash</span>
              <span className="block text-gradient italic">Ashfaq</span>
            </motion.h1>

            <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.8 }} className="w-40 h-[2px] mx-auto lg:mx-0 mb-6 bg-gradient-to-r from-pastel-lavender-dark to-transparent" />

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="max-w-xl mx-auto lg:mx-0 text-lg text-text-secondary font-light leading-relaxed mb-8">
              Shaping brand narratives across <span className="font-medium text-pastel-rose-dark">fashion</span>, <span className="font-medium text-pastel-lavender-dark">beauty</span>, & <span className="font-medium text-pastel-pink-dark">lifestyle</span> — through strategic PR, authentic storytelling, and creative direction.
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <a href="#brands" className="px-8 py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-medium rounded-full shadow-pastel-lg flex items-center justify-center gap-2">View My Work ↓</a>
              <a href="#contact" className="px-8 py-4 bg-white/60 backdrop-blur-sm border border-pastel-pink/40 text-text-primary font-medium rounded-full hover:bg-white/80 transition-all text-center">Get In Touch</a>
            </motion.div>
          </div>

          {/* RIGHT: YOUR PICTURE where Zunnash Ashfaq was */}
          <motion.div initial={{ opacity: 0, scale: 0.9, x: 30 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="relative flex justify-center lg:justify-end">
            <div className="relative">
              {/* Decorative glow behind picture */}
              <div className="absolute -inset-6 bg-gradient-to-br from-pastel-pink/30 via-pastel-lavender/20 to-pastel-blue/30 rounded-[2.5rem] blur-2xl" />
              {/* Picture frame */}
              <div className="relative w-[320px] h-[420px] lg:w-[420px] lg:h-[520px] rounded-[2rem] overflow-hidden bg-white p-3 shadow-pastel-lg">
                <div className="relative w-full h-full rounded-[1.5rem] overflow-hidden">
                  <Image src="/profile/profile-3.jpg" alt="Zunnash Ashfaq - Creative Head" fill className="object-cover" priority />
                </div>
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -left-4 lg:-left-6 bg-white px-5 py-3 rounded-2xl shadow-lg border border-pastel-pink/10">
                <p className="font-serif font-bold text-text-primary leading-none">Zunnash Ashfaq</p>
                <p className="text-[10px] tracking-widest uppercase text-text-muted">7+ Years Experience</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}