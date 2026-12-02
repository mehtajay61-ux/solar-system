// Lets the site install as an app. Always loads the live site (no offline cache), so everyone sees fresh lists.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
