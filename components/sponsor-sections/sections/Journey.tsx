import { ASSET, LINKS, PillButton } from '../ui';

// Figma "Main Sponsor Page" → frame 2
// The photo already contains the dark icon strip and the running boy's legs (one composite from the design).
export function Journey() {
  return (
    <section className="ubs-journey" aria-labelledby="ubs-journey-title">
      <div className="ubs-journey__media">
        <img
          className="ubs-journey__img"
          src={`${ASSET}/images/journey-1600.webp`}
          srcSet={`${ASSET}/images/journey-1200.webp 1200w, ${ASSET}/images/journey-1600.webp 1600w, ${ASSET}/images/journey-2400.webp 2400w`}
          sizes="100vw"
          width={2400}
          height={1786}
          loading="lazy"
          alt="UBORA students in school uniforms running toward the camera with a smiling volunteer"
          data-ubs-zoom=""
        />
        <div className="ubs-journey__band" aria-hidden="true" />
      </div>

      <div className="ubs-journey__content">
        <div className="ubs-journey__shade" aria-hidden="true" />
        <h2
          id="ubs-journey-title"
          className="ubs-h ubs-journey__title"
          data-gradient-wave-text=""
          data-gradient-wave-color-start="rgba(255, 255, 255, 0.2)"
          data-gradient-wave-color-wave="#fcd116"
        >
          Each sponsored child enters a strategic journey that prepares them to become{' '}
          <br className="ubs-br" />a Christ-centered leader who can transform their community and nation.
        </h2>
      </div>

      <PillButton href={LINKS.pathway} theme="white" className="ubs-journey__btn">
        Learn more
      </PillButton>
    </section>
  );
}
