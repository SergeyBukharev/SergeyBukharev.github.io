// Visitors may arrive directly from a shared illustration or a printed link.
if (window.isSecureContext && window === window.top && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' })
    .catch(() => { /* Private browsing can disable offline storage. */ });
}
