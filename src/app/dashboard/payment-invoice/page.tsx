import type { Metadata } from 'next';

import { CONFIG } from 'src/global-config';

import { OverviewPaymentInvoiceView } from 'src/sections/overview/billing/view';

// ----------------------------------------------------------------------

export const metadata: Metadata = { title: `Payment & Invoice | Dashboard - ${CONFIG.appName}` };

export default function Page() {
  return <OverviewPaymentInvoiceView />;
}

