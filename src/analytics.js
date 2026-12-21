// Google Analytics loads only when VITE_GA_ID is set at build time,
// and never for visitors whose browser asks not to be tracked.
export const GA_ID = import.meta.env.VITE_GA_ID;

let started = false;

export function trackPage(path, title) {
  if (!GA_ID || navigator.globalPrivacyControl || navigator.doNotTrack === '1') return;
  if (!started) {
    started = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID, { send_page_view: false });
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.append(s);
  }
  window.gtag('event', 'page_view', { page_path: path, page_title: title });
}
