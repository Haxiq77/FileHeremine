'use client';

import { useParams } from 'next/navigation';
import { useState, useCallback } from 'react';

import { varAlpha } from 'minimal-shared/utils';
import { useBoolean } from 'minimal-shared/hooks';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import CardHeader from '@mui/material/CardHeader';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import { cardClasses } from '@mui/material/Card';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import Switch from '@mui/material/Switch';
import Chip from '@mui/material/Chip';
import Tooltip from '@mui/material/Tooltip';
import Drawer from '@mui/material/Drawer';
import DialogTitle from '@mui/material/DialogTitle';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Link from '@mui/material/Link';
import InputLabel from '@mui/material/InputLabel';

import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';
import { fNumber, fCurrency } from 'src/utils/format-number';
import { Chart, useChart } from 'src/components/chart';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import { Scrollbar } from 'src/components/scrollbar';
import type { TableHeadCellProps } from 'src/components/table';
import {
  TableHeadCustom,
  TablePaginationCustom,
  TableEmptyRows,
  emptyRows,
  rowInPage,
  useTable,
} from 'src/components/table';

// ----------------------------------------------------------------------

export function OverviewCompanyLevelView() {
  const params = useParams();
  const router = useRouter();
  const theme = useTheme();
  const companyId = params?.id as string;

  const collapseInfoBar = useBoolean(true);
  const collapseOverdue = useBoolean(true);
  const settingsDrawer = useBoolean(false);
  const messageDrawer = useBoolean(false);
  const [selectedMessageItem, setSelectedMessageItem] = useState<{ id: string; title: string } | null>(null);
  const [selectedYear, setSelectedYear] = useState('2026');
  const [selectedMonth, setSelectedMonth] = useState('December');
  const [customNotes, setCustomNotes] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('tax');
  const [requestDirection, setRequestDirection] = useState('provided-by-client');
  const [statusFilter, setStatusFilter] = useState('all');
  const [statusFilterProvidedToClient, setStatusFilterProvidedToClient] = useState('all');
  const [statusFilterInternal, setStatusFilterInternal] = useState('all');
  const [settingsTab, setSettingsTab] = useState('company-profile');

  // Client user modules state
  const [userModules, setUserModules] = useState<Record<string, string[]>>({
    '1': ['Account', 'Audit'],
    '2': ['Account'],
    '3': [],
  });

  // Table data type for provided by client
  type IProvidedByClientItem = {
    id: string;
    title: string;
    subtitle?: string;
    isActive: boolean;
    recipient: string;
    assignee: string;
    reminderFrequency: string;
    dueDate: string;
    attachmentStatus: 'upload' | 'file';
    attachmentDate: string;
    reviewStatus: 'pending' | 'rejected' | 'approved';
  };

  // Table data type for provided to client
  type IProvidedToClientItem = {
    id: string;
    title: string;
    subtitle?: string;
    isActive: boolean;
    recipient: string;
    assignee: string;
    reminderFrequency: string;
    dueDate: string;
    clientAction: string;
    template: string;
    attachmentStatus: 'upload' | 'file';
    attachmentDate: string;
    reviewStatus: 'pending' | 'rejected' | 'approved';
  };

  // Table data type for internal
  type IInternalItem = {
    id: string;
    title: string;
    subtitle?: string;
    isActive: boolean;
    nature: string;
    assignee: string;
    reminderFrequency: string;
    dueDate: string;
    attachmentStatus: 'upload' | 'file';
    attachmentDate: string;
    reviewStatus: 'pending' | 'rejected' | 'approved';
  };

  // Mock data for provided by client table
  const [providedByClientData, setProvidedByClientData] = useState<IProvidedByClientItem[]>([
    {
      id: '1',
      title: 'File Audit Enroll',
      isActive: true,
      recipient: 'damien',
      assignee: 'damien',
      reminderFrequency: 'Every 7 days',
      dueDate: '19 Nov 2025',
      attachmentStatus: 'upload',
      attachmentDate: '19 Nov 2025',
      reviewStatus: 'pending',
    },
    {
      id: '2',
      title: 'Bank Statement',
      subtitle: 'for the bank to do the audit',
      isActive: true,
      recipient: 'damien',
      assignee: 'damien',
      reminderFrequency: 'Every 14 days',
      dueDate: '29 Nov 2025',
      attachmentStatus: 'upload',
      attachmentDate: '29 Nov 2025',
      reviewStatus: 'rejected',
    },
    {
      id: '3',
      title: 'vfbg',
      subtitle: 'ghngn',
      isActive: true,
      recipient: 'jthy',
      assignee: 'jthy',
      reminderFrequency: 'Every 7 days',
      dueDate: '27 Nov 2025',
      attachmentStatus: 'file',
      attachmentDate: '12 Nov 2025',
      reviewStatus: 'pending',
    },
    {
      id: '4',
      title: 'hmh',
      subtitle: 'hmjk',
      isActive: true,
      recipient: 'jthy',
      assignee: 'jthy',
      reminderFrequency: 'Custom',
      dueDate: '29 Nov 2025',
      attachmentStatus: 'upload',
      attachmentDate: '29 Nov 2025',
      reviewStatus: 'pending',
    },
    {
      id: '5',
      title: 'dvfvf',
      subtitle: 'gbb',
      isActive: true,
      recipient: '',
      assignee: '',
      reminderFrequency: 'Every 3 days',
      dueDate: 'No due date',
      attachmentStatus: 'file',
      attachmentDate: '29 Oct 2025',
      reviewStatus: 'approved',
    },
  ]);

  // Mock data for provided to client table
  const [providedToClientData, setProvidedToClientData] = useState<IProvidedToClientItem[]>([
    {
      id: '1',
      title: 'gtghb',
      subtitle: 'gtngnjukj',
      isActive: true,
      recipient: 'jthy',
      assignee: 'jthy',
      reminderFrequency: 'Every 14 days',
      dueDate: '21 Nov 2025',
      clientAction: 'Action',
      template: 'View',
      attachmentStatus: 'upload',
      attachmentDate: '21 Nov 2025',
      reviewStatus: 'pending',
    },
    {
      id: '2',
      title: 'efg',
      subtitle: 'tefg',
      isActive: true,
      recipient: '',
      assignee: '',
      reminderFrequency: 'Every 7 days',
      dueDate: 'No due date',
      clientAction: 'Action',
      template: 'View',
      attachmentStatus: 'file',
      attachmentDate: '31 Oct 2025',
      reviewStatus: 'pending',
    },
  ]);

  // Mock data for internal table
  const [internalData, setInternalData] = useState<IInternalItem[]>([
    {
      id: '1',
      title: 'kvkytf',
      subtitle: 'jhhgfuyf,',
      isActive: true,
      nature: '',
      assignee: '',
      reminderFrequency: 'Custom',
      dueDate: 'No due date',
      attachmentStatus: 'upload',
      attachmentDate: 'No due date',
      reviewStatus: 'pending',
    },
  ]);

  // Mock users for dropdowns
  const users = ['damien', 'jthy', 'Select recipient', 'Select assignee'];
  
  // Client action options
  const clientActions = ['Review', 'Approve', 'Sign', 'Action'];

  // Handler functions
  const handleToggleActive = useCallback((id: string) => {
    setProvidedByClientData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
    );
  }, []);

  const handleUpdateRecipient = useCallback((id: string, value: string) => {
    setProvidedByClientData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, recipient: value } : item))
    );
  }, []);

  const handleUpdateAssignee = useCallback((id: string, value: string) => {
    setProvidedByClientData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, assignee: value } : item))
    );
  }, []);

  const handleDelete = useCallback((id: string) => {
    setProvidedByClientData((prev) => prev.filter((item) => item.id !== id));
  }, []);

  // Handler to save new engagement row
  const handleSaveEngagement = useCallback((id: string) => {
    if (requestDirection === 'provided-by-client') {
      setProvidedByClientData((prev) =>
        prev.map((item) => {
          if (item.id === id && item.id.startsWith('new-')) {
            return {
              ...item,
              id: item.id.replace('new-', ''),
            };
          }
          return item;
        })
      );
    } else if (requestDirection === 'provided-to-client') {
      setProvidedToClientData((prev) =>
        prev.map((item) => {
          if (item.id === id && item.id.startsWith('new-')) {
            return {
              ...item,
              id: item.id.replace('new-', ''),
            };
          }
          return item;
        })
      );
    } else if (requestDirection === 'internal') {
      setInternalData((prev) =>
        prev.map((item) => {
          if (item.id === id && item.id.startsWith('new-')) {
            return {
              ...item,
              id: item.id.replace('new-', ''),
            };
          }
          return item;
        })
      );
    }
  }, [requestDirection]);

  // Handler to delete row
  const handleDeleteRow = useCallback((id: string) => {
    if (requestDirection === 'provided-by-client') {
      setProvidedByClientData((prev) => prev.filter((item) => item.id !== id));
    } else if (requestDirection === 'provided-to-client') {
      setProvidedToClientData((prev) => prev.filter((item) => item.id !== id));
    } else if (requestDirection === 'internal') {
      setInternalData((prev) => prev.filter((item) => item.id !== id));
    }
  }, [requestDirection]);

  // Handler to toggle active
  const handleToggleActiveRow = useCallback((id: string) => {
    if (requestDirection === 'provided-by-client') {
      setProvidedByClientData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
      );
    } else if (requestDirection === 'provided-to-client') {
      setProvidedToClientData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
      );
    } else if (requestDirection === 'internal') {
      setInternalData((prev) =>
        prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
      );
    }
  }, [requestDirection]);

  // Handler to update field for provided to client
  const handleUpdateProvidedToClientField = useCallback((id: string, field: keyof IProvidedToClientItem, value: any) => {
    setProvidedToClientData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }, []);

  // Handler to update field for internal
  const handleUpdateInternalField = useCallback((id: string, field: keyof IInternalItem, value: any) => {
    setInternalData((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  }, []);

  // Handler to add new engagement row
  const handleAddEngagement = useCallback(() => {
    if (requestDirection === 'provided-by-client') {
      const newItem: IProvidedByClientItem = {
        id: `new-${Date.now()}`,
        title: '',
        isActive: true,
        recipient: '',
        assignee: '',
        reminderFrequency: 'Every 7 days',
        dueDate: 'No due date',
        attachmentStatus: 'upload',
        attachmentDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        reviewStatus: 'pending',
      };
      setProvidedByClientData((prev) => [...prev, newItem]);
    } else if (requestDirection === 'provided-to-client') {
      const newItem: IProvidedToClientItem = {
        id: `new-${Date.now()}`,
        title: '',
        isActive: true,
        recipient: '',
        assignee: '',
        reminderFrequency: 'Every 7 days',
        dueDate: 'No due date',
        clientAction: 'Action',
        template: 'View',
        attachmentStatus: 'upload',
        attachmentDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        reviewStatus: 'pending',
      };
      setProvidedToClientData((prev) => [...prev, newItem]);
    } else if (requestDirection === 'internal') {
      const newItem: IInternalItem = {
        id: `new-${Date.now()}`,
        title: '',
        isActive: true,
        nature: '',
        assignee: '',
        reminderFrequency: 'Every 7 days',
        dueDate: 'No due date',
        attachmentStatus: 'upload',
        attachmentDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
        reviewStatus: 'pending',
      };
      setInternalData((prev) => [...prev, newItem]);
    }
  }, [requestDirection]);

  // Drag and drop handlers for row reordering
  const [draggedRowId, setDraggedRowId] = useState<string | null>(null);

  const handleDragStart = useCallback((id: string) => {
    setDraggedRowId(id);
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent, targetId: string) => {
      e.preventDefault();
      if (!draggedRowId || draggedRowId === targetId) {
        setDraggedRowId(null);
        return;
      }

      if (requestDirection === 'provided-by-client') {
        setProvidedByClientData((prev) => {
          const items = [...prev];
          const draggedIndex = items.findIndex((item) => item.id === draggedRowId);
          const targetIndex = items.findIndex((item) => item.id === targetId);

          if (draggedIndex === -1 || targetIndex === -1) return prev;

          const [draggedItem] = items.splice(draggedIndex, 1);
          items.splice(targetIndex, 0, draggedItem);

          return items;
        });
      } else if (requestDirection === 'provided-to-client') {
        setProvidedToClientData((prev) => {
          const items = [...prev];
          const draggedIndex = items.findIndex((item) => item.id === draggedRowId);
          const targetIndex = items.findIndex((item) => item.id === targetId);

          if (draggedIndex === -1 || targetIndex === -1) return prev;

          const [draggedItem] = items.splice(draggedIndex, 1);
          items.splice(targetIndex, 0, draggedItem);

          return items;
        });
      } else if (requestDirection === 'internal') {
        setInternalData((prev) => {
          const items = [...prev];
          const draggedIndex = items.findIndex((item) => item.id === draggedRowId);
          const targetIndex = items.findIndex((item) => item.id === targetId);

          if (draggedIndex === -1 || targetIndex === -1) return prev;

          const [draggedItem] = items.splice(draggedIndex, 1);
          items.splice(targetIndex, 0, draggedItem);

          return items;
        });
      }

      setDraggedRowId(null);
    },
    [draggedRowId, requestDirection]
  );

  const handleDragEnd = useCallback(() => {
    setDraggedRowId(null);
  }, []);

  // Mock company data - in real app, this would come from API
  const companyData = {
    name: 'Sunway Construction Group Berhad',
    registrationNo: '437658683',
    address: 'melaka',
    industry: 'Business Services',
    contactPerson: 'Donald Trumph',
    mobile: '+44 1234 56789',
  };

  // Mock task data - in real app, this would come from API
  const taskData = [
    { category: 'Tax', completed: 1, total: 8 },
    { category: 'Audit', completed: 0, total: 1 },
    { category: 'Account', completed: 0, total: 0 },
    { category: 'Secretary', completed: 0, total: 0 },
  ];

  // Mock overdue data - in real app, this would come from API
  const overdueData = {
    totalFiles: 5,
    totalPayments: 12500,
  };

  // Mock storage data - in real app, this would come from API
  const storageData = {
    used: 8.74, // MB
    total: 200, // MB
  };

  const storagePercent = (storageData.used / storageData.total) * 100;
  const storageUsedPercent = Math.round(storagePercent);

  // Chart configuration for storage usage (similar to booking available)
  const chartColors = [theme.palette.primary.main, theme.palette.grey[300]];
  
  const chartOptions = useChart({
    chart: { sparkline: { enabled: true } },
    stroke: { width: 0 },
    fill: {
      type: 'gradient',
      gradient: {
        colorStops: [
          { offset: 0, color: chartColors[0], opacity: 1 },
          { offset: 100, color: chartColors[0], opacity: 1 },
        ],
      },
    },
    plotOptions: {
      radialBar: {
        hollow: { 
          margin: -20,
          size: '100%',//handle grreen circle indicator size
        },
        track: {
          margin: -20,
          background: varAlpha(theme.vars.palette.grey['500Channel'], 0.08),
        },
        dataLabels: {
          name: { 
            offsetY: -12,
            show: false,
          },
          value: { 
            offsetY: 0,
            fontSize: '16px',
            fontWeight: 'bold',
            formatter: () => `${storageUsedPercent}%`,
          },
        },
      },
    },
  });

  const handleBack = () => {
    router.push(paths.dashboard.dashboard);
  };

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const years = ['2024', '2025', '2026', '2027'];

  return (
    <DashboardContent
      maxWidth={false}
      disablePadding
      sx={[
        (theme) => ({
          borderTop: { lg: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}` },
        }),
      ]}
    >
      <Box sx={{ display: 'flex', flex: '1 1 auto', flexDirection: { xs: 'column', lg: 'row' } }}>
        {/* Main Content Area */}
        <Box
          sx={[
            (theme) => ({
              gap: 3,
              display: 'flex',
              minWidth: { lg: 0 },
              py: { lg: 3, xl: 5 },
              flexDirection: 'column',
              flex: { lg: '1 1 auto' },
              px: { xs: 2, sm: 3, xl: 5 },
              borderRight: {
                lg: `solid 1px ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)}`,
              },
            }),
          ]}
        >
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1, mt: -1 }}>
            <Button
              variant="outlined"
              startIcon={<Iconify icon="eva:arrow-ios-back-fill" />}
              onClick={handleBack}
            >
              Back
            </Button>
            <Typography variant="h4">Company Level</Typography>
          </Stack>

          {/* Company Info Cards - Three cards side by side */}
          <Grid container spacing={3}>
            {/* Company Info Card */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '238px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <CardHeader
                  title={
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                      {companyData.name}
                    </Typography>
                  }
                  action={
                    <IconButton size="small" onClick={settingsDrawer.onTrue}>
                      <Iconify icon="solar:settings-bold" width={18} sx={{ color: 'warning.main' }} />
                    </IconButton>
                  }
                  sx={{ pb: 0.5, pt: 1.5, px: 2, flexShrink: 0 }}
                />
                <Box sx={{ px: 2, pb: 1.5, pt: 0.5, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'auto' }}>
                  <Grid container spacing={1.5}>
                    {/* Left Column */}
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Stack spacing={0.75}>
                        <Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                            REGISTRATION NO.
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.75rem' }}>
                            {companyData.registrationNo}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                            ADDRESS
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.75rem' }}>
                            {companyData.address}
                          </Typography>
                        </Box>
                        <Box>
                          <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                            INDUSTRY
                          </Typography>
                          <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.75rem' }}>
                            {companyData.industry}
                          </Typography>
                        </Box>
                      </Stack>
                    </Grid>

                    {/* Right Column - Grey Box */}
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <Box
                        sx={{
                          p: 1.5,
                          borderRadius: 1,
                          bgcolor: 'grey.100',
                          height: 'fit-content',
                        }}
                      >
                        <Stack spacing={0.75}>
                          <Box>
                            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                              CONTACT PERSON
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 0.25, fontWeight: 'bold', fontSize: '0.75rem' }}>
                              {companyData.contactPerson}
                            </Typography>
                          </Box>
                          <Box>
                            <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                              MOBILE
                            </Typography>
                            <Typography variant="body2" sx={{ mt: 0.25, fontSize: '0.75rem' }}>
                              {companyData.mobile}
                            </Typography>
                          </Box>
                        </Stack>
                      </Box>
                    </Grid>
                  </Grid>
                </Box>
              </Card>
            </Grid>

            {/* Custom Notes Card */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ height: '238px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <CardHeader
                  title={
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                      Custom Notes
                    </Typography>
                  }
                  sx={{ pb: 0.5, pt: 1.5, px: 2, flexShrink: 0 }}
                />
                <Box sx={{ px: 2, pb: 1.5, pt: 0.5, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
                  <TextField
                    fullWidth
                    multiline
                    rows={4}
                    value={customNotes}
                    onChange={(e) => setCustomNotes(e.target.value)}
                    placeholder="Add your custom notes here..."
                    sx={{
                      flex: 1,
                      '& .MuiOutlinedInput-root': {
                        fontSize: '0.65rem',
                        height: '100%',
                        alignItems: 'flex-start',
                        '& textarea': {
                          py: 0.75,
                          overflow: 'auto !important',
                        },
                      },
                    }}
                  />
                </Box>
              </Card>
            </Grid>

            {/* Storage Usage Card */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ height: '238px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <CardHeader
                  title={
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                      Storage Usage
                    </Typography>
                  }
                  action={
                    <IconButton size="small">
                      <Iconify icon="solar:add-folder-bold" width={18} sx={{ color: 'warning.main' }} />
                    </IconButton>
                  }
                  sx={{ pb: 0.5, pt: 1.5, px: 2, flexShrink: 0 }}
                />
                <Box sx={{ px: 2, pb: 1.5, pt: 0.5, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: 0 }}>
                  {/* Donut Chart */}
                  <Box sx={{ mb: 0.75 }}>
                    <Chart
                      type="radialBar"
                      series={[storageUsedPercent]}
                      options={chartOptions}
                      sx={{ mx: 'auto', width: 110, height: 110 }}
                    />
                  </Box>

                  {/* Storage Info */}
                  <Box sx={{ textAlign: 'center' }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 0.25, fontSize: '0.8rem' }}>
                      {storageData.used} MB / {storageData.total} MB
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                      Plenty of space remaining
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>

          {/* Table Section */}
          <Box sx={{ mt: 1 }}>
            <Card>
              {/* Category Tabs */}
              <Tabs
                value={selectedCategory}
                onChange={(event, newValue) => setSelectedCategory(newValue)}
                sx={{
                  px: { md: 2.5 },
                  boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
                }}
              >
                <Tab value="tax" label="Tax" />
                <Tab value="audit" label="Audit" />
                <Tab value="account" label="Account" />
                <Tab value="secretary" label="Secretary" />
                <Tab value="payments" label="Payments" />
              </Tabs>

              {/* Request Direction and Status Filter Dropdowns */}
              <Box sx={{ px: 2.5, pt: 2, pb: 1, display: 'flex', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                  <FormControl size="small" sx={{ minWidth: 200 }}>
                    <Select
                      value={requestDirection}
                      onChange={(e) => setRequestDirection(e.target.value)}
                      displayEmpty
                      sx={{
                        borderRadius: 1,
                        bgcolor: 'background.paper',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'divider',
                        },
                      }}
                    >
                      <MenuItem value="provided-to-client">Provided to client</MenuItem>
                      <MenuItem value="provided-by-client">Provided by client</MenuItem>
                      <MenuItem value="internal">Internal</MenuItem>
                    </Select>
                  </FormControl>

                  {requestDirection === 'provided-by-client' && (
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                      <Select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        displayEmpty
                        sx={{
                          borderRadius: 1,
                          bgcolor: 'background.paper',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'divider',
                          },
                        }}
                      >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="pending-upload">Pending upload</MenuItem>
                        <MenuItem value="pending-review">Pending review</MenuItem>
                        <MenuItem value="approved">Approve</MenuItem>
                      </Select>
                    </FormControl>
                  )}

                  {requestDirection === 'provided-to-client' && (
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                      <Select
                        value={statusFilterProvidedToClient}
                        onChange={(e) => setStatusFilterProvidedToClient(e.target.value)}
                        displayEmpty
                        sx={{
                          borderRadius: 1,
                          bgcolor: 'background.paper',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'divider',
                          },
                        }}
                      >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="pending-upload">Pending upload</MenuItem>
                        <MenuItem value="pending-review">Pending review</MenuItem>
                        <MenuItem value="approved">Approve</MenuItem>
                      </Select>
                    </FormControl>
                  )}

                  {requestDirection === 'internal' && (
                    <FormControl size="small" sx={{ minWidth: 200 }}>
                      <Select
                        value={statusFilterInternal}
                        onChange={(e) => setStatusFilterInternal(e.target.value)}
                        displayEmpty
                        sx={{
                          borderRadius: 1,
                          bgcolor: 'background.paper',
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: 'divider',
                          },
                        }}
                      >
                        <MenuItem value="all">All</MenuItem>
                        <MenuItem value="pending-upload">Pending upload</MenuItem>
                        <MenuItem value="pending-review">Pending review</MenuItem>
                        <MenuItem value="approved">Approve</MenuItem>
                      </Select>
                    </FormControl>
                  )}
                </Box>

                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<Iconify icon="solar:add-circle-bold" width={16} />}
                  onClick={handleAddEngagement}
                  sx={{
                    textTransform: 'none',
                    fontSize: '0.75rem',
                    borderColor: 'divider',
                    color: 'text.primary',
                    bgcolor: 'background.paper',
                    '&:hover': {
                      borderColor: 'primary.main',
                      bgcolor: 'action.hover',
                    },
                  }}
                >
                  Add Engagement
                </Button>
              </Box>

              {/* Table */}
              <Box sx={{ overflow: 'hidden', width: '100%' }}>
                {requestDirection === 'provided-by-client' ? (
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Title
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Assignee
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Reminder & Due
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Attachment
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Review
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(() => {
                        const filteredData = providedByClientData.filter((item) => {
                          if (statusFilter === 'all') return true;
                          if (statusFilter === 'pending-upload') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'upload';
                          }
                          if (statusFilter === 'pending-review') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'file';
                          }
                          if (statusFilter === 'approved') {
                            return item.reviewStatus === 'approved';
                          }
                          return true;
                        });

                        return filteredData.map((item, index) => (
                        <TableRow
                          key={item.id}
                          hover
                          draggable={item.isActive}
                          onDragStart={() => item.isActive && handleDragStart(item.id)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, item.id)}
                          onDragEnd={handleDragEnd}
                          sx={{
                            opacity: item.isActive ? 1 : 0.6,
                            cursor: item.isActive ? 'move' : 'not-allowed',
                            '& .MuiTableCell-root': { py: 1 },
                            ...(!item.isActive && {
                              '& *': {
                                color: 'text.disabled !important',
                              },
                            }),
                          }}
                        >
                          {/* Title Column */}
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  cursor: item.isActive ? 'grab' : 'not-allowed',
                                  '&:active': {
                                    cursor: item.isActive ? 'grabbing' : 'not-allowed',
                                  },
                                }}
                              >
                                <Iconify
                                  icon="solar:list-bold"
                                  width={18}
                                  sx={{
                                    color: item.isActive ? 'text.secondary' : 'text.disabled',
                                    pointerEvents: 'none',
                                  }}
                                />
                              </Box>
                              <Switch
                                size="small"
                                checked={item.isActive}
                                onChange={() => handleToggleActive(item.id)}
                                color="primary"
                                disabled={false}
                              />
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                {item.id.startsWith('new-') ? (
                                  <TextField
                                    size="small"
                                    placeholder="Enter title"
                                    value={item.title}
                                    onChange={(e) => {
                                      setProvidedByClientData((prev) =>
                                        prev.map((i) => (i.id === item.id ? { ...i, title: e.target.value } : i))
                                      );
                                    }}
                                    sx={{
                                      width: '100%',
                                      '& .MuiOutlinedInput-root': {
                                        fontSize: '0.8rem',
                                        py: 0.5,
                                      },
                                    }}
                                  />
                                ) : (
                                  <>
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        fontWeight: 500,
                                        color: item.isActive ? 'text.primary' : 'text.disabled',
                                        fontSize: '0.8rem',
                                        lineHeight: 1.3,
                                      }}
                                    >
                                      {item.title}
                                    </Typography>
                                    {item.subtitle && (
                                      <Typography
                                        variant="caption"
                                        sx={{
                                          color: item.isActive ? 'text.secondary' : 'text.disabled',
                                          display: 'block',
                                          fontSize: '0.65rem',
                                          lineHeight: 1.2,
                                        }}
                                      >
                                        {item.subtitle}
                                      </Typography>
                                    )}
                                  </>
                                )}
                              </Box>
                            </Stack>
                          </TableCell>

                          {/* Assignee Column */}
                          <TableCell>
                            <Select
                              size="small"
                              value={item.assignee}
                              onChange={(e) => handleUpdateAssignee(item.id, e.target.value)}
                              displayEmpty
                              disabled={!item.isActive}
                              sx={{ minWidth: 120, '& .MuiSelect-select': { py: 0.75, fontSize: '0.8rem' } }}
                            >
                              <MenuItem value="">
                                <em>Select assignee</em>
                              </MenuItem>
                              {users.map((user) => (
                                <MenuItem key={user} value={user}>
                                  {user}
                                </MenuItem>
                              ))}
                            </Select>
                          </TableCell>

                          {/* Reminder & Due Column */}
                          <TableCell>
                            {item.id.startsWith('new-') ? (
                              <Stack spacing={0.5}>
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    setProvidedByClientData((prev) =>
                                      prev.map((i) => (i.id === item.id ? { ...i, reminderFrequency: e.target.value } : i))
                                    );
                                  }}
                                  sx={{ fontSize: '0.7rem', minHeight: 28 }}
                                >
                                  <MenuItem value="Every 3 days">Every 3 days</MenuItem>
                                  <MenuItem value="Every 7 days">Every 7 days</MenuItem>
                                  <MenuItem value="Every 14 days">Every 14 days</MenuItem>
                                  <MenuItem value="Custom">Custom</MenuItem>
                                </Select>
                                <TextField
                                  size="small"
                                  placeholder="Due date"
                                  value={item.dueDate}
                                  onChange={(e) => {
                                    setProvidedByClientData((prev) =>
                                      prev.map((i) => (i.id === item.id ? { ...i, dueDate: e.target.value } : i))
                                    );
                                  }}
                                  sx={{ fontSize: '0.7rem', '& .MuiOutlinedInput-root': { py: 0.5 } }}
                                />
                              </Stack>
                            ) : (
                              <Stack spacing={0.25}>
                                <Chip
                                  label={item.reminderFrequency}
                                  size="small"
                                  color="primary"
                                  sx={{ width: 'fit-content', fontSize: '0.7rem', height: 20 }}
                                />
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <Iconify icon="solar:calendar-date-bold" width={12} sx={{ color: 'text.secondary' }} />
                                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                                    Due: {item.dueDate}
                                  </Typography>
                                </Stack>
                              </Stack>
                            )}
                          </TableCell>

                          {/* Attachment Column */}
                          <TableCell>
                            {item.id.startsWith('new-') ? (
                              <Stack spacing={0.5}>
                                <Select
                                  size="small"
                                  value={item.attachmentStatus}
                                  onChange={(e) => {
                                    setProvidedByClientData((prev) =>
                                      prev.map((i) => (i.id === item.id ? { ...i, attachmentStatus: e.target.value as 'upload' | 'file' } : i))
                                    );
                                  }}
                                  sx={{ fontSize: '0.7rem', minHeight: 28 }}
                                >
                                  <MenuItem value="upload">Upload</MenuItem>
                                  <MenuItem value="file">File</MenuItem>
                                </Select>
                                <TextField
                                  size="small"
                                  placeholder="Date"
                                  value={item.attachmentDate}
                                  onChange={(e) => {
                                    setProvidedByClientData((prev) =>
                                      prev.map((i) => (i.id === item.id ? { ...i, attachmentDate: e.target.value } : i))
                                    );
                                  }}
                                  sx={{ fontSize: '0.7rem', '& .MuiOutlinedInput-root': { py: 0.5 } }}
                                />
                              </Stack>
                            ) : (
                              <Stack spacing={0.25}>
                                {item.attachmentStatus === 'upload' ? (
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                  >
                                    Upload
                                  </Button>
                                ) : (
                                  <Stack direction="row" alignItems="center" spacing={0.5}>
                                    <Box
                                      sx={{
                                        width: 8,
                                        height: 8,
                                        borderRadius: '50%',
                                        bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                      }}
                                    />
                                    <Button
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                    >
                                      File
                                    </Button>
                                    <IconButton size="small" disabled={!item.isActive} sx={{ p: 0.5 }}>
                                      <Iconify icon="solar:close-circle-bold" width={16} sx={{ color: 'error.main' }} />
                                    </IconButton>
                                  </Stack>
                                )}
                                <Typography
                                  variant="caption"
                                  sx={{
                                    color: item.attachmentStatus === 'upload' && item.reviewStatus === 'rejected' ? 'error.main' : 'text.secondary',
                                    fontSize: '0.7rem',
                                  }}
                                >
                                  {item.attachmentStatus === 'upload' ? 'Last requested: ' : 'Uploaded: '}
                                  {item.attachmentDate}
                                </Typography>
                              </Stack>
                            )}
                          </TableCell>

                          {/* Review Column */}
                          <TableCell>
                            {item.id.startsWith('new-') ? (
                              <Select
                                size="small"
                                value={item.reviewStatus}
                                onChange={(e) => {
                                  setProvidedByClientData((prev) =>
                                    prev.map((i) => (i.id === item.id ? { ...i, reviewStatus: e.target.value as 'pending' | 'rejected' | 'approved' } : i))
                                  );
                                }}
                                sx={{ fontSize: '0.7rem', minHeight: 28, minWidth: 100 }}
                              >
                                <MenuItem value="pending">Pending</MenuItem>
                                <MenuItem value="rejected">Rejected</MenuItem>
                                <MenuItem value="approved">Approved</MenuItem>
                              </Select>
                            ) : (
                              <Chip
                                label={item.reviewStatus.charAt(0).toUpperCase() + item.reviewStatus.slice(1)}
                                size="small"
                                color={
                                  item.reviewStatus === 'approved'
                                    ? 'success'
                                    : item.reviewStatus === 'rejected'
                                      ? 'error'
                                      : 'warning'
                                }
                                sx={{ fontSize: '0.7rem', fontWeight: 500, height: 20 }}
                              />
                            )}
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title={item.id.startsWith('new-') ? 'Save' : 'Approve'}>
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    if (item.id.startsWith('new-')) {
                                      handleSaveEngagement(item.id);
                                    }
                                  }}
                                >
                                  <Iconify icon="solar:check-circle-bold" width={20} sx={{ color: 'primary.main' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Comment">
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    setSelectedMessageItem({ id: item.id, title: item.title });
                                    messageDrawer.onTrue();
                                  }}
                                >
                                  <Iconify icon="solar:chat-round-dots-bold" width={20} sx={{ color: 'text.secondary' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" disabled={!item.isActive} onClick={() => handleDeleteRow(item.id)}>
                                  <Iconify icon="solar:trash-bin-trash-bold" width={20} sx={{ color: 'error.main' }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                        ));
                      })()}
                    </TableBody>
                  </Table>
                ) : requestDirection === 'provided-to-client' ? (
                  <Table size="small" sx={{ tableLayout: 'fixed', width: '100%' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Title
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Assignee
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Reminder & Due
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Client's Action
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Template
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Attachment
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Review
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(() => {
                        const filteredData = providedToClientData.filter((item) => {
                          if (statusFilterProvidedToClient === 'all') return true;
                          if (statusFilterProvidedToClient === 'pending-upload') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'upload';
                          }
                          if (statusFilterProvidedToClient === 'pending-review') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'file';
                          }
                          if (statusFilterProvidedToClient === 'approved') {
                            return item.reviewStatus === 'approved';
                          }
                          return true;
                        });

                        return filteredData.map((item, index) => (
                        <TableRow
                          key={item.id}
                          draggable={item.isActive && !item.id.startsWith('new-')}
                          onDragStart={() => item.isActive && !item.id.startsWith('new-') && handleDragStart(item.id)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, item.id)}
                          onDragEnd={handleDragEnd}
                          sx={{
                            bgcolor: item.isActive
                              ? index % 2 === 0
                                ? 'background.neutral'
                                : 'background.paper'
                              : 'action.disabledBackground',
                            opacity: item.isActive ? 1 : 0.6,
                            '&:hover': {
                              bgcolor: item.isActive ? 'action.hover' : 'action.disabledBackground',
                            },
                            cursor: item.isActive && !item.id.startsWith('new-') ? 'move' : 'not-allowed',
                            ...(!item.isActive && {
                              '& *': {
                                color: 'text.disabled !important',
                              },
                            }),
                          }}
                        >
                          {/* Title Column */}
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  cursor: item.isActive && !item.id.startsWith('new-') ? 'grab' : 'not-allowed',
                                  '&:active': {
                                    cursor: item.isActive && !item.id.startsWith('new-') ? 'grabbing' : 'not-allowed',
                                  },
                                }}
                              >
                                <Iconify
                                  icon="solar:list-bold"
                                  width={18}
                                  sx={{
                                    color: item.isActive ? 'text.secondary' : 'text.disabled',
                                    pointerEvents: 'none',
                                  }}
                                />
                              </Box>
                              <Switch
                                size="small"
                                checked={item.isActive}
                                onChange={() => handleToggleActiveRow(item.id)}
                                color="primary"
                                disabled={false}
                              />
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                <>
                                  <Typography
                                    variant="body2"
                                    sx={{
                                      fontWeight: 500,
                                      color: item.isActive ? 'text.primary' : 'text.disabled',
                                      fontSize: '0.8rem',
                                      lineHeight: 1.3,
                                    }}
                                  >
                                    {item.title || ''}
                                  </Typography>
                                  {item.subtitle && (
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        color: item.isActive ? 'text.secondary' : 'text.disabled',
                                        display: 'block',
                                        fontSize: '0.65rem',
                                        lineHeight: 1.2,
                                      }}
                                    >
                                      {item.subtitle}
                                    </Typography>
                                  )}
                                </>
                              </Box>
                            </Stack>
                          </TableCell>

                          {/* Assignee Column */}
                          <TableCell
                            sx={{
                              border: '1px solid',
                              borderColor: 'divider',
                              py: 0.75,
                              px: 0.75,
                            }}
                          >
                            <Select
                              size="small"
                              value={item.assignee}
                              onChange={(e) => handleUpdateProvidedToClientField(item.id, 'assignee', e.target.value)}
                              displayEmpty
                              disabled={!item.isActive}
                              sx={{ width: '100%', '& .MuiSelect-select': { py: 0.5, fontSize: '0.7rem' } }}
                            >
                              <MenuItem value="">
                                <em>Select assi</em>
                              </MenuItem>
                              {users.map((user) => (
                                <MenuItem key={user} value={user}>
                                  {user}
                                </MenuItem>
                              ))}
                            </Select>
                          </TableCell>

                          {/* Reminder & Due Column */}
                          <TableCell>
                            <Stack spacing={0.25}>
                              <Chip
                                label={item.reminderFrequency}
                                size="small"
                                color="primary"
                                sx={{ width: 'fit-content', fontSize: '0.7rem', height: 20 }}
                              />
                              <Stack direction="row" alignItems="center" spacing={0.5}>
                                <Iconify icon="solar:calendar-date-bold" width={12} sx={{ color: 'text.secondary' }} />
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.6rem' }}>
                                  Due: {item.dueDate}
                                </Typography>
                              </Stack>
                            </Stack>
                          </TableCell>

                          {/* Client's Action Column */}
                          <TableCell>
                            <Chip
                              label={item.clientAction}
                              size="small"
                              sx={{ 
                                width: '100%',
                                fontSize: '0.7rem',
                                bgcolor: 'background.neutral',
                                color: 'text.primary',
                                '& .MuiChip-label': { px: 0.5, overflow: 'hidden', textOverflow: 'ellipsis' }
                              }}
                            />
                          </TableCell>

                          {/* Template Column */}
                          <TableCell
                            sx={{
                              border: '1px solid',
                              borderColor: 'divider',
                              py: 0.75,
                              px: 0.75,
                            }}
                          >
                            <Button
                              size="small"
                              variant="contained"
                              color="primary"
                              disabled={!item.isActive}
                              sx={{ textTransform: 'none', fontSize: '0.65rem', minHeight: 24, px: 1 }}
                            >
                              {item.template}
                            </Button>
                          </TableCell>

                          {/* Attachment Column */}
                          <TableCell>
                            <Stack spacing={0.25}>
                              {item.attachmentStatus === 'upload' ? (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  disabled={!item.isActive}
                                  startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                  sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                >
                                  Upload
                                </Button>
                              ) : (
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <Box
                                    sx={{
                                      width: 8,
                                      height: 8,
                                      borderRadius: '50%',
                                      bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                    }}
                                  />
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                  >
                                    File
                                  </Button>
                                  <IconButton size="small" disabled={!item.isActive} sx={{ p: 0.5 }}>
                                    <Iconify icon="solar:close-circle-bold" width={16} sx={{ color: 'error.main' }} />
                                  </IconButton>
                                </Stack>
                              )}
                              <Typography
                                variant="caption"
                                sx={{
                                  color: item.attachmentStatus === 'upload' && item.reviewStatus === 'rejected' ? 'error.main' : 'text.secondary',
                                  fontSize: '0.7rem',
                                }}
                              >
                                {item.attachmentStatus === 'upload' ? 'Last requested: ' : 'Uploaded: '}
                                {item.attachmentDate}
                              </Typography>
                            </Stack>
                          </TableCell>

                          {/* Review Column */}
                          <TableCell>
                            <Chip
                              label={item.reviewStatus.charAt(0).toUpperCase() + item.reviewStatus.slice(1)}
                              size="small"
                              color={
                                item.reviewStatus === 'approved'
                                  ? 'success'
                                  : item.reviewStatus === 'rejected'
                                    ? 'error'
                                    : 'warning'
                              }
                              sx={{ fontSize: '0.7rem', fontWeight: 500, height: 20 }}
                            />
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title={item.id.startsWith('new-') ? 'Save' : 'Approve'}>
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    if (item.id.startsWith('new-')) {
                                      handleSaveEngagement(item.id);
                                    }
                                  }}
                                >
                                  <Iconify icon="solar:check-circle-bold" width={20} sx={{ color: 'primary.main' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Comment">
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    setSelectedMessageItem({ id: item.id, title: item.title });
                                    messageDrawer.onTrue();
                                  }}
                                >
                                  <Iconify icon="solar:chat-round-dots-bold" width={20} sx={{ color: 'text.secondary' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" disabled={!item.isActive} onClick={() => handleDeleteRow(item.id)}>
                                  <Iconify icon="solar:trash-bin-trash-bold" width={20} sx={{ color: 'error.main' }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                        ));
                      })()}
                    </TableBody>
                  </Table>
                ) : requestDirection === 'internal' ? (
                  <Table size="small" sx={{ tableLayout: 'fixed', width: '100%' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Title
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Nature
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Assignee
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Reminder & Due
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Attachment
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Review
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {(() => {
                        const filteredData = internalData.filter((item) => {
                          if (statusFilterInternal === 'all') return true;
                          if (statusFilterInternal === 'pending-upload') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'upload';
                          }
                          if (statusFilterInternal === 'pending-review') {
                            return item.reviewStatus === 'pending' && item.attachmentStatus === 'file';
                          }
                          if (statusFilterInternal === 'approved') {
                            return item.reviewStatus === 'approved';
                          }
                          return true;
                        });

                        return filteredData.map((item, index) => (
                        <TableRow
                          key={item.id}
                          draggable={item.isActive && !item.id.startsWith('new-')}
                          onDragStart={() => item.isActive && !item.id.startsWith('new-') && handleDragStart(item.id)}
                          onDragOver={handleDragOver}
                          onDrop={(e) => handleDrop(e, item.id)}
                          onDragEnd={handleDragEnd}
                          sx={{
                            bgcolor: item.isActive
                              ? index % 2 === 0
                                ? 'background.neutral'
                                : 'background.paper'
                              : 'action.disabledBackground',
                            opacity: item.isActive ? 1 : 0.6,
                            '&:hover': {
                              bgcolor: item.isActive ? 'action.hover' : 'action.disabledBackground',
                            },
                            cursor: item.isActive && !item.id.startsWith('new-') ? 'move' : 'not-allowed',
                            ...(!item.isActive && {
                              '& *': {
                                color: 'text.disabled !important',
                              },
                            }),
                          }}
                        >
                          {/* Title Column */}
                          <TableCell>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Box
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  cursor: item.isActive && !item.id.startsWith('new-') ? 'grab' : 'not-allowed',
                                  '&:active': {
                                    cursor: item.isActive && !item.id.startsWith('new-') ? 'grabbing' : 'not-allowed',
                                  },
                                }}
                              >
                                <Iconify
                                  icon="solar:list-bold"
                                  width={18}
                                  sx={{
                                    color: item.isActive ? 'text.secondary' : 'text.disabled',
                                    pointerEvents: 'none',
                                  }}
                                />
                              </Box>
                              <Switch
                                size="small"
                                checked={item.isActive}
                                onChange={() => handleToggleActiveRow(item.id)}
                                color="primary"
                                disabled={false}
                              />
                              <Box sx={{ flex: 1, minWidth: 0 }}>
                                {item.id.startsWith('new-') ? (
                                  <Stack spacing={0.5}>
                                    <TextField
                                      size="small"
                                      value={item.title}
                                      onChange={(e) => handleUpdateInternalField(item.id, 'title', e.target.value)}
                                      placeholder="Title"
                                      sx={{ '& .MuiOutlinedInput-input': { py: 0.75, fontSize: '0.8rem' } }}
                                    />
                                    <TextField
                                      size="small"
                                      value={item.subtitle || ''}
                                      onChange={(e) => handleUpdateInternalField(item.id, 'subtitle', e.target.value)}
                                      placeholder="Subtitle"
                                      sx={{ '& .MuiOutlinedInput-input': { py: 0.75, fontSize: '0.65rem' } }}
                                    />
                                  </Stack>
                                ) : (
                                  <>
                                    <Typography
                                      variant="body2"
                                      sx={{
                                        fontWeight: 500,
                                        color: item.isActive ? 'text.primary' : 'text.disabled',
                                        fontSize: '0.8rem',
                                        lineHeight: 1.3,
                                      }}
                                    >
                                      {item.title}
                                    </Typography>
                                    {item.subtitle && (
                                      <Typography
                                        variant="caption"
                                        sx={{
                                          color: item.isActive ? 'text.secondary' : 'text.disabled',
                                          display: 'block',
                                          fontSize: '0.65rem',
                                          lineHeight: 1.2,
                                        }}
                                      >
                                        {item.subtitle}
                                      </Typography>
                                    )}
                                  </>
                                )}
                              </Box>
                            </Stack>
                          </TableCell>

                          {/* Nature Column */}
                          <TableCell>
                            <TextField
                              size="small"
                              value={item.nature}
                              onChange={(e) => handleUpdateInternalField(item.id, 'nature', e.target.value)}
                              placeholder="Nature"
                              disabled={!item.isActive}
                              sx={{ minWidth: 120, '& .MuiOutlinedInput-input': { py: 0.75, fontSize: '0.8rem' } }}
                            />
                          </TableCell>

                          {/* Assignee Column */}
                          <TableCell>
                            <Select
                              size="small"
                              value={item.assignee}
                              onChange={(e) => handleUpdateInternalField(item.id, 'assignee', e.target.value)}
                              displayEmpty
                              disabled={!item.isActive}
                              sx={{ minWidth: 120, '& .MuiSelect-select': { py: 0.75, fontSize: '0.8rem' } }}
                            >
                              <MenuItem value="">
                                <em>Select assignee</em>
                              </MenuItem>
                              {users.map((user) => (
                                <MenuItem key={user} value={user}>
                                  {user}
                                </MenuItem>
                              ))}
                            </Select>
                          </TableCell>

                          {/* Reminder & Due Column */}
                          <TableCell>
                            <Stack spacing={0.25}>
                              {item.id.startsWith('new-') ? (
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => handleUpdateInternalField(item.id, 'reminderFrequency', e.target.value)}
                                  disabled={!item.isActive}
                                  sx={{ width: 'fit-content', fontSize: '0.7rem', height: 20, '& .MuiSelect-select': { py: 0.25 } }}
                                >
                                  <MenuItem value="Every 3 days">Every 3 days</MenuItem>
                                  <MenuItem value="Every 7 days">Every 7 days</MenuItem>
                                  <MenuItem value="Every 14 days">Every 14 days</MenuItem>
                                  <MenuItem value="Custom">Custom</MenuItem>
                                </Select>
                              ) : (
                                <Chip
                                  label={item.reminderFrequency}
                                  size="small"
                                  color="primary"
                                  sx={{ width: 'fit-content', fontSize: '0.7rem', height: 20 }}
                                />
                              )}
                              <Stack direction="row" alignItems="center" spacing={0.5}>
                                <Iconify icon="solar:calendar-date-bold" width={12} sx={{ color: 'text.secondary' }} />
                                {item.id.startsWith('new-') ? (
                                  <TextField
                                    size="small"
                                    value={item.dueDate}
                                    onChange={(e) => handleUpdateInternalField(item.id, 'dueDate', e.target.value)}
                                    disabled={!item.isActive}
                                    sx={{ '& .MuiOutlinedInput-input': { py: 0.25, fontSize: '0.65rem' } }}
                                  />
                                ) : (
                                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                                    Due: {item.dueDate}
                                  </Typography>
                                )}
                              </Stack>
                            </Stack>
                          </TableCell>

                          {/* Attachment Column */}
                          <TableCell>
                            <Stack spacing={0.25}>
                              {item.attachmentStatus === 'upload' ? (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  disabled={!item.isActive}
                                  startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                  sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                >
                                  Upload
                                </Button>
                              ) : (
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <Box
                                    sx={{
                                      width: 8,
                                      height: 8,
                                      borderRadius: '50%',
                                      bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                    }}
                                  />
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28 }}
                                  >
                                    File
                                  </Button>
                                  <IconButton size="small" disabled={!item.isActive} sx={{ p: 0.5 }}>
                                    <Iconify icon="solar:close-circle-bold" width={16} sx={{ color: 'error.main' }} />
                                  </IconButton>
                                </Stack>
                              )}
                              <Typography
                                variant="caption"
                                sx={{
                                  color: item.attachmentStatus === 'upload' && item.reviewStatus === 'rejected' ? 'error.main' : 'text.secondary',
                                  fontSize: '0.7rem',
                                }}
                              >
                                {item.attachmentStatus === 'upload' ? 'Last requested: ' : 'Uploaded: '}
                                {item.attachmentDate}
                              </Typography>
                            </Stack>
                          </TableCell>

                          {/* Review Column */}
                          <TableCell>
                            {item.reviewStatus ? (
                              <Chip
                                label={item.reviewStatus.charAt(0).toUpperCase() + item.reviewStatus.slice(1)}
                                size="small"
                                color={
                                  item.reviewStatus === 'approved'
                                    ? 'success'
                                    : item.reviewStatus === 'rejected'
                                      ? 'error'
                                      : 'warning'
                                }
                                sx={{ fontSize: '0.65rem', fontWeight: 500, height: 18 }}
                              />
                            ) : null}
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
                              <Tooltip title={item.id.startsWith('new-') ? 'Save' : 'Approve'}>
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    if (item.id.startsWith('new-')) {
                                      handleSaveEngagement(item.id);
                                    }
                                  }}
                                >
                                  <Iconify icon="solar:check-circle-bold" width={20} sx={{ color: 'primary.main' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Comment">
                                <IconButton
                                  size="small"
                                  disabled={!item.isActive}
                                  onClick={() => {
                                    setSelectedMessageItem({ id: item.id, title: item.title });
                                    messageDrawer.onTrue();
                                  }}
                                >
                                  <Iconify icon="solar:chat-round-dots-bold" width={20} sx={{ color: 'text.secondary' }} />
                                </IconButton>
                              </Tooltip>
                              <Tooltip title="Delete">
                                <IconButton size="small" disabled={!item.isActive} onClick={() => handleDeleteRow(item.id)}>
                                  <Iconify icon="solar:trash-bin-trash-bold" width={20} sx={{ color: 'error.main' }} />
                                </IconButton>
                              </Tooltip>
                            </Stack>
                          </TableCell>
                        </TableRow>
                        ));
                      })()}
                    </TableBody>
                  </Table>
                ) : null}
              </Box>
            </Card>
          </Box>
        </Box>

        {/* Right Info Bar - Collapsible */}
        <Box
          sx={{
            width: 1,
            display: 'flex',
            flexDirection: 'column',
            px: { xs: 2, sm: 3, xl: 5 },
            pt: { lg: 3, xl: 3 },
            pb: { xs: 8, xl: 10 },
            flexShrink: { lg: 0 },
            gap: { xs: 2, lg: 2 },
            maxWidth: { lg: 320, xl: 360 },
            bgcolor: { lg: 'background.neutral' },
            [`& .${cardClasses.root}`]: {
              p: { xs: 3, lg: 0 },
              boxShadow: { lg: 'none' },
              bgcolor: { lg: 'transparent' },
            },
          }}
        >
          <Card>
            {/* Collapse Button */}
            <Button
              fullWidth
              onClick={collapseInfoBar.onToggle}
              endIcon={
                <Iconify
                  icon={collapseInfoBar.value ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'}
                  width={16}
                />
              }
              sx={{
                justifyContent: 'space-between',
                px: 2,
                py: 1,
                height: 32,
                typography: 'overline',
                fontSize: '0.7rem',
                color: 'text.secondary',
                bgcolor: 'background.neutral',
                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              Info Bar
            </Button>

            {/* Collapsible Content */}
            <Collapse in={collapseInfoBar.value}>
              <Box sx={{ p: 2 }}>
                {/* Year/Month Selector */}
                <Box sx={{ mb: 2 }}>
                  <FormControl fullWidth size="small">
                    <Select
                      value={`${selectedYear} - ${selectedMonth}`}
                      onChange={(e) => {
                        const value = e.target.value as string;
                        const [year, month] = value.split(' - ');
                        setSelectedYear(year);
                        setSelectedMonth(month);
                      }}
                      IconComponent={() => (
                        <Iconify icon="solar:calendar-date-bold" width={18} sx={{ color: 'text.secondary', mr: 1 }} />
                      )}
                      sx={{
                        fontWeight: 'bold',
                        color: 'primary.main',
                        '& .MuiSelect-select': {
                          py: 1,
                          px: 1.5,
                        },
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: 'primary.main',
                        },
                      }}
                    >
                      {years.map((year) =>
                        months.map((month) => (
                          <MenuItem key={`${year}-${month}`} value={`${year} - ${month}`}>
                            {year} - {month}
                          </MenuItem>
                        ))
                      )}
                    </Select>
                  </FormControl>
                </Box>

                {/* Task List */}
                <Stack spacing={1}>
                  {taskData.map((task) => (
                    <Box
                      key={task.category}
                      sx={{
                        p: 1,
                        borderRadius: 1,
                        bgcolor: 'grey.100',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        minHeight: 36,
                      }}
                    >
                      <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.875rem' }}>
                        {task.category}
                      </Typography>
                      <Box
                        sx={{
                          px: 1,
                          py: 0.25,
                          borderRadius: 1,
                          bgcolor: 'primary.lighter',
                          color: 'primary.main',
                          fontWeight: 'medium',
                        }}
                      >
                        <Typography variant="body2" sx={{ fontSize: '0.875rem' }}>
                          {task.completed}/{task.total}
                        </Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Collapse>
          </Card>

          {/* Overdue Bar */}
          <Card
            sx={{
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            {/* Collapse Button */}
            <Button
              fullWidth
              onClick={collapseOverdue.onToggle}
              endIcon={
                <Iconify
                  icon={collapseOverdue.value ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'}
                  width={16}
                />
              }
              sx={{
                justifyContent: 'space-between',
                px: 2,
                py: 1,
                height: 32,
                typography: 'overline',
                fontSize: '0.7rem',
                color: 'text.secondary',
                bgcolor: 'background.neutral',
                borderBottom: '1px solid',
                borderColor: 'divider',
                '&:hover': {
                  bgcolor: 'action.hover',
                },
              }}
            >
              Overdue
            </Button>

            {/* Collapsible Content */}
            <Collapse in={collapseOverdue.value}>
              <Box sx={{ p: 2 }}>
                <Stack spacing={1.5}>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                      TOTAL OVERDUE FILES
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5, fontWeight: 'bold', fontSize: '1.1rem' }}>
                      {fNumber(overdueData.totalFiles)}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', fontSize: '0.65rem' }}>
                      AMOUNT OF OVERDUE PAYMENTS
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5, fontWeight: 'bold', fontSize: '1.1rem' }}>
                      {fCurrency(overdueData.totalPayments)}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </Collapse>
          </Card>
        </Box>
      </Box>

      {/* Settings Drawer */}
      <Drawer
        anchor="right"
        open={settingsDrawer.value}
        onClose={settingsDrawer.onFalse}
        ModalProps={{
          sx: {
            zIndex: 1300,
            '& .MuiBackdrop-root': {
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            },
          },
        }}
        slotProps={{
          paper: {
            sx: {
              width: { xs: '100%', sm: 900, md: 1000 },
              maxWidth: '95vw',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header */}
          <Box
            sx={{
              p: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Box>
              <Typography variant="h6">{companyData.name}</Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Client company profile & users
              </Typography>
            </Box>
            <IconButton onClick={settingsDrawer.onFalse}>
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Box>

          {/* Tabs */}
          <Tabs
            value={settingsTab}
            onChange={(e, newValue) => setSettingsTab(newValue)}
            sx={{
              borderBottom: '1px solid',
              borderColor: 'divider',
              px: 3,
            }}
          >
            <Tab label="Company Profile" value="company-profile" />
            <Tab label="Client Users" value="client-users" />
          </Tabs>

          {/* Content */}
          <Scrollbar sx={{ flex: 1, overflowX: 'hidden' }}>
            <Box sx={{ p: 3, width: '100%', overflowX: 'hidden' }}>
              {settingsTab === 'company-profile' ? (
                <Stack spacing={4}>
                  {/* CORPORATE INFO */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                      CORPORATE INFO
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Company Name *"
                          value={companyData.name}
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Registration No. *"
                          value={companyData.registrationNo}
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Former Name"
                          value="Elizabeth tan st San Francisco"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Former Reg. No."
                          value="65768758766"
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </Box>

                  {/* ADDRESS INFO */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                      ADDRESS INFO
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="Address Line 1 *"
                          value="dfggb"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12 }}>
                        <TextField
                          fullWidth
                          label="Address Line 2"
                          value="Jalan hgvudm, efg b,"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Zip *"
                          value="56780"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth size="small">
                          <InputLabel>State *</InputLabel>
                          <Select value="Selangor" label="State *">
                            <MenuItem value="Selangor">Selangor</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth size="small">
                          <InputLabel>City *</InputLabel>
                          <Select value="United Kingdom" label="City *">
                            <MenuItem value="United Kingdom">United Kingdom</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <FormControl fullWidth size="small">
                          <InputLabel>Country *</InputLabel>
                          <Select value="Madagascar" label="Country *">
                            <MenuItem value="Madagascar">Madagascar</MenuItem>
                          </Select>
                        </FormControl>
                      </Grid>
                    </Grid>
                  </Box>

                  {/* CONTACT INFO */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                      CONTACT INFO
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Contact Person"
                          value="donald trumph"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Mobile Phone"
                          value="123456789"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Business Phone"
                          value="1132446879"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Business Email"
                          value="asal@gmail.com"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Business Fax"
                          value="46576879"
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </Box>

                  {/* INDUSTRY INFO */}
                  <Box>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold' }}>
                      INDUSTRY INFO
                    </Typography>
                    <Grid container spacing={2}>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Industry Sector"
                          value="Fast Food and Baverages"
                          size="small"
                        />
                      </Grid>
                      <Grid size={{ xs: 12, sm: 6 }}>
                        <TextField
                          fullWidth
                          label="Industry Code"
                          value="05"
                          size="small"
                        />
                      </Grid>
                    </Grid>
                  </Box>
                </Stack>
              ) : (
                <Stack spacing={3}>
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <Button
                      variant="contained"
                      startIcon={<Iconify icon="solar:add-circle-bold" width={18} />}
                      onClick={() => {}}
                    >
                      Invite client user
                    </Button>
                  </Box>

                  {/* Client Users Table */}
                  <Table sx={{ tableLayout: 'fixed', width: '100%' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', width: '15%' }}>USER</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '25%' }}>MODULES</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '12%' }}>PRIMARY</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '20%' }}>CONTACT & NOTIFICATIONS</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '10%' }}>LOGIN</TableCell>
                        <TableCell sx={{ fontWeight: 'bold', width: '18%' }}>LAST ACTIVITY</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {/* User 1 - Damien */}
                      <TableRow>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: 'primary.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'common.white',
                                fontWeight: 'bold',
                              }}
                            >
                              DA
                            </Box>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                damien
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                HR
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                            {['Account', 'Audit', 'Tax', 'Secretary', 'Payments'].map((module) => {
                              const isSelected = userModules['1']?.includes(module) || false;
                              return (
                                <Button
                                  key={module}
                                  size="small"
                                  variant={isSelected ? 'contained' : 'outlined'}
                                  startIcon={
                                    isSelected ? (
                                      <Iconify icon="solar:check-circle-bold" width={16} />
                                    ) : null
                                  }
                                  onClick={() => {
                                    setUserModules((prev) => {
                                      const current = prev['1'] || [];
                                      const newModules = current.includes(module)
                                        ? current.filter((m) => m !== module)
                                        : [...current, module];
                                      return { ...prev, '1': newModules };
                                    });
                                  }}
                                  sx={{
                                    textTransform: 'none',
                                    fontSize: '0.7rem',
                                    minHeight: 28,
                                    px: 1.5,
                                    py: 0.5,
                                    borderColor: isSelected ? 'primary.main' : 'divider',
                                    bgcolor: isSelected ? 'primary.lighter' : 'background.paper',
                                    color: isSelected ? 'primary.main' : 'text.secondary',
                                    '&:hover': {
                                      bgcolor: isSelected ? 'primary.lighter' : 'action.hover',
                                      borderColor: isSelected ? 'primary.main' : 'text.secondary',
                                    },
                                  }}
                                >
                                  {module}
                                </Button>
                              );
                            })}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Select size="small" value="not-primary" sx={{ width: '100%' }}>
                            <MenuItem value="not-primary">Not Primary</MenuItem>
                            <MenuItem value="primary">Primary</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Stack spacing={1}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                fvgrb@gmail.com
                              </Typography>
                              <Switch size="small" checked />
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                465764
                              </Typography>
                              <Switch size="small" checked />
                            </Stack>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label="ENABLED"
                            size="small"
                            color="success"
                            sx={{ fontWeight: 'bold' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Link component="button" variant="body2" sx={{ color: 'primary.main' }}>
                              Reset password
                            </Link>
                            <Link component="button" variant="body2" sx={{ color: 'error.main' }}>
                              Delete
                            </Link>
                          </Stack>
                        </TableCell>
                      </TableRow>

                      {/* User 2 - Jthy */}
                      <TableRow>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: 'info.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'common.white',
                                fontWeight: 'bold',
                              }}
                            >
                              JT
                            </Box>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                jthy
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                HR
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                            {['Account', 'Audit', 'Tax', 'Secretary', 'Payments'].map((module) => {
                              const isSelected = userModules['2']?.includes(module) || false;
                              return (
                                <Button
                                  key={module}
                                  size="small"
                                  variant={isSelected ? 'contained' : 'outlined'}
                                  startIcon={
                                    isSelected ? (
                                      <Iconify icon="solar:check-circle-bold" width={16} />
                                    ) : null
                                  }
                                  onClick={() => {
                                    setUserModules((prev) => {
                                      const current = prev['2'] || [];
                                      const newModules = current.includes(module)
                                        ? current.filter((m) => m !== module)
                                        : [...current, module];
                                      return { ...prev, '2': newModules };
                                    });
                                  }}
                                  sx={{
                                    textTransform: 'none',
                                    fontSize: '0.7rem',
                                    minHeight: 28,
                                    px: 1.5,
                                    py: 0.5,
                                    borderColor: isSelected ? 'primary.main' : 'divider',
                                    bgcolor: isSelected ? 'primary.lighter' : 'background.paper',
                                    color: isSelected ? 'primary.main' : 'text.secondary',
                                    '&:hover': {
                                      bgcolor: isSelected ? 'primary.lighter' : 'action.hover',
                                      borderColor: isSelected ? 'primary.main' : 'text.secondary',
                                    },
                                  }}
                                >
                                  {module}
                                </Button>
                              );
                            })}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Select size="small" value="primary" sx={{ minWidth: 120 }}>
                            <MenuItem value="not-primary">Not Primary</MenuItem>
                            <MenuItem value="primary">Primary</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Stack spacing={1}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                asal@gmail.com
                              </Typography>
                              <Switch size="small" checked={false} />
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                hgj
                              </Typography>
                              <Switch size="small" checked={false} />
                            </Stack>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label="DISABLED"
                            size="small"
                            color="error"
                            sx={{ fontWeight: 'bold', fontSize: '0.7rem' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Link component="button" variant="body2" sx={{ color: 'primary.main' }}>
                              Reset password
                            </Link>
                            <Link component="button" variant="body2" sx={{ color: 'error.main' }}>
                              Delete
                            </Link>
                          </Stack>
                        </TableCell>
                      </TableRow>

                      {/* User 3 - Mus */}
                      <TableRow>
                        <TableCell>
                          <Stack direction="row" alignItems="center" spacing={1.5}>
                            <Box
                              sx={{
                                width: 40,
                                height: 40,
                                borderRadius: '50%',
                                bgcolor: 'warning.main',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'common.white',
                                fontWeight: 'bold',
                              }}
                            >
                              MU
                            </Box>
                            <Box>
                              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                mus
                              </Typography>
                              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                                HR
                              </Typography>
                            </Box>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={0.5} flexWrap="wrap" sx={{ gap: 0.5 }}>
                            {['Account', 'Audit', 'Tax', 'Secretary', 'Payments'].map((module) => {
                              const isSelected = userModules['3']?.includes(module) || false;
                              return (
                                <Button
                                  key={module}
                                  size="small"
                                  variant={isSelected ? 'contained' : 'outlined'}
                                  startIcon={
                                    isSelected ? (
                                      <Iconify icon="solar:check-circle-bold" width={16} />
                                    ) : null
                                  }
                                  onClick={() => {
                                    setUserModules((prev) => {
                                      const current = prev['3'] || [];
                                      const newModules = current.includes(module)
                                        ? current.filter((m) => m !== module)
                                        : [...current, module];
                                      return { ...prev, '3': newModules };
                                    });
                                  }}
                                  sx={{
                                    textTransform: 'none',
                                    fontSize: '0.7rem',
                                    minHeight: 28,
                                    px: 1.5,
                                    py: 0.5,
                                    borderColor: isSelected ? 'primary.main' : 'divider',
                                    bgcolor: isSelected ? 'primary.lighter' : 'background.paper',
                                    color: isSelected ? 'primary.main' : 'text.secondary',
                                    '&:hover': {
                                      bgcolor: isSelected ? 'primary.lighter' : 'action.hover',
                                      borderColor: isSelected ? 'primary.main' : 'text.secondary',
                                    },
                                  }}
                                >
                                  {module}
                                </Button>
                              );
                            })}
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Select size="small" value="not-primary" sx={{ width: '100%' }}>
                            <MenuItem value="not-primary">Not Primary</MenuItem>
                            <MenuItem value="primary">Primary</MenuItem>
                          </Select>
                        </TableCell>
                        <TableCell>
                          <Stack spacing={1}>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                akram@gmail.com
                              </Typography>
                              <Switch size="small" checked={false} />
                            </Stack>
                            <Stack direction="row" alignItems="center" spacing={1}>
                              <Typography variant="body2" sx={{ fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 }}>
                                013-638890
                              </Typography>
                              <Switch size="small" checked />
                            </Stack>
                          </Stack>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label="ENABLED"
                            size="small"
                            color="success"
                            sx={{ fontWeight: 'bold' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1}>
                            <Link component="button" variant="body2" sx={{ color: 'primary.main' }}>
                              Reset password
                            </Link>
                            <Link component="button" variant="body2" sx={{ color: 'error.main' }}>
                              Delete
                            </Link>
                          </Stack>
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Stack>
              )}
            </Box>
          </Scrollbar>

          {/* Footer Actions */}
          <Box
            sx={{
              p: 3,
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Button variant="outlined" onClick={settingsDrawer.onFalse}>
              Cancel
            </Button>
            <Button
              variant="contained"
              startIcon={<Iconify icon="solar:add-circle-bold" width={18} />}
              onClick={() => {}}
            >
              Save Changes
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* Message/Comments Drawer */}
      <Drawer
        anchor="right"
        open={messageDrawer.value}
        onClose={messageDrawer.onFalse}
        ModalProps={{
          sx: {
            zIndex: 1300,
            '& .MuiBackdrop-root': {
              bgcolor: 'rgba(0, 0, 0, 0.5)',
              position: 'fixed',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
            },
          },
        }}
        slotProps={{
          paper: {
            sx: {
              width: { xs: '100%', sm: 400 },
              maxWidth: '95vw',
            },
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          {/* Header */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              borderBottom: '1px solid',
              borderColor: 'divider',
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Comments
            </Typography>
            <IconButton onClick={messageDrawer.onFalse} size="small">
              <Iconify icon="mingcute:close-line" />
            </IconButton>
          </Box>

          {/* To Field */}
          <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
            <TextField
              fullWidth
              size="small"
              label="To:"
              placeholder="+ Recipients"
              InputLabelProps={{
                shrink: true,
              }}
              sx={{
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'background.paper',
                },
              }}
            />
          </Box>

          {/* Title */}
          {selectedMessageItem && (
            <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 'medium' }}>
                {selectedMessageItem.title}
              </Typography>
            </Box>
          )}

          {/* Main Content Area */}
          <Box
            sx={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              p: 3,
              bgcolor: 'background.paper',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                mb: 4,
              }}
            >
              {/* Large chat bubble icon with decorative elements */}
              <Box sx={{ position: 'relative', mb: 2 }}>
                <Iconify
                  icon="solar:chat-round-dots-bold"
                  width={120}
                  sx={{ color: 'warning.main', opacity: 0.8 }}
                />
                {/* Decorative elements */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: -10,
                    right: -20,
                    width: 16,
                    height: 16,
                    borderRadius: '50%',
                    bgcolor: 'info.lighter',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: -15,
                    left: -25,
                    width: 12,
                    height: 12,
                    borderRadius: '50%',
                    bgcolor: 'success.lighter',
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 30,
                    left: -30,
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: 'error.lighter',
                  }}
                />
              </Box>
              <Typography variant="h6" sx={{ color: 'text.primary', fontWeight: 'medium' }}>
                Good morning!
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Write something awesome...
              </Typography>
            </Box>
          </Box>

          {/* Input Footer */}
          <Box
            sx={{
              p: 2,
              borderTop: '1px solid',
              borderColor: 'divider',
              bgcolor: 'grey.50',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                bgcolor: 'background.paper',
                borderRadius: 2,
                px: 2,
                py: 1.5,
                border: '1px solid',
                borderColor: 'divider',
              }}
            >
              <Iconify icon="solar:chat-round-dots-bold" width={20} sx={{ color: 'text.secondary' }} />
              <TextField
                fullWidth
                placeholder="Type a message"
                variant="standard"
                InputProps={{
                  disableUnderline: true,
                }}
                sx={{
                  '& .MuiInputBase-input': {
                    fontSize: '0.875rem',
                    color: 'text.secondary',
                  },
                }}
              />
              <Stack direction="row" spacing={1}>
                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                  <Iconify icon="solar:gallery-add-bold" width={20} />
                </IconButton>
                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                  <Iconify icon="eva:attach-2-fill" width={20} />
                </IconButton>
                <IconButton size="small" sx={{ color: 'text.secondary' }}>
                  <Iconify icon="solar:microphone-bold" width={20} />
                </IconButton>
              </Stack>
            </Box>
          </Box>
        </Box>
      </Drawer>
    </DashboardContent>
  );
}


