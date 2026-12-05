import { FloatIcon } from '../ui';

// Figma "Main Sponsor Page" → frame 1
const TILES: string[][] = [
  ['Excellent', 'Christian', 'education'],
  ['Nourishing', 'meals'],
  ['School', 'uniforms', 'and supplies'],
  ['Healthcare', 'and family', 'support'],
  ['A personal', 'relationship', 'through letters', 'and video calls'],
];

export function LaunchALeader() {
  return (
    <section className="ubs-leader ubs-pattern-light" aria-labelledby="ubs-leader-title">
      <div className="ubs-leader__head">
        <h2 id="ubs-leader-title" className="ubs-h ubs-leader__title" data-gradient-wave-text="">
          Sponsor a Child. Launch a Leader. <br />
          Sponsor a child for $100/month to provide:
        </h2>
        <p className="ubs-leader__lead" data-ubs-reveal="">
          UBORA Sponsorship identifies a child with leadership potential from among the poorest in Tanzania and walks
          with them all the way through school, discipleship, leadership development, and job &amp; career placement.
        </p>
      </div>

      <ul className="ubs-tiles">
        {TILES.map((lines) => (
          <li key={lines.join(' ')} className="ubs-tile" data-ubs-reveal="">
            <p className="ubs-tile__label">
              {lines.map((line, i) => (
                <span key={line}>
                  {line}
                  {i < lines.length - 1 && <br />}
                </span>
              ))}
            </p>
          </li>
        ))}
        <li className="ubs-tile ubs-tile--stat" data-ubs-reveal="">
          <p className="ubs-tile__big">100%</p>
          <p className="ubs-tile__small">
            of your sponsorship goes directly to supporting your child and the UBORA Leadership Pipeline.
          </p>
        </li>
      </ul>

      <FloatIcon name="tree" x="6.53%" y="9.1875em" w="5.318em" from={0} to={100} m={{ x: '-3%', y: '1.5em', w: '3.25em' }} />
      <FloatIcon name="mountain" x="-1.3%" y="33.936em" w="5.221em" from={150} to={-150} />
      <FloatIcon name="hand" x="88.82%" y="34.3125em" w="6.265em" from={100} to={0} m={{ x: '88%', y: '1.5em', w: '3.25em' }} />
      <FloatIcon name="bulb" x="76.88%" y="58.875em" w="5.494em" from={0} to={-100} />
    </section>
  );
}
