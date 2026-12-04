'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { Icon, type IconName } from './Icon';

type Tone = 'info' | 'success' | 'error';
type Toast = { id: number; message: string; tone: Tone; icon?: IconName };
type ShowToast = (message: unknown, opts?: { tone?: Tone; icon?: IconName }) => void;

const ToastContext = createContext<ShowToast>(() => {});

/** showToast('Copied') — a short confirmation that slides up and leaves after 2.8s. */
export const useToast = () => useContext(ToastContext);

const toText = (m: unknown) =>
  typeof m === 'string' ? m : m instanceof Error ? m.message : m && typeof m === 'object' && 'message' in m ? String((m as { message: unknown }).message) : String(m);

const toneIcon: Record<Tone, IconName> = { info: 'info', success: 'check', error: 'alert' };
const toneClass: Record<Tone, string> = {
  info: 'bg-navy text-white',
  success: 'bg-navy text-white [&_svg]:text-orange',
  error: 'bg-danger text-white',
};

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<Toast | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const seq = useRef(0);

  const show = useCallback<ShowToast>((message, opts) => {
    window.clearTimeout(timer.current);
    setToast({ id: ++seq.current, message: toText(message), tone: opts?.tone ?? 'info', icon: opts?.icon });
    timer.current = window.setTimeout(() => setToast(null), 2800);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-[100] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <m.div
              key={toast.id}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              className={`pointer-events-auto flex items-center gap-3 rounded-pill px-5 py-3 font-text shadow-3 ${toneClass[toast.tone]}`}
            >
              <Icon name={toast.icon ?? toneIcon[toast.tone]} size={18} />
              <span>{toast.message}</span>
            </m.div>
          )}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
