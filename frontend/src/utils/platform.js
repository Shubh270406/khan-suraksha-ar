import { Capacitor } from '@capacitor/core';

/**
 * Determines whether the current execution context is inside a native app
 * (Capacitor Android/iOS container or standalone installed PWA)
 * vs browsing on the public website.
 */
export const isNativeApp = () => {
  if (typeof window === 'undefined') return false;
  try {
    if (Capacitor?.isNativePlatform && Capacitor.isNativePlatform()) {
      return true;
    }
    if (window.Capacitor && typeof window.Capacitor.isNativePlatform === 'function' && window.Capacitor.isNativePlatform()) {
      return true;
    }
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      return true;
    }
    if (window.navigator && window.navigator.standalone === true) {
      return true;
    }
  } catch (err) {
    console.warn('Error detecting platform:', err);
  }
  return false;
};
