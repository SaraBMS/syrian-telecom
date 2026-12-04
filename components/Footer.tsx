'use client';

import { LLink, useTr } from '../i18n/locale';
import { footerLinks } from '../content/sitemap';
import { contact } from '../content/site';
import { Icon, type IconName } from './Icon';
import { Logo } from './Logo';
import footerArt from '../assets/web/footer-logo-art.webp';
import './Footer.css';

/* Modern footer: brand + social, explore links (the official site's
   sections), contact details, copyright. */
export function Footer() {
  const tr = useTr();
  return (
    <footer className="site-footer">
      {/* Full-width wave after the design: the navy band sweeps up across the
          screen, edged with a wide glass highlight and an orange satin ribbon
          (vectors, no image). */}
      <svg className="site-footer__wave" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="ft-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#132F6B" />
            <stop offset="0.55" stopColor="#0A1C46" />
            <stop offset="1" stopColor="#071433" />
          </linearGradient>
          <linearGradient id="ft-glass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7FA2E6" stopOpacity="0.1" />
            <stop offset="0.4" stopColor="#AFC6F5" stopOpacity="0.55" />
            <stop offset="0.72" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="1" stopColor="#9DB8EE" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="ft-amber" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0.35" stopColor="#B4500A" stopOpacity="0" />
            <stop offset="0.62" stopColor="#E07A10" />
            <stop offset="0.8" stopColor="#FFD6A0" />
            <stop offset="1" stopColor="#C2560A" />
          </linearGradient>
        </defs>
        {/* orange satin band rising above the navy on the right */}
        <path d="M 520 300 C 820 250, 1060 150, 1250 70 C 1330 38, 1390 22, 1440 16 V 64 C 1380 72, 1320 92, 1250 120 C 1060 196, 840 268, 560 300 Z" fill="url(#ft-amber)" />
        {/* glass highlight band */}
        <path d="M 0 238 C 380 262, 780 230, 1060 150 C 1240 98, 1350 70, 1440 58 V 92 C 1350 104, 1250 128, 1070 180 C 790 258, 390 284, 0 262 Z" fill="url(#ft-glass)" />
        {/* navy body */}
        <path d="M 0 256 C 390 278, 790 250, 1070 172 C 1250 120, 1350 96, 1440 86 V 300 H 0 Z" fill="url(#ft-fill)" />
        <path className="site-footer__line" d="M 0 256 C 390 278, 790 250, 1070 172 C 1250 120, 1350 96, 1440 86" stroke="#DCE7FF" strokeOpacity="0.8" strokeWidth="1.5" fill="none" pathLength={1000} />
      </svg>

      {/* The design's glass ribbon: full width and large, very faint, rising
          out of the footer into the section above */}
      <img className="site-footer__ribbon" src={footerArt.src} alt="" aria-hidden="true" width={1155} height={790} loading="lazy" decoding="async" />

      <div className="site-footer__body">
        <div className="wrap site-footer__grid">
          <div className="site-footer__brand">
            <LLink to="/" className="site-footer__plate" aria-label={tr({ ar: 'السورية للاتصالات — الرئيسية', en: 'Syrian Telecom — home' })}>
              <Logo size="lg" />
            </LLink>
            <ul role="list" className="site-footer__social" aria-label={tr({ ar: 'حساباتنا', en: 'Follow us' })}>
              {contact.social
                .filter((s) => s.href)
                .map((s) => (
                  <li key={s.id}>
                    <a href={s.href!} target="_blank" rel="noreferrer" aria-label={s.label}>
                      <Icon name={s.id as IconName} size={18} />
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <nav className="site-footer__nav" aria-label={tr({ ar: 'روابط الموقع', en: 'Site links' })}>
            <div>
              <h2 className="site-footer__h">{tr({ ar: 'استكشف', en: 'Explore' })}</h2>
              <ul role="list">
                {footerLinks.explore.map((it) => (
                  <li key={it.to}>
                    <LLink to={it.to}>{tr(it.label)}</LLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="site-footer__h">{tr({ ar: 'المساعدة', en: 'Help' })}</h2>
              <ul role="list">
                {footerLinks.service.map((it) => (
                  <li key={it.to}>
                    <LLink to={it.to}>{tr(it.label)}</LLink>
                  </li>
                ))}
              </ul>
            </div>
            <div className="site-footer__contact">
              <h2 className="site-footer__h">{tr({ ar: 'تواصل معنا', en: 'Contact us' })}</h2>
              <ul role="list">
                <li>
                  <a href={`tel:${contact.hotline}`} className="site-footer__line-item">
                    <Icon name="phone" size={18} />
                    <span>
                      {tr({ ar: 'اتصل بنا', en: 'Call us' })} <bdi className="num site-footer__strong">{contact.hotline}</bdi>
                    </span>
                  </a>
                </li>
                <li>
                  <a href="tel:100" className="site-footer__line-item">
                    <Icon name="wrench" size={18} />
                    <span>
                      {tr({ ar: 'الدعم الفني', en: 'Technical support' })} <bdi className="num site-footer__strong">100</bdi>
                    </span>
                  </a>
                </li>
                <li>
                  <span className="site-footer__line-item">
                    <Icon name="pin" size={18} />
                    <span>{tr(contact.address)}</span>
                  </span>
                </li>
                <li>
                  <LLink to="/support/centers" className="site-footer__line-item">
                    <Icon name="building" size={18} />
                    <span>{tr({ ar: 'مراكزنا', en: 'Our centres' })}</span>
                  </LLink>
                </li>
              </ul>
            </div>
          </nav>

          <p className="site-footer__copy">
            © <span className="num">{new Date().getFullYear()}</span> {tr({ ar: 'السورية للاتصالات', en: 'Syrian Telecom' })}
          </p>
        </div>
      </div>
    </footer>
  );
}
