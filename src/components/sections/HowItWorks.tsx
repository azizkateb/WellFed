'use client';

import Reveal from '@/components/animations/Reveal';
import { useI18n } from '@/i18n/I18nProvider';
import { stepAssets } from '@/data/content';

function Leaf({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" stroke="#C8F990" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M50 94C50 62 30 42 12 32 30 30 50 42 50 72 50 42 70 30 88 32 70 42 50 62 50 94Z" />
      <path d="M50 94V40" />
    </svg>
  );
}

export default function HowItWorks() {
  const { t, tArr } = useI18n();
  const steps = tArr<string>('how.steps');

  return (
    <section id="how" className="how">
      <Leaf className="how-leaf how-leaf--tr" />
      <Leaf className="how-leaf how-leaf--bl" />
      <div className="container">
        <Reveal>
          <h2 className="how-title">{t('how.title')}</h2>
        </Reveal>
        <div className="how-steps">
          {stepAssets.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.1} className="how-d-step">
              <div className="how-d-photo">
                <img src={s.image} alt="" width="126" height="126" loading="lazy" />
              </div>
              <span className="how-d-num">{s.n}</span>
              <div className="how-d-text">{steps[i]}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
