(() => {
  let pending;
  try {
    pending = JSON.parse(sessionStorage.getItem('party_studio_lead_pending') || 'null');
  } catch (_) { return; }

  const reference = new URLSearchParams(window.location.search).get('lead_ref');
  if (!pending?.reference || reference !== pending.reference) return;
  if (Date.now() - pending.submittedAt > 24 * 60 * 60 * 1000) return;

  // Count a successful return once, then clear the marker before sending.
  try { sessionStorage.removeItem('party_studio_lead_pending'); } catch (_) {}
  if (typeof window.gtag === 'function') {
    window.gtag('event', 'generate_lead', { event_category: 'booking_form' });
  }
})();
