import { FloatIcon } from '../ui';

// Figma "Main Sponsor Page" → frame 6 (same statement and text effect as the "s_message" section on uboratz.org)
export function Message() {
  return (
    <section className="ubs-message">
      <p className="ubs-h ubs-message__text" data-gradient-wave-text="">
        Through God’s Love, hearts and minds are being shaped, quality leaders are being formed, and difference makers
        are being launched in Tanzania.
      </p>

      <FloatIcon name="book" x="-2.36%" y="2.25em" w="6.125em" from={150} to={-150} m={{ x: '-4%', y: '1em', w: '3.25em' }} />
      <FloatIcon name="triangle" x="21.32%" y="26.4375em" w="4.0875em" from={-100} to={0} m={{ x: '18%', y: 'calc(100% - 7.5em)', w: '2.5em' }} />
      <FloatIcon name="bulb" x="96.11%" y="10.875em" w="5.494em" from={100} to={0} />
      <FloatIcon name="graduate" x="75.76%" y="20.8125em" w="7.82em" from={40} to={-40} m={{ x: '74%', y: 'calc(100% - 8.5em)', w: '3.75em' }} />
    </section>
  );
}
