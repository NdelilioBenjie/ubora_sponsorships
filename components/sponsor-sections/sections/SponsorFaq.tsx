'use client';

import { useId, useState } from 'react';
import { FAQS } from '../faq-data';
import { FloatIcon } from '../ui';

// Figma "Main Sponsor Page" → frame 5
export function SponsorFaq() {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="ubs-faq" aria-labelledby={`${baseId}-title`}>
      <h2 id={`${baseId}-title`} className="ubs-h ubs-faq__title" data-gradient-wave-text="">
        Student Sponsorship FAQs
      </h2>
      <p className="ubs-faq__lead" data-ubs-reveal="">
        Have questions about what it means to sponsor a child? Here are answers to some of the most frequently asked
        questions about student sponsorship.
      </p>

      <ul className="ubs-faq__list">
        {FAQS.map((item, i) => {
          const isOpen = open === i;
          const qId = `${baseId}-q${i}`;
          const aId = `${baseId}-a${i}`;
          return (
            <li key={item.question} className={`ubs-faq__item${isOpen ? ' is-open' : ''}`} data-ubs-reveal="">
              <h3 className="ubs-faq__heading">
                <button
                  type="button"
                  id={qId}
                  className="ubs-faq__q"
                  aria-expanded={isOpen}
                  aria-controls={aId}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="ubs-faq__q-text">{item.question}</span>
                  <svg className="ubs-faq__chev" viewBox="0 0 20.34 20.34" aria-hidden="true">
                    <path
                      d="M16.1 7.63 10.17 13.56 4.24 7.63"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.12"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </h3>
              <div id={aId} role="region" aria-labelledby={qId} className="ubs-faq__panel">
                <div className="ubs-faq__panel-inner">
                  <p className="ubs-faq__a">{item.answer}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <FloatIcon name="mountain" x="-1.3%" y="33.936em" w="5.221em" from={150} to={-150} m={{ x: '-4%', y: '1em', w: '3.25em' }} />
      <FloatIcon name="hand" x="88.82%" y="34.3125em" w="6.265em" from={100} to={0} />
    </section>
  );
}
