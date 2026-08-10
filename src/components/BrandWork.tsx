


// 'use client';
// import { useState, useRef } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import Image from 'next/image';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const brands = [
//   { name: 'Rangrasiya', role: 'Creative Head', desc: 'Leading creative direction, campaign shoots, exhibitions, and celebrity collaborations.', color: 'from-pastel-pink to-pastel-rose', bg: 'bg-pastel-pink-light/30', tags: ['Creative Direction', 'Shoot Planning', 'Events'] },
//   { name: 'Faiza Faisal', role: 'PR & Marketing Manager', desc: 'Managing PR campaigns, brand shoots, exhibitions, and seasonal content strategy.', color: 'from-pastel-lavender to-pastel-mauve', bg: 'bg-pastel-lavender-light/30', tags: ['PR Campaigns', 'Brand Shoots', 'Exhibitions'] },
//   { name: 'Khas Stores', role: 'PR Manager', desc: 'Strategic communications, influencer marketing, and event management.', color: 'from-pastel-blue to-pastel-mint', bg: 'bg-pastel-blue-light/30', tags: ['Communications', 'Influencer Marketing'] },
//   { name: 'Orior Cosmetics', role: 'PR Manager (via Websoftic)', desc: 'Beauty brand PR strategy and campaign management.', color: 'from-pastel-peach to-pastel-coral', bg: 'bg-pastel-peach-light/30', tags: ['Beauty PR', 'Campaigns'] },
//   { name: 'Asim Jofa', role: 'PR Manager (via Websoftic)', desc: 'Luxury fashion brand PR and social media strategy.', color: 'from-pastel-rose to-pastel-pink', bg: 'bg-pastel-rose/20', tags: ['Luxury Fashion', 'Social Media'] },
//   { name: 'Kinaari PK', role: 'PR Manager (via Websoftic)', desc: 'Brand narrative development and digital presence.', color: 'from-pastel-mint to-pastel-sage', bg: 'bg-pastel-mint-light/30', tags: ['Brand Narrative', 'Digital'] },
//   { name: 'Eco Thread', role: 'PR Manager (via Websoftic)', desc: 'Sustainable fashion PR and conscious brand positioning.', color: 'from-pastel-sage to-pastel-mint', bg: 'bg-pastel-mint/20', tags: ['Sustainable Fashion'] },
//   { name: 'Hush Puppies', role: 'PR Manager (via Websoftic)', desc: 'International footwear brand PR campaign.', color: 'from-pastel-butter to-pastel-peach', bg: 'bg-pastel-butter/30', tags: ['International Brand'] },
// ];

// const shoots = [
//   { src: '/shoots/shoot-1.jpg', title: 'Rangrasiya - Eid Collection', model: 'Hania Aamir', desc: 'Directed full Eid campaign from moodboard, casting & styling to shoot direction and final edit for lookbook and social.' },
//   { src: '/shoots/shoot-2.jpg', title: 'Rangrasiya - Florence Summer', model: 'Yumna Zaidi', desc: 'Led creative concept, art direction and on-location production for summer lawn editorial.' },
//   { src: '/shoots/shoot-3.jpg', title: 'Rangrasiya - Summer Casuals', model: 'Dananeer Mobeen', desc: 'Concept for digital-first audience — fun, casual styling and Reels direction.' },
//   { src: '/shoots/shoot-4.jpg', title: 'Rangrasiya - Wedding Formals', model: 'Hina Afridi', desc: 'Bridal/formals line campaign — premium styling and studio lighting direction.' },
//   { src: '/shoots/shoot-5.jpg', title: 'Khas Stores - Eid Festive Launch', model: 'Campaign Shoot', desc: 'Eid Festive launch that delivered 2.1M+ organic impressions with 15 influencers.' },
//   { src: '/shoots/shoot-6.jpg', title: 'Faiza Faisal - Summer Lawn 2023', model: 'Campaign Shoot', desc: 'Summer Lawn rollout - 18% sales growth in first month and 30% engagement lift.' },
//   { src: '/shoots/shoot-7.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Studio shoot — lookbook and e-commerce imagery directed end-to-end.' },
//   { src: '/shoots/shoot-8.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Location shoot with contemporary styling and natural light direction.' },
//   { src: '/shoots/shoot-9.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Content calendar shoot — daily social content between launches.' },
//   { src: '/shoots/shoot-10.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Celebrity collaboration shoot — talent briefing and deliverable management.' },
//   { src: '/shoots/shoot-11.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Outdoor campaign with art direction and soft pastel palette.' },
//   { src: '/shoots/shoot-12.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'E-commerce shoot for website launch.' },
//   { src: '/shoots/shoot-13.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Press kit and lookbook layout for media distribution.' },
//   { src: '/shoots/shoot-14.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Influencer seeding package — unboxing experience.' },
//   { src: '/shoots/shoot-15.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Behind the scenes — team mentoring on set.' },
//     { src: '/shoots/shoot-16.jpg', title: 'Rangrasiya - ', model: 'Hania Aamir', desc: 'Directed full Eid campaign from moodboard, casting & styling to shoot direction and final edit for lookbook and social.' },
//   { src: '/shoots/shoot-17.jpg', title: 'Rangrasiya - ', model: 'Campaign Shoot', desc: 'Led creative concept, art direction and on-location production for summer lawn editorial.' },
//   { src: '/shoots/shoot-18.jpg', title: 'Rangrasiya - ', model: 'Campaign shoot', desc: 'Concept for digital-first audience — fun, casual styling and Reels direction.' },
//   { src: '/shoots/shoot-19.jpg', title: 'Rangrasiya - ', model: 'Campaign Shoot', desc: 'Bridal/formals line campaign — premium styling and studio lighting direction.' },
//   { src: '/shoots/shoot-20.jpg', title: 'Khas Stores - ', model: 'Campaign Shoot', desc: 'Eid Festive launch that delivered 2.1M+ organic impressions with 15 influencers.' },
//   { src: '/shoots/shoot-21.jpg', title: 'Faiza Faisal - Summer Lawn 2023', model: 'Campaign Shoot', desc: 'Summer Lawn rollout - 18% sales growth in first month and 30% engagement lift.' },
//   { src: '/shoots/shoot-22.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Studio shoot — lookbook and e-commerce imagery directed end-to-end.' },
//   { src: '/shoots/shoot-23.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Location shoot with contemporary styling and natural light direction.' },
//   { src: '/shoots/shoot-24.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Content calendar shoot — daily social content between launches.' },
//   { src: '/shoots/shoot-25.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Celebrity collaboration shoot — talent briefing and deliverable management.' },
//   { src: '/shoots/shoot-26.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Outdoor campaign with art direction and soft pastel palette.' },
//   { src: '/shoots/shoot-27.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'E-commerce shoot for website launch.' },
//   { src: '/shoots/shoot-28.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Press kit and lookbook layout for media distribution.' },
//   { src: '/shoots/shoot-29.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Influencer seeding package — unboxing experience.' },
//   { src: '/shoots/shoot-30.jpg', title: 'Campaign Shoot ', model: 'Campaign Shoot', desc: 'Behind the scenes — team mentoring on set.' },
// ];

// export default function BrandWork() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
//   const [selected, setSelected] = useState<(typeof shoots)[0] | null>(null);
//   const scrollRef = useRef<HTMLDivElement>(null);
//   const scroll = (dir: 'left' | 'right') => {
//     if (scrollRef.current) scrollRef.current.scrollBy({ left: dir === 'left' ? -280 : 280, behavior: 'smooth' });
//   };

//   return (
//     <section id="brands" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-pink-light/5 to-pastel-cream" />
//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Portfolio" title="Brand Work" description="Having had the privilege of collaborating with some of Pakistan's leading brands, I've been entrusted with overseeing their public relations initiatives." />

//         <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
//           {brands.map((brand, i) => (
//             <AnimatedCard key={brand.name} delay={i * 0.05}>
//               <motion.div whileHover={{ scale: 1.03, y: -5 }} className={`p-6 rounded-2xl ${brand.bg} border border-white/60 backdrop-blur-sm hover:shadow-pastel-lg transition-all h-full flex flex-col`}>
//                 <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${brand.color} flex items-center justify-center mb-4`}><span className="text-white font-serif font-bold text-xl">{brand.name[0]}</span></div>
//                 <h3 className="font-serif text-lg font-bold text-text-primary mb-1">{brand.name}</h3>
//                 <p className="text-xs font-medium text-text-muted mb-3">{brand.role}</p>
//                 <p className="text-xs text-text-muted leading-relaxed mb-4 flex-grow">{brand.desc}</p>
//                 <div className="flex flex-wrap gap-1.5">{brand.tags.map((tag) => (<span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/60 text-text-muted">{tag}</span>))}</div>
//               </motion.div>
//             </AnimatedCard>
//           ))}
//         </div>

//         <div className="mt-10 -mx-6 lg:-mx-8">
//           <div className="px-6 lg:px-8 text-center mb-6">
//             <h3 className="font-serif text-2xl font-bold text-text-primary">Campaign <span className="text-gradient">Shoots</span></h3>
//             <p className="text-sm text-text-muted mt-2">Small equal mockups — scroll sideways, click ⓘ for details</p>
//           </div>
//           <div className="relative">
//             <button onClick={() => scroll('left')} className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white rounded-full shadow-lg items-center justify-center text-lg">‹</button>
//             <button onClick={() => scroll('right')} className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-9 h-9 bg-white rounded-full shadow-lg items-center justify-center text-lg">›</button>
//             <div ref={scrollRef} className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-6 lg:px-8 pb-4 scroll-smooth" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
//               {shoots.map((item, i) => (
//                 <div key={item.src} className="min-w-[200px] md:min-w-[230px] snap-center flex-shrink-0">
//                   <motion.div whileHover={{ y: -4 }} onClick={() => setSelected(item)} className="group relative bg-white rounded-2xl p-2 shadow-sm hover:shadow-pastel-lg transition-all cursor-pointer border border-pastel-pink/10">
//                     {i % 2 === 0 && <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-12 h-3.5 bg-pastel-peach/40 rotate-[-6deg] rounded-sm z-20"></div>}
//                     <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-pastel-cream">
//                       <div className="absolute top-2 left-2 z-10 flex gap-1"><span className="w-1.5 h-1.5 rounded-full bg-pastel-pink/60"></span><span className="w-1.5 h-1.5 rounded-full bg-pastel-lavender/60"></span><span className="w-1.5 h-1.5 rounded-full bg-pastel-blue/60"></span></div>
//                       <button className="absolute top-2 right-2 z-10 w-6 h-6 bg-white/95 rounded-full flex items-center justify-center text-[10px] font-bold shadow">ⓘ</button>
//                       <Image src={item.src} alt={item.title} fill sizes="230px" className="object-cover object-top group-hover:scale-105 transition-transform duration-700" />
//                       <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
//                       <div className="absolute bottom-0 left-0 right-0 p-3 text-white"><p className="text-[9px] tracking-widest uppercase opacity-80">{item.model}</p><h4 className="font-serif font-bold text-xs leading-tight">{item.title}</h4></div>
//                     </div>
//                   </motion.div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* SERVICES + PHONE - FIXED CUT */}
//         <div className="mt-10 grid lg:grid-cols-[1.7fr_0.9fr] gap-6 items-center">
//           <AnimatedCard delay={0.2}>
//             <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-pink-light/30 via-pastel-lavender-light/30 to-pastel-blue-light/30 border border-white/50 h-full">
//               <h3 className="font-serif text-2xl font-bold text-text-primary text-center mb-8">Services <span className="text-gradient">Delivered</span></h3>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                 {[{ icon: '📸', name: 'Brand Shoots' }, { icon: '🎨', name: 'Post Design' }, { icon: '📦', name: 'Bundle Marketing' }, { icon: '🎯', name: 'Campaign Strategy' }, { icon: '🤝', name: 'Influencer Outreach' }, { icon: '🎪', name: 'Event Management' }, { icon: '📝', name: 'Content Creation' }, { icon: '📊', name: 'Analytics' }, { icon: '🎬', name: 'Video Content' }, { icon: '🔴', name: 'Live Sessions' }, { icon: '📰', name: 'Press Relations' }, { icon: '🎓', name: 'Team Mentoring' }].map((service, i) => (
//                   <motion.div key={service.name} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }} className="text-center p-4 rounded-xl bg-white/70 hover:bg-white transition-all">
//                     <span className="text-2xl block mb-1">{service.icon}</span><span className="text-[11px] font-medium text-text-muted">{service.name}</span>
//                   </motion.div>
//                 ))}
//               </div>
//             </div>
//           </AnimatedCard>

//           {/* PHONE MOCKUP - NO CUT NOW */}
//           <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 }} className="flex flex-col items-center">
//             <div className="relative w-[270px] h-[560px] bg-white rounded-[3rem] p-3 shadow-pastel-lg border-[5px] border-white">
//               {/* notch as separate bar, not overlay */}
//               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-2xl z-20"></div>
//               <div className="w-full h-full bg-white rounded-[2.3rem] overflow-hidden relative border border-pastel-pink/10 pt-6">
//                 <Image 
//                   src="/mockups/instagram.jpg" 
//                   alt="Instagram @conceptsbyzunnash" 
//                   fill 
//                   sizes="270px"
//                   className="object-cover"
//                   style={{ objectPosition: 'top center' }}
//                 />
//               </div>
//             </div>
//             <p className="text-xs font-semibold text-text-primary mt-3">@conceptsbyzunnash</p>
//             <p className="text-[11px] text-text-muted">Instagram Preview</p>
//           </motion.div>
//         </div>

//       </div>

//       <AnimatePresence>
//         {selected && (
//           <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 lg:p-10">
//             <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9 }} onClick={(e)=>e.stopPropagation()} className="relative max-w-3xl w-full bg-white rounded-[2rem] overflow-hidden">
//               <div className="relative aspect-[4/5] max-h-[60vh] bg-pastel-cream"><Image src={selected.src} alt={selected.title} fill className="object-contain" /></div>
//               <div className="p-6"><p className="text-xs tracking-widest uppercase text-pastel-lavender-dark font-semibold">{selected.model}</p><h3 className="font-serif text-2xl font-bold text-text-primary">{selected.title}</h3><p className="text-sm text-text-muted leading-relaxed mt-2">{selected.desc}</p></div>
//               <button onClick={() => setSelected(null)} className="absolute top-4 right-4 w-8 h-8 bg-black/60 text-white rounded-full flex items-center justify-center">✕</button>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </section>
//   );
// }



// 'use client';
// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import Image from 'next/image';
// import { Camera, Palette, Package, Target, Users, PartyPopper, FileText, BarChart2, Film, Radio, Newspaper, GraduationCap } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const brandsLed = [
//   { name: 'Rangrasiya', role: 'Creative Head', period: '2025 – Present', desc: 'Leading creative direction, campaign shoots, exhibitions, and celebrity collaborations.', color: 'from-pastel-pink to-pastel-rose', bg: 'bg-pastel-pink-light/30', tags: ['Creative Direction', 'Shoot Planning', 'Events'] },
//   { name: 'Faiza Faisal by Ittehad', role: 'Marketing & PR Specialist', period: '2023 – 2025', desc: 'Managing PR campaigns, brand shoots, exhibitions, and seasonal content strategy.', color: 'from-pastel-lavender to-pastel-mauve', bg: 'bg-pastel-lavender-light/30', tags: ['PR Campaigns', 'Brand Shoots', 'Exhibitions'] },
//   { name: 'Khas Stores', role: 'Marketing & PR Officer', period: '2022 – 2023', desc: 'Strategic communications, influencer marketing, and event management.', color: 'from-pastel-blue to-pastel-mint', bg: 'bg-pastel-blue-light/30', tags: ['Communications', 'Influencer Marketing'] },
// ];

// const agencyClients = [
//   { name: 'Asim Jofa', desc: 'Luxury fashion brand PR and social media strategy.', color: 'from-pastel-rose to-pastel-pink', bg: 'bg-pastel-rose/20', tags: ['Luxury Fashion', 'Social Media'] },
//   { name: 'Hush Puppies', desc: 'International footwear brand PR campaign.', color: 'from-pastel-butter to-pastel-peach', bg: 'bg-pastel-butter/30', tags: ['International Brand'] },
//   { name: 'Orior Cosmetics', desc: 'Beauty brand PR strategy and campaign management.', color: 'from-pastel-peach to-pastel-coral', bg: 'bg-pastel-peach-light/30', tags: ['Beauty PR', 'Campaigns'] },
//   { name: 'Kinaari PK', desc: 'Brand narrative development and digital presence.', color: 'from-pastel-mint to-pastel-sage', bg: 'bg-pastel-mint-light/30', tags: ['Brand Narrative', 'Digital'] },
//   { name: 'Eco Thread', desc: 'Sustainable fashion PR and conscious brand positioning.', color: 'from-pastel-sage to-pastel-mint', bg: 'bg-pastel-mint/20', tags: ['Sustainable Fashion'] },
// ];

// const results = [
//   { brand: 'Khas Stores', title: 'Eid Festive Launch', metric: '2.1M+ organic impressions', detail: 'Across a 15-influencer campaign for the festive collection launch.' },
//   { brand: 'Faiza Faisal', title: 'Summer Lawn 2023', metric: '18% sales growth · 30% engagement lift', detail: 'First-month performance following the Summer Lawn rollout.' },
// ];

// const services = [
//   { Icon: Camera, name: 'Brand Shoots' },
//   { Icon: Palette, name: 'Post Design' },
//   { Icon: Package, name: 'Bundle Marketing' },
//   { Icon: Target, name: 'Campaign Strategy' },
//   { Icon: Users, name: 'Influencer Outreach' },
//   { Icon: PartyPopper, name: 'Event Management' },
//   { Icon: FileText, name: 'Content Creation' },
//   { Icon: BarChart2, name: 'Analytics' },
//   { Icon: Film, name: 'Video Content' },
//   { Icon: Radio, name: 'Live Sessions' },
//   { Icon: Newspaper, name: 'Press Relations' },
//   { Icon: GraduationCap, name: 'Team Mentoring' },
// ];

// function BrandCard({ brand, i }: { brand: any; i: number }) {
//   return (
//     <AnimatedCard delay={i * 0.05}>
//       <motion.div whileHover={{ scale: 1.03, y: -5 }} className={`p-6 rounded-2xl ${brand.bg} border border-white/60 backdrop-blur-sm hover:shadow-pastel-lg transition-all h-full flex flex-col`}>
//         <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${brand.color} flex items-center justify-center mb-4`}>
//           <span className="text-white font-serif font-bold text-xl">{brand.name[0]}</span>
//         </div>
//         <h3 className="font-serif text-lg font-bold text-text-primary mb-1">{brand.name}</h3>
//         {brand.role && <p className="text-xs font-medium text-text-muted">{brand.role}</p>}
//         {brand.period && <p className="text-[11px] text-text-light mb-3">{brand.period}</p>}
//         {!brand.role && <div className="mb-3" />}
//         <p className="text-xs text-text-muted leading-relaxed mb-4 flex-grow">{brand.desc}</p>
//         <div className="flex flex-wrap gap-1.5">
//           {brand.tags.map((tag: string) => (
//             <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/60 text-text-muted">{tag}</span>
//           ))}
//         </div>
//       </motion.div>
//     </AnimatedCard>
//   );
// }

// export default function BrandWork() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

//   return (
//     <section id="brands" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-pink-light/5 to-pastel-cream" />
//       <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
//         <SectionTitle subtitle="Portfolio" title="Brand Work" description="In-house creative leadership alongside agency-side client work — full transparency on scope for each." />

//         <div ref={ref}>
//           <h3 className="font-serif text-xl font-bold text-text-primary mb-5">Brands Led <span className="text-sm font-normal text-text-muted">— in-house creative & PR roles</span></h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
//             {brandsLed.map((brand, i) => <BrandCard key={brand.name} brand={brand} i={i} />)}
//           </div>

//           <h3 className="font-serif text-xl font-bold text-text-primary mb-5">Agency Clients <span className="text-sm font-normal text-text-muted">— via Websoftic Agency</span></h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-14">
//             {agencyClients.map((brand, i) => <BrandCard key={brand.name} brand={brand} i={i} />)}
//           </div>

//           <div className="grid md:grid-cols-2 gap-5 mb-16">
//             {results.map((r) => (
//               <div key={r.title} className="p-6 rounded-2xl bg-white border border-pastel-pink/15 shadow-sm">
//                 <p className="text-[10px] tracking-widest uppercase text-pastel-lavender-dark font-semibold mb-1">{r.brand}</p>
//                 <h4 className="font-serif text-lg font-bold text-text-primary">{r.title}</h4>
//                 <p className="text-sm font-semibold text-pastel-rose-dark mt-2">{r.metric}</p>
//                 <p className="text-xs text-text-muted mt-1">{r.detail}</p>
//               </div>
//             ))}
//           </div>

//           <div className="grid lg:grid-cols-[1.7fr_0.9fr] gap-6 items-center">
//             <AnimatedCard delay={0.2}>
//               <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-pink-light/30 via-pastel-lavender-light/30 to-pastel-blue-light/30 border border-white/50 h-full">
//                 <h3 className="font-serif text-2xl font-bold text-text-primary text-center mb-8">Services <span className="text-gradient">Delivered</span></h3>
//                 <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//                   {services.map((service, i) => (
//                     <motion.div key={service.name} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }} className="text-center p-4 rounded-xl bg-white/70 hover:bg-white transition-all">
//                       <service.Icon size={22} strokeWidth={1.5} className="mx-auto mb-2 text-pastel-rose-dark" />
//                       <span className="text-[11px] font-medium text-text-muted">{service.name}</span>
//                     </motion.div>
//                   ))}
//                 </div>
//               </div>
//             </AnimatedCard>

//             <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 }} className="flex flex-col items-center">
//               <div className="relative w-[270px] h-[560px] bg-white rounded-[3rem] p-3 shadow-pastel-lg border-[5px] border-white">
//                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-2xl z-20"></div>
//                 <div className="w-full h-full bg-white rounded-[2.3rem] overflow-hidden relative border border-pastel-pink/10 pt-6">
//                   <Image src="/mockups/instagram.jpg" alt="Instagram @conceptsbyzunnash" fill sizes="270px" className="object-cover" style={{ objectPosition: 'top center' }} />
//                 </div>
//               </div>
//               <p className="text-xs font-semibold text-text-primary mt-3">@conceptsbyzunnash</p>
//               <p className="text-[11px] text-text-muted">Instagram Preview</p>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


//BrandWork.tsx 
'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Image from 'next/image';
import { Camera, Palette, Package, Target, Users, PartyPopper, FileText, BarChart2, Film, Radio, Newspaper, GraduationCap } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';

/** Shared shape for brand cards (both in‑house and agency) */
interface BrandCardItem {
  name: string;
  role?: string;
  period?: string;
  desc: string;
  color: string;
  bg: string;
  tags: string[];
}

const brandsLed: BrandCardItem[] = [
  { name: 'Rangrasiya', role: 'Creative Head', period: '2025 – Present', desc: 'Leading creative direction, campaign shoots, exhibitions, and celebrity collaborations.', color: 'from-pastel-pink to-pastel-rose', bg: 'bg-pastel-pink-light/30', tags: ['Creative Direction', 'Shoot Planning', 'Events'] },
  { name: 'Faiza Faisal by Ittehad', role: 'Marketing & PR Specialist', period: '2023 – 2025', desc: 'Managing PR campaigns, brand shoots, exhibitions, and seasonal content strategy.', color: 'from-pastel-lavender to-pastel-mauve', bg: 'bg-pastel-lavender-light/30', tags: ['PR Campaigns', 'Brand Shoots', 'Exhibitions'] },
  { name: 'Khas Stores', role: 'Marketing & PR Officer', period: '2022 – 2023', desc: 'Strategic communications, influencer marketing, and event management.', color: 'from-pastel-blue to-pastel-mint', bg: 'bg-pastel-blue-light/30', tags: ['Communications', 'Influencer Marketing'] },
];

const agencyClients: BrandCardItem[] = [
  { name: 'Asim Jofa', desc: 'Luxury fashion brand PR and social media strategy.', color: 'from-pastel-rose to-pastel-pink', bg: 'bg-pastel-rose/20', tags: ['Luxury Fashion', 'Social Media'] },
  { name: 'Hush Puppies', desc: 'International footwear brand PR campaign.', color: 'from-pastel-butter to-pastel-peach', bg: 'bg-pastel-butter/30', tags: ['International Brand'] },
  { name: 'Orior Cosmetics', desc: 'Beauty brand PR strategy and campaign management.', color: 'from-pastel-peach to-pastel-coral', bg: 'bg-pastel-peach-light/30', tags: ['Beauty PR', 'Campaigns'] },
  { name: 'Kinaari PK', desc: 'Brand narrative development and digital presence.', color: 'from-pastel-mint to-pastel-sage', bg: 'bg-pastel-mint-light/30', tags: ['Brand Narrative', 'Digital'] },
  { name: 'Eco Thread', desc: 'Sustainable fashion PR and conscious brand positioning.', color: 'from-pastel-sage to-pastel-mint', bg: 'bg-pastel-mint/20', tags: ['Sustainable Fashion'] },
];

const results = [
  { brand: 'Khas Stores', title: 'Eid Festive Launch', metric: '2.1M+ organic impressions', detail: 'Across a 15-influencer campaign for the festive collection launch.' },
  { brand: 'Faiza Faisal', title: 'Summer Lawn 2023', metric: '18% sales growth · 30% engagement lift', detail: 'First-month performance following the Summer Lawn rollout.' },
];

const services = [
  { Icon: Camera, name: 'Brand Shoots' },
  { Icon: Palette, name: 'Post Design' },
  { Icon: Package, name: 'Bundle Marketing' },
  { Icon: Target, name: 'Campaign Strategy' },
  { Icon: Users, name: 'Influencer Outreach' },
  { Icon: PartyPopper, name: 'Event Management' },
  { Icon: FileText, name: 'Content Creation' },
  { Icon: BarChart2, name: 'Analytics' },
  { Icon: Film, name: 'Video Content' },
  { Icon: Radio, name: 'Live Sessions' },
  { Icon: Newspaper, name: 'Press Relations' },
  { Icon: GraduationCap, name: 'Team Mentoring' },
];

function BrandCard({ brand, i }: { brand: BrandCardItem; i: number }) {
  return (
    <AnimatedCard delay={i * 0.05}>
      <motion.div whileHover={{ scale: 1.03, y: -5 }} className={`p-6 rounded-2xl ${brand.bg} border border-white/60 backdrop-blur-sm hover:shadow-pastel-lg transition-all h-full flex flex-col`}>
        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${brand.color} flex items-center justify-center mb-4`}>
          <span className="text-white font-serif font-bold text-xl">{brand.name[0]}</span>
        </div>
        <h3 className="font-serif text-lg font-bold text-text-primary mb-1">{brand.name}</h3>
        {brand.role && <p className="text-xs font-medium text-text-muted">{brand.role}</p>}
        {brand.period && <p className="text-[11px] text-text-light mb-3">{brand.period}</p>}
        {!brand.role && <div className="mb-3" />}
        <p className="text-xs text-text-muted leading-relaxed mb-4 flex-grow">{brand.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {brand.tags.map((tag) => (
            <span key={tag} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-white/60 text-text-muted">{tag}</span>
          ))}
        </div>
      </motion.div>
    </AnimatedCard>
  );
}

export default function BrandWork() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="brands" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-pink-light/5 to-pastel-cream" />
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <SectionTitle subtitle="Portfolio" title="Brand Work" description="In-house creative leadership alongside agency-side client work — full transparency on scope for each." />

        <div ref={ref}>
          <h3 className="font-serif text-xl font-bold text-text-primary mb-5">Brands Led <span className="text-sm font-normal text-text-muted">— in-house creative & PR roles</span></h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
            {brandsLed.map((brand, i) => <BrandCard key={brand.name} brand={brand} i={i} />)}
          </div>

          <h3 className="font-serif text-xl font-bold text-text-primary mb-5">Agency Clients <span className="text-sm font-normal text-text-muted">— via Websoftic Agency</span></h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5 mb-14">
            {agencyClients.map((brand, i) => <BrandCard key={brand.name} brand={brand} i={i} />)}
          </div>

          <div className="grid md:grid-cols-2 gap-5 mb-16">
            {results.map((r) => (
              <div key={r.title} className="p-6 rounded-2xl bg-white border border-pastel-pink/15 shadow-sm">
                <p className="text-[10px] tracking-widest uppercase text-pastel-lavender-dark font-semibold mb-1">{r.brand}</p>
                <h4 className="font-serif text-lg font-bold text-text-primary">{r.title}</h4>
                <p className="text-sm font-semibold text-pastel-rose-dark mt-2">{r.metric}</p>
                <p className="text-xs text-text-muted mt-1">{r.detail}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-[1.7fr_0.9fr] gap-6 items-center">
            <AnimatedCard delay={0.2}>
              <div className="p-8 rounded-3xl bg-gradient-to-r from-pastel-pink-light/30 via-pastel-lavender-light/30 to-pastel-blue-light/30 border border-white/50 h-full">
                <h3 className="font-serif text-2xl font-bold text-text-primary text-center mb-8">Services <span className="text-gradient">Delivered</span></h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {services.map((service, i) => (
                    <motion.div key={service.name} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ delay: 0.4 + i * 0.04 }} className="text-center p-4 rounded-xl bg-white/70 hover:bg-white transition-all">
                      <service.Icon size={22} strokeWidth={1.5} className="mx-auto mb-2 text-pastel-rose-dark" />
                      <span className="text-[11px] font-medium text-text-muted">{service.name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </AnimatedCard>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.5 }} className="flex flex-col items-center">
              <div className="relative w-[270px] h-[560px] bg-white rounded-[3rem] p-3 shadow-pastel-lg border-[5px] border-white">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-6 bg-black rounded-b-2xl z-20"></div>
                <div className="w-full h-full bg-white rounded-[2.3rem] overflow-hidden relative border border-pastel-pink/10 pt-6">
                  <Image src="/mockups/instagram.jpg" alt="Instagram @conceptsbyzunnash" fill sizes="270px" className="object-cover" style={{ objectPosition: 'top center' }} />
                </div>
              </div>
              <p className="text-xs font-semibold text-text-primary mt-3">@conceptsbyzunnash</p>
              <p className="text-[11px] text-text-muted">Instagram Preview</p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}