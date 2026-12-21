const BUILD = {"version":"1f6d6e3c54f6ec393f62","paths":["THIRD_PARTY_NOTICES.txt","art/agency.webp","art/creator.webp","art/hero-night.webp","art/hero.webp","art/listener.webp","art/p0.webp","art/p1.webp","art/p10.webp","art/p11.webp","art/p2.webp","art/p3.webp","art/p4.webp","art/p5.webp","art/p6.webp","art/p7.webp","art/p8.webp","art/p9.webp","art/reward0.webp","art/reward1.webp","art/reward2.webp","art/reward3.webp","art/reward4.webp","art/reward5.webp","art/stream.webp","assets/Brand-vPKLFNzR.js","assets/Chart-BRj7pfVE.css","assets/Chart-DwD-xS89.js","assets/Page-BBiOsu6x.js","assets/Page-BK4DD0tp.css","assets/Page-BgCNXtNn.css","assets/Page-BlHJfKet.js","assets/Page-BmcNjMfG.js","assets/Page-BoR0Rfpk.css","assets/Page-BteJN-mV.css","assets/Page-BuIyT0hT.js","assets/Page-C2PicTXg.css","assets/Page-CV-UiYOn.css","assets/Page-CkqVfGxd.js","assets/Page-CnbPBPj8.js","assets/Page-CuQWJhKr.js","assets/Page-Cy7WSUWe.js","assets/Page-Cz0wLyVV.js","assets/Page-CzPvX1tM.js","assets/Page-DDBPnn2f.js","assets/Page-DIQvvSn2.css","assets/Page-DJAbZb4Q.js","assets/Page-DKybHK9Q.css","assets/Page-DSRv_OvP.js","assets/Page-DWuPihis.js","assets/Page-DeLuAxso.css","assets/Page-DtiG3vD_.js","assets/Page-ETyHzcCj.css","assets/Page-VeTCzctT.css","assets/Page-a6WIbMsM.css","assets/Page-d1kFNXat.js","assets/Page-gu3VwJ2N.js","assets/Page-jXK529Lo.css","assets/Page-vn3-jun4.css","assets/Page-wyTo9TVC.js","assets/ProfileFields-Ce2grnB_.js","assets/Start-C2nrgXA1.js","assets/Workspace-B7FQr1Yn.css","assets/Workspace-D5KQt8XQ.js","assets/analysis-DkFtKSP2.js","assets/arrow-left-CWqjZcZM.js","assets/arrow-right-C3kgeW3S.js","assets/audio-lines-CB-sOs5L.js","assets/bookmark-Bm1sPbKI.js","assets/calendar-plus-BW3QsRJy.js","assets/camera-DX4foaS9.js","assets/chevron-down-CXy25Hy-.js","assets/chevron-left-DA4LggKs.js","assets/copy-UWgS_sCJ.js","assets/crown-DBu4fCJP.js","assets/download-CvgTlarP.js","assets/empty-BAS4GmyL.js","assets/external-link-Di-8ktrz.js","assets/file-pen-line-CEaJc8lR.js","assets/flag-DcPz5qcq.js","assets/index-BWmvHYWc.css","assets/index-MaPz2R42.js","assets/overview-BSr6tQyW.js","assets/overview-C6UYW9sR.css","assets/pen-line-CO81oGOP.js","assets/pencil-BONINoyK.js","assets/plus-BKjzqvsR.js","assets/ranks-BA0GqiUC.js","assets/rotate-ccw-clock-C1R6c12L.js","assets/rotate-cw-DPIHthzG.js","assets/schedule-CJaC4g9z.css","assets/schedule-lhG56KFK.js","assets/settings-2-DIr3Bkc6.js","assets/shield-check-CHn62Jej.js","assets/star-CHbrV6Tk.js","assets/target-BmLuavWS.js","assets/trash-BdJS866k.js","assets/triangle-exclamation-point-wfXxcGXh.js","assets/users-xJLS5p82.js","fonts/OFL.txt","fonts/noto-jp.woff2","icon-180.png","icon-192.png","icon-512.png","index.html","logo.svg","manifest.webmanifest","previews/agency.webp","previews/ai.webp","previews/creator.webp","previews/listener.webp"]}
// The build script injects BUILD here. Cache only known static files within this deployment.
const root = self.registration.scope
const prefix = 'v-link-ai:' + root + ':'
const cacheName = prefix + BUILD.version
const urls = new Set(BUILD.paths.map((path) => new URL(path, root).href))
const index = new URL('index.html', root).href
self.addEventListener('install', (event) => {
  // Keep existing tabs on their original version until all clients close.
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll([...urls].map((url) => new Request(url, { cache: 'reload' })))),
  )
})
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) {
        if (key.startsWith(prefix) && key !== cacheName) await caches.delete(key)
      }
      await self.clients.claim()
    })(),
  )
})
self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(root)) return
  const url = new URL(req.url)
  url.hash = ''
  if (
    req.mode === 'navigate' &&
    (url.pathname === new URL(root).pathname || url.pathname === new URL(index).pathname)
  ) {
    url.href = index
  }
  if (!urls.has(url.href)) return
  event.respondWith(
    (async () => {
      try {
        const match = await caches.match(url.href, { cacheName })
        if (match) return match
      } catch {
        // Cache storage may become unavailable after installation. Try the same static URL online.
      }
      return fetch(req)
    })(),
  )
})
