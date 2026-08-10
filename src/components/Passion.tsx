// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import AnimatedCard from './AnimatedCard';

// const passionAreas = [
//   {
//     title: 'Compelling Narratives',
//     desc: 'Crafting stories that connect brands with their audiences on a personal level.',
//     icon: '📝',
//     color: 'from-pastel-pink to-pastel-rose',
//   },
//   {
//     title: 'Visual Content',
//     desc: 'Creating scroll-stopping visuals that capture attention and drive engagement.',
//     icon: '📸',
//     color: 'from-pastel-lavender to-pastel-mauve',
//   },
//   {
//     title: 'Campaign Strategy',
//     desc: 'Building campaigns that not only perform but resonate and leave a lasting brand imprint.',
//     icon: '🎯',
//     color: 'from-pastel-blue to-pastel-mint',
//   },
//   {
//     title: 'Brand Connection',
//     desc: 'Focusing on building genuine connections between brands and their audiences.',
//     icon: '💫',
//     color: 'from-pastel-peach to-pastel-coral',
//   },
// ];

// export default function Passion() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   return (
//     <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20">
//       {/* Decorative */}
//       <div className="absolute top-20 left-10 w-64 h-64 bg-pastel-lavender/15 rounded-full blur-3xl" />
//       <div className="absolute bottom-20 right-10 w-80 h-80 bg-pastel-pink/15 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
//           {/* Left Content */}
//           <AnimatedCard direction="left">
//             <div className="space-y-6">
//               <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-pink-light/60 text-xs font-semibold tracking-[0.2em] uppercase text-pastel-rose-dark">
//                 My Passion
//               </span>
//               <h2 className="font-serif text-4xl md:text-5xl font-bold text-text-primary leading-tight">
//                 Driven by <span className="text-gradient italic">Fashion</span> & Creative Vision
//               </h2>
//               <div className="decorative-line" />
//               <p className="text-lg text-text-secondary leading-relaxed">
//                 Driven by a passion for fashion and a sharp visual instinct, I craft PR strategies that
//                 inform, inspire, and leave a lasting brand imprint. From compelling narratives to
//                 scroll-stopping visuals and engaging video content, my approach blends creativity with
//                 purpose.
//               </p>
//               <p className="text-base text-text-muted leading-relaxed">
//                 I focus on building genuine connections between brands and their audiences — creating
//                 campaigns that not only perform but resonate on a personal level.
//               </p>
//             </div>
//           </AnimatedCard>

//           {/* Right: Passion Cards */}
//           <div className="grid grid-cols-2 gap-4">
//             {passionAreas.map((item, i) => (
//               <AnimatedCard key={item.title} delay={i * 0.15}>
//                 <motion.div
//                   whileHover={{ scale: 1.03, y: -5 }}
//                   className={`p-6 rounded-2xl glass-card hover:shadow-pastel-lg transition-all duration-500 h-full ${
//                     i === 1 ? 'mt-8' : i === 3 ? 'mt-8' : ''
//                   }`}
//                 >
//                   <div
//                     className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-xl mb-4`}
//                   >
//                     {item.icon}
//                   </div>
//                   <h3 className="font-serif font-bold text-text-primary mb-2">{item.title}</h3>
//                   <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
//                 </motion.div>
//               </AnimatedCard>
//             ))}
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

//Passion.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import AnimatedCard from './AnimatedCard';

const passionAreas = [
  {
    title: 'Compelling Narratives',
    desc: 'Crafting stories that connect brands with their audiences on a personal level.',
    icon: '📝',
    color: 'from-pastel-pink to-pastel-rose',
  },
  {
    title: 'Visual Content',
    desc: 'Creating scroll-stopping visuals that capture attention and drive engagement.',
    icon: '📸',
    color: 'from-pastel-lavender to-pastel-mauve',
  },
  {
    title: 'Campaign Strategy',
    desc: 'Building campaigns that not only perform but resonate and leave a lasting brand imprint.',
    icon: '🎯',
    color: 'from-pastel-blue to-pastel-mint',
  },
  {
    title: 'Brand Connection',
    desc: 'Focusing on building genuine connections between brands and their audiences.',
    icon: '💫',
    color: 'from-pastel-peach to-pastel-coral',
  },
];

export default function Passion() {
  const { ref } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20">
      {/* Decorative */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-pastel-lavender/15 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-80 h-80 bg-pastel-pink/15 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <AnimatedCard direction="left">
            <div className="space-y-6">
              <span className="inline-block px-4 py-1.5 rounded-full bg-pastel-pink-light/60 text-xs font-semibold tracking-[0.2em] uppercase text-pastel-rose-dark">
                My Passion
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-bold text-text-primary leading-tight">
                Driven by <span className="text-gradient italic">Fashion</span> & Creative Vision
              </h2>
              <div className="decorative-line" />
              <p className="text-lg text-text-secondary leading-relaxed">
                Driven by a passion for fashion and a sharp visual instinct, I craft PR strategies that
                inform, inspire, and leave a lasting brand imprint. From compelling narratives to
                scroll-stopping visuals and engaging video content, my approach blends creativity with
                purpose.
              </p>
              <p className="text-base text-text-muted leading-relaxed">
                I focus on building genuine connections between brands and their audiences — creating
                campaigns that not only perform but resonate on a personal level.
              </p>
            </div>
          </AnimatedCard>

          {/* Right: Passion Cards */}
          <div className="grid grid-cols-2 gap-4">
            {passionAreas.map((item, i) => (
              <AnimatedCard key={item.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ scale: 1.03, y: -5 }}
                  className={`p-6 rounded-2xl glass-card hover:shadow-pastel-lg transition-all duration-500 h-full ${
                    i === 1 ? 'mt-8' : i === 3 ? 'mt-8' : ''
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center text-xl mb-4`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="font-serif font-bold text-text-primary mb-2">{item.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}