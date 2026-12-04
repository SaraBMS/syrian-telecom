'use client';

import { useTr } from '../i18n/locale';
import logoSrc from '../assets/web/logo.webp';
import './Logo.css';

/**
 * Official Syrian Telecom logo (assets/logo.jpeg), served as a trimmed,
 * background-free WebP. The mark itself is unaltered: only the white backdrop
 * was made transparent.
 *
 * The lockup has a navy wordmark and a grey sphere, so it is only placed on
 * light surfaces (the header capsule, the footer plate). It is never recoloured
 * for dark backgrounds.
 */
export function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const tr = useTr();
  return (
    <img
      className={`logo-img logo-img--${size}`}
      src={logoSrc.src}
      alt={tr({ ar: 'السورية للاتصالات', en: 'Syrian Telecom' })}
      width={468}
      height={424}
      decoding="async"
    />
  );
}
