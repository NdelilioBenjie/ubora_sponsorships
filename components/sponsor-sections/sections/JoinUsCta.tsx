import { ASSET, LINKS } from '../ui';

// Figma "Main Sponsor Page" → frame 7. Same hover as the "Join us in Tanzania" bar on uboratz.org:
// letters roll up, green fills from the bottom, the arrow grows and spins.
const LABEL = 'Join us in Tanzania';

export function JoinUsCta() {
  let index = 0;
  return (
    <a className="ubs-cta" href={LINKS.trips} aria-label={`${LABEL} – see upcoming trips`}>
      <span className="ubs-cta__fill" aria-hidden="true" />
      <span className="ubs-h ubs-cta__text" aria-hidden="true">
        {LABEL.split(' ').map((word, w) => (
          <span key={word}>
            {w > 0 && ' '}
            <span className="ubs-cta__word">
              {[...word].map((char) => (
                <span key={index} className="ubs-cta__char" style={{ ['--i' as string]: index++ }}>
                  {char}
                </span>
              ))}
            </span>
          </span>
        ))}
      </span>
      <span className="ubs-cta__arrow" aria-hidden="true">
        <img src={`${ASSET}/icons/cta-arrow.svg`} alt="" width={121} height={121} loading="lazy" />
      </span>
    </a>
  );
}
