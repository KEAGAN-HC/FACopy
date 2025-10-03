// public/service-worker.js
self.addEventListener('push', function(event) {
  const data = event.data ? event.data.json() : {};
  self.registration.showNotification(data.title || 'FitLife', {
    body: data.body || '',
    icon: '/src/assets/FitLife.svg',
  });
});
