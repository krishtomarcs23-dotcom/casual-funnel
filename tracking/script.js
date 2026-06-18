(function () {
  const API_URL = window.__TRACKING_API_URL || 'http://localhost:4000/api/events';

  function getSessionId() {
    let id = localStorage.getItem('session_id');
    if (!id) {
      id = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 9);
      localStorage.setItem('session_id', id);
    }
    return id;
  }

  function sendEvent(eventType, extra) {
    const payload = {
      session_id: getSessionId(),
      event_type: eventType,
      page_url: window.location.href,
      timestamp: new Date().toISOString(),
      ...extra,
    };
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  }

  sendEvent('page_view');

  document.addEventListener('click', function (e) {
    sendEvent('click', { x: e.clientX, y: e.clientY });
  });
})();
