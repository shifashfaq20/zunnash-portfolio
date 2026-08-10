// 'use client';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import Image from 'next/image';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const highlights = [
//   { icon: '🎨', label: 'Creative Direction', desc: 'Concept to final delivery' },
//   { icon: '📢', label: 'PR Strategy', desc: 'Media visibility & crisis comm.' },
//   { icon: '🤝', label: 'Influencer Marketing', desc: '15+ partners per campaign' },
//   { icon: '📱', label: 'Digital Storytelling', desc: 'Social & content strategy' },
// ];

// export default function About() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   return (
//     <section id="about" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
//       <div className="absolute bottom-0 left-0 w-80 h-80 bg-pastel-lavender/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Introduction" title="About Me" />
//         <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

//           {/* LEFT: SINGLE PICTURE */}
//           <AnimatedCard direction="left" className="relative">
//             <div className="relative">
//               <div className="absolute -inset-4 bg-gradient-to-br from-pastel-pink/30 via-pastel-lavender/20 to-pastel-blue/30 rounded-3xl blur-sm" />
//               <div className="relative bg-white rounded-3xl p-3 shadow-pastel">
//                 {/* Main Picture */}
//                 <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-pastel-pink-light to-pastel-lavender-light">
//                   <Image
//                     src="/profile/profile-1.jpg"
//                     alt="Zunnash Ashfaq"
//                     fill
//                     sizes="(max-width: 1024px) 100vw, 50vw"
//                     className="object-cover"
//                     priority
//                   />
//                 </div>

//                 {/* Name Tag */}
//                 <div className="absolute -bottom-4 left-6 lg:left-8 bg-white px-5 py-3 rounded-2xl shadow-lg border border-pastel-pink/10">
//                   <h3 className="font-serif font-bold text-text-primary leading-none">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-widest uppercase text-text-muted">Creative &amp; Marketing Head</p>
//                 </div>
//               </div>

//               {/* Stats below picture */}
//               <div className="grid grid-cols-3 gap-3 mt-10">
//                 {[
//                   { num: '7+', label: 'Years Exp.' },
//                   { num: '15+', label: 'Partners' },
//                   { num: '2.1M+', label: 'Reach' },
//                 ].map((stat) => (
//                   <div key={stat.label} className="text-center p-3 glass-card rounded-xl">
//                     <div className="font-serif text-xl font-bold text-gradient">{stat.num}</div>
//                     <div className="text-xs text-text-muted">{stat.label}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </AnimatedCard>

//           {/* RIGHT: CONTENT */}
//           <AnimatedCard direction="right">
//             <div className="space-y-6">
//               <div className="inline-block px-4 py-1.5 rounded-full bg-pastel-lavender-light/60 text-xs font-semibold tracking-widest uppercase text-pastel-lavender-dark">
//                 Creative and Marketing Head
//               </div>
//               <p className="text-lg text-text-secondary leading-relaxed">
//                 Creative Marketing Head specialising in womenswear, with seven years directing campaigns for leading Pakistani apparel brands. Own the full creative pipeline — concept, casting, styling, shoot direction and post-production.
//               </p>
//               <p className="text-base text-text-muted leading-relaxed">
//                 Lead PR and media relations end to end, from launch coverage and press events to crisis communication. Recent collaborations include{' '}
//                 <span className="font-semibold text-text-primary">Hania Aamir, Yumna Zaidi, KenDoll, Hina Afridi,Ahsan Khan and Dananeer Mobeen</span>, alongside creator programmes spanning 15+ partners per campaign.
//               </p>
//               <div className="grid grid-cols-2 gap-4 pt-2">
//                 {highlights.map((item, i) => (
//                   <motion.div
//                     key={item.label}
//                     initial={{ opacity: 0, y: 20 }}
//                     animate={inView ? { opacity: 1, y: 0 } : {}}
//                     transition={{ delay: 0.3 + i * 0.1 }}
//                     className="p-4 glass-card rounded-2xl hover-lift"
//                   >
//                     <span className="text-2xl mb-2 block">{item.icon}</span>
//                     <h4 className="font-serif font-semibold text-sm mb-1">{item.label}</h4>
//                     <p className="text-xs text-text-muted">{item.desc}</p>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }


// 'use client';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import Image from 'next/image';
// import { Palette, Megaphone, Users, Smartphone } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const highlights = [
//   { Icon: Palette, label: 'Creative Direction', desc: 'Concept to final delivery' },
//   { Icon: Megaphone, label: 'PR Strategy', desc: 'Media visibility & crisis comm.' },
//   { Icon: Users, label: 'Influencer Marketing', desc: '15+ partners per campaign' },
//   { Icon: Smartphone, label: 'Digital Storytelling', desc: 'Social & content strategy' },
// ];

// export default function About() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   return (
//     <section id="about" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
//       <div className="absolute bottom-0 left-0 w-80 h-80 bg-pastel-lavender/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Introduction" title="About Me" />
//         <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

//           <AnimatedCard direction="left" className="relative">
//             <div className="relative">
//               <div className="absolute -inset-4 bg-gradient-to-br from-pastel-pink/30 via-pastel-lavender/20 to-pastel-blue/30 rounded-3xl blur-sm" />
//               <div className="relative bg-white rounded-3xl p-3 shadow-pastel">
//                 <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-pastel-pink-light to-pastel-lavender-light">
//                   <Image src="/profile/profile-1.jpg" alt="Zunnash Ashfaq" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
//                 </div>
//                 <div className="absolute -bottom-4 left-6 lg:left-8 bg-white px-5 py-3 rounded-2xl shadow-lg border border-pastel-pink/10">
//                   <h3 className="font-serif font-bold text-text-primary leading-none">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-widest uppercase text-text-muted">Creative Marketing Head</p>
//                 </div>
//               </div>

//               <div className="grid grid-cols-3 gap-3 mt-10">
//                 {[
//                   { num: '7+', label: 'Years Exp.' },
//                   { num: '15+', label: 'Partners' },
//                   { num: '6', label: 'Celebrity Campaigns' },
//                 ].map((stat) => (
//                   <div key={stat.label} className="text-center p-3 glass-card rounded-xl">
//                     <div className="font-serif text-xl font-bold text-gradient">{stat.num}</div>
//                     <div className="text-xs text-text-muted">{stat.label}</div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </AnimatedCard>

//           <AnimatedCard direction="right">
//             <div className="space-y-6">
//               <div className="inline-block px-4 py-1.5 rounded-full bg-pastel-lavender-light/60 text-xs font-semibold tracking-widest uppercase text-pastel-lavender-dark">
//                 Creative Marketing Head
//               </div>
//               <p className="text-lg text-text-secondary leading-relaxed">
//                 Creative Marketing Head specialising in womenswear, with seven years directing campaigns for leading Pakistani apparel brands. Own the full creative pipeline — concept, casting, styling, shoot direction and post-production.
//               </p>
//               <p className="text-base text-text-muted leading-relaxed">
//                 Lead PR and media relations end to end, from launch coverage and press events to crisis communication. Recent collaborations include{' '}
//                 <span className="font-semibold text-text-primary">Hania Aamir, Yumna Zaidi, KenDoll, Hina Afridi, Ahsan Khan and Dananeer Mobeen</span>, alongside creator programmes spanning 15+ partners per campaign.
//               </p>
//               <div className="grid grid-cols-2 gap-4 pt-2">
//                 {highlights.map((item, i) => (
//                   <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }} className="p-4 glass-card rounded-2xl hover-lift">
//                     <item.Icon size={22} strokeWidth={1.5} className="mb-2 text-pastel-rose-dark" />
//                     <h4 className="font-serif font-semibold text-sm mb-1">{item.label}</h4>
//                     <p className="text-xs text-text-muted">{item.desc}</p>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }



//About.tsx
'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { Palette, Megaphone, Users, Smartphone } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const highlights = [
  { Icon: Palette, label: 'Creative Direction', desc: 'Concept to final delivery' },
  { Icon: Megaphone, label: 'PR Strategy', desc: 'Media visibility & crisis comm.' },
  { Icon: Users, label: 'Influencer Marketing', desc: '15+ partners per campaign' },
  { Icon: Smartphone, label: 'Digital Storytelling', desc: 'Social & content strategy' },
];

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="about" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-pink/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-pastel-lavender/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle subtitle="Introduction" title="About Me" />
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">

          <AnimatedCard direction="left" className="relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-pastel-pink/30 via-pastel-lavender/20 to-pastel-blue/30 rounded-3xl blur-sm" />
              <div className="relative bg-white rounded-3xl p-3 shadow-pastel">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-pastel-pink-light to-pastel-lavender-light">
                  <Image src="/profile/profile-1.jpg" alt="Zunnash Ashfaq" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority />
                </div>
                <div className="absolute -bottom-4 left-6 lg:left-8 bg-white px-5 py-3 rounded-2xl shadow-lg border border-pastel-pink/10">
                  <h3 className="font-serif font-bold text-text-primary leading-none">Zunnash Ashfaq</h3>
                  <p className="text-[10px] tracking-widest uppercase text-text-muted">Creative Marketing Head</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 mt-10">
                {[
                  { num: '6+', label: 'Years Exp.' },
                  { num: '40+', label: 'Partners' },
                  { num: '50+', label: 'Celebrity Campaigns' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center p-3 glass-card rounded-xl">
                    <div className="font-serif text-xl font-bold text-gradient">{stat.num}</div>
                    <div className="text-xs text-text-muted">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard direction="right">
            <div className="space-y-6">
              <div className="inline-block px-4 py-1.5 rounded-full bg-pastel-lavender-light/60 text-xs font-semibold tracking-widest uppercase text-pastel-lavender-dark">
                Creative Marketing Head
              </div>
              <p className="text-lg text-text-secondary leading-relaxed">
                Creative Marketing Head specialising in womenswear, with seven years directing campaigns for leading Pakistani apparel brands. Own the full creative pipeline — concept, casting, styling, shoot direction and post-production.
              </p>
              <p className="text-base text-text-muted leading-relaxed">
                Lead PR and media relations end to end, from launch coverage and press events to crisis communication. Recent collaborations include{' '}
                <span className="font-semibold text-text-primary">Hania Aamir, Yumna Zaidi, KenDoll, Hina Afridi, Ahsan Khan and Dananeer Mobeen</span>, alongside creator programmes spanning 15+ partners per campaign.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                {highlights.map((item, i) => (
                  <motion.div key={item.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.3 + i * 0.1 }} className="p-4 glass-card rounded-2xl hover-lift">
                    <item.Icon size={22} strokeWidth={1.5} className="mb-2 text-pastel-rose-dark" />
                    <h4 className="font-serif font-semibold text-sm mb-1">{item.label}</h4>
                    <p className="text-xs text-text-muted">{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}