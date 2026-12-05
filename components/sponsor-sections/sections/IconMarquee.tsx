import { ASSET, MARQUEE_ICONS } from '../ui';

// Figma "Main Sponsor Page" → frame 5-5 (the icon strip above the FAQ).
// Same markup idea and script as the icon marquee on uboratz.org; the copies are rendered here instead of cloned by JS.
const COPIES = 3;

export function IconMarquee() {
  return (
    <div className="ubs-marquee" aria-hidden="true">
      <div
        className="ubs-marquee__inner"
        data-marquee-scroll-direction-target=""
        data-marquee-direction="right"
        data-marquee-status="normal"
        data-marquee-speed="50"
        data-marquee-scroll-speed="10"
      >
        <div className="ubs-marquee__scroll" data-marquee-scroll-target="">
          {Array.from({ length: COPIES }, (_, copy) => (
            <div className="ubs-marquee__collection" data-marquee-collection-target="" key={copy}>
              {MARQUEE_ICONS.map((name) => (
                <div className="ubs-marquee__item" key={name}>
                  <img src={`${ASSET}/icons/icon-${name}.svg`} alt="" width={89} height={98} loading="lazy" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
