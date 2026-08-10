
// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import Image from 'next/image';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const celebrityCampaigns = [
//   {
//     name: 'Hania Aamir',
//     collection: 'Eid Collection — Rangrasiya 2026',
//     desc: 'Led outreach, directed shoot from concept to final edit across film, lookbook & social.',
//     image: '/celebrities/hania-aamir.jpg',
//   },
//   {
//     name: 'Yumna Zaidi',
//     collection: 'Summer Florence — Rangrasiya 2026',
//     desc: 'Directed creative concept, styling, art direction & post-production.',
//     image: '/celebrities/yumna-zaidi.jpg',
//   },
//   {
//     name: 'Dananeer Mobeen',
//     collection: 'Summer Casuals — Rangrasiya 2026',
//     desc: 'Concept for younger digital-first audience, managed briefing & deliverables.',
//     image: '/celebrities/dananeer.jpg',
//   },
//   {
//     name: 'Ken Doll',
//     collection: 'Wedding Formals — Rangrasiya 2026',
//     desc: 'Directed Premium/summer campaign, managing shoot & styling direction.',
//     image: '/celebrities/KenDoll.jpg',
//   },
// ];

// const influencers = [
//   'Kainat Faisal','Ken Doll','Esra','Laraib Rahim','Jannat Mirza','Laraib Khalid','Nawal Saeed','Shanzaay Sheikh','Roomi Bajwa','Ayesha Kashif','Aleezeh Rahim','Kompal Iqbal','Zarnab Fatima','Dua Amjad','Areesha Sultan',
// ];

// const collabTypes = [
//   { title: 'Fashion Styling', desc: 'Campaign-specific styling and visual direction.', icon: '👗', color: 'bg-pastel-pink-light' },
//   { title: 'Makeup Features', desc: 'Beauty collaborations showcasing brand products.', icon: '💄', color: 'bg-pastel-lavender-light' },
//   { title: 'Skincare Reels', desc: 'Engaging short-form content for skincare.', icon: '✨', color: 'bg-pastel-blue-light' },
//   { title: 'Textile Storytelling', desc: 'Narrative-driven campaigns for fashion brands.', icon: '🧵', color: 'bg-pastel-peach-light' },
// ];

// export default function Collaborations() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

//   return (
//     <section id="collaborations" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
      
//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Partnerships"
//           title="Celebrity Campaigns & Collaborations"
//           description="From styling to campaign direction, I've had the privilege of collaborating with top-tier talent across fashion, beauty, and lifestyle."
//         />

//         <div ref={ref}>
//           {/* 4 CELEBRITY MOCKUPS - LIGHT THEME */}
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
//             {celebrityCampaigns.map((item, i) => (
//               <AnimatedCard key={item.name} delay={i * 0.1}>
//                 <motion.div whileHover={{ y: -8 }} className="group bg-white rounded-[1.8rem] p-2.5 shadow-sm hover:shadow-pastel-lg transition-all duration-300 border border-pastel-pink/10">
//                   <div className="relative aspect-[4/5] rounded-[1.4rem] overflow-hidden bg-gradient-to-br from-pastel-pink-light/20 to-pastel-lavender-light/20">
//                     <div className="absolute top-3 left-3 z-10 flex gap-1.5">
//                       <span className="w-2 h-2 rounded-full bg-pastel-pink/60"></span>
//                       <span className="w-2 h-2 rounded-full bg-pastel-lavender/60"></span>
//                       <span className="w-2 h-2 rounded-full bg-pastel-blue/60"></span>
//                     </div>
//                     <Image 
//                       src={item.image} 
//                       alt={item.name}
//                       fill
//                       sizes="(max-width:768px) 100vw, 25vw"
//                       className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
//                     />
//                     <div className="absolute bottom-2 left-2 right-2 p-2.5 bg-white/95 backdrop-blur rounded-xl opacity-0 group-hover:opacity-100 transition-opacity">
//                       <p className="text-[10px] font-bold text-text-primary leading-tight">{item.collection}</p>
//                     </div>
//                   </div>
//                   <div className="p-4 pb-2">
//                     <h3 className="font-serif font-bold text-text-primary">{item.name}</h3>
//                     <p className="text-[10px] text-pastel-lavender-dark font-semibold tracking-wide uppercase mt-1">{item.collection}</p>
//                     <p className="text-xs text-text-muted leading-relaxed mt-2">{item.desc}</p>
//                   </div>
//                 </motion.div>
//               </AnimatedCard>
//             ))}
//           </div>

//           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
//             {collabTypes.map((type, i) => (
//               <AnimatedCard key={type.title} delay={i * 0.1}>
//                 <motion.div whileHover={{ scale: 1.05, y: -5 }} className="p-6 glass-card rounded-2xl text-center h-full">
//                   <div className={`w-14 h-14 ${type.color} rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl`}>{type.icon}</div>
//                   <h3 className="font-serif font-bold text-text-primary text-sm mb-2">{type.title}</h3>
//                   <p className="text-xs text-text-muted leading-relaxed">{type.desc}</p>
//                 </motion.div>
//               </AnimatedCard>
//             ))}
//           </div>

//           <AnimatedCard delay={0.3}>
//             <div className="p-8 glass-card rounded-3xl">
//               <h3 className="font-serif text-2xl font-bold text-text-primary mb-6 text-center">Notable <span className="text-gradient">Collaborations</span></h3>
//               <div className="flex flex-wrap justify-center gap-3">
//                 {influencers.map((name, i) => (
//                   <motion.span key={name} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }} className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pastel-pink-light/60 to-pastel-lavender-light/60 text-text-secondary border border-pastel-pink/20">
//                     {name}
//                   </motion.span>
//                 ))}
//                 <span className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pastel-lavender-light/60 to-pastel-blue-light/60 text-text-muted italic">& many more...</span>
//               </div>
//             </div>
//           </AnimatedCard>

//         </div>
//       </div>
//     </section>
//   );
// }


//Collaborations.tsx 
'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shirt, Sparkles, Video, Layers } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const influencers = [
  'Kainat Faisal', 'Ken Doll', 'Esra', 'Laraib Rahim', 'Jannat Mirza', 'Laraib Khalid',
  'Nawal Saeed', 'Shanzaay Sheikh', 'Hira Bleeh', 'Alishbah Anjum', 'Mahnoor',
  'Komal Iqbal', 'Zarnab Fatima', 'Dua Amjad', 'Abeer Asad',
];

const collabTypes = [
  { title: 'Fashion Styling', desc: 'Campaign-specific styling and visual direction.', Icon: Shirt, color: 'bg-pastel-pink-light' },
  { title: 'Makeup Features', desc: 'Beauty collaborations showcasing brand products.', Icon: Sparkles, color: 'bg-pastel-lavender-light' },
  { title: 'Reels & Short-Form', desc: 'Engaging short-form content for product launches.', Icon: Video, color: 'bg-pastel-blue-light' },
  { title: 'Textile Storytelling', desc: 'Narrative-driven campaigns for fashion brands.', Icon: Layers, color: 'bg-pastel-peach-light' },
];

export default function Collaborations() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section id="collaborations" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          subtitle="Partnerships"
          title="Influencer & Content Collaborations"
          description="Talent partnerships across fashion, beauty, and lifestyle — from micro-influencer seeding to content-driven campaigns."
        />

        <div ref={ref}>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
            {collabTypes.map((type, i) => (
              <AnimatedCard key={type.title} delay={i * 0.1}>
                <motion.div whileHover={{ scale: 1.05, y: -5 }} className="p-6 glass-card rounded-2xl text-center h-full">
                  <div className={`w-14 h-14 ${type.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <type.Icon size={24} strokeWidth={1.5} className="text-text-primary" />
                  </div>
                  <h3 className="font-serif font-bold text-text-primary text-sm mb-2">{type.title}</h3>
                  <p className="text-xs text-text-muted leading-relaxed">{type.desc}</p>
                </motion.div>
              </AnimatedCard>
            ))}
          </div>

          <AnimatedCard delay={0.3}>
            <div className="p-8 glass-card rounded-3xl">
              <h3 className="font-serif text-2xl font-bold text-text-primary mb-6 text-center">Notable <span className="text-gradient">Collaborations</span></h3>
              <div className="flex flex-wrap justify-center gap-3">
                {influencers.map((name, i) => (
                  <motion.span key={name} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }} className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pastel-pink-light/60 to-pastel-lavender-light/60 text-text-secondary border border-pastel-pink/20">
                    {name}
                  </motion.span>
                ))}
                <span className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-pastel-lavender-light/60 to-pastel-blue-light/60 text-text-muted italic">& many more...</span>
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}