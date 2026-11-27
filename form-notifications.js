(() => {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  // A separate subject keeps unrelated customers out of one Gmail conversation.
  // Keep native POST submission so every enabled, named field is sent.
  form.addEventListener('submit', () => {
    // The thank-you page only counts an inquiry after this form has submitted.
    const value = name => String(form.elements.namedItem(name)?.value || '')
      .replace(/[\r\n]+/g, ' ').trim();
    const subject = form.elements.namedItem('_subject');
    const reference = globalThis.crypto?.randomUUID?.() ||
      `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    if (subject) subject.value =
      `Party Studio inquiry — ${value('name').slice(0, 60)} — ${value('event_date')} — ${reference}`;
    const next = form.elements.namedItem('_next');
    if (next) {
      const url = new URL(next.value, window.location.href);
      url.searchParams.set('lead_ref', reference);
      next.value = url.href;
      try { sessionStorage.setItem('party_studio_lead_pending', JSON.stringify({ reference, submittedAt: Date.now() })); } catch (_) {}
    }
  });
})();
