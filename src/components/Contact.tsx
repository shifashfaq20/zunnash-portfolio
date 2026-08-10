

// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useState } from 'react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';

// const EMAIL = 'Nashiashfaq.1432@gmail.com';

// export default function Contact() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   const [formState, setFormState] = useState({
//     name: '',
//     email: '',
//     subject: '',
//     message: '',
//   });
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

//   const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     setFormState({ ...formState, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus('loading');
//     try {
//       const res = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//         body: JSON.stringify({
//           access_key: ACCESS_KEY,
//           ...formState,
//           from_name: formState.name,
//           subject: `Portfolio Inquiry: ${formState.subject || 'General'}`,
//         }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setStatus('success');
//         setFormState({ name: '', email: '', subject: '', message: '' });
//       } else {
//         setStatus('error');
//       }
//     } catch {
//       setStatus('error');
//     }
//   };

//   return (
//     <section id="contact" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pastel-pink/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Get In Touch"
//           title="Let's Connect"
//           description="Interested in collaboration, brand consultation, or just want to say hello? I'd love to hear from you."
//         />

//         <div ref={ref} className="grid lg:grid-cols-5 gap-10">
//           {/* LEFT: INFO CARDS */}
//           <AnimatedCard direction="left" className="lg:col-span-2">
//             <div className="space-y-6">
//               <motion.a
//                 href={`mailto:${EMAIL}`}
//                 whileHover={{ scale: 1.02, x: 5 }}
//                 className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-pastel-pink-light flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
//                   📧
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Email</h4>
//                   <p className="text-xs text-text-muted break-all">{EMAIL}</p>
//                 </div>
//               </motion.a>

//               <motion.div
//                 whileHover={{ scale: 1.02, x: 5 }}
//                 className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-pastel-lavender-light flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
//                   💼
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Role</h4>
//                   <p className="text-xs text-text-muted">Creative Head &amp; PR Manager</p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 whileHover={{ scale: 1.02, x: 5 }}
//                 className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-pastel-blue-light flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
//                   📍
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Location</h4>
//                   <p className="text-xs text-text-muted">Lahore, Pakistan.</p>
//                 </div>
//               </motion.div>

//               <motion.div
//                 whileHover={{ scale: 1.02, x: 5 }}
//                 className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group"
//               >
//                 <div className="w-12 h-12 rounded-xl bg-pastel-mint-light flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
//                   🌐
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Availability</h4>
//                   <p className="text-xs text-text-muted">Open for collaborations &amp; consulting</p>
//                 </div>
//               </motion.div>

//               <div className="p-5 rounded-2xl bg-gradient-to-br from-pastel-pink-light/40 to-pastel-lavender-light/40 border border-white/50">
//                 <p className="text-sm text-text-secondary italic leading-relaxed">
//                   &ldquo;My track record speaks volumes about my ability to navigate the
//                   complexities of PR for top-tier brands in Pakistan.&rdquo;
//                 </p>
//                 <p className="text-xs text-text-muted mt-2 font-medium">— Zunnash Ashfaq</p>
//               </div>
//             </div>
//           </AnimatedCard>

//           {/* RIGHT: FORM */}
//           <AnimatedCard direction="right" className="lg:col-span-3">
//             <form onSubmit={handleSubmit} className="p-8 glass-card rounded-3xl space-y-5">
//               <div className="grid md:grid-cols-2 gap-5">
//                 <div>
//                   <label
//                     htmlFor="name"
//                     className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase"
//                   >
//                     Your Name
//                   </label>
//                   <input
//                     id="name"
//                     type="text"
//                     name="name"
//                     value={formState.name}
//                     onChange={handleChange}
//                     required
//                     autoComplete="name"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="Jane Doe"
//                   />
//                 </div>
//                 <div>
//                   <label
//                     htmlFor="email"
//                     className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase"
//                   >
//                     Email
//                   </label>
//                   <input
//                     id="email"
//                     type="email"
//                     name="email"
//                     value={formState.email}
//                     onChange={handleChange}
//                     required
//                     autoComplete="email"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="jane@example.com"
//                   />
//                 </div>
//               </div>

//               <div>
//                 <label
//                   htmlFor="subject"
//                   className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase"
//                 >
//                   Subject
//                 </label>
//                 <select
//                   id="subject"
//                   name="subject"
//                   value={formState.subject}
//                   onChange={handleChange}
//                   required
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                 >
//                   <option value="">Select a topic</option>
//                   <option value="Brand Collaboration">Brand Collaboration</option>
//                   <option value="PR Consultation">PR Consultation</option>
//                   <option value="Influencer Marketing">Influencer Marketing</option>
//                   <option value="Event Management">Event Management</option>
//                   <option value="Creative Direction">Creative Direction</option>
//                   <option value="General Inquiry">General Inquiry</option>
//                 </select>
//               </div>

//               <div>
//                 <label
//                   htmlFor="message"
//                   className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase"
//                 >
//                   Message
//                 </label>
//                 <textarea
//                   id="message"
//                   name="message"
//                   value={formState.message}
//                   onChange={handleChange}
//                   required
//                   rows={5}
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all resize-none"
//                   placeholder="Tell me about your project or inquiry..."
//                 />
//               </div>

//               {/* Honeypot — hidden field that bots fill in, humans do not */}
//               <input
//                 type="checkbox"
//                 name="botcheck"
//                 className="hidden"
//                 style={{ display: 'none' }}
//                 tabIndex={-1}
//                 autoComplete="off"
//               />

//               <motion.button
//                 type="submit"
//                 disabled={status === 'loading'}
//                 whileHover={{ scale: 1.02 }}
//                 whileTap={{ scale: 0.98 }}
//                 className="w-full py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-semibold rounded-xl shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
//               >
//                 <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
//                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
//                   />
//                 </svg>
//               </motion.button>

//               {status === 'success' && (
//                 <p className="text-center text-sm text-green-600" role="status">
//                   ✓ Sent! I&apos;ll get back to you shortly.
//                 </p>
//               )}
//               {status === 'error' && (
//                 <p className="text-center text-sm text-red-500" role="alert">
//                   Something went wrong. Please email me directly at {EMAIL}
//                 </p>
//               )}
//             </form>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }



// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useState } from 'react';
// import { Mail, Briefcase, MapPin, Globe, ExternalLink, Linkedin } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';
// import { LINKS } from '@/lib/links';

// const EMAIL = 'Nashiashfaq.1432@gmail.com';

// export default function Contact() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
//   const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormState({ ...formState, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus('loading');
//     try {
//       const res = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//         body: JSON.stringify({
//           access_key: ACCESS_KEY,
//           ...formState,
//           from_name: formState.name,
//           subject: `Portfolio Inquiry: ${formState.subject || 'General'}`,
//         }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setStatus('success');
//         setFormState({ name: '', email: '', subject: '', message: '' });
//       } else {
//         setStatus('error');
//       }
//     } catch {
//       setStatus('error');
//     }
//   };

//   return (
//     <section id="contact" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pastel-pink/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Get In Touch"
//           title="Let's Connect"
//           description="Interested in collaboration, brand consultation, or just want to say hello? I'd love to hear from you."
//         />

//         <div ref={ref} className="grid lg:grid-cols-5 gap-10">
//           <AnimatedCard direction="left" className="lg:col-span-2">
//             <div className="space-y-6">
//               <motion.a href={`mailto:${EMAIL}`} whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-pink-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Mail size={20} strokeWidth={1.5} className="text-pastel-rose-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Email</h4>
//                   <p className="text-xs text-text-muted break-all">{EMAIL}</p>
//                 </div>
//               </motion.a>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-lavender-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Briefcase size={20} strokeWidth={1.5} className="text-pastel-lavender-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Role</h4>
//                   <p className="text-xs text-text-muted">Creative Head</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-blue-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <MapPin size={20} strokeWidth={1.5} className="text-pastel-blue-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Location</h4>
//                   <p className="text-xs text-text-muted">Lahore, Pakistan</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-mint-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Globe size={20} strokeWidth={1.5} className="text-pastel-mint-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Availability</h4>
//                   <p className="text-xs text-text-muted">Open for collaborations & consulting</p>
//                 </div>
//               </motion.div>

//               <div className="flex items-center gap-4 px-1">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={13} />
//                 </a>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <Linkedin size={14} /> LinkedIn
//                 </a>
//               </div>

//               <div className="p-5 rounded-2xl bg-gradient-to-br from-pastel-pink-light/40 to-pastel-lavender-light/40 border border-white/50">
//                 <p className="text-sm text-text-secondary leading-relaxed">
//                   Seven years of creative direction and PR leadership across Pakistani fashion —
//                   from independent consulting to running in-house creative for national brands.
//                 </p>
//               </div>
//             </div>
//           </AnimatedCard>

//           <AnimatedCard direction="right" className="lg:col-span-3">
//             <form onSubmit={handleSubmit} className="p-8 glass-card rounded-3xl space-y-5">
//               <div className="grid md:grid-cols-2 gap-5">
//                 <div>
//                   <label htmlFor="name" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Your Name</label>
//                   <input id="name" type="text" name="name" value={formState.name} onChange={handleChange} required autoComplete="name"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="Jane Doe" />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Email</label>
//                   <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} required autoComplete="email"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="jane@example.com" />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="subject" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Subject</label>
//                 <select id="subject" name="subject" value={formState.subject} onChange={handleChange} required
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all">
//                   <option value="">Select a topic</option>
//                   <option value="Brand Collaboration">Brand Collaboration</option>
//                   <option value="PR Consultation">PR Consultation</option>
//                   <option value="Influencer Marketing">Influencer Marketing</option>
//                   <option value="Event Management">Event Management</option>
//                   <option value="Creative Direction">Creative Direction</option>
//                   <option value="General Inquiry">General Inquiry</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Message</label>
//                 <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5}
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all resize-none"
//                   placeholder="Tell me about your project or inquiry..." />
//               </div>

//               <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

//               <motion.button type="submit" disabled={status === 'loading'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
//                 className="w-full py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-semibold rounded-xl shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
//                 <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
//                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//                 </svg>
//               </motion.button>

//               {status === 'success' && <p className="text-center text-sm text-green-600" role="status">Sent — I&apos;ll get back to you shortly.</p>}
//               {status === 'error' && <p className="text-center text-sm text-red-500" role="alert">Something went wrong. Please email me directly at {EMAIL}</p>}
//             </form>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }


// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useState } from 'react';
// // import { Mail, Briefcase, MapPin, Globe, ExternalLink, LinkedinIcon } from 'lucide-react';
// import { Mail, Briefcase, MapPin, Globe, ExternalLink, Linkedin } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';
// import { LINKS } from '@/lib/links';

// const EMAIL = 'Nashiashfaq.1432@gmail.com';

// export default function Contact() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
//   const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormState({ ...formState, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus('loading');
//     try {
//       const res = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//         body: JSON.stringify({
//           access_key: ACCESS_KEY,
//           ...formState,
//           from_name: formState.name,
//           subject: `Portfolio Inquiry: ${formState.subject || 'General'}`,
//         }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setStatus('success');
//         setFormState({ name: '', email: '', subject: '', message: '' });
//       } else {
//         setStatus('error');
//       }
//     } catch {
//       setStatus('error');
//     }
//   };

//   return (
//     <section id="contact" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pastel-pink/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Get In Touch"
//           title="Let's Connect"
//           description="Interested in collaboration, brand consultation, or just want to say hello? I'd love to hear from you."
//         />

//         <div ref={ref} className="grid lg:grid-cols-5 gap-10">
//           <AnimatedCard direction="left" className="lg:col-span-2">
//             <div className="space-y-6">
//               <motion.a href={`mailto:${EMAIL}`} whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-pink-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Mail size={20} strokeWidth={1.5} className="text-pastel-rose-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Email</h4>
//                   <p className="text-xs text-text-muted break-all">{EMAIL}</p>
//                 </div>
//               </motion.a>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-lavender-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Briefcase size={20} strokeWidth={1.5} className="text-pastel-lavender-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Role</h4>
//                   <p className="text-xs text-text-muted">Creative Head</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-blue-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <MapPin size={20} strokeWidth={1.5} className="text-pastel-blue-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Location</h4>
//                   <p className="text-xs text-text-muted">Lahore, Pakistan</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-mint-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Globe size={20} strokeWidth={1.5} className="text-pastel-mint-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Availability</h4>
//                   <p className="text-xs text-text-muted">Open for collaborations & consulting</p>
//                 </div>
//               </motion.div>

//               <div className="flex items-center gap-4 px-1">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={13} />
//                 </a>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <LinkedinIcon size={14} /> LinkedIn
//                 </a>
//               </div>

//               <div className="p-5 rounded-2xl bg-gradient-to-br from-pastel-pink-light/40 to-pastel-lavender-light/40 border border-white/50">
//                 <p className="text-sm text-text-secondary leading-relaxed">
//                   Seven years of creative direction and PR leadership across Pakistani fashion —
//                   from independent consulting to running in-house creative for national brands.
//                 </p>
//               </div>
//             </div>
//           </AnimatedCard>

//           <AnimatedCard direction="right" className="lg:col-span-3">
//             <form onSubmit={handleSubmit} className="p-8 glass-card rounded-3xl space-y-5">
//               <div className="grid md:grid-cols-2 gap-5">
//                 <div>
//                   <label htmlFor="name" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Your Name</label>
//                   <input id="name" type="text" name="name" value={formState.name} onChange={handleChange} required autoComplete="name"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="Jane Doe" />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Email</label>
//                   <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} required autoComplete="email"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="jane@example.com" />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="subject" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Subject</label>
//                 <select id="subject" name="subject" value={formState.subject} onChange={handleChange} required
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all">
//                   <option value="">Select a topic</option>
//                   <option value="Brand Collaboration">Brand Collaboration</option>
//                   <option value="PR Consultation">PR Consultation</option>
//                   <option value="Influencer Marketing">Influencer Marketing</option>
//                   <option value="Event Management">Event Management</option>
//                   <option value="Creative Direction">Creative Direction</option>
//                   <option value="General Inquiry">General Inquiry</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Message</label>
//                 <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5}
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all resize-none"
//                   placeholder="Tell me about your project or inquiry..." />
//               </div>

//               <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

//               <motion.button type="submit" disabled={status === 'loading'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
//                 className="w-full py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-semibold rounded-xl shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
//                 <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
//                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//                 </svg>
//               </motion.button>

//               {status === 'success' && <p className="text-center text-sm text-green-600" role="status">Sent — I&apos;ll get back to you shortly.</p>}
//               {status === 'error' && <p className="text-center text-sm text-red-500" role="alert">Something went wrong. Please email me directly at {EMAIL}</p>}
//             </form>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }


// 'use client';

// import { motion } from 'framer-motion';
// import { useInView } from 'react-intersection-observer';
// import { useState } from 'react';
// import { Mail, Briefcase, MapPin, Globe, ExternalLink, Linkedin } from 'lucide-react';
// import SectionTitle from './SectionTitle';
// import AnimatedCard from './AnimatedCard';
// import { LINKS } from '@/lib/links';

// const EMAIL = 'Nashiashfaq.1432@gmail.com';

// export default function Contact() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
//   const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
//   const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
//   const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
//     setFormState({ ...formState, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     setStatus('loading');
//     try {
//       const res = await fetch('https://api.web3forms.com/submit', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
//         body: JSON.stringify({
//           access_key: ACCESS_KEY,
//           ...formState,
//           from_name: formState.name,
//           subject: `Portfolio Inquiry: ${formState.subject || 'General'}`,
//         }),
//       });
//       const data = await res.json();
//       if (data.success) {
//         setStatus('success');
//         setFormState({ name: '', email: '', subject: '', message: '' });
//       } else {
//         setStatus('error');
//       }
//     } catch {
//       setStatus('error');
//     }
//   };

//   return (
//     <section id="contact" className="relative py-12 lg:py-16 overflow-hidden">
//       <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
//       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pastel-pink/8 rounded-full blur-3xl" />

//       <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
//         <SectionTitle
//           subtitle="Get In Touch"
//           title="Let's Connect"
//           description="Interested in collaboration, brand consultation, or just want to say hello? I'd love to hear from you."
//         />

//         <div ref={ref} className="grid lg:grid-cols-5 gap-10">
//           <AnimatedCard direction="left" className="lg:col-span-2">
//             <div className="space-y-6">
//               <motion.a href={`mailto:${EMAIL}`} whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-pink-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Mail size={20} strokeWidth={1.5} className="text-pastel-rose-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Email</h4>
//                   <p className="text-xs text-text-muted break-all">{EMAIL}</p>
//                 </div>
//               </motion.a>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-lavender-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Briefcase size={20} strokeWidth={1.5} className="text-pastel-lavender-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Role</h4>
//                   <p className="text-xs text-text-muted">Creative Head</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-blue-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <MapPin size={20} strokeWidth={1.5} className="text-pastel-blue-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Location</h4>
//                   <p className="text-xs text-text-muted">Lahore, Pakistan</p>
//                 </div>
//               </motion.div>

//               <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
//                 <div className="w-12 h-12 rounded-xl bg-pastel-mint-light flex items-center justify-center group-hover:scale-110 transition-transform">
//                   <Globe size={20} strokeWidth={1.5} className="text-pastel-mint-dark" />
//                 </div>
//                 <div>
//                   <h4 className="font-serif font-bold text-text-primary text-sm">Availability</h4>
//                   <p className="text-xs text-text-muted">Open for collaborations & consulting</p>
//                 </div>
//               </motion.div>

//               <div className="flex items-center gap-4 px-1">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={13} />
//                 </a>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <Linkedin size={14} /> LinkedIn
//                 </a>
//               </div>

//               <div className="p-5 rounded-2xl bg-gradient-to-br from-pastel-pink-light/40 to-pastel-lavender-light/40 border border-white/50">
//                 <p className="text-sm text-text-secondary leading-relaxed">
//                   Seven years of creative direction and PR leadership across Pakistani fashion —
//                   from independent consulting to running in-house creative for national brands.
//                 </p>
//               </div>
//             </div>
//           </AnimatedCard>

//           <AnimatedCard direction="right" className="lg:col-span-3">
//             <form onSubmit={handleSubmit} className="p-8 glass-card rounded-3xl space-y-5">
//               <div className="grid md:grid-cols-2 gap-5">
//                 <div>
//                   <label htmlFor="name" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Your Name</label>
//                   <input id="name" type="text" name="name" value={formState.name} onChange={handleChange} required autoComplete="name"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="Jane Doe" />
//                 </div>
//                 <div>
//                   <label htmlFor="email" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Email</label>
//                   <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} required autoComplete="email"
//                     className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
//                     placeholder="jane@example.com" />
//                 </div>
//               </div>

//               <div>
//                 <label htmlFor="subject" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Subject</label>
//                 <select id="subject" name="subject" value={formState.subject} onChange={handleChange} required
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all">
//                   <option value="">Select a topic</option>
//                   <option value="Brand Collaboration">Brand Collaboration</option>
//                   <option value="PR Consultation">PR Consultation</option>
//                   <option value="Influencer Marketing">Influencer Marketing</option>
//                   <option value="Event Management">Event Management</option>
//                   <option value="Creative Direction">Creative Direction</option>
//                   <option value="General Inquiry">General Inquiry</option>
//                 </select>
//               </div>

//               <div>
//                 <label htmlFor="message" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Message</label>
//                 <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5}
//                   className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all resize-none"
//                   placeholder="Tell me about your project or inquiry..." />
//               </div>

//               <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

//               <motion.button type="submit" disabled={status === 'loading'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
//                 className="w-full py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-semibold rounded-xl shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
//                 <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
//                 <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
//                 </svg>
//               </motion.button>

//               {status === 'success' && <p className="text-center text-sm text-green-600" role="status">Sent — I&apos;ll get back to you shortly.</p>}
//               {status === 'error' && <p className="text-center text-sm text-red-500" role="alert">Something went wrong. Please email me directly at {EMAIL}</p>}
//             </form>
//           </AnimatedCard>
//         </div>
//       </div>
//     </section>
//   );
// }



//Contact.tsx 
'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useState } from 'react';
import { Mail, Briefcase, MapPin, Globe, ExternalLink, Linkedin } from 'lucide-react';
import SectionTitle from './SectionTitle';
import AnimatedCard from './AnimatedCard';
import { LINKS } from '@/lib/links';

const EMAIL = 'Nashiashfaq.1432@gmail.com';

export default function Contact() {
  const { ref } = useInView({ triggerOnce: true, threshold: 0.2 });
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY ?? '';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          ...formState,
          from_name: formState.name,
          subject: `Portfolio Inquiry: ${formState.subject || 'General'}`,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormState({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact" className="relative py-12 lg:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-pastel-cream via-pastel-lavender-light/10 to-pastel-cream" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-pastel-pink/8 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        <SectionTitle
          subtitle="Get In Touch"
          title="Let's Connect"
          description="Interested in collaboration, brand consultation, or just want to say hello? I'd love to hear from you."
        />

        <div ref={ref} className="grid lg:grid-cols-5 gap-10">
          <AnimatedCard direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <motion.a href={`mailto:${EMAIL}`} whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-pastel-pink-light flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Mail size={20} strokeWidth={1.5} className="text-pastel-rose-dark" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-text-primary text-sm">Email</h4>
                  <p className="text-xs text-text-muted break-all">{EMAIL}</p>
                </div>
              </motion.a>

              <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-pastel-lavender-light flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Briefcase size={20} strokeWidth={1.5} className="text-pastel-lavender-dark" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-text-primary text-sm">Role</h4>
                  <p className="text-xs text-text-muted">Creative Head</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-pastel-blue-light flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MapPin size={20} strokeWidth={1.5} className="text-pastel-blue-dark" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-text-primary text-sm">Location</h4>
                  <p className="text-xs text-text-muted">Lahore, Pakistan</p>
                </div>
              </motion.div>

              <motion.div whileHover={{ scale: 1.02, x: 5 }} className="flex items-center gap-4 p-5 glass-card rounded-2xl hover:shadow-pastel-lg transition-all duration-300 group">
                <div className="w-12 h-12 rounded-xl bg-pastel-mint-light flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe size={20} strokeWidth={1.5} className="text-pastel-mint-dark" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-text-primary text-sm">Availability</h4>
                  <p className="text-xs text-text-muted">Open for collaborations & consulting</p>
                </div>
              </motion.div>

              <div className="flex items-center gap-4 px-1">
                <a href={LINKS.behance} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
                  Behance <ExternalLink size={13} />
                </a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
                  <Linkedin size={14} /> LinkedIn
                </a>
              </div>

              <div className="p-5 rounded-2xl bg-gradient-to-br from-pastel-pink-light/40 to-pastel-lavender-light/40 border border-white/50">
                <p className="text-sm text-text-secondary leading-relaxed">
                  Seven years of creative direction and PR leadership across Pakistani fashion —
                  from independent consulting to running in-house creative for national brands.
                </p>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard direction="right" className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="p-8 glass-card rounded-3xl space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Your Name</label>
                  <input id="name" type="text" name="name" value={formState.name} onChange={handleChange} required autoComplete="name"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
                    placeholder="Jane Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Email</label>
                  <input id="email" type="email" name="email" value={formState.email} onChange={handleChange} required autoComplete="email"
                    className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all"
                    placeholder="jane@example.com" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Subject</label>
                <select id="subject" name="subject" value={formState.subject} onChange={handleChange} required
                  className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all">
                  <option value="">Select a topic</option>
                  <option value="Brand Collaboration">Brand Collaboration</option>
                  <option value="PR Consultation">PR Consultation</option>
                  <option value="Influencer Marketing">Influencer Marketing</option>
                  <option value="Event Management">Event Management</option>
                  <option value="Creative Direction">Creative Direction</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-semibold text-text-secondary mb-2 tracking-wider uppercase">Message</label>
                <textarea id="message" name="message" value={formState.message} onChange={handleChange} required rows={5}
                  className="w-full px-4 py-3.5 rounded-xl bg-white/60 border border-pastel-pink/20 text-text-primary text-sm placeholder:text-text-light focus:outline-none focus:border-pastel-pink-dark/40 focus:ring-2 focus:ring-pastel-pink/20 transition-all resize-none"
                  placeholder="Tell me about your project or inquiry..." />
              </div>

              <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

              <motion.button type="submit" disabled={status === 'loading'} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-semibold rounded-xl shadow-pastel-lg hover:shadow-glow-pink transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </motion.button>

              {status === 'success' && <p className="text-center text-sm text-green-600" role="status">Sent — I&apos;ll get back to you shortly.</p>}
              {status === 'error' && <p className="text-center text-sm text-red-500" role="alert">Something went wrong. Please email me directly at {EMAIL}</p>}
            </form>
          </AnimatedCard>
        </div>
      </div>
    </section>
  );
}