/**
 * Visitor counts with Google Analytics. Nothing loads without a yes in the cookie notice.
 * The ID is public. It only counts on our own address, so previews and copies of this repo
 * stay out of the numbers. Running a copy? Set your own ID in NEXT_PUBLIC_GA_ID.
 */
const OWN_ID = process.env.NEXT_PUBLIC_GA_ID;
export const GA_ID = OWN_ID || 'G-R31QD8F35F';

/** Is this address counted at all? Browser only. */
export const countsHere = () => !!OWN_ID || location.hostname === 'ui.datadropx.net';

const KEY = 'dxui-consent';
export const CONSENT_EVENT = 'dxui-consent';
/** Fired by "Cookie settings" in the footer. */
export const SETTINGS_EVENT = 'dxui-cookie-settings';

type Answer = 'yes' | 'no';

declare global {
  interface Window { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; [key: `ga-disable-${string}`]: boolean }
}

/** What the visitor said. A browser that sends "do not share" counts as a no. */
export function readConsent(): Answer | null {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'yes' || saved === 'no') return saved;
  } catch {}
  return (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl ? 'no' : null;
}

export function saveConsent(answer: Answer) {
  try { localStorage.setItem(KEY, answer); } catch {}
  if (answer === 'yes') startAnalytics();
  else stopAnalytics();
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

export function startAnalytics() {
  if (!countsHere()) return;
  window[`ga-disable-${GA_ID}`] = false;
  if (window.gtag) return;
  window.dataLayer = window.dataLayer ?? [];
  // Google reads the arguments object itself, so this can't be an arrow with an array.
  window.gtag = function gtag() { window.dataLayer!.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
}

function stopAnalytics() {
  if (!countsHere()) return;
  window[`ga-disable-${GA_ID}`] = true;
  const host = location.hostname.split('.');
  for (const name of document.cookie.split(';').map((cookie) => cookie.split('=')[0].trim()).filter((cookie) => cookie.startsWith('_ga'))) {
    // Google sets them on the widest domain it can, so clear each level.
    document.cookie = `${name}=; max-age=0; path=/`;
    for (let i = 0; i < host.length; i++) document.cookie = `${name}=; max-age=0; path=/; domain=.${host.slice(i).join('.')}`;
  }
}

/** Counts something people do, like copying an install command. Does nothing without a yes. */
export function track(event: string, details: Record<string, string> = {}) {
  if (countsHere() && readConsent() === 'yes') window.gtag?.('event', event, details);
}

/** Which component or block a copied text is about. */
export const itemIn = (text: string) => text.match(/@dropx\/([a-z][a-z-]*)/)?.[1] ?? text.match(/\/r\/([a-z-]+)\.json/)?.[1] ?? '';
