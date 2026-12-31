// Räumt den Service Worker eines früheren Projekts weg, falls taksi unter dessen Adresse (0815fitness.vercel.app) läuft.
// Ohne diese Datei würde er dort weiter die alte Seite aus dem Offline-Speicher zeigen. Kann weg, sobald taksi eine eigene
// Adresse oder einen eigenen Service Worker hat.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (ereignis) => {
  ereignis.waitUntil((async () => {
    for (const name of await caches.keys()) await caches.delete(name)
    await self.registration.unregister()
    for (const fenster of await self.clients.matchAll({ type: 'window' })) await fenster.navigate(fenster.url)
  })())
})
