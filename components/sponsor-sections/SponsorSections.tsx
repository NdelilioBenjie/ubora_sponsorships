'use client';

/*
 * UBORA sponsor page — everything below the children grid (Figma "Main Sponsor Page", frames 1–7).
 *
 *   <SponsorSections />   ← drop this under the children grid, above the footer: after the closing
 *                            tag of the grid's <section className="wrap sec">, not inside it.
 *   <SmoothScroll />      ← once, in the root layout (see SmoothScroll.tsx).
 *
 * Needs:  npm install gsap   (3.13 or newer; SplitText is included free)
 * Assets: /public/sponsor-sections/*
 */
import { useEffect, useRef } from 'react';
import './sponsor-sections.css';
import { initSponsorAnimations } from './animations';
import { LaunchALeader } from './sections/LaunchALeader';
import { Journey } from './sections/Journey';
import { MentorGraduate } from './sections/MentorGraduate';
import { GoToTanzania } from './sections/GoToTanzania';
import { IconMarquee } from './sections/IconMarquee';
import { SponsorFaq } from './sections/SponsorFaq';
import { Message } from './sections/Message';
import { JoinUsCta } from './sections/JoinUsCta';

export default function SponsorSections() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;

    // Full page width wherever this is placed (see .ubs in the CSS). The page width
    // without the scrollbar, kept current when the window or the scrollbar changes.
    const fitToPage = () => el.style.setProperty('--ubs-page-w', `${document.documentElement.clientWidth}px`);
    fitToPage();
    const pageObserver = new ResizeObserver(fitToPage);
    pageObserver.observe(document.documentElement);

    const stopAnimations = initSponsorAnimations(el);
    return () => {
      pageObserver.disconnect();
      stopAnimations();
    };
  }, []);

  return (
    <div className="ubs" ref={root}>
      {/* Frame 1 */}
      <LaunchALeader />
      {/* Frame 2 */}
      <Journey />
      <div className="ubs-dark">
        {/* Frames 3 and 4 share one dark patterned background */}
        <MentorGraduate />
        <GoToTanzania />
      </div>
      <div className="ubs-light ubs-pattern-light">
        {/* Frame 5 (icon strip + FAQ) and frame 6 share one light patterned background */}
        <IconMarquee />
        <SponsorFaq />
        <Message />
      </div>
      {/* Frame 7 */}
      <JoinUsCta />
    </div>
  );
}
