(() => {
  'use strict';
  const measurementId = 'G-EFYZ31V9QY';
  const choiceKey = 'jurvix.analytics-consent.v1';
  const disableKey = 'ga-disable-' + measurementId;
  const banner = document.getElementById('analytics-consent');
  const heading = document.getElementById('analytics-consent-heading');
  const settings = [...document.querySelectorAll('[data-analytics-settings]')];
  if (!banner || location.hostname !== 'jurvix.com' || location.protocol !== 'https:') return;

  let choice = null;
  try { choice = localStorage.getItem(choiceKey); } catch (_) {}
  if (choice !== 'granted' && choice !== 'denied') choice = null;
  let loaded = false;
  let active = false;
  let lastSettingsButton = null;

  const canonical = new URL(location.pathname, location.origin).href;
  const safeReferrer = (() => {
    try {
      const ref = new URL(document.referrer);
      if (ref.protocol !== 'https:' && ref.protocol !== 'http:') return '';
      return ref.origin === location.origin ? ref.origin + ref.pathname : ref.origin + '/';
    } catch (_) { return ''; }
  })();
  const consent = { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' };

  function clearAnalyticsCookies() {
    for (const entry of document.cookie.split(';')) {
      const name = entry.split('=')[0].trim();
      if (!(name === '_ga' || name.startsWith('_ga_'))) continue;
      const expired = name + '=; Max-Age=0; Path=/; SameSite=Lax; Secure';
      document.cookie = expired;
      document.cookie = expired + '; Domain=jurvix.com';
    }
  }
  function startAnalytics() {
    if (active || choice !== 'granted') return;
    window[disableKey] = false;
    if (loaded) {
      window.gtag('consent', 'update', { ...consent, analytics_storage: 'granted' });
    } else {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag('consent', 'default', consent);
      window.gtag('consent', 'update', { ...consent, analytics_storage: 'granted' });
      window.gtag('js', new Date());
      window.gtag('config', measurementId, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
        page_location: canonical,
        page_referrer: safeReferrer
      });
      const tag = document.createElement('script');
      tag.async = true;
      tag.id = 'jurvix-google-analytics';
      tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
      tag.referrerPolicy = 'strict-origin-when-cross-origin';
      document.head.appendChild(tag);
      loaded = true;
    }
    active = true;
    window.gtag('event', 'page_view', {
      send_to: measurementId,
      page_location: canonical,
      page_referrer: safeReferrer,
      page_title: document.title
    });
  }
  function stopAnalytics() {
    window[disableKey] = true;
    active = false;
    clearAnalyticsCookies();
  }
  function applyChoice(value, persist = true) {
    if (value !== 'granted' && value !== 'denied') return;
    choice = value;
    if (persist) {
      try { localStorage.setItem(choiceKey, value); } catch (_) {}
    }
    if (choice === 'granted') startAnalytics();
    else stopAnalytics();
    banner.hidden = true;
    if (lastSettingsButton) {
      lastSettingsButton.focus();
      lastSettingsButton = null;
    }
  }
  for (const button of settings) {
    button.hidden = false;
    button.setAttribute('aria-controls', 'analytics-consent');
    button.addEventListener('click', () => {
      lastSettingsButton = button;
      banner.hidden = false;
      heading?.focus();
    });
  }
  for (const button of banner.querySelectorAll('[data-analytics-choice]')) {
    button.addEventListener('click', () => applyChoice(button.dataset.analyticsChoice));
  }
  window.addEventListener('storage', (event) => {
    if (event.key === choiceKey && (event.newValue === 'granted' || event.newValue === 'denied')) {
      applyChoice(event.newValue, false);
    }
  });
  if (choice === null) {
    window[disableKey] = true;
    banner.hidden = false;
  } else {
    applyChoice(choice, false);
  }
})();
