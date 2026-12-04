'use client';

/**
 * One icon system: 24px grid, 1.6 stroke, round caps. Replaces the mixed
 * flat/skeuomorphic glyphs flagged in the assessment.
 * Directional icons (chevron, arrow) mirror automatically in RTL via CSS.
 */
const paths: Record<string, string> = {
  phone: 'M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z',
  globe: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Zm-9 9h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z',
  fiber: 'M3 17c4 0 5-10 9-10s5 10 9 10M3 12c3 0 4-4 7-4M21 12c-3 0-4 4-7 4',
  building: 'M4 21V5l8-2v18M12 8h8v13M4 21h17M8 8v.01M8 12v.01M8 16v.01M16 12v.01M16 16v.01',
  bill: 'M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 5h6M9 12h6M9 16h3',
  wrench: 'M14.5 6.5a4 4 0 0 0 5 5L21 13l-8 8-2-2 1.5-1.5L4 9l2.5-2.5L15 15M14.5 6.5 17 4a4 4 0 0 1-2.5 2.5Z',
  chat: 'M4 5h16v11H9l-5 4V5Zm4 5h8M8 13h5',
  pin: 'M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12Zm0-9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  question: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.5-11.5a2.6 2.6 0 0 1 5 .9c0 1.8-2.5 2.2-2.5 4M12 17v.01',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0',
  shield: 'M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
  chevron: 'M9 6l6 6-6 6',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12.5 10 17l9-10',
  download: 'M12 4v11m0 0-4-4m4 4 4-4M5 20h14',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-13v4.5l3 2',
  signal: 'M5 18v-3M10 18v-6M15 18V9M20 18V5',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4',
  track: 'M5 6h.01M5 12h.01M5 18h.01M9 6h10M9 12h10M9 18h6',
  router: 'M4 14h16v5H4v-5Zm3 2.5h.01M10 16.5h.01M8 14l-1-5m10 5 1-5M9 7a4 4 0 0 1 6 0M7 4.5a7 7 0 0 1 10 0',
  leased: 'M4 7h4v10H4zM16 7h4v10h-4zM8 10h8M8 14h8',
  alert: 'M12 4 2.5 20h19L12 4Zm0 6v4m0 3v.01',
  info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm0-10v6m0-9v.01',
  wifi: 'M2.5 9.5a14 14 0 0 1 19 0M5.5 13a9.5 9.5 0 0 1 13 0M8.7 16.4a5 5 0 0 1 6.6 0M12 19.8v.01',
  card: 'M3 6.5A1.5 1.5 0 0 1 4.5 5h15A1.5 1.5 0 0 1 21 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5v-11ZM3 10h18M7 15h4',
  headset: 'M4 15v-3a8 8 0 0 1 16 0v3M4 15a1 1 0 0 1 1-1h2v6H5a1 1 0 0 1-1-1v-4Zm16 0a1 1 0 0 0-1-1h-2v6h2a1 1 0 0 0 1-1v-4Zm-3 5c0 1-1.5 1.5-4 1.5',
  external:'M14 4h6v6M20 4l-9 9M18 14v5H5V6h5',
  play: 'M8.5 5.8v12.4a.8.8 0 0 0 1.2.7l10-6.2a.8.8 0 0 0 0-1.4l-10-6.2a.8.8 0 0 0-1.2.7Z',
  pause: 'M8.5 5.5v13M15.5 5.5v13',
  laptop:'M5 6.5A1.5 1.5 0 0 1 6.5 5h11A1.5 1.5 0 0 1 19 6.5V15H5V6.5ZM2.5 15h19l-1 2.5a1.5 1.5 0 0 1-1.4 1H4.9a1.5 1.5 0 0 1-1.4-1L2.5 15ZM10.5 9.5l-1.5 1.5 1.5 1.5M13.5 9.5l1.5 1.5-1.5 1.5',
  news: 'M5 4h11v15a2 2 0 0 0 2 2H6a2 2 0 0 1-2-2V5a1 1 0 0 1 1-1Zm11 5h3v10a2 2 0 0 1-4 0M8 8h5M8 11.5h5M8 15h3',
  coverage: 'M12 13.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm0 0V21M8.5 15.5a5 5 0 0 1 0-7M15.5 8.5a5 5 0 0 1 0 7M5.6 18.4a9 9 0 0 1 0-12.8M18.4 5.6a9 9 0 0 1 0 12.8',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8Z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9.5v.01',
  telegram: 'M21 4 3 11l6 2m12-9-3 16-9-7m12-9L9 13m0 0v6l3-4',
  youtube: 'M3 8.5C3 6 4 5 6.5 5h11C20 5 21 6 21 8.5v7c0 2.5-1 3.5-3.5 3.5h-11C4 19 3 18 3 15.5v-7ZM10 9v6l5-3-5-3Z',
};

export type IconName = keyof typeof paths;

const DIRECTIONAL = new Set(['chevron', 'arrow']);

export function Icon({ name, size = 22, className, label }: { name: IconName; size?: number; className?: string; label?: string }) {
  const cls = ['icon', DIRECTIONAL.has(name) ? 'icon--dir' : '', className].filter(Boolean).join(' ');
  return (
    <svg
      className={cls}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <path d={paths[name]} />
    </svg>
  );
}
