import { ASSET, FloatIcon, LINKS, PillButton } from '../ui';

// Figma "Main Sponsor Page" → frame 4
export function GoToTanzania() {
  return (
    <section className="ubs-split ubs-trip" aria-labelledby="ubs-trip-title">
      <div className="ubs-split__row">
        <div className="ubs-split__media" data-parallax="trigger" data-parallax-start="-4" data-parallax-end="4">
          <img
            src={`${ASSET}/images/tanzania-trip.webp`}
            width={482}
            height={482}
            loading="lazy"
            alt="A UBORA impact-trip team in orange shirts with hundreds of students in front of the school in Karansi"
            data-parallax="target"
          />
        </div>

        <div className="ubs-split__copy">
          <h2
            id="ubs-trip-title"
            className="ubs-h ubs-split__title"
            data-gradient-wave-text=""
            data-gradient-wave-color-start="rgba(255, 255, 255, 0.2)"
            data-gradient-wave-color-wave="#fcd116"
          >
            Go to Tanzania.
            <br />
            See the Pipeline in Action.
          </h2>
          <div className="ubs-split__body" data-ubs-reveal="">
            <p>
              Experience the sights, sounds, and stories of transformation in one of the most breathtaking countries on
              Earth on an UBORA impact trip.
            </p>
            <p>
              Join us in Karansi, Tanzania, with Mt. Kilimanjaro often visible in the distance. Serve alongside our team
              in one or more of the segments of the UBORA Leadership pipeline. Whether you’re teaching, praying,
              building, mentoring, or caring — you’ll be the hands and feet of Jesus to our brothers and sisters in
              Tanzania. Safe, well-planned trips are available throughout the year. You can even meet your sponsored
              child or mentee in person!
            </p>
          </div>
          <div className="ubs-split__cta" data-ubs-reveal="">
            <PillButton href={LINKS.trips}>Learn more</PillButton>
          </div>
        </div>
      </div>

      <FloatIcon name="hand" x="38.68%" y="5.0625em" w="6.265em" from={60} to={-60} m={{ x: '82%', y: '1em', w: '3.75em' }} />
      <FloatIcon name="tree" x="28.26%" y="48.5em" w="5.318em" from={0} to={-100} />
    </section>
  );
}
