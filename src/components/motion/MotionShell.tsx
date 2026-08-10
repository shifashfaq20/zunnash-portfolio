'use client';

import type { ReactNode } from 'react';
import SmoothScroll from './SmoothScroll';
import ScrollProgress from './ScrollProgress';
import CursorFollower from './CursorFollower';
import Grain from './Grain';
import PageIntro from './PageIntro';

/**
 * The single 'use client' boundary for global motion.
 * layout.tsx and page.tsx stay server components, so the page keeps
 * prerendering static and only this subtree ships to the browser.
 */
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
