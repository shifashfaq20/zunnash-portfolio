// import type { Metadata } from 'next';
// import './globals.css';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';

// export const metadata: Metadata = {
//   title: 'Zunnash Ashfaq | Creative Head & PR Manager',
//   description: 'Portfolio of Zunnash Ashfaq - Creative Head, PR & Marketing Manager specializing in fashion, beauty, and lifestyle brand management.',
//   keywords: 'PR Manager, Creative Head, Fashion, Marketing, Brand Management, Influencer Marketing',
// };

// export default function RootLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en" className="scroll-smooth">
//       <body className="bg-pastel-cream min-h-screen">
//         <Navbar />
//         <main>{children}</main>
//         <Footer />
//       </body>
//     </html>
//   );
// }


import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: 'Zunnash Ashfaq | Creative Head — Fashion & Brand',
  description:
    'Portfolio of Zunnash Ashfaq, Creative Head directing campaigns, shoots, and brand direction for Pakistani fashion and apparel. Seven years across in-house and consulting roles.',
  keywords: 'Creative Head, Creative Director, Fashion Campaign Direction, Brand Strategy, Pakistan Fashion, Art Direction',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-pastel-cream min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}