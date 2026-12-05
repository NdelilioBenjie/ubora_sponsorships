'use client';

/*
 * Smooth scrolling like uboratz.org: Lenis 1.2.3 with its default settings, driven by GSAP's
 * ticker and feeding ScrollTrigger, exactly as in the Webflow site's code.
 *
 *   <SmoothScroll />   ← render once, in the root layout (app/layout.tsx), so every page scrolls the same.
 *
 * Needs:  npm install lenis@1.2.3 gsap
 *
 * Two additions for this app:
 *   - Anything that scrolls by itself (the giving popup .ug-overlay, any future modal or list)
 *     keeps its normal scrolling; otherwise the wheel would move the page behind it.
 *   - Visitors who ask their system for reduced motion get normal scrolling.
 */
import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** True for an element that has its own scrollbar and more content than fits. */
function scrollsByItself(node: HTMLElement) {
  if (node.scrollHeight <= node.clientHeight) return false;
  return /(auto|scroll|overlay)/.test(getComputedStyle(node).overflowY);
}

export default function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      prevent: (node) => node.classList.contains('ug-overlay') || scrollsByItself(node),
    });
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, []);

  return null;
}
