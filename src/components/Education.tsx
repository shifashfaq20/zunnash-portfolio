// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import SectionTitle from './SectionTitle';

// const timeline = [
//   {
//     year: '2018 - 2020',
//     title: 'Bachelor of Commerce',
//     institution: 'Chenab Group of Colleges',
//     type: 'education',
//     icon: '🎓',
//     color: 'from-pastel-blue to-pastel-lavender',
//   },
//   {
//     year: '2021 - 2022',
//     title: 'Social Media Manager',
//     institution: 'Lime Media & PR',
//     type: 'experience',
//     icon: '📱',
//     color: 'from-pastel-pink to-pastel-rose',
//   },
//   {
//     year: '2023',
//     title: 'Senior PR Manager',
//     institution: 'Websoftic Agency',
//     type: 'experience',
//     icon: '📢',
//     color: 'from-pastel-lavender to-pastel-mauve',
//   },
//   {
//     year: '2023',
//     title: 'Senior Marketing & PR Manager',
//     institution: 'Deep Digital Dubai (Remote)',
//     type: 'experience',
//     icon: '🌍',
//     color: 'from-pastel-peach to-pastel-coral',
//   },
//   {
//     year: 'Current',
//     title: 'Creative Head',
//     institution: 'Rangrasiya',
//     type: 'experience',
//     icon: '✨',
//     color: 'from-pastel-mint to-pastel-sage',
//   },
// ];

// export default function Education() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

//   return (
//     <section className="relative py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-pastel-cream to-pastel-lavender-light/10">
//       <div className="absolute top-40 left-0 w-96 h-96 bg-pastel-pink/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Journey"
//           title="Education & Experience"
//           description="A timeline of my academic background and professional growth in PR & Marketing."
//         />

//         <div ref={ref} className="relative">
//           {/* Timeline line */}
//           <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-pastel-pink via-pastel-lavender to-pastel-blue" />

//           {timeline.map((item, i) => (
//             <motion.div
//               key={i}
//               initial={{ opacity: 0, y: 40 }}
//               animate={inView ? { opacity: 1, y: 0 } : {}}
//               transition={{ delay: i * 0.15, duration: 0.6 }}
//               className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 mb-12 ${
//                 i % 2 === 0 ? 'md:flex-row-reverse' : ''
//               }`}
//             >
//               {/* Dot */}
//               <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
//                 <motion.div
//                   initial={{ scale: 0 }}
//                   animate={inView ? { scale: 1 } : {}}
//                   transition={{ delay: i * 0.15 + 0.2 }}
//                   className={`w-12 h-12 rounded-full bg-gradient-to-br ${item.color} flex items-center justify-center text-lg shadow-pastel`}
//                 >
//                   {item.icon}
//                 </motion.div>
//               </div>

//               {/* Content card */}
//               <div
//                 className={`ml-20 md:ml-0 md:w-[calc(50%-2rem)] ${
//                   i % 2 === 0 ? 'md:mr-auto md:pr-8' : 'md:ml-auto md:pl-8'
//                 }`}
//               >
//                 <motion.div
//                   whileHover={{ scale: 1.02, y: -3 }}
//                   className="p-6 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300"
//                 >
//                   <span
//                     className={`inline-block px-3 py-1 rounded-full text-[10px] font-semibold tracking-widest uppercase mb-3 ${
//                       item.type === 'education'
//                         ? 'bg-pastel-blue-light/60 text-blue-600'
//                         : 'bg-pastel-pink-light/60 text-pastel-rose-dark'
//                     }`}
//                   >
//                     {item.year}
//                   </span>
//                   <h3 className="font-serif text-xl font-bold text-text-primary mb-1">{item.title}</h3>
//                   <p className="text-sm text-text-muted">{item.institution}</p>
//                 </motion.div>
//               </div>
//             </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }



'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

const education = [
  {
    degree: 'Bachelor of Commerce',
    college: 'Chenab Group of Colleges, Faisalabad',
    year: '2018 - 2020',
    grade: '3.5 CGPA',
    icon: '🎓',
    color: 'from-pastel-lavender to-pastel-blue',
    bg: 'bg-pastel-lavender-light/20',
  },
  {
    degree: 'ICS - Computer Science',
    college: 'Govt. College Faisalabad',
    year: '2016 - 2018',
    grade: 'Mathematics, Statistics & CS',
    icon: '💻',
    color: 'from-pastel-pink to-pastel-peach',
    bg: 'bg-pastel-pink-light/20',
  },
];

const tools = ["Photoshop", "Lightroom", "Illustrator", "Premiere Pro", "Canva", "CapCut", "Figma"];

export default function Education() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <section id="education" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-white via-pastel-cream to-white" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
        <SectionTitle subtitle="Academic Background" title="Education" description="Strong commerce and computer science foundation supporting creative direction and brand strategy." />
        <div ref={ref} className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {education.map((edu, i) => (
            <AnimatedCard key={edu.degree} delay={i * 0.1}>
              <motion.div whileHover={{ y: -4 }} className={`p-6 rounded-3xl ${edu.bg} border border-white/60 h-full flex flex-col`}>
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${edu.color} flex items-center justify-center text-xl`}>{edu.icon}</div>
                  <span className="px-3 py-1 rounded-full bg-white text-[11px] font-bold tracking-widest text-text-muted">{edu.year}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-text-primary leading-tight">{edu.degree}</h3>
                <p className="text-sm text-text-muted mt-1">{edu.college}</p>
                <div className="mt-4 inline-flex self-start px-3 py-1.5 rounded-full bg-white/80 text-xs font-semibold text-text-primary border border-pastel-pink/10">{edu.grade}</div>
              </motion.div>
            </AnimatedCard>
          ))}
        </div>
        <AnimatedCard delay={0.3} className="mt-8 max-w-4xl mx-auto">
          <div className="p-6 rounded-3xl bg-white border border-pastel-pink/10 shadow-sm text-center">
            <h4 className="text-xs font-bold tracking-widest uppercase text-text-muted mb-4">Tools & Software</h4>
            <div className="flex flex-wrap justify-center gap-2">
              {tools.map(t => <span key={t} className="px-4 py-1.5 rounded-full bg-gradient-to-r from-pastel-pink-light/50 to-pastel-lavender-light/50 text-xs font-medium text-text-secondary border border-pastel-pink/20">{t}</span>)}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </section>
  );
}