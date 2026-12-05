/*
 * Motion for the sponsor sections.
 * The first four functions are the scripts that run on uboratz.org (Webflow custom code),
 * ported as-is and scoped to the sections' root element so they can't touch the rest of the app:
 *   - initDirectionalButtonHover  (pill buttons: circle grows from the mouse position)
 *   - initGradientWaveText        (headings colour in letter by letter while scrolling)
 *   - initGlobalParallax          (floating icons and photos drift while scrolling)
 *   - initMarqueeScrollDirection  (icon strip; flips direction with the scroll)
 * initReveals and initZoom are small additions in the same easing family.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

export function initSponsorAnimations(root: HTMLElement): () => void {
  gsap.registerPlugin(ScrollTrigger, SplitText);

  const cleanups: Array<() => void> = [initDirectionalButtonHover(root)];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let mm: gsap.MatchMedia | undefined;
  const ctx = gsap.context(() => {
    if (reduceMotion) return;
    initGradientWaveText(root);
    mm = initGlobalParallax(root);
    initMarqueeScrollDirection(root);
    initReveals(root);
    initZoom(root);
  }, root);

  // Content above these sections (the children grid) loads and filters after first paint,
  // so trigger positions are re-measured whenever the page height changes.
  let timer: number | undefined;
  const refresh = () => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => ScrollTrigger.refresh(), 150);
  };
  const ro = new ResizeObserver(refresh);
  ro.observe(document.body);
  document.fonts?.ready.then(refresh);
  cleanups.push(() => {
    ro.disconnect();
    window.clearTimeout(timer);
  });

  return () => {
    cleanups.forEach((fn) => fn());
    mm?.revert();
    ctx.revert();
  };
}

/* ---------- uboratz.org: Directional Button Hover ---------- */
function initDirectionalButtonHover(root: HTMLElement) {
  const buttons = root.querySelectorAll<HTMLElement>('[data-btn-hover]');

  function handleHover(event: MouseEvent) {
    const button = event.currentTarget as HTMLElement;
    const buttonRect = button.getBoundingClientRect();

    const buttonWidth = buttonRect.width;
    const buttonHeight = buttonRect.height;
    const buttonCenterX = buttonRect.left + buttonWidth / 2;

    const offsetXFromLeft = ((event.clientX - buttonRect.left) / buttonWidth) * 100;
    const offsetYFromTop = ((event.clientY - buttonRect.top) / buttonHeight) * 100;
    const offsetXFromCenter = Math.abs(((event.clientX - buttonCenterX) / (buttonWidth / 2)) * 50);

    const circle = button.querySelector<HTMLElement>('.ubs-btn__circle');
    if (circle) {
      circle.style.left = `${offsetXFromLeft.toFixed(1)}%`;
      circle.style.top = `${offsetYFromTop.toFixed(1)}%`;
      circle.style.width = `${115 + Number(offsetXFromCenter.toFixed(1)) * 2}%`;
    }
  }

  buttons.forEach((button) => {
    button.addEventListener('mouseenter', handleHover);
    button.addEventListener('mouseleave', handleHover);
  });
  return () =>
    buttons.forEach((button) => {
      button.removeEventListener('mouseenter', handleHover);
      button.removeEventListener('mouseleave', handleHover);
    });
}

/* ---------- uboratz.org: Gradient Wave Text on Scroll ---------- */
function initGradientWaveText(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-gradient-wave-text]').forEach((heading) => {
    const scrollStart = heading.getAttribute('data-gradient-wave-scroll-start') || 'top 90%';
    // clamp() = finish by the bottom of the page at the latest (the statement sits right above the footer)
    const scrollEnd = `clamp(${heading.getAttribute('data-gradient-wave-scroll-end') || 'center 60%'})`;
    const startColor = heading.getAttribute('data-gradient-wave-color-start') || 'rgba(0, 0, 0, 0.2)';
    const waveColor = heading.getAttribute('data-gradient-wave-color-wave') || '#00a3dd';
    const waveDuration = parseFloat(heading.getAttribute('data-gradient-wave-duration') || '') || 0.4;
    const scrubValue = parseFloat(heading.getAttribute('data-gradient-wave-scrub') || '') || 0.1;
    const endColor = getComputedStyle(heading).color;

    new SplitText(heading, {
      type: 'words, chars',
      autoSplit: true,
      onSplit(self) {
        const chars = self.chars;
        const activeChars = new Set<Element>();
        const progress = { value: 0 };
        let isReady = false;

        const syncChars = () => {
          const activeCount = Math.round(progress.value * chars.length);
          chars.forEach((char, index) => {
            const isActive = index < activeCount;
            gsap.killTweensOf(char);
            gsap.set(char, { color: isActive ? endColor : startColor });
            if (isActive) activeChars.add(char);
            else activeChars.delete(char);
          });
        };

        return gsap.context(() => {
          gsap.set(chars, { color: startColor });

          gsap.to(progress, {
            value: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: heading,
              start: scrollStart,
              end: scrollEnd,
              scrub: scrubValue,
              onRefresh: () => {
                isReady = false;
                syncChars();
                requestAnimationFrame(() => {
                  isReady = true;
                });
              },
            },
            onUpdate: () => {
              // Right after a layout refresh: snap to the current state instead of skipping the update,
              // otherwise the last letters can stay faint if scrolling stops in that frame.
              if (!isReady) {
                syncChars();
                return;
              }
              const activeCount = Math.round(progress.value * chars.length);
              chars.forEach((char, index) => {
                const isActive = index < activeCount;

                if (isActive && !activeChars.has(char)) {
                  activeChars.add(char);
                  gsap.killTweensOf(char);
                  gsap
                    .timeline()
                    .to(char, { color: waveColor, duration: waveDuration * 0.3, ease: 'power2.out' })
                    .to(char, { color: endColor, duration: waveDuration * 0.7, ease: 'power2.in' });
                }

                if (!isActive && activeChars.has(char)) {
                  activeChars.delete(char);
                  gsap.killTweensOf(char);
                  gsap.to(char, { color: startColor, duration: waveDuration * 0.5, ease: 'none' });
                }
              });
            },
          });
        }, heading);
      },
    });
  });
}

/* ---------- uboratz.org: Global Parallax ---------- */
function initGlobalParallax(root: HTMLElement) {
  const mm = gsap.matchMedia();

  mm.add(
    {
      isMobile: '(max-width: 479px)',
      isMobileLandscape: '(max-width: 767px)',
      isTablet: '(max-width: 991px)',
      isDesktop: '(min-width: 992px)',
    },
    (context) => {
      const { isMobile, isMobileLandscape, isTablet } = context.conditions as Record<string, boolean>;

      const ctx = gsap.context(() => {
        root.querySelectorAll<HTMLElement>('[data-parallax="trigger"]').forEach((trigger) => {
          const disable = trigger.getAttribute('data-parallax-disable');
          if (
            (disable === 'mobile' && isMobile) ||
            (disable === 'mobileLandscape' && isMobileLandscape) ||
            (disable === 'tablet' && isTablet)
          )
            return;

          const target = trigger.querySelector<HTMLElement>('[data-parallax="target"]') || trigger;
          const direction = trigger.getAttribute('data-parallax-direction') || 'vertical';
          const prop = direction === 'horizontal' ? 'xPercent' : 'yPercent';

          const scrubAttr = trigger.getAttribute('data-parallax-scrub');
          const startAttr = trigger.getAttribute('data-parallax-start');
          const endAttr = trigger.getAttribute('data-parallax-end');

          const scrub = scrubAttr !== null ? parseFloat(scrubAttr) : true;
          const startVal = startAttr !== null ? parseFloat(startAttr) : 20;
          const endVal = endAttr !== null ? parseFloat(endAttr) : -20;

          const scrollStart = `clamp(${trigger.getAttribute('data-parallax-scroll-start') || 'top bottom'})`;
          const scrollEnd = `clamp(${trigger.getAttribute('data-parallax-scroll-end') || 'bottom top'})`;

          gsap.fromTo(
            target,
            { [prop]: startVal },
            {
              [prop]: endVal,
              ease: 'none',
              scrollTrigger: { trigger, start: scrollStart, end: scrollEnd, scrub },
            },
          );
        });
      });

      return () => ctx.revert();
    },
  );

  return mm;
}

/* ---------- uboratz.org: Marquee with Scroll Direction ---------- */
function initMarqueeScrollDirection(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-marquee-scroll-direction-target]').forEach((marquee) => {
    const marqueeContent = marquee.querySelector<HTMLElement>('[data-marquee-collection-target]');
    const marqueeScroll = marquee.querySelector<HTMLElement>('[data-marquee-scroll-target]');
    if (!marqueeContent || !marqueeScroll) return;

    const { marqueeSpeed: speed, marqueeDirection: direction, marqueeScrollSpeed: scrollSpeed } = marquee.dataset;

    const marqueeSpeedAttr = parseFloat(speed || '50');
    const marqueeDirectionAttr = direction === 'right' ? 1 : -1;
    const scrollSpeedAttr = parseFloat(scrollSpeed || '10');
    const speedMultiplier = window.innerWidth < 479 ? 0.25 : window.innerWidth < 991 ? 0.5 : 1;

    const marqueeSpeed = marqueeSpeedAttr * (marqueeContent.offsetWidth / window.innerWidth) * speedMultiplier;

    marqueeScroll.style.marginLeft = `${scrollSpeedAttr * -1}%`;
    marqueeScroll.style.width = `${scrollSpeedAttr * 2 + 100}%`;

    // (The copies are rendered by IconMarquee.tsx, so no cloning here.)
    const marqueeItems = marquee.querySelectorAll('[data-marquee-collection-target]');
    const animation = gsap
      .to(marqueeItems, { xPercent: -100, repeat: -1, duration: marqueeSpeed, ease: 'linear' })
      .totalProgress(0.5);

    gsap.set(marqueeItems, { xPercent: marqueeDirectionAttr === 1 ? 100 : -100 });
    animation.timeScale(marqueeDirectionAttr);
    animation.play();

    marquee.setAttribute('data-marquee-status', 'normal');

    ScrollTrigger.create({
      trigger: marquee,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const isInverted = self.direction === 1;
        const currentDirection = isInverted ? -marqueeDirectionAttr : marqueeDirectionAttr;
        animation.timeScale(currentDirection);
        marquee.setAttribute('data-marquee-status', isInverted ? 'normal' : 'inverted');
      },
    });

    const tl = gsap.timeline({
      scrollTrigger: { trigger: marquee, start: '0% 100%', end: '100% 0%', scrub: 0 },
    });
    const scrollStart = marqueeDirectionAttr === -1 ? scrollSpeedAttr : -scrollSpeedAttr;
    const scrollEnd = -scrollStart;
    tl.fromTo(marqueeScroll, { x: `${scrollStart}vw` }, { x: `${scrollEnd}vw`, ease: 'none' });
  });
}

/* ---------- Fade-up for copy, tiles and FAQ rows ---------- */
function initReveals(root: HTMLElement) {
  const items = gsap.utils.toArray<HTMLElement>('[data-ubs-reveal]', root);
  if (!items.length) return;
  gsap.set(items, { autoAlpha: 0, y: 32 });
  ScrollTrigger.batch(items, {
    start: 'top 90%',
    once: true,
    onEnter: (batch) =>
      gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.08, overwrite: true }),
  });
}

/* ---------- Gentle settle-in for the big photo ---------- */
function initZoom(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>('[data-ubs-zoom]').forEach((img) => {
    gsap.fromTo(
      img,
      { scale: 1.08, transformOrigin: '50% 100%' },
      {
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: img.parentElement || img, start: 'top bottom', end: 'top 25%', scrub: true },
      },
    );
  });
}
