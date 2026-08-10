// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const skills = [
//   { name: 'Public Relations', level: 95, color: '#F8C8DC' },
//   { name: 'Influencer Marketing', level: 92, color: '#D5B9F5' },
//   { name: 'Content Creation', level: 90, color: '#B5D8F7' },
//   { name: 'Brand Strategy', level: 88, color: '#FFDAB9' },
//   { name: 'Social Media Management', level: 93, color: '#B5EAD7' },
//   { name: 'Event Management', level: 87, color: '#F2C1D1' },
//   { name: 'Campaign Planning', level: 91, color: '#C9A9D8' },
//   { name: 'Digital Storytelling', level: 89, color: '#FFB5A7' },
// ];

// const softSkills = [
//   { name: 'Leadership', icon: '👑' },
//   { name: 'Communication', icon: '💬' },
//   { name: 'Team Building', icon: '🤝' },
//   { name: 'Creative Thinking', icon: '💡' },
//   { name: 'Problem Solving', icon: '🧩' },
//   { name: 'Time Management', icon: '⏰' },
// ];

// export default function Skills() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   return (
//     <section id="skills" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
//       <div className="absolute top-1/2 right-0 w-72 h-72 bg-pastel-lavender/10 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Expertise"
//           title="Personal Skills"
//           description="I am a Public Relations and Social Media Manager with expertise in content creation, influencer marketing, PR strategy, and branding."
//         />

//         <div ref={ref} className="grid lg:grid-cols-2 gap-16">
//           {/* Skill Bars */}
//           <AnimatedCard direction="left">
//             <div className="space-y-5">
//               <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">
//                 Professional Skills
//               </h3>
//               {skills.map((skill, i) => (
//                 <motion.div
//                   key={skill.name}
//                   initial={{ opacity: 0, x: -30 }}
//                   animate={inView ? { opacity: 1, x: 0 } : {}}
//                   transition={{ delay: i * 0.08 }}
//                   className="group"
//                 >
//                   <div className="flex justify-between mb-2">
//                     <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors">
//                       {skill.name}
//                     </span>
//                     <span className="text-sm font-semibold text-text-muted">{skill.level}%</span>
//                   </div>
//                   <div className="w-full h-2.5 bg-pastel-cream-dark rounded-full overflow-hidden">
//                     <motion.div
//                       initial={{ width: 0 }}
//                       animate={inView ? { width: `${skill.level}%` } : {}}
//                       transition={{ delay: 0.3 + i * 0.1, duration: 1.2, ease: 'easeOut' }}
//                       className="h-full rounded-full relative overflow-hidden"
//                       style={{
//                         background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
//                       }}
//                     >
//                       <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </AnimatedCard>

//           {/* Soft Skills */}
//           <AnimatedCard direction="right">
//             <div>
//               <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">Soft Skills</h3>
//               <div className="grid grid-cols-2 gap-4">
//                 {softSkills.map((skill, i) => (
//                   <motion.div
//                     key={skill.name}
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={inView ? { opacity: 1, scale: 1 } : {}}
//                     transition={{ delay: 0.2 + i * 0.1 }}
//                     whileHover={{ scale: 1.05, y: -3 }}
//                     className="p-5 glass-card rounded-2xl text-center hover:shadow-pastel-lg transition-all duration-300 cursor-default"
//                   >
//                     <span className="text-3xl block mb-3">{skill.icon}</span>
//                     <span className="font-medium text-sm text-text-secondary">{skill.name}</span>
//                   </motion.div>
//                 ))}
//               </div>

//               {/* Key strengths */}
//               <div className="mt-8 p-6 glass-card rounded-2xl">
//                 <h4 className="font-serif font-bold text-text-primary mb-3">Key Strengths</h4>
//                 <div className="flex flex-wrap gap-2">
//                   {[
//                     'PR Strategy',
//                     'Branding',
//                     'Narratives',
//                     'Media Relations',
//                     'Campaign Execution',
//                     'Visual Direction',
//                     'Team Mentoring',
//                     'Analytics',
//                   ].map((tag) => (
//                     <span
//                       key={tag}
//                       className="px-3 py-1.5 rounded-full text-xs font-medium bg-pastel-pink-light/50 text-pastel-rose-dark border border-pastel-pink/30"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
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
// import { Crown, MessageCircle, Users, Lightbulb, Puzzle, Clock } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';
// import { LINKS } from '@/lib/links';

// const capabilities = [
//   'Creative Direction & Concept Development',
//   'PR Strategy & Media Relations',
//   'Influencer Marketing & Talent Management',
//   'Campaign Planning & Execution',
//   'Brand Strategy & Positioning',
//   'Event & Exhibition Direction',
//   'Crisis Communication',
//   'Team Leadership & Mentoring',
// ];

// const softSkills = [
//   { name: 'Leadership', Icon: Crown },
//   { name: 'Communication', Icon: MessageCircle },
//   { name: 'Team Building', Icon: Users },
//   { name: 'Creative Thinking', Icon: Lightbulb },
//   { name: 'Problem Solving', Icon: Puzzle },
//   { name: 'Time Management', Icon: Clock },
// ];

// export default function Skills() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   return (
//     <section id="skills" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
//       <div className="absolute top-1/2 right-0 w-72 h-72 bg-pastel-lavender/10 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Expertise"
//           title="Capabilities"
//           description="Creative direction and PR strategy across fashion, beauty, and lifestyle — full process breakdowns are on Behance."
//         />

//         <div ref={ref} className="grid lg:grid-cols-2 gap-16">
//           <AnimatedCard direction="left">
//             <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">Core Capabilities</h3>
//             <div className="space-y-3">
//               {capabilities.map((cap, i) => (
//                 <motion.div key={cap} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.06 }} className="flex items-center gap-3 py-3 border-b border-pastel-pink/10">
//                   <span className="w-1.5 h-1.5 rounded-full bg-pastel-rose-dark shrink-0" />
//                   <span className="text-sm text-text-secondary">{cap}</span>
//                 </motion.div>
//               ))}
//             </div>
//             <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="inline-block mt-6 text-sm font-medium text-pastel-rose-dark underline underline-offset-4">
//               See full process breakdowns on Behance →
//             </a>
//           </AnimatedCard>

//           <AnimatedCard direction="right">
//             <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">Working Style</h3>
//             <div className="grid grid-cols-2 gap-4">
//               {softSkills.map((skill, i) => (
//                 <motion.div key={skill.name} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.2 + i * 0.08 }} className="p-5 glass-card rounded-2xl text-center">
//                   <skill.Icon size={22} strokeWidth={1.5} className="mx-auto mb-3 text-pastel-lavender-dark" />
//                   <span className="font-medium text-sm text-text-secondary">{skill.name}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }


//Skills.tsx 
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Crown, MessageCircle, Users, Lightbulb, Puzzle, Clock } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';
import { LINKS } from '@/lib/links';

const capabilities = [
  'Creative Direction & Concept Development',
  'PR Strategy & Media Relations',
  'Influencer Marketing & Talent Management',
  'Campaign Planning & Execution',
  'Brand Strategy & Positioning',
  'Event & Exhibition Direction',
  'Crisis Communication',
  'Team Leadership & Mentoring',
];

const softSkills = [
  { name: 'Leadership', Icon: Crown },
  { name: 'Communication', Icon: MessageCircle },
  { name: 'Team Building', Icon: Users },
  { name: 'Creative Thinking', Icon: Lightbulb },
  { name: 'Problem Solving', Icon: Puzzle },
  { name: 'Time Management', Icon: Clock },
];

export default function Skills() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="skills" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-white to-pastel-cream" />
      <div className="absolute top-1/2 right-0 w-72 h-72 bg-pastel-lavender/10 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle
          subtitle="Expertise"
          title="Capabilities"
          description="Creative direction and PR strategy across fashion, beauty, and lifestyle — full process breakdowns are on Behance."
        />

        <div ref={ref} className="grid lg:grid-cols-2 gap-16">
          <AnimatedCard direction="left">
            <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">Core Capabilities</h3>
            <div className="space-y-3">
              {capabilities.map((cap, i) => (
                <motion.div key={cap} initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.06 }} className="flex items-center gap-3 py-3 border-b border-pastel-pink/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-pastel-rose-dark shrink-0" />
                  <span className="text-sm text-text-secondary">{cap}</span>
                </motion.div>
              ))}
            </div>
            <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="inline-block mt-6 text-sm font-medium text-pastel-rose-dark underline underline-offset-4">
              See full process breakdowns on Behance →
            </a>
          </AnimatedCard>

          <AnimatedCard direction="right">
            <h3 className="font-serif text-2xl font-bold text-text-primary mb-8">Working Style</h3>
            <div className="grid grid-cols-2 gap-4">
              {softSkills.map((skill, i) => (
                <motion.div key={skill.name} initial={{ opacity: 0, scale: 0.9 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.2 + i * 0.08 }} className="p-5 glass-card rounded-2xl text-center">
                  <skill.Icon size={22} strokeWidth={1.5} className="mx-auto mb-3 text-pastel-lavender-dark" />
                  <span className="font-medium text-sm text-text-secondary">{skill.name}</span>
                </motion.div>
              ))}
            </div>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}