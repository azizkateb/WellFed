'use client';

import { useI18n } from '@/i18n/I18nProvider';
import { scrollToSection } from '@/lib/scrollTo';

function IconCooked() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#3f7a3a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M9 22h30l-2 13a5 5 0 0 1-5 4H16a5 5 0 0 1-5-4z" />
      <path d="M7 22h34" />
      <path d="M24 22c0-5 4-6 4-10" />
      <path d="M28 12c2.4 0 3.4-2 2.2-4.2" />
    </svg>
  );
}

function IconPlant() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#3f7a3a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M24 41V19" />
      <path d="M24 27c-7 0-11-4-11-11 7 0 11 4 11 11z" />
      <path d="M24 23c6 0 10-3.5 10-10-6 0-10 3.5-10 10z" />
    </svg>
  );
}

function IconLove() {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="#3f7a3a" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M13 18h22l-2.2 22H15.2z" />
      <path d="M18 18a6 6 0 0 1 12 0" />
      <path d="M24 26.8l-1.4-1.3a2.4 2.4 0 1 0-3.3 3.4l4.7 4.4 4.7-4.4a2.4 2.4 0 1 0-3.3-3.4z" />
    </svg>
  );
}

const icons = [<IconCooked key="c" />, <IconPlant key="p" />, <IconLove key="l" />];

const PI2 = 2 * Math.PI;

export default function Hero() {
  const { t, tArr, dir } = useI18n();
  const features = tArr<string>('hero.features');

  const isRtl = dir === 'rtl';
  const stampText = t('hero.stampText');

  return (
    <section className="hero-cream">
      <svg className="hero-cream-squiggle hero-cream-squiggle--tl" viewBox="0 0 200 200" fill="none" aria-hidden>
        <path d="M10 180 Q30 140 50 160 T90 140 T130 160 T170 140" stroke="#5CA150" strokeWidth="2" opacity=".15" />
        <path d="M30 200 Q50 160 70 180 T110 160 T150 180 T190 160" stroke="#5CA150" strokeWidth="1.5" opacity=".12" />
      </svg>
      <svg className="hero-cream-squiggle hero-cream-squiggle--br" viewBox="0 0 200 200" fill="none" aria-hidden>
        <path d="M30 20 Q50 60 70 40 T110 60 T150 40 T190 60" stroke="#5CA150" strokeWidth="2" opacity=".15" />
        <path d="M10 0 Q30 40 50 20 T90 40 T130 20 T170 40" stroke="#5CA150" strokeWidth="1.5" opacity=".12" />
      </svg>
      <div className="container hero-cream-grid">
        <div className="hero-cream-copy">
          <h1 className="hero-cream-title">
            {t('hero.titlePre')}<strong>{t('hero.titleStrong')}</strong><br />{t('hero.titleLine2')}
          </h1>
          <div className="hero-cream-features">
            {features.map((text, i) => (
              <div key={i} className="hero-cream-feature">
                <span className="hero-cream-feature-icon">{icons[i]}</span>
                <span>{text}</span>
              </div>
            ))}
          </div>
          <a className="btn-order" href="#menu" onClick={(e) => { e.preventDefault(); scrollToSection('#menu'); }}>
            {t('hero.order')}
          </a>
        </div>
        <div className="hero-cream-media">
          <div className="hero-cream-arch food"><img src="/assets/friesCTA.png" alt={t('hero.imageAlt')} width="770" height="924" fetchPriority="high" /></div>
          <div className="hero-cream-stamp">
            <svg className="hero-cream-stamp-ring" viewBox="0 0 120 120" aria-hidden>
              <defs>
                <path id="stampArc" d="M60 12 A48 48 0 1 1 59.9 12" />
              </defs>
              <text fontWeight="700" direction={isRtl ? 'rtl' : undefined} unicodeBidi={isRtl ? 'plaintext' : undefined}>
                <textPath href="#stampArc" startOffset="50%" textAnchor="middle" textLength={isRtl ? PI2 * 48 : undefined} lengthAdjust={isRtl ? 'spacingAndGlyphs' : undefined}>
                  {stampText}
                </textPath>
              </text>
            </svg>
            <span className="hero-cream-stamp-no">{t('hero.stampNo')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
