import './globals.css';
import { BRAND } from '@/config/brand';
import { ServiceWorker } from '@/components/ServiceWorker';

export const metadata = {
  title: `${BRAND.ar} · ${BRAND.en} — ${BRAND.tagline}`,
  description: BRAND.sub,
  applicationName: BRAND.ar,
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: BRAND.ar,
    statusBarStyle: 'default',
  },
  icons: {
    icon: [
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  viewportFit: 'cover',
  themeColor: '#FFD93D',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-arabic bg-cream text-ink antialiased">
        {children}
        <ServiceWorker />
      </body>
    </html>
  );
}
