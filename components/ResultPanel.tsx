'use client';

import { forwardRef, type ReactNode } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useTr } from '@/i18n/locale';
import { Icon } from './Icon';

/**
 * Live region for a transaction result. Focusable so it can receive focus when
 * a result arrives; the content fades/slides in with framer-motion.
 * `demo` marks results from demo mode — sample data must never pass as real.
 */
export const ResultPanel = forwardRef<HTMLDivElement, { resultKey?: string | number; className?: string; demo?: boolean; children?: ReactNode }>(
  function ResultPanel({ resultKey, className = 'svc-result', demo, children }, ref) {
    return (
      <div ref={ref} tabIndex={-1} className={className} aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          {children && (
            <m.div key={resultKey} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }}>
              {demo && <DemoBadge />}
              {children}
            </m.div>
          )}
        </AnimatePresence>
      </div>
    );
  },
);

export function DemoBadge() {
  const tr = useTr();
  return (
    <p
      data-testid="demo-badge"
      className="mb-3 inline-flex items-center gap-2 rounded-pill border border-orange bg-orange-50 px-3 py-1 text-sm font-semibold text-orange-ink"
    >
      <Icon name="info" size={16} />
      {tr({ ar: 'بيانات تجريبية · ليست معلوماتك الحقيقية', en: 'Sample data · not your real details' })}
    </p>
  );
}
