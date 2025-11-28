import type { CardProps } from '@mui/material/Card';
import type { ChartOptions } from 'src/components/chart';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';
import CardHeader from '@mui/material/CardHeader';

import { fCurrency } from 'src/utils/format-number';

import { Chart, useChart, ChartLegends } from 'src/components/chart';

// ----------------------------------------------------------------------

type Props = CardProps & {
  title?: string;
  subheader?: string;
  chart: {
    colors?: string[];
    icons?: React.ReactNode[];
    series: {
      label: string;
      value: number;
    }[];
    options?: ChartOptions;
  };
};

export function BankingExpensesCategories({ title, subheader, chart, sx, ...other }: Props) {
  const theme = useTheme();

  const chartColors = chart.colors ?? [
    theme.palette.secondary.dark,
    theme.palette.error.main,
    theme.palette.primary.main,
    theme.palette.warning.main,
    theme.palette.info.dark,
    theme.palette.info.main,
    theme.palette.success.main,
    theme.palette.warning.dark,
  ];

  const chartSeries = chart.series.map((item) => item.value);

  const chartOptions = useChart({
    chart: { offsetY: 12 },
    colors: chartColors,
    labels: chart.series.map((item) => item.label),
    stroke: { width: 1, colors: [theme.palette.background.paper] },
    fill: { opacity: 0.88 },
    tooltip: { y: { formatter: (value: number) => fCurrency(value) } },
    plotOptions: { pie: { donut: { labels: { show: false } } } },
    ...chart.options,
  });

  return (
    <Card sx={sx} {...other}>
      <CardHeader title={title} subheader={subheader} />

      <Box
        sx={{
          pt: chart.options?.chart?.width ? 2 : 4,
          pb: chart.options?.chart?.width ? 1.5 : 3,
          rowGap: chart.options?.chart?.width ? 1.5 : 3,
          columnGap: chart.options?.chart?.width ? 2.5 : 5,
          display: 'flex',
          flexWrap: chart.options?.chart?.width ? 'nowrap' : 'wrap',
          alignItems: 'center',
          justifyContent: chart.options?.chart?.width ? 'flex-start' : 'center',
        }}
      >
        <Chart
          type="polarArea"
          series={chartSeries}
          options={chartOptions}
          slotProps={{ loading: { p: chart.options?.chart?.width ? 1.5 : 3 } }}
          sx={{ 
            width: chart.options?.chart?.width ? chart.options.chart.width : { xs: 240, md: 280 }, 
            height: chart.options?.chart?.height ? chart.options.chart.height : { xs: 240, md: 280 },
            flexShrink: 0,
          }}
        />

        <ChartLegends
          colors={chartOptions?.colors}
          labels={chartOptions?.labels}
          icons={chart.icons}
          sublabels={chart.series.map((item) => fCurrency(item.value))}
          sx={{ 
            gap: chart.options?.chart?.width ? 1.25 : 2.5, 
            display: chart.options?.chart?.width ? 'flex' : 'grid',
            flexDirection: chart.options?.chart?.width ? 'row' : undefined,
            flexWrap: chart.options?.chart?.width ? 'wrap' : undefined,
            gridTemplateColumns: chart.options?.chart?.width ? undefined : 'repeat(2, 1fr)',
            ml: chart.options?.chart?.width ? 2 : 0,
          }}
        />
      </Box>

      <Divider sx={{ borderStyle: 'dashed' }} />
      <Box
        sx={{
          display: 'grid',
          typography: chart.options?.chart?.width ? 'h6' : 'h4',
          textAlign: 'center',
          gridTemplateColumns: 'repeat(2, 1fr)',
        }}
      >
        <Box sx={{ py: chart.options?.chart?.width ? 1 : 2, borderRight: `dashed 1px ${theme.vars.palette.divider}` }}>
          <Box sx={{ mb: chart.options?.chart?.width ? 0.5 : 1, typography: chart.options?.chart?.width ? 'caption' : 'body2', color: 'text.secondary' }}>Categories</Box>
          {chart.series.length}
        </Box>

        <Box sx={{ py: chart.options?.chart?.width ? 1 : 2 }}>
          <Box sx={{ mb: chart.options?.chart?.width ? 0.5 : 1, typography: chart.options?.chart?.width ? 'caption' : 'body2', color: 'text.secondary' }}>Total</Box>
          {fCurrency(chart.series.reduce((sum, item) => sum + item.value, 0))}
        </Box>
      </Box>
    </Card>
  );
}
