import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OverviewPbcSettingsView } from 'src/sections/overview/pbc-settings/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `PBC Settings | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <OverviewPbcSettingsView />;
}

