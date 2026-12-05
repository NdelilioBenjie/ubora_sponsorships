import type { CSSProperties, ReactNode } from 'react';

/** Where the files from /public/sponsor-sections are served. */
export const ASSET = '/sponsor-sections';

/** Link targets for the buttons. Change them here. */
export const LINKS = {
  pathway: 'https://uboratz.org/pathway',
  // There is no mentor page on uboratz.org yet — swap in the page when it exists.
  mentor: 'mailto:info@uboratz.org?subject=Mentoring%20a%20UBORA%20graduate',
  trips: 'https://app.managedmissions.com/OurTrips/5887',
};

export type IconName =
  | 'leaf' | 'book' | 'bulb' | 'hand' | 'graduate' | 'tree' | 'eye'
  | 'sun' | 'target' | 'heart' | 'mountain' | 'burst' | 'triangle' | 'dots';

/** Same order as the icon marquee on uboratz.org. */
export const MARQUEE_ICONS: IconName[] = [
  'leaf', 'book', 'bulb', 'hand', 'graduate', 'tree', 'eye',
  'sun', 'target', 'heart', 'mountain', 'burst', 'triangle', 'dots',
];

type FloatIconProps = {
  name: IconName;
  /** Desktop position/size, taken from the Figma frame (left in %, top and width in em). */
  x: string;
  y: string;
  w: string;
  /** Parallax travel in yPercent, like data-parallax-start / -end on uboratz.org. */
  from?: number;
  to?: number;
  /** Phone/tablet position (≤ 991px). Leave out to hide the icon there. */
  m?: { x: string; y: string; w: string };
};

/** A floating brand icon with the scroll parallax used on uboratz.org. Decorative only. */
export function FloatIcon({ name, x, y, w, from = 60, to = -60, m }: FloatIconProps) {
  const style = {
    '--x': x,
    '--y': y,
    '--w': w,
    ...(m ? { '--mx': m.x, '--my': m.y, '--mw': m.w } : {}),
  } as CSSProperties;
  return (
    <div
      className="ubs-float"
      data-mobile={m ? 'show' : 'hide'}
      style={style}
      aria-hidden="true"
      data-parallax="trigger"
      data-parallax-start={from}
      data-parallax-end={to}
      data-parallax-disable="mobileLandscape"
    >
      <img src={`${ASSET}/icons/icon-${name}.svg`} alt="" width={89} height={98} loading="lazy" data-parallax="target" />
    </div>
  );
}

type PillButtonProps = {
  href: string;
  theme?: 'yellow' | 'white';
  children: ReactNode;
  className?: string;
};

/** The pill button from uboratz.org: a colour circle grows from where the mouse enters. */
export function PillButton({ href, theme = 'yellow', children, className = '' }: PillButtonProps) {
  return (
    <a href={href} className={`ubs-btn ${className}`.trim()} data-theme={theme} data-btn-hover="">
      <span className="ubs-btn__bg" />
      <span className="ubs-btn__circle-wrap">
        <span className="ubs-btn__circle" />
      </span>
      <span className="ubs-btn__text">{children}</span>
    </a>
  );
}
