'use client';

import { useCallback, useState } from 'react';
import type { PaletteColorKey } from 'src/theme/core';
import type { TableHeadCellProps } from 'src/components/table';

import { varAlpha } from 'minimal-shared/utils';
import { useCopyToClipboard, useBoolean, useSetState } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import Checkbox from '@mui/material/Checkbox';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import CircularProgress from '@mui/material/CircularProgress';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import { useTheme, alpha as hexAlpha } from '@mui/material/styles';

import { fNumber, fPercent, fShortenNumber, fCurrency } from 'src/utils/format-number';

import { CONFIG } from 'src/global-config';
import { DashboardContent } from 'src/layouts/dashboard';
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';
import { _appFeatured } from 'src/_mock';

import { Iconify } from 'src/components/iconify';
import { SvgColor } from 'src/components/svg-color';
import { Chart, useChart } from 'src/components/chart';
import { Label } from 'src/components/label';
import { toast } from 'src/components/snackbar';
import { Scrollbar } from 'src/components/scrollbar';
import { Image } from 'src/components/image';
import {
  Carousel,
  useCarousel,
  CarouselDotButtons,
  CarouselArrowBasicButtons,
} from 'src/components/carousel';
import Link from '@mui/material/Link';
import Autoplay from 'embla-carousel-autoplay';
import {
  useTable,
  emptyRows,
  rowInPage,
  TableNoData,
  getComparator,
  TableEmptyRows,
  TableHeadCustom,
  TablePaginationCustom,
} from 'src/components/table';

// ----------------------------------------------------------------------

export function OverviewDashboardView() {
  const theme = useTheme();
  const router = useRouter();

  // Referral Card / Featured Carousel State
  const [showCarousel, setShowCarousel] = useState(false);
  const featuredCarousel = useCarousel({ loop: true }, [Autoplay({ playOnInit: true, delay: 6000 })]);

  // Widget data - Total Payments
  const title = 'Total payments';
  const total = 18765;
  const percent = 2.6;

  const chartData = {
    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
    series: [{ data: [10, 41, 80, 100, 60, 120, 69, 91, 160] }],
  };

  // Chart configuration
  const chartColors = [hexAlpha(theme.palette.primary.lighter, 0.64)];

  const chartOptions = useChart({
    chart: { sparkline: { enabled: true } },
    colors: chartColors,
    stroke: { width: 3 },
    grid: {
      padding: {
        top: 6,
        left: 6,
        right: 6,
        bottom: 6,
      },
    },
    xaxis: { categories: chartData.categories },
    tooltip: {
      y: {
        formatter: (value: number) => fCurrency(value),
        title: { formatter: () => '' },
      },
    },
    markers: {
      strokeColors: theme.vars.palette.primary.darker,
    },
  });

  // Render trending indicator
  const renderTrending = () => (
    <Box
      sx={{
        gap: 0.5,
        display: 'flex',
        alignItems: 'flex-end',
        flexDirection: 'column',
      }}
    >
      <Box
        sx={{
          gap: 0.5,
          display: 'flex',
          alignItems: 'center',
          typography: 'subtitle2',
        }}
      >
        <Iconify icon={percent >= 0 ? 'eva:trending-up-fill' : 'eva:trending-down-fill'} />
        <Box component="span">
          {percent > 0 && '+'}
          {fPercent(percent)}
        </Box>
      </Box>

      <Box component="span" sx={{ opacity: 0.64, typography: 'body2' }}>
        last month
      </Box>
    </Box>
  );

  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        {/* Combined Metrics Card with Selector */}
        <Grid size={{ xs: 12, md: 5 }}>
          {(() => {
            const [selectedMetric, setSelectedMetric] = useState<'payments' | 'files' | 'esignatures' | 'reminders'>('payments');

            const filesTotal = 18450;
            const esignTotal = 980;
            const reminderTotal = 3420;
            const filesChartData = {
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [{ data: [1200, 1500, 1800, 1600, 2000, 1900, 2100, 1950, 2300] }],
            };
            const esignChartData = {
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [{ data: [60, 75, 90, 85, 100, 95, 110, 105, 120] }],
            };
            const reminderChartData = {
              categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
              series: [{ data: [280, 320, 350, 310, 380, 360, 400, 390, 420] }],
            };

            const metrics = {
              payments: {
                title: 'Total payments',
                value: total,
                formatValue: (val: number) => fCurrency(val),
                chartData: chartData,
                chartOptions: chartOptions,
                percent: percent,
                period: 'last 12 month',
              },
              files: {
                title: 'Files received',
                value: filesTotal,
                formatValue: (val: number) => fNumber(val),
                chartData: filesChartData,
                chartOptions: useChart({
                  chart: { sparkline: { enabled: true } },
                  colors: [hexAlpha(theme.palette.primary.lighter, 0.64)],
                  stroke: { width: 3 },
                  grid: {
                    padding: {
                      top: 6,
                      left: 6,
                      right: 6,
                      bottom: 6,
                    },
                  },
                  xaxis: { categories: filesChartData.categories },
                  tooltip: {
                    y: {
                      formatter: (value: number) => fNumber(value),
                      title: { formatter: () => '' },
                    },
                  },
                  markers: {
                    strokeColors: theme.vars.palette.primary.darker,
                  },
                }),
                percent: percent,
                period: 'per month',
              },
              esignatures: {
                title: 'E-signatures',
                value: esignTotal,
                formatValue: (val: number) => fNumber(val),
                chartData: esignChartData,
                chartOptions: useChart({
                  chart: { sparkline: { enabled: true } },
                  colors: [hexAlpha(theme.palette.primary.lighter, 0.64)],
                  stroke: { width: 3 },
                  grid: {
                    padding: {
                      top: 6,
                      left: 6,
                      right: 6,
                      bottom: 6,
                    },
                  },
                  xaxis: { categories: esignChartData.categories },
                  tooltip: {
                    y: {
                      formatter: (value: number) => fNumber(value),
                      title: { formatter: () => '' },
                    },
                  },
                  markers: {
                    strokeColors: theme.vars.palette.primary.darker,
                  },
                }),
                percent: percent,
                period: 'per month',
              },
              reminders: {
                title: 'Reminder sent',
                value: reminderTotal,
                formatValue: (val: number) => fNumber(val),
                chartData: reminderChartData,
                chartOptions: useChart({
                  chart: { sparkline: { enabled: true } },
                  colors: [hexAlpha(theme.palette.primary.lighter, 0.64)],
                  stroke: { width: 3 },
                  grid: {
                    padding: {
                      top: 6,
                      left: 6,
                      right: 6,
                      bottom: 6,
                    },
                  },
                  xaxis: { categories: reminderChartData.categories },
                  tooltip: {
                    y: {
                      formatter: (value: number) => fNumber(value),
                      title: { formatter: () => '' },
                    },
                  },
                  markers: {
                    strokeColors: theme.vars.palette.primary.darker,
                  },
                }),
                percent: percent,
                period: 'last 12 month',
              },
            };

            const currentMetric = metrics[selectedMetric];

            const renderTrending = () => (
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'flex-end',
                  flexDirection: 'column',
                }}
              >
                <Box component="span" sx={{ opacity: 0.64, typography: 'body2' }}>
                  {currentMetric.period}
                </Box>
              </Box>
            );

            return (
              <Card
                sx={{
                  p: 3,
                  borderRadius: 3,
                  boxShadow: 'none',
                  position: 'relative',
                  color: 'primary.lighter',
                  bgcolor: 'primary.darker',
                }}
              >
                <Box sx={{ mb: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ mb: 1.5, display: 'flex', gap: 1, alignItems: 'center' }}>
                      {(['payments', 'files', 'esignatures', 'reminders'] as const).map((key) => (
                        <Button
                          key={key}
                          variant={selectedMetric === key ? 'contained' : 'outlined'}
                          onClick={() => setSelectedMetric(key)}
                          sx={{
                            minWidth: 'auto',
                            px: 2,
                            py: 0.75,
                            fontSize: '0.875rem',
                            bgcolor: selectedMetric === key ? 'primary.main' : 'transparent',
                            color: selectedMetric === key ? 'common.white' : 'primary.lighter',
                            borderColor: 'primary.lighter',
                            '&:hover': {
                              bgcolor: selectedMetric === key ? 'primary.dark' : 'rgba(255, 255, 255, 0.08)',
                              borderColor: 'primary.lighter',
                            },
                          }}
                        >
                          {metrics[key].title}
                        </Button>
                      ))}
                    </Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                      <div>
                        <Box sx={{ mb: 1, typography: 'subtitle2' }}>{currentMetric.title}</Box>
                        <Box sx={{ typography: 'h3' }}>{currentMetric.formatValue(currentMetric.value)}</Box>
                      </div>
                      {renderTrending()}
                    </Box>
                  </Box>
                </Box>

                <Chart
                  type="line"
                  series={currentMetric.chartData.series}
                  options={currentMetric.chartOptions}
                  sx={{ height: 90 }}
                />

                <SvgColor
                  src={`${CONFIG.assetsDir}/assets/background/shape-square.svg`}
                  sx={{
                    top: 0,
                    left: 0,
                    width: 224,
                    zIndex: -1,
                    height: 224,
                    opacity: 0.08,
                    position: 'absolute',
                    color: 'primary.lighter',
                    transform: 'rotate(90deg)',
                  }}
                />
              </Card>
            );
          })()}
        </Grid>

        {/* Deadlines Card - Simple Overdue Style */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {(() => {
            const filesCount = 22;
            const paymentsAmount = 3110;

            return (
              <Card
                sx={{
                  p: 1,
                  boxShadow: 'none',
                  position: 'relative',
                  color: 'primary.darker',
                  backgroundColor: 'common.white',
                  backgroundImage: `linear-gradient(135deg, ${varAlpha(theme.vars.palette.primary.lighterChannel, 0.48)}, ${varAlpha(theme.vars.palette.primary.lightChannel, 0.48)})`,
                  maxHeight: '150px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <Box sx={{ mb: 2.5, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box sx={{ width: 38, height: 40 }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    OVERDUE 
                  </Typography>
                  </Box>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: 'primary.main', cursor: 'pointer', textDecoration: 'none', fontSize: '0.75rem' }}
                  >
                    View deadlines
                  </Link>
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'row', gap: 1, width: '100%', flex: 0.5}}>
                  {/* Files Section */}
                  <Box sx={{ flex: 1, minWidth: 0, display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                    <Iconify
                      icon="solar:file-bold-duotone"
                      width={24}
                      sx={{ color: 'primary.dark', mt: 0, flexShrink: 0 }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          Files:
                        </Typography>
                        <Box
                          component="span"
                          sx={{
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            bgcolor: 'error.main',
                          }}
                        />
                       
                      </Box>
                      <Typography variant="h4" sx={{ fontSize: '1.25rem', lineHeight: 1.2 }}>{filesCount}</Typography>
                    </Box>
                  </Box>

                  {/* Payments Section */}
                  <Box sx={{ flex: 1, minWidth: 0, display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                    <Iconify
                      icon="solar:bill-list-bold-duotone"
                      width={24}
                      sx={{ color: 'primary.dark', mt: 0, flexShrink: 0 }}
                    />
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Box sx={{ mb: 1.5, display: 'flex', alignItems: 'center', gap: 0.5, flexWrap: 'wrap' }}>
                        <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                          Payments:
                        </Typography>
                        <Box
                          component="span"
                          sx={{
                            width: 4,
                            height: 4,
                            borderRadius: '50%',
                            bgcolor: 'error.main',
                          }}
                        />
                        
                      </Box>
                      <Typography variant="h4" sx={{ fontSize: '1.25rem', lineHeight: 1.2 }}>{fCurrency(paymentsAmount)}</Typography>
                    </Box>
                  </Box>
                </Box>

                <SvgColor
                  src={`${CONFIG.assetsDir}/assets/background/shape-square.svg`}
                  sx={{
                    top: 0,
                    left: -20,
                    width: 192,
                    zIndex: -1,
                    height: 192,
                    opacity: 0.24,
                    position: 'absolute',
                    color: 'primary.main',
                  }}
                />
              </Card>
            );
          })()}
        </Grid>

        {/* Billing & Wallet Card */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          {(() => {
            const widgetColor: PaletteColorKey = 'secondary';
            const subscriptionRenewal = '25 Nov 2025';
            const clientCurrent = 50;
            const clientTotal = 200;
            const walletBalance = 1000;
            const clientProgress = (clientCurrent / clientTotal) * 100;

            return (
              <Card
                sx={{
                  p: 1,
                  boxShadow: 'none',
                  position: 'relative',
                  color: `${widgetColor}.darker`,
                  backgroundColor: 'common.white',
                  backgroundImage: `linear-gradient(135deg, ${varAlpha(theme.vars.palette[widgetColor].lighterChannel, 0.48)}, ${varAlpha(theme.vars.palette[widgetColor].lightChannel, 0.48)})`,
                  maxHeight: '145px',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Header */}
                <Box sx={{ mb: 0.2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                    BILLING & WALLET
                  </Typography>
                  <Link
                    component="button"
                    variant="body2"
                    sx={{ color: `${widgetColor}.main`, cursor: 'pointer', textDecoration: 'none', fontSize: '0.75rem' }}
                  >
                    View billing
                  </Link>
                </Box>

                {/* Subscription Info */}
                <Typography variant="caption" sx={{ mb: 0.3, color: 'text.secondary' }}>
                  Pro subscription: Renews {subscriptionRenewal}
                </Typography>

                {/* Clients Usage */}
                <Box sx={{ mb: 1.5 }}>
                  <Box sx={{ mb: 0.3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      Clients:
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                      {clientCurrent} / {clientTotal}
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={clientProgress}
                    sx={[
                      (theme) => ({
                        height: 6,
                        borderRadius: 3,
                        bgcolor: varAlpha(theme.vars.palette.grey['500Channel'], 0.16),
                        [`& .${linearProgressClasses.bar}`]: {
                          background: `linear-gradient(135deg, ${theme.vars.palette[widgetColor].light}, ${theme.vars.palette[widgetColor].main})`,
                        },
                      }),
                    ]}
                  />
                </Box>

                {/* Wallet Balance */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', mb: 0 }}>
                      Wallet balance:
                    </Typography>
                    <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                      RM {fCurrency(walletBalance)}
                    </Typography>
                  </Box>
                  <Button
                    variant="contained"
                    size="small"
                    startIcon={<Iconify icon="solar:add-circle-bold" width={14} />}
                    sx={{
                      bgcolor: '#212B36',
                      color: 'common.white',
                      '&:hover': {
                        bgcolor: '#161C24',
                      },
                      minWidth: 'auto',
                      px: 1,
                      py: 0.5,
                      fontSize: '0.6875rem',
                      borderRadius: 1,
                      height: '28px',
                    }}
                  >
                    Top up
                  </Button>
                </Box>

                <SvgColor
                  src={`${CONFIG.assetsDir}/assets/background/shape-square.svg`}
                  sx={{
                    top: 0,
                    left: -20,
                    width: 192,
                    zIndex: -1,
                    height: 192,
                    opacity: 0.24,
                    position: 'absolute',
                    color: `${widgetColor}.main`,
                  }}
                />
              </Card>
            );
          })()}
        </Grid>

        {/* Spacer to push Product Sold card to the right (red box position) */}
        <Grid size={{ xs: 12, sm: 6, md: 5 }} sx={{ mt: { xs: 0, md: -6 } }} />

        {/* Referral Code Card / Featured App Carousel */}
        <Grid size={{ xs: 12, sm: 6, md: 6 }} sx={{ mt: { xs: 0, md: -18 } }}>
          {(() => {
            const { copy } = useCopyToClipboard();
            const referralCode = 'FH-9X2LQ';

            const handleCopy = useCallback(() => {
              if (referralCode) {
                toast.success('Copied!');
                copy(referralCode);
              }
            }, [copy, referralCode]);

            const handleDoNotShowAgain = useCallback(() => {
              setShowCarousel(true);
            }, []);

            if (showCarousel) {
              return (
                <Card
                  sx={{
                    bgcolor: 'common.black',
                    minHeight: '136px',
                    height: '136px',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                >
                  <CarouselDotButtons
                    scrollSnaps={featuredCarousel.dots.scrollSnaps}
                    selectedIndex={featuredCarousel.dots.selectedIndex}
                    onClickDot={featuredCarousel.dots.onClickDot}
                    sx={{
                      top: 16,
                      left: 16,
                      position: 'absolute',
                      color: 'primary.light',
                      zIndex: 10,
                    }}
                  />

                  <CarouselArrowBasicButtons
                    {...featuredCarousel.arrows}
                    options={featuredCarousel.options}
                    sx={{
                      top: 8,
                      right: 8,
                      position: 'absolute',
                      color: 'common.white',
                      zIndex: 10,
                    }}
                  />

                  <Carousel carousel={featuredCarousel}>
                    {_appFeatured.map((item) => (
                      <Box
                        key={item.id}
                        sx={{
                          width: 1,
                          height: '136px',
                          position: 'relative',
                        }}
                      >
                        <Box
                          sx={{
                            p: 2,
                            gap: 0.5,
                            width: 1,
                            bottom: 0,
                            zIndex: 9,
                            display: 'flex',
                            position: 'absolute',
                            color: 'common.white',
                            flexDirection: 'column',
                          }}
                        >
                          <Typography variant="overline" sx={{ color: 'primary.light', fontSize: '0.7rem' }}>
                            Featured App
                          </Typography>

                          <Link color="inherit" underline="none" variant="h6" noWrap sx={{ fontSize: '1rem' }}>
                            {item.title}
                          </Link>

                          <Typography variant="body2" noWrap sx={{ fontSize: '0.75rem' }}>
                            {item.description}
                          </Typography>
                        </Box>

                        <Image
                          alt={item.title}
                          src={item.coverUrl}
                          slotProps={{
                            overlay: {
                              sx: (theme) => ({
                                backgroundImage: `linear-gradient(to bottom, transparent 0%, ${theme.vars.palette.common.black} 75%)`,
                              }),
                            },
                          }}
                          sx={{ width: 1, height: '136px', objectFit: 'cover' }}
                        />
                      </Box>
                    ))}
                  </Carousel>
                </Card>
              );
            }

            return (
              <Card
                sx={{
                  p: 1.5,
                  minHeight: '109px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                }}
              >
                <Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mb: 1, fontSize: '0.9375rem' }}>
                    Referral code
                  </Typography>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8125rem' }}>
                      Share with other firms to earn wallet credits for free.
                    </Typography>
                    <Link
                      component="button"
                      variant="body2"
                      onClick={handleDoNotShowAgain}
                      sx={{
                        color: 'primary.main',
                        cursor: 'pointer',
                        textDecoration: 'none',
                        fontSize: '0.625rem',
                        ml: 2,
                        flexShrink: 0,
                      }}
                    >
                      Do not show again
                    </Link>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                    <TextField
                      fullWidth
                      value={referralCode}
                      variant="outlined"
                      size="small"
                      slotProps={{
                        input: {
                          readOnly: true,
                          sx: {
                            py: 0.5,
                            fontSize: '0.8125rem',
                          },
                        },
                      }}
                      sx={{
                        '& .MuiOutlinedInput-root': {
                          fontFamily: 'monospace',
                          height: '28px',
                          '& fieldset': {
                            borderColor: varAlpha(theme.vars.palette.grey['500Channel'], 0.2),
                          },
                        },
                      }}
                    />
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={handleCopy}
                      sx={{
                        minWidth: 'auto',
                        px: 1,
                        py: 0.375,
                        height: '28px',
                        fontSize: '0.6875rem',
                        borderColor: 'primary.main',
                        color: 'primary.main',
                        '&:hover': {
                          borderColor: 'primary.dark',
                          bgcolor: varAlpha(theme.vars.palette.primary.mainChannel, 0.08),
                        },
                      }}
                    >
                      Copy
                    </Button>
                  </Box>
                </Box>
              </Card>
            );
          })()}
        </Grid>

        {/* Company Table - Width matches Total Income (md:5) + Referral Code (md:6) = md:11 */}
        <Grid size={{ xs: 12, md: 11 }} sx={{ mt: { xs: 1, md: -2 } }}>
          {(() => {
            // Mock company data
            type ICompany = {
              id: string;
              name: string;
              group: string;
              latestYearEnd: string;
              filesDue: number;
              paymentDue: number;
            };

            const mockCompanies: ICompany[] = [
              { id: '1', name: 'a and w', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 1, paymentDue: 3834 },
              { id: '2', name: 'sarah beuty and spa', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 2, paymentDue: 3635 },
              { id: '3', name: 'um sapu enterpirse', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 4, paymentDue: 7795 },
              { id: '4', name: 'carwash davelop sdn.bhd', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 3, paymentDue: 8806 },
              { id: '5', name: 'batik Kebaya butique', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 2, paymentDue: 1351 },
              { id: '6', name: 'uniqlo.sdn', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 2, paymentDue: 8179 },
              { id: '7', name: 'sengheng', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 4, paymentDue: 9079 },
              { id: '8', name: 'Mr Diy', group: 'all', latestYearEnd: 'Dec 2026', filesDue: 1, paymentDue: 3361 },
            ];

            const TABLE_HEAD: TableHeadCellProps[] = [
              { id: 'name', label: 'COMPANY NAME' },
              { id: 'latestYearEnd', label: 'LATEST YEAR END' },
              { id: 'filesDue', label: 'FILES DUE', align: 'center' },
              { id: 'paymentDue', label: 'PAYMENT DUE' },
              { id: '' },
            ];

            const table = useTable({ defaultOrderBy: 'name' });
            const [tableData, setTableData] = useState<ICompany[]>(mockCompanies);
            const [editingRowId, setEditingRowId] = useState<string | null>(null);
            const rolloverDialog = useBoolean();
            const [selectedCompanyIds, setSelectedCompanyIds] = useState<string[]>([]);
            const filters = useSetState<{ name: string; group: string }>({
              name: '',
              group: 'all',
            });
            const { state: currentFilters, setState: updateFilters } = filters;

            const dataFiltered = tableData.filter((item) => {
              const matchesName = !currentFilters.name || item.name.toLowerCase().includes(currentFilters.name.toLowerCase());
              const matchesGroup = currentFilters.group === 'all' || item.group === currentFilters.group;
              return matchesName && matchesGroup;
            });

            const sortedData = [...dataFiltered].sort(
              getComparator(table.order, table.orderBy)
            );

            const dataInPage = rowInPage(sortedData, table.page, table.rowsPerPage);

            const handleFilterName = useCallback(
              (event: React.ChangeEvent<HTMLInputElement>) => {
                table.onChangePage(null, 0);
                updateFilters({ name: event.target.value });
              },
              [table, updateFilters]
            );

            const handleFilterGroup = useCallback(
              (event: React.SyntheticEvent, newValue: string) => {
                table.onChangePage(null, 0);
                updateFilters({ group: newValue });
              },
              [table, updateFilters]
            );

            const getGroupCount = (group: string) => {
              if (group === 'all') return tableData.length;
              return tableData.filter((item) => item.group === group).length;
            };

            const TABS = [
              { value: 'all', label: 'All', count: getGroupCount('all') },
              { value: 'groupA', label: 'Group A', count: getGroupCount('groupA') },
              { value: 'groupB', label: 'Group B', count: getGroupCount('groupB') },
              { value: 'groupC', label: 'Group C', count: getGroupCount('groupC') },
            ];

            const handleSelectRow = useCallback(
              (id: string) => {
                // Multiple selection: toggle the row in the array
                setSelectedCompanyIds((prev) => {
                  if (prev.includes(id)) {
                    // Deselect
                    table.onSelectRow(id);
                    return prev.filter((selectedId) => selectedId !== id);
                  } else {
                    // Select
                    table.onSelectRow(id);
                    return [...prev, id];
                  }
                });
              },
              [table]
            );

            const handleRollover = useCallback(() => {
              if (selectedCompanyIds.length > 0) {
                rolloverDialog.onTrue();
              }
            }, [selectedCompanyIds, rolloverDialog]);

            const selectedCompanies = tableData.filter((c) => selectedCompanyIds.includes(c.id));

            const handleCreateCompany = useCallback(() => {
              const newId = `new-${Date.now()}`;
              const newCompany: ICompany = {
                id: newId,
                name: '',
                group: currentFilters.group === 'all' ? 'all' : currentFilters.group,
                latestYearEnd: '',
                filesDue: 0,
                paymentDue: 0,
              };
              setTableData((prev) => [newCompany, ...prev]);
              setEditingRowId(newId);
              table.onChangePage(null, 0);
            }, [currentFilters.group, table]);

            const handleCreateOrRollover = useCallback(() => {
              if (selectedCompanyIds.length > 0) {
                handleRollover();
              } else {
                handleCreateCompany();
              }
            }, [selectedCompanyIds, handleRollover, handleCreateCompany]);

            const handleUpdateCompany = useCallback(
              (id: string, field: keyof ICompany, value: string | number) => {
                setTableData((prev) =>
                  prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
                );
              },
              []
            );

            const handleSaveCompany = useCallback(
              (id: string) => {
                const company = tableData.find((c) => c.id === id);
                if (company && company.name.trim()) {
                  // Generate a permanent ID if it's a new company
                  if (id.startsWith('new-')) {
                    const permanentId = String(tableData.length + 1);
                    setTableData((prev) =>
                      prev.map((item) => (item.id === id ? { ...item, id: permanentId } : item))
                    );
                  }
                  setEditingRowId(null);
                }
              },
              [tableData]
            );

            const handleCancelEdit = useCallback(
              (id: string) => {
                if (id.startsWith('new-')) {
                  // Remove new row if cancelled
                  setTableData((prev) => prev.filter((item) => item.id !== id));
                }
                setEditingRowId(null);
              },
              []
            );

            return (
              <Card>
                {/* Header with Tabs, Search, and Buttons */}
                <Box sx={{ p: 2.5 }}>
                  <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Tabs
                      value={currentFilters.group}
                      onChange={handleFilterGroup}
                      sx={{
                        flex: 1,
                        boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
                      }}
                    >
                      {TABS.map((tab) => (
                        <Tab
                          key={tab.value}
                          value={tab.value}
                          label={
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              {tab.label}
                              <Box
                                component="span"
                                sx={{
                                  px: 0.75,
                                  py: 0.25,
                                  borderRadius: 1,
                                  typography: 'caption',
                                  bgcolor: currentFilters.group === tab.value ? 'primary.main' : 'transparent',
                                  color: currentFilters.group === tab.value ? 'common.white' : 'text.secondary',
                                }}
                              >
                                {tab.count}
                              </Box>
                            </Box>
                          }
                        />
                      ))}
                    </Tabs>

                    <TextField
                      placeholder="Search Company"
                      value={currentFilters.name}
                      onChange={handleFilterName}
                      size="small"
                      slotProps={{
                        input: {
                          startAdornment: (
                            <InputAdornment position="start">
                              <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                            </InputAdornment>
                          ),
                        },
                      }}
                      sx={{ width: { xs: 1, sm: 240 } }}
                    />

                    <Button
                      variant="outlined"
                      startIcon={selectedCompanyIds.length > 0 ? undefined : <Iconify icon="solar:add-circle-bold" />}
                      sx={{ flexShrink: 0 }}
                      onClick={handleCreateOrRollover}
                    >
                      {selectedCompanyIds.length > 0 
                        ? `Rollover${selectedCompanyIds.length > 1 ? ` (${selectedCompanyIds.length})` : ''}` 
                        : 'Create Company'}
                    </Button>
                  </Stack>
                </Box>

                {/* Table */}
                <Box>
                  <Table size="small" sx={{ minWidth: 800 }}>
                      <TableHeadCustom
                        order={table.order}
                        orderBy={table.orderBy}
                        headCells={TABLE_HEAD}
                        rowCount={sortedData.length}
                        numSelected={0}
                        onSort={table.onSort}
                      />

                      <TableBody>
                        {dataInPage.map((row) => {
                          const isEditing = editingRowId === row.id;
                          return (
                            <TableRow key={row.id} hover sx={{ '& .MuiTableCell-root': { py: 1 } }}>
                              <TableCell>
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    value={row.name}
                                    onChange={(e) => handleUpdateCompany(row.id, 'name', e.target.value)}
                                    placeholder="Company name"
                                    autoFocus
                                    sx={{ width: '100%' }}
                                  />
                                ) : (
                                  <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                    {row.name || '(New Company)'}
                                  </Typography>
                                )}
                              </TableCell>

                              <TableCell>
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    value={row.latestYearEnd}
                                    onChange={(e) => handleUpdateCompany(row.id, 'latestYearEnd', e.target.value)}
                                    placeholder="Dec 2026"
                                    sx={{ width: '100%' }}
                                  />
                                ) : (
                                  <Typography variant="body2">{row.latestYearEnd || '-'}</Typography>
                                )}
                              </TableCell>

                              <TableCell align="center">
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    type="number"
                                    value={row.filesDue}
                                    onChange={(e) => handleUpdateCompany(row.id, 'filesDue', Number(e.target.value))}
                                    placeholder="0"
                                    sx={{ width: 80 }}
                                    slotProps={{
                                      input: {
                                        inputProps: { min: 0 },
                                      },
                                    }}
                                  />
                                ) : (
                                  <Typography variant="body2">{row.filesDue}</Typography>
                                )}
                              </TableCell>

                              <TableCell>
                                {isEditing ? (
                                  <TextField
                                    size="small"
                                    type="number"
                                    value={row.paymentDue}
                                    onChange={(e) => handleUpdateCompany(row.id, 'paymentDue', Number(e.target.value))}
                                    placeholder="0"
                                    sx={{ width: 120 }}
                                    slotProps={{
                                      input: {
                                        startAdornment: <InputAdornment position="start">RM</InputAdornment>,
                                        inputProps: { min: 0 },
                                      },
                                    }}
                                  />
                                ) : (
                                  <Typography variant="body2">RM {fNumber(row.paymentDue)}</Typography>
                                )}
                              </TableCell>

                              <TableCell>
                                <Stack direction="row" spacing={1} alignItems="center">
                                  <Button
                                    size="small"
                                    variant="contained"
                                    sx={{ minWidth: 'auto', px: 1.5 }}
                                    onClick={() => router.push(paths.dashboard.company.details(row.id))}
                                  >
                                    Enter
                                  </Button>
                                  <Box sx={{ width: 8 }} /> {/* Gap between Enter button and icons */}
                                  <Stack direction="row" spacing={0.5}>
                                    {isEditing ? (
                                      <>
                                        <IconButton
                                          size="small"
                                          color="success"
                                          onClick={() => handleSaveCompany(row.id)}
                                        >
                                          <Iconify icon="solar:check-circle-bold" />
                                        </IconButton>
                                        <IconButton
                                          size="small"
                                          color="error"
                                          onClick={() => handleCancelEdit(row.id)}
                                        >
                                          <Iconify icon="solar:close-circle-bold" />
                                        </IconButton>
                                      </>
                                    ) : (
                                      <>
                                        <IconButton
                                          size="small"
                                          color="primary"
                                          onClick={() => setEditingRowId(row.id)}
                                        >
                                          <Iconify icon="solar:pen-bold" />
                                        </IconButton>
                                        <IconButton size="small" color="error">
                                          <Iconify icon="solar:trash-bin-trash-bold" />
                                        </IconButton>
                                        <Checkbox
                                          checked={selectedCompanyIds.includes(row.id)}
                                          onClick={() => handleSelectRow(row.id)}
                                          disabled={isEditing}
                                          size="small"
                                          sx={{ p: 0 }}
                                        />
                                      </>
                                    )}
                                  </Stack>
                                </Stack>
                              </TableCell>
                            </TableRow>
                          );
                        })}

                        <TableEmptyRows
                          height={40}
                          emptyRows={emptyRows(table.page, table.rowsPerPage, sortedData.length)}
                        />

                        <TableNoData notFound={!sortedData.length} />
                      </TableBody>
                    </Table>

                  <TablePaginationCustom
                    page={table.page}
                    dense={table.dense}
                    count={sortedData.length}
                    rowsPerPage={table.rowsPerPage}
                    onPageChange={table.onChangePage}
                    onChangeDense={table.onChangeDense}
                    onRowsPerPageChange={table.onChangeRowsPerPage}
                  />
                </Box>

                {/* Rollover Dialog */}
                <Dialog
                  fullWidth
                  maxWidth="lg"
                  open={rolloverDialog.value}
                  onClose={rolloverDialog.onFalse}
                  slotProps={{
                    backdrop: {
                      sx: {
                        bgcolor: 'rgba(0, 0, 0, 0.5)',
                      },
                    },
                  }}
                >
                  <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="h6">ROLLOVER COMPANY</Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        0 FREE COMPANY LEFT
                      </Typography>
                      <IconButton size="small" onClick={rolloverDialog.onFalse}>
                        <Iconify icon="solar:close-circle-bold" />
                      </IconButton>
                    </Box>
                  </DialogTitle>

                  <DialogContent>
                    {selectedCompanies.length > 0 && (
                      <Box>
                        <Typography variant="body2" sx={{ mb: 2, color: 'text.secondary' }}>
                          Credits Balance Loading...
                        </Typography>

                        <Scrollbar sx={{ minHeight: 300 }}>
                          <Table size="small" sx={{ minWidth: 800 }}>
                            <TableHeadCustom
                              order={table.order}
                              orderBy={table.orderBy}
                              headCells={[
                                { id: 'name', label: 'COMPANY NAME' },
                                { id: 'companyNo', label: 'COMPANY NO' },
                                { id: 'currentYearEnd', label: 'CURRENT YEAR END' },
                                { id: 'comparativeYearEnd', label: 'COMPARATIVE YEAR END' },
                                { id: 'auditorReportDate', label: 'AUDITOR REPORT DATE' },
                                { id: 'groupProfile', label: 'GROUP PROFILE' },
                                { id: 'accountingStandard', label: 'ACCOUNTING STANDARD' },
                                { id: 'audited', label: 'AUDITED / UNAUDITED' },
                                { id: 'creditsUsed', label: 'CREDITS USED' },
                              ]}
                              rowCount={selectedCompanies.length}
                              numSelected={0}
                              onSort={table.onSort}
                            />

                            <TableBody>
                              {selectedCompanies.map((company) => (
                                <TableRow key={company.id}>
                                  <TableCell>
                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                      {company.name}
                                    </Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="body2">437658683</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="body2">12/20/2027</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="body2">12/20/2026</Typography>
                                  </TableCell>
                                  <TableCell>
                                    <TextField
                                      size="small"
                                      value="mm/dd/yyyy"
                                      slotProps={{
                                        input: {
                                          endAdornment: (
                                            <InputAdornment position="end">
                                              <Iconify icon="solar:calendar-date-bold" width={20} />
                                            </InputAdornment>
                                          ),
                                        },
                                      }}
                                      sx={{ width: 150 }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Select
                                      size="small"
                                      value="Default"
                                      sx={{ width: 120 }}
                                    >
                                      <MenuItem value="Default">Default</MenuItem>
                                    </Select>
                                  </TableCell>
                                  <TableCell>
                                    <TextField size="small" value="-" sx={{ width: 100 }} />
                                  </TableCell>
                                  <TableCell>
                                    <Select
                                      size="small"
                                      value="Unaudited"
                                      sx={{ width: 120 }}
                                    >
                                      <MenuItem value="Unaudited">Unaudited</MenuItem>
                                      <MenuItem value="Audited">Audited</MenuItem>
                                    </Select>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="body2">0</Typography>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </Scrollbar>

                        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Typography variant="body2" sx={{ fontWeight: 500 }}>
                            Total Credits Used: 0.00
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </DialogContent>

                  <DialogActions>
                    <Button variant="outlined" onClick={rolloverDialog.onFalse}>
                      Cancel
                    </Button>
                    <Button variant="contained" onClick={rolloverDialog.onFalse}>
                      Rollover {selectedCompanies.length > 1 ? `Companies (${selectedCompanies.length})` : 'Company'}
                    </Button>
                  </DialogActions>
                </Dialog>
              </Card>
            );
          })()}
        </Grid>
      </Grid>
    </DashboardContent>
  );
}

