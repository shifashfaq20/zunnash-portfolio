import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MotionShell from '@/components/motion/MotionShell';

export const metadata: Metadata = {
  title: 'Zunnash Ashfaq | Creative Head — Fashion & Brand',
  description:
    'Portfolio of Zunnash Ashfaq, Creative Head directing campaigns, shoots, and brand direction for Pakistani fashion and apparel. Seven years across in-house and consulting roles.',
  keywords:
    'Creative Head, Creative Director, Fashion Campaign Direction, Brand Strategy, Pakistan Fashion, Art Direction',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // `scroll-smooth` removed — Lenis owns scrolling now, and the two fight.
    <html lang="en">
      <body className="min-h-screen bg-pastel-cream">
        {/* Navbar and Footer sit INSIDE the shell so their anchor links can
            reach the Lenis instance through context. Outside it, useScrollTo
            silently falls back to native scrollIntoView and the nav jumps
            while the page is mid-inertia. */}
        <MotionShell>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </MotionShell>
      </body>
    </html>
  );
}
