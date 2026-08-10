



// 'use client';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const education = [
//   {
//     degree: 'Bachelor of Commerce',
//     college: 'Chenab Group of Colleges, Faisalabad',
//     year: '2018 - 2020',
//     grade: '3.5 CGPA',
//     icon: '🎓',
//     color: 'from-pastel-lavender to-pastel-blue',
//     bg: 'bg-pastel-lavender-light/20',
//   },
//   {
//     degree: 'ICS - Computer Science',
//     college: 'Govt. College Faisalabad',
//     year: '2016 - 2018',
//     grade: 'Mathematics, Statistics & CS',
//     icon: '💻',
//     color: 'from-pastel-pink to-pastel-peach',
//     bg: 'bg-pastel-pink-light/20',
//   },
// ];

// const tools = ["Photoshop", "Lightroom", "Illustrator", "Premiere Pro", "Canva", "CapCut", "Figma"];

// export default function Education() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   return (
//     <section id="education" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-white via-pastel-cream to-white" />
//       <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Academic Background" title="Education" description="Strong commerce and computer science foundation supporting creative direction and brand strategy." />
//         <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//           {education.map((edu, i) => (
//             <AnimatedCard key={edu.degree} delay={i * 0.1}>
//               <motion.div whileHover={{ y: -4 }} className={`p-6 rounded-3xl ${edu.bg} border border-white/60 h-full flex flex-col`}>
//                 <div className="flex items-start justify-between mb-4">
//                   <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl`}>{edu.icon}</div>
//                   <span className="px-3 py-1 rounded-full bg-white text-[11px] font-bold tracking-widest text-text-muted">{edu.year}</span>
//                 </div>
//                 <h3 className="font-serif text-lg font-bold text-text-primary leading-tight">{edu.degree}</h3>
//                 <p className="text-sm text-text-muted mt-1">{edu.college}</p>
//                 <div className="mt-4 inline-flex self-start px-3 py-1.5 rounded-full bg-white/80 text-xs font-semibold text-text-primary border border-pastel-pink/10">{edu.grade}</div>
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>
//         <AnimatedCard delay={0.3} className="mt-8 max-w-4xl mx-auto">
//           <div className="p-6 rounded-3xl bg-white border border-pastel-pink/10 shadow-sm text-center">
//             <h4 className="text-xs font-bold tracking-widest uppercase text-text-muted mb-4">Tools & Software</h4>
//             <div className="flex flex-wrap justify-center gap-2">
//               {tools.map(t => <span key={t} className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pastel-pink-light/50 to-pastel-lavender-light/50 text-xs font-medium text-text-secondary border border-pastel-pink/20">{t}</span>)}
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
// import { GraduationCap, Code } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const education = [
//   {
//     degree: 'Bachelor of Commerce',
//     college: 'Chenab Group of Colleges, Faisalabad',
//     year: '2018 – 2020',
//     Icon: GraduationCap,
//     color: 'from-pastel-lavender to-pastel-blue',
//     bg: 'bg-pastel-lavender-light/20',
//   },
//   {
//     degree: 'ICS — Computer Science',
//     college: 'Govt. College Faisalabad',
//     year: '2016 – 2018',
//     note: 'Mathematics, Statistics & Computer Science',
//     Icon: Code,
//     color: 'from-pastel-pink to-pastel-peach',
//     bg: 'bg-pastel-pink-light/20',
//   },
// ];

// const tools = ['Photoshop', 'Lightroom', 'Illustrator', 'Premiere Pro', 'Figma'];

// export default function Education() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   return (
//     <section id="education" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-white via-pastel-cream to-white" />
//       <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Academic Background" title="Education" description="Commerce and computer science foundation supporting creative direction and brand strategy." />
//         <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
//           {education.map((edu, i) => (
//             <AnimatedCard key={edu.degree} delay={i * 0.1}>
//               <motion.div whileHover={{ y: -4 }} className={`p-6 rounded-3xl ${edu.bg} border border-white/60 h-full flex flex-col`}>
//                 <div className="flex items-start justify-between mb-4">
//                   <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center`}>
//                     <edu.Icon size={20} strokeWidth={1.5} className="text-white" />
//                   </div>
//                   <span className="px-3 py-1 rounded-full bg-white text-[11px] font-bold tracking-widest text-text-muted">{edu.year}</span>
//                 </div>
//                 <h3 className="font-serif text-lg font-bold text-text-primary leading-tight">{edu.degree}</h3>
//                 <p className="text-sm text-text-muted mt-1">{edu.college}</p>
//                 {edu.note && <p className="text-xs text-text-light mt-2">{edu.note}</p>}
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>
//         <AnimatedCard delay={0.3} className="mt-8 max-w-4xl mx-auto">
//           <div className="p-6 rounded-3xl bg-white border border-pastel-pink/10 shadow-sm text-center">
//             <h4 className="text-xs font-bold tracking-widest uppercase text-text-muted mb-4">Tools & Software</h4>
//             <div className="flex flex-wrap justify-center gap-2">
//               {tools.map((t) => (
//                 <span key={t} className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pastel-pink-light/50 to-pastel-lavender-light/50 text-xs font-medium text-text-secondary border border-pastel-pink/20">{t}</span>
//               ))}
//             </div>
//           </div>
//         </AnimatedCard>
//       </div>
//     </section>
//   );
// }

//Education.tsx
'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Code } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const education = [
  {
    degree: 'Bachelor of Commerce',
    college: 'Chenab Group of Colleges, Faisalabad',
    year: '2018 – 2020',
    Icon: GraduationCap,
    color: 'from-pastel-lavender to-pastel-blue',
    bg: 'bg-pastel-lavender-light/20',
  },
  {
    degree: 'ICS — Computer Science',
    college: 'Govt. College Faisalabad',
    year: '2016 – 2018',
    note: 'Mathematics, Statistics & Computer Science',
    Icon: Code,
    color: 'from-pastel-pink to-pastel-peach',
    bg: 'bg-pastel-pink-light/20',
  },
];

const tools = ['Photoshop', 'Lightroom', 'Illustrator', 'Premiere Pro', 'Figma'];

export default function Education() {
  const { ref } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section id="education" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-pastel-cream to-white" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        <SectionTitle subtitle="Academic Background" title="Education" description="Commerce and computer science foundation supporting creative direction and brand strategy." />
        <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {education.map((edu, i) => (
            <AnimatedCard key={edu.degree} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }} className={`p-6 rounded-3xl ${edu.bg} border border-white/60 h-full flex flex-col`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center`}>
                    <edu.Icon size={20} strokeWidth={1.5} className="text-white" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white text-[11px] font-bold tracking-widest text-text-muted">{edu.year}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-text-primary leading-tight">{edu.degree}</h3>
                <p className="text-sm text-text-muted mt-1">{edu.college}</p>
                {edu.note && <p className="text-xs text-text-light mt-2">{edu.note}</p>}
              </motion.div>
            </AnimatedCard>
          ))}
        </div>
        <AnimatedCard delay={0.3} className="mt-8 max-w-4xl mx-auto">
          <div className="p-6 rounded-3xl bg-white border border-pastel-pink/10 shadow-sm text-center">
            <h4 className="text-xs font-bold tracking-widest uppercase text-text-muted mb-4">Tools & Software</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {tools.map((t) => (
                <span key={t} className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pastel-pink-light/50 to-pastel-lavender-light/50 text-xs font-medium text-text-secondary border border-pastel-pink/20">{t}</span>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}