// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const experiences = [
//   {
//     company: 'Rangrasiya',
//     role: 'Creative Head',
//     period: 'Current',
//     color: 'from-pastel-pink to-pastel-rose',
//     borderColor: 'border-pastel-pink/40',
//     current: true,
//     responsibilities: [
//       'Lead the brand\'s creative direction from ideation to final delivery',
//       'Oversee complete shoot planning, concept development & visual storytelling',
//       'Creative direction of brand exhibitions and collection launches',
//       'Collaborate with leading actresses for on-air brand placements',
//       'Manage event concepts, visual styling & atmosphere curation',
//       'Influencer and press engagement for events',
//     ],
//     highlights: ['Campaign Direction', 'Event Management', 'Celebrity Collaborations', 'Visual Storytelling'],
//   },
//   {
//     company: 'Faiza Faisal by Ittehad',
//     role: 'PR & Marketing Manager',
//     period: 'Previous',
//     color: 'from-pastel-lavender to-pastel-mauve',
//     borderColor: 'border-pastel-lavender/40',
//     current: false,
//     responsibilities: [
//       'Oversee all public-facing communication and brand visibility',
//       'Develop seasonal PR campaigns and influencer collaborations',
//       'Lead creative direction and full execution of all brand shoots',
//       'Plan and manage brand exhibitions and launch events',
//       'Handle press outreach and media relations',
//       'Manage production teams and ensure high-quality visual delivery',
//     ],
//     highlights: ['Seasonal Campaigns', 'Brand Shoots', 'Exhibition Planning', 'Press Outreach'],
//   },
//   {
//     company: 'Khas Stores',
//     role: 'PR Manager',
//     period: 'Previous',
//     color: 'from-pastel-blue to-pastel-mint',
//     borderColor: 'border-pastel-blue/40',
//     current: false,
//     responsibilities: [
//       'Lead strategic communications and digital campaigns',
//       'Manage influencer collaborations to enhance brand visibility',
//       'Oversee daily content production and live sessions',
//       'Plan and execute collection launches and store openings',
//       'Collaborate with renowned actresses for on-air product placements',
//       'Build strong media relations across fashion and retail',
//     ],
//     highlights: ['Strategic Communications', 'Store Openings', 'Live Sessions', 'Media Relations'],
//   },
//   {
//     company: 'Websoftic Agency',
//     role: 'PR Manager',
//     period: '2023',
//     color: 'from-pastel-peach to-pastel-coral',
//     borderColor: 'border-pastel-peach/40',
//     current: false,
//     responsibilities: [
//       'Managed PR campaigns for international and Pakistani brands',
//       'Handled brands including Orior Cosmetics, Kinaari PK, Eco Thread, Asim Jofa, Hush Puppies',
//       'Created Pinterest & Instagram content strategies',
//       'Conducted prospect outreach and social media engagement',
//       'Headed strategy meetings and administrative multitasking',
//     ],
//     highlights: ['International Brands', 'Multi-brand Management', 'Strategy Development'],
//   },
// ];

// export default function Experience() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

//   return (
//     <section id="experience" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
//       <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pastel-pink/8 rounded-full blur-3xl" />
//       <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-pastel-lavender/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Career"
//           title="Work Experience"
//           description="With a passion for pushing boundaries and a relentless pursuit of excellence, I have cultivated my skills over 4+ years in PR & creative direction."
//         />

//         <div ref={ref} className="space-y-8">
//           {experiences.map((exp, i) => (
//             <AnimatedCard key={exp.company} delay={i * 0.15}>
//               <motion.div
//                 whileHover={{ y: -3 }}
//                 className={`relative p-8 rounded-3xl glass-card border ${exp.borderColor} hover:shadow-pastel-lg transition-all duration-500 overflow-hidden`}
//               >
//                 {/* Current badge */}
//                 {exp.current && (
//                   <div className="absolute top-6 right-6">
//                     <span className="px-3 py-1.5 rounded-full bg-pastel-mint/60 text-xs font-semibold text-green-700 border border-pastel-mint animate-pulse">
//                       ● Current
//                     </span>
//                   </div>
//                 )}

//                 {/* Gradient accent */}
//                 <div
//                   className={`absolute top-0 left-0 w-1.5 h-full rounded-l-3xl bg-gradient-to-b ${exp.color}`}
//                 />

//                 <div className="ml-4">
//                   {/* Header */}
//                   <div className="flex flex-wrap items-center gap-3 mb-4">
//                     <div
//                       className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center`}
//                     >
//                       <span className="text-white font-serif font-bold text-lg">
//                         {exp.company[0]}
//                       </span>
//                     </div>
//                     <div>
//                       <h3 className="font-serif text-2xl font-bold text-text-primary">{exp.company}</h3>
//                       <p className="text-sm text-text-muted">
//                         {exp.role} · {exp.period}
//                       </p>
//                     </div>
//                   </div>

//                   {/* Responsibilities */}
//                   <div className="grid md:grid-cols-2 gap-3 mb-6">
//                     {exp.responsibilities.map((resp, j) => (
//                       <motion.div
//                         key={j}
//                         initial={{ opacity: 0 }}
//                         animate={inView ? { opacity: 1 } : {}}
//                         transition={{ delay: 0.3 + j * 0.05 }}
//                         className="flex items-start gap-2"
//                       >
//                         <span className="text-pastel-pink-dark mt-1 text-xs">✦</span>
//                         <span className="text-sm text-text-secondary leading-relaxed">{resp}</span>
//                       </motion.div>
//                     ))}
//                   </div>

//                   {/* Highlight tags */}
//                   <div className="flex flex-wrap gap-2">
//                     {exp.highlights.map((tag) => (
//                       <span
//                         key={tag}
//                         className="px-3 py-1 rounded-full text-xs font-medium bg-pastel-cream-dark/80 text-text-secondary"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>

//         {/* Mentorship section */}
//         <AnimatedCard delay={0.3} className="mt-12">
//           <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-lavender-light/40 via-pastel-pink-light/40 to-pastel-blue-light/40 border border-white/60">
//             <div className="flex flex-col md:flex-row items-center gap-6">
//               <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pastel-lavender to-pastel-pink flex items-center justify-center text-3xl shrink-0">
//                 🎓
//               </div>
//               <div>
//                 <h3 className="font-serif text-xl font-bold text-text-primary mb-2">
//                   PR Mentorship & Team Building
//                 </h3>
//                 <p className="text-sm text-text-secondary leading-relaxed">
//                   I&apos;ve actively trained and mentored PR and marketing interns — introducing them to the
//                   dynamics of influencer outreach, media relations, content planning, and real-time brand
//                   communication. My goal is to pass on practical, hands-on knowledge and shape future
//                   professionals with a strong foundation in strategic, result-driven PR.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </AnimatedCard>
//       </div>
//     </section>
//   );
// }



// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { GraduationCap } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const experiences = [
//   {
//     company: 'Rangrasiya',
//     role: 'Creative Head',
//     period: '2025 – Present',
//     color: 'from-pastel-pink to-pastel-rose',
//     borderColor: 'border-pastel-pink/40',
//     current: true,
//     responsibilities: [
//       "Lead the brand's creative direction from ideation to final delivery",
//       'Oversee complete shoot planning, concept development & visual storytelling',
//       'Creative direction of brand exhibitions and collection launches',
//       'Collaborate with leading actresses for on-air brand placements',
//       'Manage event concepts, visual styling & atmosphere curation',
//       'Influencer and press engagement for events',
//     ],
//     highlights: ['Campaign Direction', 'Event Management', 'Celebrity Collaborations', 'Visual Storytelling'],
//   },
//   {
//     company: 'Faiza Faisal by Ittehad',
//     role: 'Marketing & PR Specialist',
//     period: '2023 – 2025',
//     color: 'from-pastel-lavender to-pastel-mauve',
//     borderColor: 'border-pastel-lavender/40',
//     current: false,
//     responsibilities: [
//       'Oversee all public-facing communication and brand visibility',
//       'Develop seasonal PR campaigns and influencer collaborations',
//       'Lead creative direction and full execution of all brand shoots',
//       'Plan and manage brand exhibitions and launch events',
//       'Handle press outreach and media relations',
//       'Manage production teams and ensure high-quality visual delivery',
//     ],
//     highlights: ['Seasonal Campaigns', 'Brand Shoots', 'Exhibition Planning', 'Press Outreach'],
//   },
//   {
//     company: 'Khas Stores',
//     role: 'Marketing & PR Officer',
//     period: '2022 – 2023',
//     color: 'from-pastel-blue to-pastel-mint',
//     borderColor: 'border-pastel-blue/40',
//     current: false,
//     responsibilities: [
//       'Lead strategic communications and digital campaigns',
//       'Manage influencer collaborations to enhance brand visibility',
//       'Oversee daily content production and live sessions',
//       'Plan and execute collection launches and store openings',
//       'Collaborate with renowned actresses for on-air product placements',
//       'Build strong media relations across fashion and retail',
//     ],
//     highlights: ['Strategic Communications', 'Store Openings', 'Live Sessions', 'Media Relations'],
//   },
//   {
//     company: 'Websoftic Agency',
//     role: 'Social Media PR Manager',
//     period: '2020 – 2022',
//     color: 'from-pastel-peach to-pastel-coral',
//     borderColor: 'border-pastel-peach/40',
//     current: false,
//     responsibilities: [
//       'Managed PR campaigns for international and Pakistani brands',
//       'Handled brands including Orior Cosmetics, Kinaari PK, Eco Thread, Asim Jofa, Hush Puppies',
//       'Created Pinterest & Instagram content strategies',
//       'Conducted prospect outreach and social media engagement',
//       'Headed strategy meetings and administrative multitasking',
//     ],
//     highlights: ['International Brands', 'Multi-brand Management', 'Strategy Development'],
//   },
// ];

// export default function Experience() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

//   return (
//     <section id="experience" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
//       <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pastel-pink/8 rounded-full blur-3xl" />
//       <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-pastel-lavender/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Career"
//           title="Work Experience"
//           description="Seven years directing creative for Pakistani fashion and apparel — from independent consulting through senior in-house creative leadership."
//         />

//         <div ref={ref} className="space-y-8">
//           {experiences.map((exp, i) => (
//             <AnimatedCard key={exp.company} delay={i * 0.15}>
//               <motion.div whileHover={{ y: -3 }} className={`relative p-8 rounded-3xl glass-card border ${exp.borderColor} hover:shadow-pastel-lg transition-all duration-500 overflow-hidden`}>
//                 {exp.current && (
//                   <div className="absolute top-6 right-6">
//                     <span className="px-3 py-1.5 rounded-full bg-pastel-mint/60 text-xs font-semibold text-green-700 border border-pastel-mint">
//                       ● Current
//                     </span>
//                   </div>
//                 )}

//                 <div className={`absolute top-0 left-0 w-1.5 h-full rounded-l-3xl bg-gradient-to-b ${exp.color}`} />

//                 <div className="ml-4">
//                   <div className="flex flex-wrap items-center gap-3 mb-4">
//                     <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center`}>
//                       <span className="text-white font-serif font-bold text-lg">{exp.company[0]}</span>
//                     </div>
//                     <div>
//                       <h3 className="font-serif text-2xl font-bold text-text-primary">{exp.company}</h3>
//                       <p className="text-sm text-text-muted">{exp.role} · {exp.period}</p>
//                     </div>
//                   </div>

//                   <div className="grid md:grid-cols-2 gap-3 mb-6">
//                     {exp.responsibilities.map((resp, j) => (
//                       <motion.div key={j} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 + j * 0.05 }} className="flex items-start gap-2">
//                         <span className="w-1.5 h-1.5 rounded-full bg-pastel-pink-dark mt-1.5 shrink-0" />
//                         <span className="text-sm text-text-secondary leading-relaxed">{resp}</span>
//                       </motion.div>
//                     ))}
//                   </div>

//                   <div className="flex flex-wrap gap-2">
//                     {exp.highlights.map((tag) => (
//                       <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-pastel-cream-dark/80 text-text-secondary">
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>

//         <AnimatedCard delay={0.3} className="mt-12">
//           <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-lavender-light/40 via-pastel-pink-light/40 to-pastel-blue-light/40 border border-white/60">
//             <div className="flex flex-col md:flex-row items-center gap-6">
//               <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pastel-lavender to-pastel-pink flex items-center justify-center shrink-0">
//                 <GraduationCap size={26} strokeWidth={1.5} className="text-white" />
//               </div>
//               <div>
//                 <h3 className="font-serif text-xl font-bold text-text-primary mb-2">
//                   PR Mentorship & Team Building
//                 </h3>
//                 <p className="text-sm text-text-secondary leading-relaxed">
//                   Trained and mentored PR and marketing interns since {/* CONFIRM YEAR */}2022 — introducing them
//                   to influencer outreach, media relations, content planning, and real-time brand
//                   communication.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </AnimatedCard>
//       </div>
//     </section>
//   );
// }


//Experience.tsx
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const experiences = [
  {
    company: 'Rangrasiya',
    role: 'Creative Head',
    period: '2025 – 2026', // TODO: confirm your actual end date
    color: 'from-pastel-pink to-pastel-rose',
    borderColor: 'border-pastel-pink/40',
    responsibilities: [
      "Lead the brand's creative direction from ideation to final delivery",
      'Oversee complete shoot planning, concept development & visual storytelling',
      'Creative direction of brand exhibitions and collection launches',
      'Collaborate with leading actresses for on-air brand placements',
      'Manage event concepts, visual styling & atmosphere curation',
      'Influencer and press engagement for events',
    ],
    highlights: ['Campaign Direction', 'Event Management', 'Celebrity Collaborations', 'Visual Storytelling'],
  },
  {
    company: 'Faiza Faisal by Ittehad',
    role: 'Marketing & PR Specialist',
    period: '2023 – 2025',
    color: 'from-pastel-lavender to-pastel-mauve',
    borderColor: 'border-pastel-lavender/40',
    responsibilities: [
      'Oversee all public-facing communication and brand visibility',
      'Develop seasonal PR campaigns and influencer collaborations',
      'Lead creative direction and full execution of all brand shoots',
      'Plan and manage brand exhibitions and launch events',
      'Handle press outreach and media relations',
      'Manage production teams and ensure high-quality visual delivery',
    ],
    highlights: ['Seasonal Campaigns', 'Brand Shoots', 'Exhibition Planning', 'Press Outreach'],
  },
  {
    company: 'Khas Stores',
    role: 'Marketing & PR Officer',
    period: '2022 – 2023',
    color: 'from-pastel-blue to-pastel-mint',
    borderColor: 'border-pastel-blue/40',
    responsibilities: [
      'Lead strategic communications and digital campaigns',
      'Manage influencer collaborations to enhance brand visibility',
      'Oversee daily content production and live sessions',
      'Plan and execute collection launches and store openings',
      'Collaborate with renowned actresses for on-air product placements',
      'Build strong media relations across fashion and retail',
    ],
    highlights: ['Strategic Communications', 'Store Openings', 'Live Sessions', 'Media Relations'],
  },
  {
    company: 'Websoftic Agency',
    role: 'Social Media PR Manager',
    period: '2020 – 2022',
    color: 'from-pastel-peach to-pastel-coral',
    borderColor: 'border-pastel-peach/40',
    responsibilities: [
      'Managed PR campaigns for international and Pakistani brands',
      'Handled brands including Orior Cosmetics, Kinaari PK, Eco Thread, Asim Jofa, Hush Puppies',
      'Created Pinterest & Instagram content strategies',
      'Conducted prospect outreach and social media engagement',
      'Headed strategy meetings and administrative multitasking',
    ],
    highlights: ['International Brands', 'Multi-brand Management', 'Strategy Development'],
  },
];

export default function Experience() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
      <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-pastel-pink/8 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-[400px] h-[400px] bg-pastel-lavender/8 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          subtitle="Career"
          title="Work Experience"
          description="Seven years directing creative for Pakistani fashion and apparel — from independent consulting through senior in-house creative leadership."
        />

        <div ref={ref} className="space-y-8">
          {experiences.map((exp, i) => (
            <AnimatedCard key={exp.company} delay={i * 0.15}>
              <motion.div whileHover={{ y: -3 }} className={`relative p-8 rounded-3xl glass-card border ${exp.borderColor} hover:shadow-pastel-lg transition-all duration-500 overflow-hidden`}>
                <div className={`absolute top-0 left-0 w-1.5 h-full rounded-l-3xl bg-gradient-to-b ${exp.color}`} />

                <div className="ml-4">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center`}>
                      <span className="text-white font-serif font-bold text-lg">{exp.company[0]}</span>
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl font-bold text-text-primary">{exp.company}</h3>
                      <p className="text-sm text-text-muted">{exp.role} · {exp.period}</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-3 mb-6">
                    {exp.responsibilities.map((resp, j) => (
                      <motion.div key={j} initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.3 + j * 0.05 }} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-pastel-pink-dark mt-1.5 shrink-0" />
                        <span className="text-sm text-text-secondary leading-relaxed">{resp}</span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exp.highlights.map((tag) => (
                      <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-pastel-cream-dark/80 text-text-secondary">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>

        <AnimatedCard delay={0.3} className="mt-12">
          <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-lavender-light/40 via-pastel-pink-light/40 to-pastel-blue-light/40 border border-white/60">
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pastel-lavender to-pastel-pink flex items-center justify-center shrink-0">
                <GraduationCap size={26} strokeWidth={1.5} className="text-white" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-bold text-text-primary mb-2">
                  PR Mentorship & Team Building
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Trained and mentored PR and marketing interns since 2022 — introducing them
                  to influencer outreach, media relations, content planning, and real-time brand
                  communication.
                </p>
              </div>
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}