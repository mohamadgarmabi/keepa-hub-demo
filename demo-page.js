/* On every page of the demo: look for a newer build, and reload once when it takes over. */
(() => {
  if (!('serviceWorker' in navigator)) return;
  // A page of the app is up, so the loading page's retry count starts over.
  sessionStorage.removeItem('keepa-demo-tries');
  const base = new URL('.', document.currentScript.src).pathname;
  const { serviceWorker } = navigator;
  // The worker cannot read cookies, so it is told of the ones the page sets itself.
  const cookie = Object.getOwnPropertyDescriptor(Document.prototype, 'cookie');
  Object.defineProperty(document, 'cookie', {
    get: () => cookie.get.call(document),
    set(value) {
      cookie.set.call(document, value);
      serviceWorker.controller?.postMessage({ cookie: value });
    },
  });
  const had = Boolean(serviceWorker.controller);
  let reloading = false;
  serviceWorker.addEventListener('controllerchange', () => {
    if (!had || reloading) return;
    reloading = true;
    location.reload();
  });
  serviceWorker
    .register(`${base}sw.js`, { scope: base, updateViaCache: 'none' })
    .then((registration) => registration.update())
    .catch(() => {});
})();
