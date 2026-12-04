'use client';

/**
 * GitHub Pages build only: the demo sign-in, kept for this browser tab
 * (there is no server to hold an httpOnly session cookie).
 */
const KEY = 'st_demo_user';
export const SESSION_EVENT = 'st-demo-session';

export type DemoUser = { displayName: string; demo: true };

export function readDemoUser(): DemoUser | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as DemoUser) : null;
  } catch {
    return null;
  }
}

export function writeDemoUser(user: DemoUser | null) {
  try {
    if (user) sessionStorage.setItem(KEY, JSON.stringify(user));
    else sessionStorage.removeItem(KEY);
  } catch {
    /* private mode: the sign-in just won't survive a reload */
  }
  window.dispatchEvent(new Event(SESSION_EVENT));
}
