import { BRAND } from './brand';

export const dynamic = 'force-static';

export default function manifest() {
  return {
    name: `${BRAND.ar} — ${BRAND.tagline}`,
    short_name: BRAND.ar,
    description: BRAND.sub,
    lang: 'ar',
    dir: 'rtl',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#FFF7E3',
    theme_color: '#FFD93D',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
