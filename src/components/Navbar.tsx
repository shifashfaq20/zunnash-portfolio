// 'use client';

// import { useState, useEffect } from 'react';
// import { motion, AnimatePresence } from 'framer-motion';

// const navLinks = [
//   { name: 'Home', href: '#home' },
//   { name: 'About', href: '#about' },
//   { name: 'Skills', href: '#skills' },
//   { name: 'Experience', href: '#experience' },
//   { name: 'Collaborations', href: '#collaborations' },
//   { name: 'Brands', href: '#brands' },
//   { name: 'Contact', href: '#contact' },
// ];

// export default function Navbar() {
//   const [isScrolled, setIsScrolled] = useState(false);
//   const [isMobileOpen, setIsMobileOpen] = useState(false);
//   const [activeSection, setActiveSection] = useState('home');

//   useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 50);

//       const sections = navLinks.map((link) => link.href.slice(1));
//       for (let i = sections.length - 1; i >= 0; i--) {
//         const el = document.getElementById(sections[i]);
//         if (el) {
//           const rect = el.getBoundingClientRect();
//           if (rect.top <= 150) {
//             setActiveSection(sections[i]);
//             break;
//           }
//         }
//       }
//     };

//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   const handleClick = (href: string) => {
//     setIsMobileOpen(false);
//     const el = document.querySelector(href);
//     if (el) {
//       el.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100 }}
//         animate={{ y: 0 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           isScrolled
//             ? 'bg-white/70 backdrop-blur-xl shadow-pastel border-b border-pastel-pink/20'
//             : 'bg-transparent'
//         }`}
//       >
//         <div className="max-w-7xl mx-auto px-6 lg:px-8">
//           <div className="flex items-center justify-between h-20">
//             {/* Logo */}
//             <motion.a
//               href="#home"
//               onClick={(e) => {
//                 e.preventDefault();
//                 handleClick('#home');
//               }}
//               className="flex items-center gap-2"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
//                 <span className="text-white font-serif font-bold text-lg">Z</span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-serif font-bold text-text-primary text-lg leading-tight">
//                   Zunnash
//                 </span>
//                 <span className="text-[10px] tracking-[0.3em] text-text-muted uppercase">
//                   Creative Head
//                 </span>
//               </div>
//             </motion.a>

//             {/* Desktop Nav */}
//             <div className="hidden lg:flex items-center gap-1">
//               {navLinks.map((link) => (
//                 <motion.a
//                   key={link.name}
//                   href={link.href}
//                   onClick={(e) => {
//                     e.preventDefault();
//                     handleClick(link.href);
//                   }}
//                   className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
//                     activeSection === link.href.slice(1)
//                       ? 'text-pastel-rose-dark'
//                       : 'text-text-secondary hover:text-text-primary'
//                   }`}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                 >
//                   {activeSection === link.href.slice(1) && (
//                     <motion.div
//                       layoutId="navbar-active"
//                       className="absolute inset-0 bg-pastel-pink-light/60 rounded-full"
//                       transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//                     />
//                   )}
//                   <span className="relative z-10">{link.name}</span>
//                 </motion.a>
//               ))}
//             </div>

//             {/* CTA Button */}
//             <motion.a
//               href="#contact"
//               onClick={(e) => {
//                 e.preventDefault();
//                 handleClick('#contact');
//               }}
//               className="hidden lg:flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white text-sm font-medium rounded-full shadow-pastel hover:shadow-pastel-lg transition-all duration-300"
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <span>Let&apos;s Connect</span>
//               <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
//               </svg>
//             </motion.a>

//             {/* Mobile Menu Button */}
//             <button
//               onClick={() => setIsMobileOpen(!isMobileOpen)}
//               className="lg:hidden relative w-10 h-10 flex items-center justify-center"
//             >
//               <div className="flex flex-col gap-1.5">
//                 <motion.span
//                   animate={isMobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
//                   className="w-6 h-0.5 bg-text-primary rounded-full origin-center transition-all"
//                 />
//                 <motion.span
//                   animate={isMobileOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
//                   className="w-6 h-0.5 bg-text-primary rounded-full transition-all"
//                 />
//                 <motion.span
//                   animate={isMobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
//                   className="w-6 h-0.5 bg-text-primary rounded-full origin-center transition-all"
//                 />
//               </div>
//             </button>
//           </div>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {isMobileOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="fixed inset-0 z-40 lg:hidden"
//           >
//             <div
//               className="absolute inset-0 bg-black/20 backdrop-blur-sm"
//               onClick={() => setIsMobileOpen(false)}
//             />
//             <motion.div
//               initial={{ x: '100%' }}
//               animate={{ x: 0 }}
//               exit={{ x: '100%' }}
//               transition={{ type: 'spring', stiffness: 300, damping: 30 }}
//               className="absolute right-0 top-0 h-full w-80 bg-white/90 backdrop-blur-xl shadow-pastel-xl p-8 pt-24"
//             >
//               <div className="flex flex-col gap-2">
//                 {navLinks.map((link, i) => (
//                   <motion.a
//                     key={link.name}
//                     href={link.href}
//                     initial={{ opacity: 0, x: 20 }}
//                     animate={{ opacity: 1, x: 0 }}
//                     transition={{ delay: i * 0.05 }}
//                     onClick={(e) => {
//                       e.preventDefault();
//                       handleClick(link.href);
//                     }}
//                     className={`px-4 py-3 rounded-xl text-lg font-medium transition-all ${
//                       activeSection === link.href.slice(1)
//                         ? 'bg-pastel-pink-light/60 text-pastel-rose-dark'
//                         : 'text-text-secondary hover:bg-pastel-cream-dark'
//                     }`}
//                   >
//                     {link.name}
//                   </motion.a>
//                 ))}
//               </div>

//               <motion.a
//                 href="#contact"
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.4 }}
//                 onClick={(e) => {
//                   e.preventDefault();
//                   handleClick('#contact');
//                 }}
//                 className="mt-8 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-medium rounded-full shadow-pastel"
//               >
//                 Let&apos;s Connect
//               </motion.a>
//             </motion.div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   );
// }



//Navbar.tsx 
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown } from 'lucide-react';
import { LINKS } from '@/lib/links';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Collaborations', href: '#collaborations' },
  { name: 'Brands', href: '#brands' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      const sections = navLinks.map((link) => link.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (href: string) => {
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/70 backdrop-blur-xl shadow-pastel border-b border-pastel-pink/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleClick('#home');
              }}
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pastel-pink via-pastel-lavender to-pastel-blue flex items-center justify-center">
                <span className="text-white font-serif font-bold text-lg">Z</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif font-bold text-text-primary text-lg leading-tight">
                  Zunnash
                </span>
                <span className="text-[10px] tracking-[0.3em] text-text-muted uppercase">
                  Creative Head
                </span>
              </div>
            </motion.a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(link.href);
                  }}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                    activeSection === link.href.slice(1)
                      ? 'text-pastel-rose-dark'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {activeSection === link.href.slice(1) && (
                    <motion.div
                      layoutId="navbar-active"
                      className="absolute inset-0 bg-pastel-pink-light/60 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </motion.a>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <motion.a
                href={LINKS.cv}
                download
                className="flex items-center gap-2 px-5 py-2.5 border border-pastel-pink/40 text-text-primary text-sm font-medium rounded-full hover:bg-pastel-pink-light/50 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FileDown size={15} strokeWidth={1.5} />
                <span>CV</span>
              </motion.a>
              <motion.a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleClick('#contact');
                }}
                className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white text-sm font-medium rounded-full shadow-pastel hover:shadow-pastel-lg transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Let&apos;s Connect</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </motion.a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center"
            >
              <div className="flex flex-col gap-1.5">
                <motion.span
                  animate={isMobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-text-primary rounded-full origin-center transition-all"
                />
                <motion.span
                  animate={isMobileOpen ? { opacity: 0, x: 10 } : { opacity: 1, x: 0 }}
                  className="w-6 h-0.5 bg-text-primary rounded-full transition-all"
                />
                <motion.span
                  animate={isMobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                  className="w-6 h-0.5 bg-text-primary rounded-full origin-center transition-all"
                />
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={() => setIsMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="absolute right-0 top-0 h-full w-80 bg-white/90 backdrop-blur-xl shadow-pastel-xl p-8 pt-24"
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick(link.href);
                    }}
                    className={`px-4 py-3 rounded-xl text-lg font-medium transition-all ${
                      activeSection === link.href.slice(1)
                        ? 'bg-pastel-pink-light/60 text-pastel-rose-dark'
                        : 'text-text-secondary hover:bg-pastel-cream-dark'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
              </div>

              <motion.a
                href="#contact"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={(e) => {
                  e.preventDefault();
                  handleClick('#contact');
                }}
                className="mt-8 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-pastel-pink-dark to-pastel-lavender-dark text-white font-medium rounded-full shadow-pastel"
              >
                Let&apos;s Connect
              </motion.a>

              <motion.a
                href={LINKS.cv}
                download
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-3 flex items-center justify-center gap-2 px-6 py-3 border border-pastel-pink/40 text-text-primary font-medium rounded-full"
              >
                <FileDown size={16} strokeWidth={1.5} />
                Download CV
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}