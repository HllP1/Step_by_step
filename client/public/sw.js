// Lets the app be installed from the browser on Android.
// It deliberately handles no requests, so every fetch still goes to the network.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", event => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
