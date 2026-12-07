// Service worker minimal : rend l'application installable.
// Aucun cache agressif pour éviter de servir une ancienne version du site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
