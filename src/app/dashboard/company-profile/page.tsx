import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OverviewCompanyProfileView } from 'src/sections/overview/company-profile/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Company Profile | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <OverviewCompanyProfileView />;
}

