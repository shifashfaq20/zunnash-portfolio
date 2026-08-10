// 'use client';

// import { motion } from 'framer-motion';

// const footerLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Experience', href: '#experience' },
//   { name: 'Collaborations', href: '#collaborations' },
//   { name: 'Brands', href: '#brands' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Footer() {
//   const handleClick = (href: string) => {
//     const el = document.querySelector(href);
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <footer className="relative overflow-hidden">
//       {/* Top gradient */}
//       <div className="h-px bg-gradient-to-r from-transparent via-pastel-pink to-transparent" />

//       <div className="bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20 py-16">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-12 mb-12">
//             {/* Brand */}
//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
//                   <span className="text-white font-serif font-bold">Z</span>
//                 </div>
//                 <div>
//                   <h3 className="font-serif font-bold text-text-primary text-lg">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-[0.3em] text-text-muted uppercase">
//                     Creative Head
//                   </p>
//                 </div>
//               </div>
//               <p className="text-sm text-text-muted leading-relaxed">
//                 Shaping brand narratives through strategic PR, authentic storytelling, and creative
//                 direction across fashion, beauty, and lifestyle.
//               </p>
//             </div>

//             {/* Quick Links */}
//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Quick Links</h4>
//               <div className="grid grid-cols-2 gap-2">
//                 {footerLinks.map((link) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={(e) => {
//                       e.preventDefault();
//                       handleClick(link.href);
//                     }}
//                     whileHover={{ x: 3 }}
//                     className="text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
//                   >
//                     {link.name}
//                   </motion.a>
//                 ))}
//               </div>
//             </div>

//             {/* Contact */}
//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Contact</h4>
//               <div className="space-y-3">
//                 <a
//                   href="mailto:Nashiashfaq.1432@gmail.com"
//                   className="flex items-center gap-2 text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
//                 >
//                   <span>📧</span>
//                   <span>Nashiashfaq.1432@gmail.com</span>
//                 </a>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <span>📍</span>
//                   <span>Pakistan</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <span>💼</span>
//                   <span>Open for Collaborations</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Divider */}
//           <div className="h-px bg-gradient-to-r from-transparent via-pastel-lavender/40 to-transparent mb-8" />

//           {/* Bottom */}
//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-xs text-text-light">
//               © {new Date().getFullYear()} Shifa Ashfaq. All rights reserved.
//             </p>
//             <div className="flex items-center gap-1 text-xs text-text-light">
//               <span>Crafted with</span>
//               <motion.span
//                 animate={{ scale: [1, 1.2, 1] }}
//                 transition={{ repeat: Infinity, duration: 1.5 }}
//                 className="text-pastel-pink-dark"
//               >
                
//               </motion.span>
//               creativity
//             </div>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }



// 'use client';

// import { motion } from 'framer-motion';
// // If it's LinkedinIcon
// import { LinkedinIcon } from 'lucide-react';
// import { Mail, MapPin, Briefcase, LinkedinIcon, ExternalLink, FileDown } from 'lucide-react';
// import { LINKS } from '@/lib/links';

// const footerLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Experience', href: '#experience' },
//   { name: 'Collaborations', href: '#collaborations' },
//   { name: 'Brands', href: '#brands' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Footer() {
//   const handleClick = (href: string) => {
//     const el = document.querySelector(href);
//     if (el) el.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <footer className="relative overflow-hidden">
//       <div className="h-px bg-gradient-to-r from-transparent via-pastel-pink to-transparent" />

//       <div className="bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20 py-16">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-12 mb-12">
//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
//                   <span className="text-white font-serif font-bold">Z</span>
//                 </div>
//                 <div>
//                   <h3 className="font-serif font-bold text-text-primary text-lg">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Creative Head</p>
//                 </div>
//               </div>
//               <p className="text-sm text-text-muted leading-relaxed mb-4">
//                 Directing creative for Pakistani fashion and apparel — concept, campaign, and brand
//                 narrative across shoots, launches, and press.
//               </p>

//               <div className="flex flex-wrap items-center gap-3">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={12} />
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <LinkedinIcon size={13} /> LinkedIn
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.cv} download
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <FileDown size={13} /> CV
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Quick Links</h4>
//               <div className="grid grid-cols-2 gap-2">
//                 {footerLinks.map((link) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
//                     whileHover={{ x: 3 }}
//                     className="text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
//                   >
//                     {link.name}
//                   </motion.a>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Contact</h4>
//               <div className="space-y-3">
//                 <a href="mailto:Nashiashfaq.1432@gmail.com"
//                   className="flex items-center gap-2 text-sm text-text-muted hover:text-pastel-rose-dark transition-colors">
//                   <Mail size={15} strokeWidth={1.5} />
//                   <span>Nashiashfaq.1432@gmail.com</span>
//                 </a>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <MapPin size={15} strokeWidth={1.5} />
//                   <span>Lahore, Pakistan</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <Briefcase size={15} strokeWidth={1.5} />
//                   <span>Open for Collaborations</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="h-px bg-gradient-to-r from-transparent via-pastel-lavender/40 to-transparent mb-8" />

//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-xs text-text-light">
//               © {new Date().getFullYear()} Zunnash Ashfaq. All rights reserved.
//             </p>
//             <p className="text-xs text-text-light">Creative Head · Fashion & Brand</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


// 'use client';

// import { motion } from 'framer-motion';
// import { Mail, MapPin, Briefcase, LinkedinIcon, ExternalLink, FileDown } from 'lucide-react';
// import { LINKS } from '@/lib/links';

// const footerLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Experience', href: '#experience' },
//   { name: 'Collaborations', href: '#collaborations' },
//   { name: 'Brands', href: '#brands' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Footer() {
//   const handleClick = (href: string) => {
//     const el = document.querySelector(href);
//     if (el) el.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <footer className="relative overflow-hidden">
//       <div className="h-px bg-gradient-to-r from-transparent via-pastel-pink to-transparent" />

//       <div className="bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20 py-16">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-12 mb-12">
//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
//                   <span className="text-white font-serif font-bold">Z</span>
//                 </div>
//                 <div>
//                   <h3 className="font-serif font-bold text-text-primary text-lg">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Creative Head</p>
//                 </div>
//               </div>
//               <p className="text-sm text-text-muted leading-relaxed mb-4">
//                 Directing creative for Pakistani fashion and apparel — concept, campaign, and brand
//                 narrative across shoots, launches, and press.
//               </p>

//               <div className="flex flex-wrap items-center gap-3">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={12} />
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <LinkedinIcon size={13} /> LinkedIn
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.cv} download
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <FileDown size={13} /> CV
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Quick Links</h4>
//               <div className="grid grid-cols-2 gap-2">
//                 {footerLinks.map((link) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
//                     whileHover={{ x: 3 }}
//                     className="text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
//                   >
//                     {link.name}
//                   </motion.a>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Contact</h4>
//               <div className="space-y-3">
//                 <a href="mailto:Nashiashfaq.1432@gmail.com"
//                   className="flex items-center gap-2 text-sm text-text-muted hover:text-pastel-rose-dark transition-colors">
//                   <Mail size={15} strokeWidth={1.5} />
//                   <span>Nashiashfaq.1432@gmail.com</span>
//                 </a>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <MapPin size={15} strokeWidth={1.5} />
//                   <span>Lahore, Pakistan</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <Briefcase size={15} strokeWidth={1.5} />
//                   <span>Open for Collaborations</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="h-px bg-gradient-to-r from-transparent via-pastel-lavender/40 to-transparent mb-8" />

//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-xs text-text-light">
//               © {new Date().getFullYear()} Zunnash Ashfaq. All rights reserved.
//             </p>
//             <p className="text-xs text-text-light">Creative Head · Fashion & Brand</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


// 'use client';

// import { motion } from 'framer-motion';
// import { Mail, MapPin, Briefcase, Linkedin, ExternalLink, FileDown } from 'lucide-react';
// import { LINKS } from '@/lib/links';

// const footerLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Experience', href: '#experience' },
//   { name: 'Collaborations', href: '#collaborations' },
//   { name: 'Brands', href: '#brands' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Footer() {
//   const handleClick = (href: string) => {
//     const el = document.querySelector(href);
//     if (el) el.scrollIntoView({ behavior: 'smooth' });
//   };

//   return (
//     <footer className="relative overflow-hidden">
//       <div className="h-px bg-gradient-to-r from-transparent via-pastel-pink to-transparent" />

//       <div className="bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20 py-16">
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="grid md:grid-cols-3 gap-12 mb-12">
//             <div>
//               <div className="flex items-center gap-3 mb-4">
//                 <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
//                   <span className="text-white font-serif font-bold">Z</span>
//                 </div>
//                 <div>
//                   <h3 className="font-serif font-bold text-text-primary text-lg">Zunnash Ashfaq</h3>
//                   <p className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Creative Head</p>
//                 </div>
//               </div>
//               <p className="text-sm text-text-muted leading-relaxed mb-4">
//                 Directing creative for Pakistani fashion and apparel — concept, campaign, and brand
//                 narrative across shoots, launches, and press.
//               </p>

//               <div className="flex flex-wrap items-center gap-3">
//                 <a href={LINKS.behance} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   Behance <ExternalLink size={12} />
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <Linkedin size={13} /> LinkedIn
//                 </a>
//                 <span className="text-text-light">·</span>
//                 <a href={LINKS.cv} download
//                   className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
//                   <FileDown size={13} /> CV
//                 </a>
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Quick Links</h4>
//               <div className="grid grid-cols-2 gap-2">
//                 {footerLinks.map((link) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
//                     whileHover={{ x: 3 }}
//                     className="text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
//                   >
//                     {link.name}
//                   </motion.a>
//                 ))}
//               </div>
//             </div>

//             <div>
//               <h4 className="font-serif font-bold text-text-primary mb-4">Contact</h4>
//               <div className="space-y-3">
//                 <a href="mailto:Nashiashfaq.1432@gmail.com"
//                   className="flex items-center gap-2 text-sm text-text-muted hover:text-pastel-rose-dark transition-colors">
//                   <Mail size={15} strokeWidth={1.5} />
//                   <span>Nashiashfaq.1432@gmail.com</span>
//                 </a>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <MapPin size={15} strokeWidth={1.5} />
//                   <span>Lahore, Pakistan</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-sm text-text-muted">
//                   <Briefcase size={15} strokeWidth={1.5} />
//                   <span>Open for Collaborations</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="h-px bg-gradient-to-r from-transparent via-pastel-lavender/40 to-transparent mb-8" />

//           <div className="flex flex-col md:flex-row justify-between items-center gap-4">
//             <p className="text-xs text-text-light">
//               © {new Date().getFullYear()} Shifa Ashfaq. All rights reserved.
//             </p>
//             <p className="text-xs text-text-light">Creative Head · Fashion & Brand</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }


//Footer.tsx
'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Briefcase, Linkedin, ExternalLink, FileDown } from 'lucide-react';
import { LINKS } from '@/lib/links';

const footerLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Experience', href: '#experience' },
  { name: 'Collaborations', href: '#collaborations' },
  { name: 'Brands', href: '#brands' },
  { name: 'Contact', href: '#contact' },
];

export default function Footer() {
  const handleClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden">
      <div className="h-px bg-gradient-to-r from-transparent via-pastel-pink to-transparent" />

      <div className="bg-gradient-to-b from-pastel-cream to-pastel-pink-light/20 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
                  <span className="text-white font-serif font-bold">Z</span>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-text-primary text-lg">Zunnash Ashfaq</h3>
                  <p className="text-[10px] tracking-[0.3em] text-text-muted uppercase">Creative Head</p>
                </div>
              </div>
              <p className="text-sm text-text-muted leading-relaxed mb-4">
                Directing creative for Pakistani fashion and apparel — concept, campaign, and brand
                narrative across shoots, launches, and press.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a href={LINKS.behance} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
                  Behance <ExternalLink size={12} />
                </a>
                <span className="text-text-light">·</span>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
                  <Linkedin size={13} /> LinkedIn
                </a>
                <span className="text-text-light">·</span>
                <a href={LINKS.cv} download
                  className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-pastel-rose-dark transition-colors">
                  <FileDown size={13} /> CV
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-text-primary mb-4">Quick Links</h4>
              <div className="grid grid-cols-2 gap-2">
                {footerLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleClick(link.href); }}
                    whileHover={{ x: 3 }}
                    className="text-sm text-text-muted hover:text-pastel-rose-dark transition-colors"
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-serif font-bold text-text-primary mb-4">Contact</h4>
              <div className="space-y-3">
                <a href="mailto:Nashiashfaq.1432@gmail.com"
                  className="flex items-center gap-2 text-sm text-text-muted hover:text-pastel-rose-dark transition-colors">
                  <Mail size={15} strokeWidth={1.5} />
                  <span>Nashiashfaq.1432@gmail.com</span>
                </a>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <MapPin size={15} strokeWidth={1.5} />
                  <span>Lahore, Pakistan</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-text-muted">
                  <Briefcase size={15} strokeWidth={1.5} />
                  <span>Open for Collaborations</span>
                </div>
              </div>
            </div>
          </div>

          <div className="h-px bg-gradient-to-r from-transparent via-pastel-lavender/40 to-transparent mb-8" />

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-text-light">
              © {new Date().getFullYear()} Zunnash Ashfaq. All rights reserved.
            </p>
            <p className="text-xs text-text-light">Creative Head · Fashion & Brand</p>
          </div>
        </div>
      </div>
    </footer>
  );
}