# Motion overhaul — integration

## 1. Install

```bash
npm i lenis
```

`framer-motion` is already in the project — nothing else is added. Lenis is ~3 kB gzipped.

## 2. File placement

```
src/lib/motion.ts                        ← new: the token system
src/components/motion/Reveal.tsx         ← new
src/components/motion/SplitText.tsx      ← new
src/components/motion/SmoothScroll.tsx   ← new
src/components/motion/ScrollProgress.tsx ← new
src/components/motion/CursorFollower.tsx ← new
src/components/motion/Magnetic.tsx       ← new
src/components/motion/Grain.tsx          ← new
src/components/motion/VelocityMarquee.tsx← new
src/components/motion/ScrollRule.tsx     ← new
src/components/motion/PageIntro.tsx      ← new
src/components/motion/index.ts           ← new

src/components/SectionTitle.tsx          ← replace
src/components/AnimatedCard.tsx          ← replace
src/components/Navbar.tsx                ← replace
src/components/Hero.tsx                  ← replace
src/components/CelebrityWork.tsx         ← replace
src/components/ParallaxSection.tsx       ← replaces ParallexSection.tsx (delete the old file)
```

Then append `globals-additions.css` to `src/app/globals.css`.

**Rename fallout:** `ParallexSection.tsx` → `ParallaxSection.tsx`. Fix any import with:

```bash
rg -l "ParallexSection" src | xargs sed -i '' 's/ParallexSection/ParallaxSection/g'   # macOS
rg -l "ParallexSection" src | xargs sed -i  's/ParallexSection/ParallaxSection/g'      # Linux
rm src/components/ParallexSection.tsx
```

## 3. Wire the providers

The motion shell lives in **one** client component so `layout.tsx` and `page.tsx` stay server components and the page keeps prerendering static.

```tsx
// src/components/motion/MotionShell.tsx
'use client';
import type { ReactNode } from 'react';
import SmoothScroll from './SmoothScroll';
import ScrollProgress from './ScrollProgress';
import CursorFollower from './CursorFollower';
import Grain from './Grain';
import PageIntro from './PageIntro';

export default function MotionShell({ children }: { children: ReactNode }) {
  return (
    <SmoothScroll>
      <PageIntro />
      <ScrollProgress />
      <CursorFollower />
      <Grain />
      {children}
    </SmoothScroll>
  );
}
```

```tsx
// src/app/layout.tsx  (stays a server component)
import MotionShell from '@/components/motion/MotionShell';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={/* your existing font classes */ ''}>
        <MotionShell>{children}</MotionShell>
      </body>
    </html>
  );
}
```

If the bundle budget gets tight, the cursor and grain are the cheapest things to defer:

```tsx
const CursorFollower = dynamic(() => import('./CursorFollower'), { ssr: false });
```

## 4. Patches for the remaining sections

These are small enough that dropping a whole file would be noise. Each one is a
single edit.

### Skills.tsx — line-by-line cascade

Replace the two inner `motion.div` maps with the shared stagger:

```tsx
import { Stagger, StaggerItem } from './motion/Reveal';

// Core Capabilities
<Stagger className="space-y-3" step="child">
  {capabilities.map((cap) => (
    <StaggerItem key={cap} direction="left">
      <div className="flex items-center gap-3 border-b border-pastel-pink/10 py-3">
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-pastel-rose-dark" />
        <span className="text-sm text-text-secondary">{cap}</span>
      </div>
    </StaggerItem>
  ))}
</Stagger>

// Working Style — grid uses the tighter cascade
<Stagger className="grid grid-cols-2 gap-4" step="cascade" delay={0.15}>
  {softSkills.map((skill) => (
    <StaggerItem key={skill.name}>
      <div className="glass-card rounded-2xl p-5 text-center">…</div>
    </StaggerItem>
  ))}
</Stagger>
```

Delete the `useInView` import and hook — `Stagger` handles the trigger.
Same edit applies verbatim to the `services` grid in **BrandWork.tsx**, the
`influencers` chips in **Collaborations.tsx**, the `highlights` grid in
**About.tsx**, and the `responsibilities` grid in **Experience.tsx**.

### Experience.tsx — timeline that draws itself

Wrap the list and drop in the rule. Nothing else changes:

```tsx
import ScrollRule from './motion/ScrollRule';

<div className="relative space-y-8 pl-6 lg:pl-10">
  <ScrollRule className="left-0" />
  {experiences.map((exp, i) => (
    <AnimatedCard key={exp.company} delay={i * 0.12}>…</AnimatedCard>
  ))}
</div>
```

Also change `whileHover={{ y: -3 }}` to `whileHover={{ y: -3 }} transition={transition.fast}`
so the hover uses the shared press curve rather than framer's default spring.
Same for the `whileHover` in Education, Passion, Collaborations and BrandWork —
those cards should settle, not bounce.

### Passion.tsx — the one atmospheric idea

Pick the gradient bloom, drop the grain (the global `<Grain />` already covers texture):

```tsx
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const ref = useRef<HTMLElement>(null);
const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
const bloomY = useTransform(scrollYProgress, [0, 1], ['-20%', '20%']);
const bloomScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1.15, 0.85]);

// replace the two static decorative blur divs with:
<motion.div
  style={{ y: bloomY, scale: bloomScale }}
  className="pointer-events-none absolute left-1/4 top-1/4 h-[520px] w-[520px] rounded-full bg-pastel-lavender/20 blur-3xl"
/>
```

Leave About.tsx's decorative blobs static — one atmospheric section is the point.

### Contact.tsx + Footer.tsx — marquee and magnetic CTA

Above the contact form grid:

```tsx
import VelocityMarquee from './motion/VelocityMarquee';

<VelocityMarquee
  baseVelocity={2}
  className="marquee-type mb-12 font-serif font-bold text-text-primary/10"
>
  Let&apos;s work together —
</VelocityMarquee>
```

In the footer, above the copyright rule:

```tsx
<VelocityMarquee baseVelocity={1.4} className="marquee-type font-serif italic text-pastel-rose-dark/15">
  Nashiashfaq.1432@gmail.com ·
</VelocityMarquee>
```

Wrap the submit button in `<Magnetic strength={10}>` and give the inputs a real
focus transition:

```tsx
className="… transition-[border-color,box-shadow,background-color] duration-300 ease-[cubic-bezier(0.33,1,0.68,1)] focus:border-pastel-pink-dark/40 focus:bg-white/80 focus:ring-2 focus:ring-pastel-pink/20"
```

Also swap the footer's `handleClick` for the Lenis-aware helper so anchors
don't fight the smooth scroller:

```tsx
import { useScrollTo } from './motion/SmoothScroll';
const scrollTo = useScrollTo();
// onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
```

## 5. Verify

```bash
npm run build
```

Check in the browser:

- **Reduced motion** — `Rendering ▸ Emulate prefers-reduced-motion` in DevTools.
  Lenis should not mount, the cursor should not mount, the intro should skip,
  and every reveal should be an opacity fade with no travel.
- **360px** — the horizontal track must render as the vertical grid, no
  overflow, no cursor.
- **Keyboard** — tab through the nav; focus rings visible, anchors land on the
  right section, drawer closes on Escape.
- **CLS** — Performance panel should stay at 0 for the entrance animations;
  nothing animates height or margin on scroll.
