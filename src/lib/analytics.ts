import { isComputerHelp, portfolioLanguage } from './language';

declare global {
  interface Window {
    umami?: { track: (event: string, data: Record<string, string>) => void };
  }
}

export function startAnalytics() {
  // Keep the survey, privacy pages, local builds and error pages out of analytics.
  if (location.origin !== 'https://www.thomaspeire.be') return;
  if (!portfolioLanguage(location.pathname) && !isComputerHelp(location.pathname)) return;
  if (navigator.doNotTrack === '1' || ('globalPrivacyControl' in navigator && navigator.globalPrivacyControl)) return;

  const script = document.createElement('script');
  script.src = 'https://events.thomaspeire.be/script.js';
  script.async = true;
  Object.assign(script.dataset, {
    websiteId: '127b46cc-845b-4efe-bf8b-dc7633e0242e',
    doNotTrack: 'true',
    excludeSearch: 'true',
    excludeHash: 'true',
  });
  document.head.append(script);
}
