'use client';

/* بيسجّل الـservice worker عشان التطبيق يفتح من غير نت بعد أول زيارة */
import { useEffect } from 'react';

export function ServiceWorker() {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

    if (process.env.NODE_ENV !== 'production') {
      /* في وضع التطوير: نلغي أي service worker قديم عشان مايحتفظش بملفات CSS/JS قديمة */
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((reg) => reg.unregister()))
        .catch(() => {});
      if (typeof caches !== 'undefined') {
        caches
          .keys()
          .then((keys) => keys.forEach((key) => caches.delete(key)))
          .catch(() => {});
      }
      return;
    }

    const register = () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {
        /* من غير service worker التطبيق بيفضل شغال عادي */
      });
    };
    if (document.readyState === 'complete') register();
    else window.addEventListener('load', register);
    return () => window.removeEventListener('load', register);
  }, []);
  return null;
}
