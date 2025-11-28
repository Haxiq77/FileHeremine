'use client';

import { useState } from 'react';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Grid from '@mui/material/Grid';

import { CONFIG } from 'src/global-config';
import { DashboardContent } from 'src/layouts/dashboard';
import { _bankingContacts, _bankingCreditCard, _bankingRecentTransitions, _invoices } from 'src/_mock';

import { Iconify } from 'src/components/iconify';

import { BankingExpensesCategories } from '../../banking/banking-expenses-categories';
import { BankingCurrentBalance } from '../../banking/banking-current-balance';
import { BankingRecentTransitions } from '../../banking/banking-recent-transitions';
import { InvoiceListView } from '../../../invoice/view/invoice-list-view';

// ----------------------------------------------------------------------

export function OverviewPaymentInvoiceView() {
  const [currentTab, setCurrentTab] = useState('payments');

  const handleChangeTab = (event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  };

  return (
    <>
      <DashboardContent maxWidth="xl">
        <Tabs
          value={currentTab}
          onChange={handleChangeTab}
          sx={{
            mb: 3,
            px: { md: 2.5 },
          }}
        >
          <Tab value="payments" label="Payments" />
          <Tab value="invoice" label="Invoice" />
        </Tabs>

        {currentTab === 'payments' && (
          <Box sx={{ width: '80%' }}>
            <Grid container spacing={3}>
              {/* First row: Expenses categories and Current balance side-by-side */}
              <Grid size={{ xs: 12, md: 5 }}>
                <BankingExpensesCategories
                  title="Expenses categories"
                  sx={{ 
                    '& .MuiCardHeader-root': {
                      py: 1.5,
                    },
                    '& .MuiCardHeader-title': {
                      fontSize: '1rem',
                    },
                  }}
                  chart={{
                    series: [
                      { label: 'Files', value: 45 },
                      { label: 'Storages', value: 38 },
                      { label: 'E-sign', value: 32 },
                      { label: 'FPX', value: 25 },
                    ],
                    icons: [
                      <Iconify key="files" icon="solar:file-text-bold" />,
                      <Iconify key="storages" icon="solar:add-folder-bold" />,
                      <Iconify key="esign" icon="solar:pen-bold" />,
                      <Iconify key="fpx" icon="solar:cart-3-bold" />,
                    ],
                    options: {
                      chart: {
                        width: 140,
                        height: 140,
                      },
                    },
                  }}
                />
              </Grid>

              <Grid size={{ xs: 12, md: 7 }}>
                <BankingCurrentBalance list={_bankingCreditCard} />
              </Grid>

              {/* Second row: Recent transitions table spanning full width */}
              <Grid size={{ xs: 12 }}>
                <BankingRecentTransitions
                  title="Recent transitions"
                  tableData={_bankingRecentTransitions}
                  headCells={[
                    { id: 'description', label: 'Description' },
                    { id: 'date', label: 'Date' },
                    { id: 'amount', label: 'Amount' },
                    { id: 'status', label: 'Status' },
                    { id: '' },
                  ]}
                />
              </Grid>
            </Grid>
          </Box>
        )}
      </DashboardContent>

      {currentTab === 'invoice' && <InvoiceListView />}
    </>
  );
}
