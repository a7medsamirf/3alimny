'use client';

/* زرار التثبيت في الصفحة التعريفية (خارج التطبيق) */

import { InstallButton, InstallSheet, useInstallUi } from '@/components/InstallSheet';

export function InstallCta({ variant = 'big' }) {
  const install = useInstallUi();
  if (!install.ready || install.installed) return null;

  return (
    <>
      <InstallButton variant={variant} ios={install.ios} onClick={install.openSheet} />
      <InstallSheet
        open={install.open}
        ios={install.ios}
        mode={install.mode}
        onInstall={install.runInstall}
        onClose={install.closeSheet}
      />
    </>
  );
}
