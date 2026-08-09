


// 'use client';
// import { useState } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import Image from 'next/image';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const celebrityShoots = [
//   { src: '/celebrity-work/celeb-4.jpg', name: 'Hania Aamir', campaign: 'Rangrasiya - Eid Collection 2026', role: 'Directed Campaign Shoot' },
//   { src: '/celebrity-work/celeb-1.jpg', name: 'Yumna Zaidi', campaign: 'Rangrasiya - Florence Summer 2026', role: 'Creative Direction & Styling' },
//   { src: '/celebrity-work/celeb-2.jpg', name: 'Dananeer Mobeen', campaign: 'Rangrasiya - Summer Casuals 2026', role: 'Concept & Shoot Direction' },
//   { src: '/celebrity-work/celeb-3.jpg', name: 'Hina Afridi', campaign: 'Rangrasiya - Wedding Formals 2026', role: 'Bridal Campaign Direction' },
//   { src: '/celebrity-work/celeb-5.jpg', name: 'Ahsan Khan', campaign: 'Khas Stores - Eid Festive Launch', role: 'On-Set Direction' },
//   { src: '/celebrity-work/celeb-6.jpg', name: 'KenDoll', campaign: 'Rangrasiya- Premium Summer 2026', role: 'PR & Shoot Management' },
// ];

// export default function CelebrityWork() {
//   const [selected, setSelected] = useState<string | null>(null);
//   return (
//     <section id="celebrity-work" className="relative py-12 lg:py-16 overflow-hidden bg-white">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-lavender-light/10" />
//       <div className="absolute top-20 left-0 w-96 h-96 bg-pastel-pink/10 rounded-full blur-3xl" />
      
//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
//         <SectionTitle 
//           subtitle="On-Set With Celebrities" 
//           title="Worked With" 
//           description="Behind the scenes and final campaign moments — directing shoots with leading Pakistani talent from concept to final delivery." 
//         />

//         {/* SMALL & EQUAL - GRID, NOT SCROLL */}
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
//           {celebrityShoots.map((item, i) => (
//             <AnimatedCard key={item.src} delay={i * 0.05}>
//               <motion.div
//                 whileHover={{ y: -4 }}
//                 onClick={() => setSelected(item.src)}
//                 className="group relative bg-white rounded-2xl p-2 shadow-sm hover:shadow-pastel-lg transition-all cursor-pointer border border-pastel-pink/10"
//               >
//                 {i % 2 === 0 && <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-12 h-3 bg-pastel-peach/40 rotate-[-6deg] rounded-sm z-20"></div>}
//                 <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-br from-pastel-pink-light/20 to-pastel-lavender-light/20">
//                   <div className="absolute top-2 left-2 z-10 flex gap-1">
//                     <span className="w-1.5 h-1.5 rounded-full bg-pastel-pink/60"></span>
//                     <span className="w-1.5 h-1.5 rounded-full bg-pastel-lavender/60"></span>
//                     <span className="w-1.5 h-1.5 rounded-full bg-pastel-blue/60"></span>
//                   </div>
//                   <Image 
//                     src={item.src} 
//                     alt={item.name} 
//                     fill 
//                     sizes="280px"
//                     className="object-cover object-top group-hover:scale-105 transition-transform duration-700" 
//                   />
//                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
//                   <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
//                     <p className="text-[9px] tracking-widest uppercase opacity-80">{item.role}</p>
//                     <h3 className="font-serif font-bold text-sm leading-tight">{item.name}</h3>
//                     <p className="text-[11px] opacity-80 mt-0.5 leading-tight line-clamp-2">{item.campaign}</p>
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>
//         <p className="text-center text-xs text-text-muted mt-6">Click any picture to view full size.</p>
//       </div>

//       <AnimatePresence>
//         {selected && (
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 lg:p-10">
//             <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative max-w-3xl w-full h-[80vh]">
//               <Image src={selected} alt="Celebrity Shoot" fill className="object-contain rounded-2xl" />
//               <button onClick={() => setSelected(null)} className="absolute -top-10 right-0 text-white text-2xl">✕ Close</button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }


'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const celebrityShoots = [
  { src: '/celebrity-work/celeb-4.jpg', name: 'Hania Aamir', campaign: 'Rangrasiya · Eid Collection', role: 'Directed Campaign Shoot' },
  { src: '/celebrity-work/celeb-1.jpg', name: 'Yumna Zaidi', campaign: 'Rangrasiya · Florence Summer', role: 'Creative Direction & Styling' },
  { src: '/celebrity-work/celeb-2.jpg', name: 'Dananeer Mobeen', campaign: 'Rangrasiya · Summer Casuals', role: 'Concept & Shoot Direction' },
  { src: '/celebrity-work/celeb-3.jpg', name: 'Hina Afridi', campaign: 'Rangrasiya · Wedding Formals', role: 'Bridal Campaign Direction' },
  { src: '/celebrity-work/celeb-5.jpg', name: 'Ahsan Khan', campaign: 'Khas Stores · Eid Festive Launch', role: 'On-Set Direction' },
  { src: '/celebrity-work/celeb-6.jpg', name: 'KenDoll', campaign: 'Rangrasiya · Premium Summer', role: 'PR & Shoot Management' },
];

export default function CelebrityWork() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section id="celebrity-work" className="relative py-12 lg:py-16 overflow-hidden bg-white">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-lavender-light/10" />
      <div className="absolute top-20 left-0 w-96 h-96 bg-pastel-pink/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <SectionTitle subtitle="Celebrity Campaigns" title="Worked With" description="Directing shoots with leading Pakistani talent from concept to final delivery." />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {celebrityShoots.map((item, i) => (
            <AnimatedCard key={item.src} delay={i * 0.05}>
              <motion.div whileHover={{ y: -4 }} onClick={() => setSelected(item.src)} className="group relative bg-white rounded-2xl p-2 shadow-sm hover:shadow-pastel-lg transition-all cursor-pointer border border-pastel-pink/10">
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-gradient-to-br from-pastel-pink-light/20 to-pastel-lavender-light/20">
                  <Image src={item.src} alt={item.name} fill sizes="280px" className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 text-white">
                    <p className="text-[9px] tracking-widest uppercase opacity-80">{item.role}</p>
                    <h3 className="font-serif font-bold text-sm leading-tight">{item.name}</h3>
                    <p className="text-[11px] opacity-80 mt-0.5 leading-tight line-clamp-2">{item.campaign}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>
        <p className="text-center text-xs text-text-muted mt-6">Click any image to view full size.</p>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 lg:p-10">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative max-w-3xl w-full h-[80vh]">
              <Image src={selected} alt="Celebrity Shoot" fill className="object-contain rounded-2xl" />
              <button onClick={() => setSelected(null)} className="absolute -top-10 right-0 text-white flex items-center gap-1 text-sm">
                <X size={18} /> Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}