// Storage can be blocked (private browsing); choices then last for this page only.
const storage = (kind) => ({
  get(key) {
    try {
      return window[kind].getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      window[kind].setItem(key, value);
    } catch {
      // ignore
    }
  },
});

/** Remembered on this device (a stopped effect). */
export const saved = storage('localStorage');
/** Remembered for this visit only (a closed pop-up, a fireworks show seen). */
export const visit = storage('sessionStorage');
