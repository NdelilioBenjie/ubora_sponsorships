import { ASSET, FloatIcon, LINKS, PillButton } from '../ui';

// Figma "Main Sponsor Page" → frame 3
export function MentorGraduate() {
  return (
    <section className="ubs-split ubs-mentor" aria-labelledby="ubs-mentor-title">
      <div className="ubs-split__row">
        <div className="ubs-split__copy">
          <h2
            id="ubs-mentor-title"
            className="ubs-h ubs-split__title"
            data-gradient-wave-text=""
            data-gradient-wave-color-start="rgba(255, 255, 255, 0.2)"
            data-gradient-wave-color-wave="#fcd116"
          >
            Mentor a Graduate.
            <br />
            Multiply Your Impact.
          </h2>
          <div className="ubs-split__body" data-ubs-reveal="">
            <p>
              UBORA graduates finish high school equipped with faith, skills, <br className="ubs-br" />
              and vision — but many need guidance as they step <br className="ubs-br" />
              into higher education and the workforce.
            </p>
            <p>As a mentor, you come alongside a graduate to help:</p>
            <ul>
              <li>Navigate college or trade school</li>
              <li>Explore job and business opportunities</li>
              <li>Build resumes, apply for jobs, and prepare for interviews</li>
              <li>Grow deeper in their faith and calling</li>
            </ul>
          </div>
          <div className="ubs-split__cta" data-ubs-reveal="">
            <PillButton href={LINKS.mentor}>Learn more</PillButton>
          </div>
        </div>

        <div className="ubs-split__media" data-parallax="trigger" data-parallax-start="-4" data-parallax-end="4">
          <img
            src={`${ASSET}/images/mentor-1320.webp`}
            srcSet={`${ASSET}/images/mentor-720.webp 720w, ${ASSET}/images/mentor-1320.webp 1320w`}
            sizes="(max-width: 991px) 90vw, 46vw"
            width={1320}
            height={1320}
            loading="lazy"
            alt="A smiling UBORA graduate cheek to cheek with her mentor"
            data-parallax="target"
          />
        </div>
      </div>

      <FloatIcon name="triangle" x="30.35%" y="42.6875em" w="4.0875em" from={-100} to={0} />
      <FloatIcon name="book" x="24.65%" y="53.9375em" w="6.125em" from={100} to={-50} m={{ x: '2%', y: '3em', w: '3.25em' }} />
      <FloatIcon name="mountain" x="53.68%" y="49.1875em" w="5.221em" from={50} to={-100} />
      <FloatIcon name="graduate" x="86.32%" y="47.25em" w="7.82em" from={0} to={-80} m={{ x: '84%', y: '1.25em', w: '3.75em' }} />
    </section>
  );
}
