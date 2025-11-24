import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OverviewDashboardView } from 'src/sections/overview/dashboard/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Dashboard | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <OverviewDashboardView />;
}

