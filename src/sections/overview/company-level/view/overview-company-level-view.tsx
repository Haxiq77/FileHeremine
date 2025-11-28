'use client';

import { useParams } from 'next/navigation';
import { useState, useCallback } from 'react';
import { useSearchParams } from 'src/routes/hooks';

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
import Avatar from '@mui/material/Avatar';
import ListItemText from '@mui/material/ListItemText';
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
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Link from '@mui/material/Link';
import InputLabel from '@mui/material/InputLabel';

import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { useRouter } from 'src/routes/hooks';
import { paths } from 'src/routes/paths';
import { fNumber, fCurrency } from 'src/utils/format-number';
import { fDate } from 'src/utils/format-time';
import { Chart, useChart } from 'src/components/chart';
import { useTheme } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { type Dayjs } from 'dayjs';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { Scrollbar } from 'src/components/scrollbar';
import { SvgColor } from 'src/components/svg-color';
import { CONFIG } from 'src/global-config';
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
  const searchParams = useSearchParams();
  const companyId = params?.id as string;
  
  // Get selected category from URL search params
  const selectedCategoryFromUrl = searchParams.get('category') || 'tax';
  
  // Use selectedCategory from URL params directly
  const selectedCategory = selectedCategoryFromUrl;

  const settingsDrawer = useBoolean(false);
  const messageDrawer = useBoolean(false);
  const [selectedMessageItem, setSelectedMessageItem] = useState<{ id: string; title: string } | null>(null);
  const notesDrawer = useBoolean(false);
  
  // Notes data structure
  type INote = {
    id: string;
    content: string;
    addedBy: string;
    addedDate: string;
  };
  
  const [notes, setNotes] = useState<INote[]>([
    {
      id: '1',
      content: 'Client prefers all PBC reminders on Monday mornings.',
      addedBy: 'Ali',
      addedDate: '2025-11-12',
    },
    {
      id: '2',
      content: 'Invoice address to Mac Donald Holdings Bhd, not this entity.',
      addedBy: 'Mei',
      addedDate: '2025-10-02',
    },
    {
      id: '3',
      content: 'Annual audit deadline is typically end of March. Start preparation early.',
      addedBy: 'John',
      addedDate: '2025-08-15',
    },
    {
      id: '4',
      content: 'Tax filing preferences: Electronic submission preferred. Contact person: Sarah.',
      addedBy: 'David',
      addedDate: '2025-07-20',
    },
    {
      id: '5',
      content: 'Company changed registered address in Q2 2024. Update all records.',
      addedBy: 'Lisa',
      addedDate: '2024-06-10',
    },
    {
      id: '6',
      content: 'Secretarial documents should be sent to new company secretary: ABC Corporate Services.',
      addedBy: 'Mike',
      addedDate: '2024-05-22',
    },
    {
      id: '7',
      content: 'Client requested quarterly financial reports instead of monthly.',
      addedBy: 'Emma',
      addedDate: '2024-03-18',
    },
    {
      id: '8',
      content: 'Important: Company merger completed in December 2023. Review all contracts.',
      addedBy: 'Robert',
      addedDate: '2023-12-05',
    },
    {
      id: '9',
      content: 'Year-end closing procedures updated. Follow new checklist from 2023 onwards.',
      addedBy: 'Anna',
      addedDate: '2023-11-28',
    },
    {
      id: '10',
      content: 'Initial onboarding note: Client prefers email communication over phone calls.',
      addedBy: 'Tom',
      addedDate: '2023-09-15',
    },
  ]);
  
  const [newNoteContent, setNewNoteContent] = useState('');
  
  // Handlers for notes
  const handleAddNote = useCallback(() => {
    if (newNoteContent.trim()) {
      const newNote: INote = {
        id: Date.now().toString(),
        content: newNoteContent.trim(),
        addedBy: 'Current User', // In real app, get from auth context
        addedDate: new Date().toISOString().split('T')[0],
      };
      setNotes((prev) => [...prev, newNote]);
      setNewNoteContent('');
    }
  }, [newNoteContent]);
  
  const handleDeleteNote = useCallback((id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  }, []);
  
  const handleCancelNote = useCallback(() => {
    setNewNoteContent('');
  }, []);
  
  // Group notes by year
  const notesByYear = notes.reduce((acc, note) => {
    const year = note.addedDate.split('-')[0];
    if (!acc[year]) {
      acc[year] = [];
    }
    acc[year].push(note);
    return acc;
  }, {} as Record<string, INote[]>);
  
  // Sort years in descending order
  const sortedYears = Object.keys(notesByYear).sort((a, b) => Number(b) - Number(a));
  const [requestDirection, setRequestDirection] = useState('provided-by-client');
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

  // Sorting state for Title column
  const [isTitleSorted, setIsTitleSorted] = useState(false);
  const [originalOrder, setOriginalOrder] = useState<string[]>([]);
  
  // Sorting state for Review column
  const [isReviewSorted, setIsReviewSorted] = useState(false);
  const [originalReviewOrder, setOriginalReviewOrder] = useState<string[]>([]);

  // Date picker state
  const [datePickerOpen, setDatePickerOpen] = useState<{ itemId: string; tableType: string } | null>(null);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(null);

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
  // Handle Title sorting
  const handleTitleSort = useCallback(() => {
    if (!isTitleSorted) {
      // Store original order before sorting
      setProvidedByClientData((prev) => {
        setOriginalOrder(prev.map((item) => item.id));
        // Sort alphabetically A-Z
        return [...prev].sort((a, b) => a.title.localeCompare(b.title));
      });
      setIsTitleSorted(true);
    } else {
      // Restore original order
      setProvidedByClientData((prev) => {
        const originalMap = new Map(prev.map((item) => [item.id, item]));
        return originalOrder.map((id) => originalMap.get(id)).filter(Boolean) as IProvidedByClientItem[];
      });
      setIsTitleSorted(false);
    }
  }, [isTitleSorted, originalOrder]);

  // Handle Review sorting (pending, rejected, approved)
  const handleReviewSort = useCallback(() => {
    const statusOrder = { pending: 0, rejected: 1, approved: 2 };
    
    if (!isReviewSorted) {
      // Store original order before sorting
      setProvidedByClientData((prev) => {
        setOriginalReviewOrder(prev.map((item) => item.id));
        // Sort by review status: pending, rejected, approved
        return [...prev].sort((a, b) => {
          const orderA = statusOrder[a.reviewStatus];
          const orderB = statusOrder[b.reviewStatus];
          return orderA - orderB;
        });
      });
      setIsReviewSorted(true);
    } else {
      // Restore original order
      setProvidedByClientData((prev) => {
        const originalMap = new Map(prev.map((item) => [item.id, item]));
        return originalReviewOrder.map((id) => originalMap.get(id)).filter(Boolean) as IProvidedByClientItem[];
      });
      setIsReviewSorted(false);
    }
  }, [isReviewSorted, originalReviewOrder]);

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
    address: 'dfggb, Jalan hgvudm, efg b, 56780, Selangor, United Kingdom, Madagascar',
    email: 'Sunway@admin.com',
    industry: 'Business Services',
    contactPerson: 'Donald Trumph',
    mobile: '+44 1234 56789',
  };

  // Mock usage data - in real app, this would come from API
  const usageData = {
    storage: {
      used: 80, // MB
      max: 200, // MB
    },
    esign: {
      used: 2,
      max: 3,
    },
    fpx: {
      used: 1,
      max: 3,
    },
  };

  const storagePercent = (usageData.storage.used / usageData.storage.max) * 100;
  const esignPercent = (usageData.esign.used / usageData.esign.max) * 100;
  const fpxPercent = (usageData.fpx.used / usageData.fpx.max) * 100;

  const handleBack = () => {
    router.push(paths.dashboard.dashboard);
  };

  // Date picker handlers
  const handleOpenDatePicker = useCallback((itemId: string, tableType: string, currentDate: string) => {
    setDatePickerOpen({ itemId, tableType });
    // Parse the current date string to dayjs
    const parsedDate = dayjs(currentDate, 'DD MMM YYYY');
    setSelectedDate(parsedDate.isValid() ? parsedDate : dayjs());
  }, []);

  const handleCloseDatePicker = useCallback(() => {
    setDatePickerOpen(null);
    setSelectedDate(null);
  }, []);

  const handleDateChange = useCallback((newDate: Dayjs | null) => {
    setSelectedDate(newDate);
  }, []);

  const handleConfirmDate = useCallback(() => {
    if (datePickerOpen && selectedDate) {
      const formattedDate = selectedDate.format('DD MMM YYYY');
      
      if (datePickerOpen.tableType === 'provided-by-client') {
        setProvidedByClientData((prev) =>
          prev.map((item) =>
            item.id === datePickerOpen.itemId ? { ...item, dueDate: formattedDate } : item
          )
        );
      } else if (datePickerOpen.tableType === 'provided-to-client') {
        setProvidedToClientData((prev) =>
          prev.map((item) =>
            item.id === datePickerOpen.itemId ? { ...item, dueDate: formattedDate } : item
          )
        );
      } else if (datePickerOpen.tableType === 'internal') {
        setInternalData((prev) =>
          prev.map((item) =>
            item.id === datePickerOpen.itemId ? { ...item, dueDate: formattedDate } : item
          )
        );
      }
      
      handleCloseDatePicker();
    }
  }, [datePickerOpen, selectedDate]);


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
      <Box sx={{ display: 'flex', flexDirection: 'column', flex: '1 1 auto' }}>
        {/* Main Content Area */}
        <Box
          sx={[
            (theme) => ({
              gap: 3,
              display: 'flex',
              minWidth: { lg: 0 },
              pb: { lg: 3, xl: 5 },
              flexDirection: 'column',
              flex: { lg: '1 1 auto' },
              px: { xs: 2, sm: 3, xl: 5 },
            }),
          ]}
        >

          {/* Company Info Cards - Three cards side by side */}
          <Grid container spacing={3}>
            {/* Company Info Card */}
            <Grid size={{ xs: 12, md: 6 }}>
              <Card sx={{ height: '190px', display: 'flex', flexDirection: 'column', overflow: 'hidden', p: 0 }}>
                {/* Header Section with Abstract Background - Profile Cover Style */}
                <Box
                  sx={[
                    (theme) => ({
                      position: 'relative',
                      ...theme.mixins.bgGradient({
                        images: [
                          `linear-gradient(0deg, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)}, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)})`,
                          `url(${CONFIG.assetsDir}/assets/images/mock/cover/cover-3.webp)`,
                        ],
                      }),
                      p: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 2,
                      minHeight: 50,
                      overflow: 'hidden',
                      color: 'common.white',
                    }),
                  ]}
                >
                  {/* Avatar with First Letter */}
                  <Avatar
                    sx={{
                      width: 56,
                      height: 56,
                      border: 'solid 2px',
                      borderColor: 'common.white',
                      bgcolor: 'warning.main',
                      flexShrink: 0,
                      zIndex: 1,
                      fontSize: '1.5rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {companyData.name.charAt(0).toUpperCase()}
                  </Avatar>

                  {/* Company Name and ID */}
                  <Box sx={{ flex: 1, zIndex: 1, minWidth: 0 }}>
                    <Typography
                      variant="h6"
                      sx={{
                        color: 'common.white',
                        fontWeight: 'bold',
                        fontSize: '1rem',
                        lineHeight: 1.2,
                        mb: 0.5,
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {companyData.name}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        color: 'common.white',
                        fontSize: '0.75rem',
                        opacity: 0.9,
                      }}
                    >
                      {companyData.registrationNo}
                    </Typography>
                  </Box>

                  {/* Settings Icon */}
                  <IconButton
                    size="small"
                    onClick={settingsDrawer.onTrue}
                    sx={{
                      color: 'warning.main',
                      bgcolor: 'rgba(255, 255, 255, 0.1)',
                      '&:hover': {
                        bgcolor: 'rgba(255, 255, 255, 0.2)',
                      },
                      zIndex: 1,
                      flexShrink: 0,
                    }}
                  >
                    <Iconify icon="solar:settings-bold" width={18} />
                  </IconButton>
                </Box>

                {/* Body Section - White Background */}
                <Box
                  sx={{
                    flex: 1,
                    p: 2,
                    bgcolor: 'background.paper',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1,
                    overflow: 'hidden',
                  }}
                >
                  {/* Address */}
                  <Stack direction="row" alignItems="flex-start" spacing={1}>
                    <Iconify icon="custom:location-fill" width={16} sx={{ color: 'text.secondary', mt: 0.25, flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.75rem', lineHeight: 1.4 }}>
                      {companyData.address}
                    </Typography>
                  </Stack>

                  {/* Email */}
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Iconify icon="solar:letter-bold" width={16} sx={{ color: 'text.secondary', flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.75rem' }}>
                      {companyData.email}
                    </Typography>
                  </Stack>

                  {/* Contact Person */}
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Iconify icon="solar:user-id-bold" width={16} sx={{ color: 'text.secondary', flexShrink: 0 }} />
                    <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.75rem' }}>
                      {companyData.contactPerson}
                    </Typography>
                  </Stack>

                  {/* Mobile Number */}
                  <Stack direction="row" alignItems="center" spacing={1}>
                    <Iconify icon="solar:phone-bold" width={16} sx={{ color: 'text.secondary', flexShrink: 0 }} />
                    <Link
                      href={`tel:${companyData.mobile}`}
                      sx={{
                        color: 'success.main',
                        textDecoration: 'underline',
                        fontSize: '0.75rem',
                        '&:hover': {
                          color: 'success.dark',
                        },
                      }}
                    >
                      {companyData.mobile}
                    </Link>
                  </Stack>
                </Box>
              </Card>
            </Grid>

            {/* Custom Notes Card */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ height: '190px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <CardHeader
                  title={
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                      Custom Notes
                    </Typography>
                  }
                  action={
                    <IconButton 
                      size="small" 
                      onClick={notesDrawer.onTrue}
                      sx={{
                        width: 18,
                        height: 18,
                        p: 0,
                        bgcolor: 'grey.900',
                        color: 'grey.100',
                        borderRadius: '100%',
                        boxShadow: 'none',
                        '&:hover': {
                          bgcolor: 'grey.900',
                        },
                        '& .iconify': {
                          filter: 'drop-shadow(0 0 2px rgba(255, 255, 255, 0.3))',
                        },
                      }}
                    >
                      <Iconify 
                        icon="solar:add-circle-bold" 
                        width={18} 
                        sx={{ 
                          color: 'grey.100',
                        }} 
                      />
                    </IconButton>
                  }
                  sx={{ pb: 0.5, pt: 1.5, px: 2, flexShrink: 0 }}
                />
                <Box sx={{ px: 2, pb: 1.5, pt: 0.5, flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'auto' }}>
                  {notes.length === 0 ? (
                    <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.75rem', textAlign: 'center', mt: 2 }}>
                      No notes yet
                    </Typography>
                  ) : (
                    <Stack spacing={1.5} sx={{ flex: 1 }}>
                      {notes.map((note) => (
                        <Box key={note.id}>
                          <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.75rem', lineHeight: 1.5, mb: 0.5 }}>
                            {note.content}
                          </Typography>
                          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                            Added by {note.addedBy} - {fDate(note.addedDate)}
                          </Typography>
                          {notes.indexOf(note) < notes.length - 1 && (
                            <Box
                              sx={{
                                mt: 1.5,
                                borderTop: `1px solid ${theme.palette.divider}`,
                              }}
                            />
                          )}
                        </Box>
                      ))}
                    </Stack>
                  )}
                </Box>
              </Card>
            </Grid>

            {/* Usage Card */}
            <Grid size={{ xs: 12, md: 3 }}>
              <Card sx={{ height: '190px', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                <CardHeader
                  title={
                    <Typography variant="subtitle1" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                      Usage
                    </Typography>
                  }
                  sx={{ pb: 0.5, pt: 1.5, px: 2, flexShrink: 0 }}
                />
                <Box sx={{ px: 2, pb: 1.5, pt: 0.5, flex: 1, display: 'flex', flexDirection: 'column', gap: 1.5, justifyContent: 'center', minHeight: 0 }}>
                  {/* Storage Usage */}
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 'bold', fontSize: '0.7rem', color: 'text.primary' }}>
                        STORAGE 
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                        {usageData.storage.used} / {usageData.storage.max} MB
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={storagePercent}
                      sx={[
                        (theme) => ({
                          height: 6,
                          borderRadius: 3,
                          bgcolor: varAlpha(theme.vars.palette.grey['500Channel'], 0.16),
                          [`& .${linearProgressClasses.bar}`]: {
                            background: `linear-gradient(90deg, ${theme.vars.palette.warning.light}, ${theme.vars.palette.warning.main})`,
                          },
                        }),
                      ]}
                    />
                  </Box>

                  {/* E-sign */}
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 'bold', fontSize: '0.7rem', color: 'text.primary' }}>
                        E-SIGN
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                        {usageData.esign.used} / {usageData.esign.max}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={esignPercent}
                      sx={[
                        (theme) => ({
                          height: 6,
                          borderRadius: 3,
                          bgcolor: varAlpha(theme.vars.palette.grey['500Channel'], 0.16),
                          [`& .${linearProgressClasses.bar}`]: {
                            background: `linear-gradient(90deg, ${theme.vars.palette.info.light}, ${theme.vars.palette.info.main})`,
                          },
                        }),
                      ]}
                    />
                  </Box>

                  {/* FPX */}
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Typography variant="caption" sx={{ fontWeight: 'bold', fontSize: '0.7rem', color: 'text.primary' }}>
                        FPX
                      </Typography>
                      <Typography variant="body2" sx={{ fontWeight: 'bold', fontSize: '0.875rem' }}>
                        {usageData.fpx.used} / {usageData.fpx.max}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={fpxPercent}
                      sx={[
                        (theme) => ({
                          height: 6,
                          borderRadius: 3,
                          bgcolor: varAlpha(theme.vars.palette.grey['500Channel'], 0.16),
                          [`& .${linearProgressClasses.bar}`]: {
                            background: `linear-gradient(90deg, ${theme.vars.palette.error.light}, ${theme.vars.palette.error.main})`,
                          },
                        }),
                      ]}
                    />
                  </Box>
                </Box>
              </Card>
            </Grid>
          </Grid>

          {/* Table Section */}
          <Box sx={{ mt: 0.5 }}>
            <Card>

              {/* Request Direction Tabs and Add Engagement Button */}
              <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                  {/* Request Direction Tabs */}
                  <Box sx={{ flex: 1 }}>
                    <Tabs
                      value={requestDirection}
                      onChange={(e, newValue) => setRequestDirection(newValue)}
                      sx={{
                        flex: 1,
                        boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
                        minHeight: 'auto',
                        '& .MuiTab-root': {
                          minHeight: 'auto',
                          py: 1.5,
                          px: 2,
                          textTransform: 'none',
                          fontSize: '0.875rem',
                          fontWeight: 500,
                        },
                      }}
                    >
                      <Tab value="provided-to-client" label="Provided to client" />
                      <Tab value="provided-by-client" label="Provided by client" />
                      <Tab value="internal" label="Internal" />
                    </Tabs>
                  </Box>

                  {/* Add Engagement Button */}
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
                      ml: 2,
                      '&:hover': {
                        borderColor: 'divider',
                        bgcolor: 'action.hover',
                      },
                    }}
                  >
                    Add Engagement
                  </Button>
                </Box>
              </Box>

              {/* Table */}
              <Box sx={{ overflow: 'hidden', width: '100%', mt: -1 }}>
                {requestDirection === 'provided-by-client' ? (
                  <>
                  <Table size="small" sx={{ tableLayout: 'fixed' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell 
                          sx={{ 
                            fontWeight: 'bold', 
                            bgcolor: 'background.neutral',
                            cursor: 'pointer',
                            userSelect: 'none',
                            width: '30%',
                          }}
                          onClick={handleTitleSort}
                        >
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              TITLE
                            </Typography>
                            <Stack direction="column" spacing={0} sx={{ ml: 0.5 }}>
                              <Iconify 
                                icon="eva:arrow-upward-fill" 
                                width={12} 
                                sx={{ 
                                  color: isTitleSorted ? 'primary.main' : 'text.disabled',
                                  lineHeight: 0.5,
                                }} 
                              />
                              <Iconify 
                                icon="eva:arrow-downward-fill" 
                                width={12} 
                                sx={{ 
                                  color: isTitleSorted ? 'primary.main' : 'text.disabled',
                                  lineHeight: 0.5,
                                  mt: -0.5,
                                }} 
                              />
                            </Stack>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '10%' }}>
                          ASSIGNEE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '14%' }}>
                          REMINDER & DUE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ATTACHMENT
                        </TableCell>
                        <TableCell 
                          sx={{ 
                            fontWeight: 'bold', 
                            bgcolor: 'background.neutral',
                            cursor: 'pointer',
                            userSelect: 'none',
                          }}
                          onClick={handleReviewSort}
                        >
                          <Stack direction="row" alignItems="center" spacing={0.5}>
                            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                              REVIEW
                            </Typography>
                            <Stack direction="column" spacing={0} sx={{ ml: 0.5 }}>
                              <Iconify 
                                icon="eva:arrow-upward-fill" 
                                width={12} 
                                sx={{ 
                                  color: isReviewSorted ? 'primary.main' : 'text.disabled',
                                  lineHeight: 0.5,
                                }} 
                              />
                              <Iconify 
                                icon="eva:arrow-downward-fill" 
                                width={12} 
                                sx={{ 
                                  color: isReviewSorted ? 'primary.main' : 'text.disabled',
                                  lineHeight: 0.5,
                                  mt: -0.5,
                                }} 
                              />
                            </Stack>
                          </Stack>
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ACTIONS
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {providedByClientData.map((item, index) => (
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
                          <TableCell sx={{ width: '30%' }}>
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
                          <TableCell sx={{ width: '10%' }}>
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
                          <TableCell sx={{ width: '14%' }}>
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
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    setProvidedByClientData((prev) =>
                                      prev.map((i) => (i.id === item.id ? { ...i, reminderFrequency: e.target.value } : i))
                                    );
                                  }}
                                  disabled={!item.isActive}
                                  renderValue={(value) => {
                                    return (
                                      <Chip
                                        label={
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <span>{value}</span>
                                            <Iconify 
                                              icon="eva:arrow-ios-downward-fill" 
                                              width={14} 
                                              sx={{ color: 'primary.main' }}
                                            />
                                          </Box>
                                        }
                                        size="small"
                                        color="primary"
                                        sx={{ 
                                          fontSize: '0.7rem', 
                                          height: 20,
                                          border: 'none',
                                          '& .MuiChip-label': { px: 1, display: 'flex', alignItems: 'center' },
                                        }}
                                      />
                                    );
                                  }}
                                  sx={{ 
                                    fontSize: '0.7rem', 
                                    minHeight: 28,
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '& .MuiSelect-icon': {
                                      display: 'none',
                                    },
                                  }}
                                >
                                  <MenuItem value="Every 3 days">Every 3 days</MenuItem>
                                  <MenuItem value="Every 7 days">Every 7 days</MenuItem>
                                  <MenuItem value="Every 14 days">Every 14 days</MenuItem>
                                  <MenuItem value="Custom">Custom</MenuItem>
                                </Select>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleOpenDatePicker(item.id, 'provided-by-client', item.dueDate)}
                                    disabled={!item.isActive}
                                    sx={{ p: 0.5 }}
                                  >
                                    <Iconify icon="solar:calendar-date-bold" width={16} sx={{ color: 'text.secondary' }} />
                                  </IconButton>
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
                                {item.reviewStatus === 'rejected' ? (
                                  <>
                                    {/* File button above */}
                                    <Box sx={{ position: 'relative', width: '100%' }}>
                                      <Box
                                        sx={{
                                          position: 'absolute',
                                          left: 8,
                                          top: '50%',
                                          transform: 'translateY(-50%)',
                                          width: 8,
                                          height: 8,
                                          borderRadius: '50%',
                                          bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                          zIndex: 1,
                                        }}
                                      />
                                      <Button
                                        size="small"
                                        variant="contained"
                                        color="primary"
                                        disabled={!item.isActive}
                                        startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                        sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                      >
                                        File
                                      </Button>
                                    </Box>
                                    {/* Upload button below */}
                                    <Button
                                      size="small"
                                      variant="outlined"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                    >
                                      Upload
                                    </Button>
                                  </>
                                ) : item.attachmentStatus === 'upload' ? (
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                  >
                                    Upload
                                  </Button>
                                ) : (
                                  <Box sx={{ position: 'relative', width: '100%' }}>
                                    <Box
                                      sx={{
                                        position: 'absolute',
                                        left: 8,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: 8,
                                        height: 8,
                                        borderRadius: '50%',
                                        bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                        zIndex: 1,
                                      }}
                                    />
                                    <Button
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                    >
                                      File
                                    </Button>
                                  </Box>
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
                            <Select
                              size="small"
                              value={item.reviewStatus}
                              onChange={(e) => {
                                setProvidedByClientData((prev) =>
                                  prev.map((i) => (i.id === item.id ? { ...i, reviewStatus: e.target.value as 'pending' | 'rejected' | 'approved' } : i))
                                );
                              }}
                              disabled={!item.isActive}
                              renderValue={(value) => {
                                const statusColors = {
                                  rejected: { bg: '#ffebee', color: '#c62828' },
                                  pending: { bg: '#fff3e0', color: '#e65100' },
                                  approved: { bg: '#e8f5e9', color: '#2e7d32' },
                                };
                                const colors = statusColors[value as keyof typeof statusColors] || statusColors.pending;
                                const label = value === 'rejected' ? 'Rejected' : value === 'approved' ? 'Approved' : 'Pending';
                                return (
                                  <Chip
                                    label={
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                        <span>{label}</span>
                                        <Iconify 
                                          icon="eva:arrow-ios-downward-fill" 
                                          width={14} 
                                          sx={{ color: colors.color }}
                                        />
                                      </Box>
                                    }
                                    size="small"
                                    sx={{
                                      bgcolor: colors.bg,
                                      color: colors.color,
                                      fontSize: '0.7rem',
                                      fontWeight: 500,
                                      height: 20,
                                      border: 'none',
                                      '& .MuiChip-label': { px: 1, display: 'flex', alignItems: 'center' },
                                    }}
                                  />
                                );
                              }}
                              sx={{ 
                                fontSize: '0.7rem', 
                                minHeight: 28, 
                                minWidth: 100,
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '& .MuiSelect-icon': {
                                  display: 'none',
                                },
                              }}
                            >
                              <MenuItem
                                value="pending"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#fff3e0' },
                                  '&:hover': { bgcolor: '#fff3e0' },
                                }}
                              >
                                <Chip
                                  label="Pending"
                                  size="small"
                                  sx={{
                                    bgcolor: '#fff3e0',
                                    color: '#e65100',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="rejected"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#ffebee' },
                                  '&:hover': { bgcolor: '#ffebee' },
                                }}
                              >
                                <Chip
                                  label="Reject"
                                  size="small"
                                  sx={{
                                    bgcolor: '#ffebee',
                                    color: '#c62828',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="approved"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#e8f5e9' },
                                  '&:hover': { bgcolor: '#e8f5e9' },
                                }}
                              >
                                <Chip
                                  label="Approve"
                                  size="small"
                                  sx={{
                                    bgcolor: '#e8f5e9',
                                    color: '#2e7d32',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                            </Select>
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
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
                        ))}
                    </TableBody>
                  </Table>

                  {/* Indicator Text */}
                  <Typography variant="body2" sx={{ mt: 5, px: 2, color: 'text.secondary' }}>
                    These table show the items for{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      {selectedCategory === 'tax' ? 'Tax' : selectedCategory === 'audit' ? 'Audit' : selectedCategory === 'account' ? 'Account' : selectedCategory === 'secretary' ? 'Secretary' : 'Tax'}
                    </Box>{' '}
                    •{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      Provided by client
                    </Box>
                    .
                  </Typography>
                  </>
                ) : requestDirection === 'provided-to-client' ? (
                  <>
                  <Table size="small" sx={{ tableLayout: 'fixed' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '30%' }}>
                          TITLE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '10%' }}>
                          ASSIGNEE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '14%' }}>
                          REMINDER & DUE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          CLIENT'S ACTION
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          TEMPLATE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ATTACHMENT
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          REVIEW
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ACTIONS
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {providedToClientData.map((item, index) => (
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
                          <TableCell sx={{ width: '30%' }}>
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
                                onChange={() => handleToggleActiveRow(item.id)}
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
                                      handleUpdateProvidedToClientField(item.id, 'title', e.target.value);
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
                                )}
                              </Box>
                            </Stack>
                          </TableCell>

                          {/* Assignee Column */}
                          <TableCell sx={{ width: '10%' }}>
                            <Select
                              size="small"
                              value={item.assignee}
                              onChange={(e) => handleUpdateProvidedToClientField(item.id, 'assignee', e.target.value)}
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
                          <TableCell sx={{ width: '14%' }}>
                            {item.id.startsWith('new-') ? (
                              <Stack spacing={0.5}>
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    handleUpdateProvidedToClientField(item.id, 'reminderFrequency', e.target.value);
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
                                    handleUpdateProvidedToClientField(item.id, 'dueDate', e.target.value);
                                  }}
                                  sx={{ fontSize: '0.7rem', '& .MuiOutlinedInput-root': { py: 0.5 } }}
                                />
                              </Stack>
                            ) : (
                              <Stack spacing={0.25}>
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    handleUpdateProvidedToClientField(item.id, 'reminderFrequency', e.target.value);
                                  }}
                                  disabled={!item.isActive}
                                  renderValue={(value) => {
                                    return (
                                      <Chip
                                        label={
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <span>{value}</span>
                                            <Iconify 
                                              icon="eva:arrow-ios-downward-fill" 
                                              width={14} 
                                              sx={{ color: 'primary.main' }}
                                            />
                                          </Box>
                                        }
                                        size="small"
                                        color="primary"
                                        sx={{ 
                                          fontSize: '0.7rem', 
                                          height: 20,
                                          border: 'none',
                                          '& .MuiChip-label': { px: 1, display: 'flex', alignItems: 'center' },
                                        }}
                                      />
                                    );
                                  }}
                                  sx={{ 
                                    fontSize: '0.7rem', 
                                    minHeight: 28,
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '& .MuiSelect-icon': {
                                      display: 'none',
                                    },
                                  }}
                                >
                                  <MenuItem value="Every 3 days">Every 3 days</MenuItem>
                                  <MenuItem value="Every 7 days">Every 7 days</MenuItem>
                                  <MenuItem value="Every 14 days">Every 14 days</MenuItem>
                                  <MenuItem value="Custom">Custom</MenuItem>
                                </Select>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleOpenDatePicker(item.id, 'provided-to-client', item.dueDate)}
                                    disabled={!item.isActive}
                                    sx={{ p: 0.5 }}
                                  >
                                    <Iconify icon="solar:calendar-date-bold" width={16} sx={{ color: 'text.secondary' }} />
                                  </IconButton>
                                  <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem' }}>
                                    Due: {item.dueDate}
                                  </Typography>
                                </Stack>
                              </Stack>
                            )}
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
                          <TableCell>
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
                              {item.reviewStatus === 'rejected' ? (
                                <>
                                  {/* File button above */}
                                  <Box sx={{ position: 'relative', width: '100%' }}>
                                    <Box
                                      sx={{
                                        position: 'absolute',
                                        left: 8,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: 8,
                                        height: 8,
                                        borderRadius: '50%',
                                        bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                        zIndex: 1,
                                      }}
                                    />
                                    <Button
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                    >
                                      File
                                    </Button>
                                  </Box>
                                  {/* Upload button below */}
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                  >
                                    Upload
                                  </Button>
                                </>
                              ) : item.attachmentStatus === 'upload' ? (
                                <Button
                                  size="small"
                                  variant="outlined"
                                  disabled={!item.isActive}
                                  startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                  sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                >
                                  Upload
                                </Button>
                              ) : (
                                <Box sx={{ position: 'relative', width: '100%' }}>
                                  <Box
                                    sx={{
                                      position: 'absolute',
                                      left: 8,
                                      top: '50%',
                                      transform: 'translateY(-50%)',
                                      width: 8,
                                      height: 8,
                                      borderRadius: '50%',
                                      bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                      zIndex: 1,
                                    }}
                                  />
                                  <Button
                                    size="small"
                                    variant="contained"
                                    color="primary"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                  >
                                    File
                                  </Button>
                                </Box>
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
                            <Select
                              size="small"
                              value={item.reviewStatus}
                              onChange={(e) => {
                                handleUpdateProvidedToClientField(item.id, 'reviewStatus', e.target.value as 'pending' | 'rejected' | 'approved');
                              }}
                              disabled={!item.isActive}
                              renderValue={(value) => {
                                const statusColors = {
                                  rejected: { bg: '#ffebee', color: '#c62828' },
                                  pending: { bg: '#fff3e0', color: '#e65100' },
                                  approved: { bg: '#e8f5e9', color: '#2e7d32' },
                                };
                                const colors = statusColors[value as keyof typeof statusColors] || statusColors.pending;
                                const label = value === 'rejected' ? 'Rejected' : value === 'approved' ? 'Approved' : 'Pending';
                                return (
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Chip
                                      label={label}
                                      size="small"
                                      sx={{
                                        bgcolor: colors.bg,
                                        color: colors.color,
                                        fontSize: '0.7rem',
                                        fontWeight: 500,
                                        height: 20,
                                        border: 'none',
                                        '& .MuiChip-label': { px: 1 },
                                      }}
                                    />
                                    <Iconify 
                                      icon="eva:arrow-ios-downward-fill" 
                                      width={14} 
                                      sx={{ color: colors.color }}
                                    />
                                  </Box>
                                );
                              }}
                              sx={{ 
                                fontSize: '0.7rem', 
                                minHeight: 28, 
                                minWidth: 100,
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '& .MuiSelect-icon': {
                                  display: 'none',
                                },
                              }}
                            >
                              <MenuItem
                                value="pending"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#fff3e0' },
                                  '&:hover': { bgcolor: '#fff3e0' },
                                }}
                              >
                                <Chip
                                  label="Pending"
                                  size="small"
                                  sx={{
                                    bgcolor: '#fff3e0',
                                    color: '#e65100',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="rejected"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#ffebee' },
                                  '&:hover': { bgcolor: '#ffebee' },
                                }}
                              >
                                <Chip
                                  label="Reject"
                                  size="small"
                                  sx={{
                                    bgcolor: '#ffebee',
                                    color: '#c62828',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="approved"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#e8f5e9' },
                                  '&:hover': { bgcolor: '#e8f5e9' },
                                }}
                              >
                                <Chip
                                  label="Approve"
                                  size="small"
                                  sx={{
                                    bgcolor: '#e8f5e9',
                                    color: '#2e7d32',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                            </Select>
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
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
                        ))}
                    </TableBody>
                  </Table>

                  {/* Indicator Text */}
                  <Typography variant="body2" sx={{ mt: 2, px: 2, color: 'text.secondary' }}>
                    These request items will be used when you generate a PBC list for{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      {selectedCategory === 'tax' ? 'Tax' : selectedCategory === 'audit' ? 'Audit' : selectedCategory === 'account' ? 'Account' : selectedCategory === 'secretary' ? 'Secretary' : 'Tax'}
                    </Box>{' '}
                    •{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      Provided to client
                    </Box>
                    .
                  </Typography>
                  </>
                ) : requestDirection === 'internal' ? (
                  <>
                  <Table size="small" sx={{ tableLayout: 'fixed' }}>
                    <TableHead>
                      <TableRow>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '30%' }}>
                          TITLE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          NATURE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '10%' }}>
                          ASSIGNEE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral', width: '14%' }}>
                          REMINDER & DUE
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ATTACHMENT
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          REVIEW
                        </TableCell>
                        <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                          ACTIONS
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {internalData.map((item, index) => (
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
                          <TableCell sx={{ width: '30%' }}>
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
                                onChange={() => handleToggleActiveRow(item.id)}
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
                                      handleUpdateInternalField(item.id, 'title', e.target.value);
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
                          <TableCell sx={{ width: '10%' }}>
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
                          <TableCell sx={{ width: '14%' }}>
                            {item.id.startsWith('new-') ? (
                              <Stack spacing={0.5}>
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    handleUpdateInternalField(item.id, 'reminderFrequency', e.target.value);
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
                                    handleUpdateInternalField(item.id, 'dueDate', e.target.value);
                                  }}
                                  sx={{ fontSize: '0.7rem', '& .MuiOutlinedInput-root': { py: 0.5 } }}
                                />
                              </Stack>
                            ) : (
                              <Stack spacing={0.25}>
                                <Select
                                  size="small"
                                  value={item.reminderFrequency}
                                  onChange={(e) => {
                                    handleUpdateInternalField(item.id, 'reminderFrequency', e.target.value);
                                  }}
                                  disabled={!item.isActive}
                                  renderValue={(value) => {
                                    return (
                                      <Chip
                                        label={
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                            <span>{value}</span>
                                            <Iconify 
                                              icon="eva:arrow-ios-downward-fill" 
                                              width={14} 
                                              sx={{ color: 'primary.main' }}
                                            />
                                          </Box>
                                        }
                                        size="small"
                                        color="primary"
                                        sx={{ 
                                          fontSize: '0.7rem', 
                                          height: 20,
                                          border: 'none',
                                          '& .MuiChip-label': { px: 1, display: 'flex', alignItems: 'center' },
                                        }}
                                      />
                                    );
                                  }}
                                  sx={{ 
                                    fontSize: '0.7rem', 
                                    minHeight: 28,
                                    '& .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&:hover .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                      border: 'none',
                                    },
                                    '& .MuiSelect-icon': {
                                      display: 'none',
                                    },
                                  }}
                                >
                                  <MenuItem value="Every 3 days">Every 3 days</MenuItem>
                                  <MenuItem value="Every 7 days">Every 7 days</MenuItem>
                                  <MenuItem value="Every 14 days">Every 14 days</MenuItem>
                                  <MenuItem value="Custom">Custom</MenuItem>
                                </Select>
                                <Stack direction="row" alignItems="center" spacing={0.5}>
                                  <IconButton
                                    size="small"
                                    onClick={() => handleOpenDatePicker(item.id, 'internal', item.dueDate)}
                                    disabled={!item.isActive}
                                    sx={{ p: 0.5 }}
                                  >
                                    <Iconify icon="solar:calendar-date-bold" width={16} sx={{ color: 'text.secondary' }} />
                                  </IconButton>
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
                                    handleUpdateInternalField(item.id, 'attachmentStatus', e.target.value as 'upload' | 'file');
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
                                    handleUpdateInternalField(item.id, 'attachmentDate', e.target.value);
                                  }}
                                  sx={{ fontSize: '0.7rem', '& .MuiOutlinedInput-root': { py: 0.5 } }}
                                />
                              </Stack>
                            ) : (
                              <Stack spacing={0.25}>
                                {item.reviewStatus === 'rejected' ? (
                                  <>
                                    {/* File button above */}
                                    <Box sx={{ position: 'relative', width: '100%' }}>
                                      <Box
                                        sx={{
                                          position: 'absolute',
                                          left: 8,
                                          top: '50%',
                                          transform: 'translateY(-50%)',
                                          width: 8,
                                          height: 8,
                                          borderRadius: '50%',
                                          bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                          zIndex: 1,
                                        }}
                                      />
                                      <Button
                                        size="small"
                                        variant="contained"
                                        color="primary"
                                        disabled={!item.isActive}
                                        startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                        sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                      >
                                        File
                                      </Button>
                                    </Box>
                                    {/* Upload button below */}
                                    <Button
                                      size="small"
                                      variant="outlined"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                    >
                                      Upload
                                    </Button>
                                  </>
                                ) : item.attachmentStatus === 'upload' ? (
                                  <Button
                                    size="small"
                                    variant="outlined"
                                    disabled={!item.isActive}
                                    startIcon={<Iconify icon="eva:cloud-upload-fill" width={14} />}
                                    sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                  >
                                    Upload
                                  </Button>
                                ) : (
                                  <Box sx={{ position: 'relative', width: '100%' }}>
                                    <Box
                                      sx={{
                                        position: 'absolute',
                                        left: 8,
                                        top: '50%',
                                        transform: 'translateY(-50%)',
                                        width: 8,
                                        height: 8,
                                        borderRadius: '50%',
                                        bgcolor: item.isActive ? 'success.main' : 'text.disabled',
                                        zIndex: 1,
                                      }}
                                    />
                                    <Button
                                      size="small"
                                      variant="contained"
                                      color="primary"
                                      disabled={!item.isActive}
                                      startIcon={<Iconify icon="solar:file-text-bold" width={14} />}
                                      sx={{ textTransform: 'none', fontSize: '0.7rem', minHeight: 28, width: '100%' }}
                                    >
                                      File
                                    </Button>
                                  </Box>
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
                            <Select
                              size="small"
                              value={item.reviewStatus}
                              onChange={(e) => {
                                handleUpdateInternalField(item.id, 'reviewStatus', e.target.value as 'pending' | 'rejected' | 'approved');
                              }}
                              disabled={!item.isActive}
                              renderValue={(value) => {
                                const statusColors = {
                                  rejected: { bg: '#ffebee', color: '#c62828' },
                                  pending: { bg: '#fff3e0', color: '#e65100' },
                                  approved: { bg: '#e8f5e9', color: '#2e7d32' },
                                };
                                const colors = statusColors[value as keyof typeof statusColors] || statusColors.pending;
                                const label = value === 'rejected' ? 'Rejected' : value === 'approved' ? 'Approved' : 'Pending';
                                return (
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                                    <Chip
                                      label={label}
                                      size="small"
                                      sx={{
                                        bgcolor: colors.bg,
                                        color: colors.color,
                                        fontSize: '0.7rem',
                                        fontWeight: 500,
                                        height: 20,
                                        border: 'none',
                                        '& .MuiChip-label': { px: 1 },
                                      }}
                                    />
                                    <Iconify 
                                      icon="eva:arrow-ios-downward-fill" 
                                      width={14} 
                                      sx={{ color: colors.color }}
                                    />
                                  </Box>
                                );
                              }}
                              sx={{ 
                                fontSize: '0.7rem', 
                                minHeight: 28, 
                                minWidth: 100,
                                '& .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&:hover .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '&.Mui-disabled .MuiOutlinedInput-notchedOutline': {
                                  border: 'none',
                                },
                                '& .MuiSelect-icon': {
                                  display: 'none',
                                },
                              }}
                            >
                              <MenuItem
                                value="pending"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#fff3e0' },
                                  '&:hover': { bgcolor: '#fff3e0' },
                                }}
                              >
                                <Chip
                                  label="Pending"
                                  size="small"
                                  sx={{
                                    bgcolor: '#fff3e0',
                                    color: '#e65100',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="rejected"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#ffebee' },
                                  '&:hover': { bgcolor: '#ffebee' },
                                }}
                              >
                                <Chip
                                  label="Reject"
                                  size="small"
                                  sx={{
                                    bgcolor: '#ffebee',
                                    color: '#c62828',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                              <MenuItem
                                value="approved"
                                sx={{
                                  '&.Mui-selected': { bgcolor: '#e8f5e9' },
                                  '&:hover': { bgcolor: '#e8f5e9' },
                                }}
                              >
                                <Chip
                                  label="Approve"
                                  size="small"
                                  sx={{
                                    bgcolor: '#e8f5e9',
                                    color: '#2e7d32',
                                    fontSize: '0.7rem',
                                    fontWeight: 500,
                                    height: 20,
                                    '& .MuiChip-label': { px: 1 },
                                  }}
                                />
                              </MenuItem>
                            </Select>
                          </TableCell>

                          {/* Actions Column */}
                          <TableCell>
                            <Stack direction="row" spacing={0.5}>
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
                        ))}
                    </TableBody>
                  </Table>

                  {/* Indicator Text */}
                  <Typography variant="body2" sx={{ mt: 2, px: 2, color: 'text.secondary' }}>
                    These request items will be used when you generate a PBC list for{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      {selectedCategory === 'tax' ? 'Tax' : selectedCategory === 'audit' ? 'Audit' : selectedCategory === 'account' ? 'Account' : selectedCategory === 'secretary' ? 'Secretary' : 'Tax'}
                    </Box>{' '}
                    •{' '}
                    <Box component="span" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                      Internal
                    </Box>
                    .
                  </Typography>
                  </>
                ) : null}
              </Box>
            </Card>
            </Box>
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

      {/* Date Picker Dialog */}
      <Dialog
        open={!!datePickerOpen}
        onClose={handleCloseDatePicker}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Select Date</DialogTitle>
        <DialogContent>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DateCalendar
              value={selectedDate}
              onChange={handleDateChange}
            />
          </LocalizationProvider>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDatePicker} variant="outlined" color="inherit">
            Cancel
          </Button>
          <Button onClick={handleConfirmDate} variant="contained" disabled={!selectedDate}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>

      {/* Notes Drawer */}
      <Drawer
        anchor="right"
        open={notesDrawer.value}
        onClose={notesDrawer.onFalse}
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
              width: { xs: '100%', sm: 500, md: 700 },//control width of interna notes tab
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
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              Custom Notes
            </Typography>
            <IconButton
              size="small"
              onClick={notesDrawer.onFalse}
              sx={{ color: 'text.secondary' }}
            >
              <Iconify icon="mingcute:close-line" width={20} />
            </IconButton>
          </Box>

          {/* Content */}
          <Scrollbar sx={{ flex: 1 }}>
            <Box sx={{ p: 3 }}>
              <Stack spacing={2}>
                {/* Note Input */}
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  value={newNoteContent}
                  onChange={(e) => setNewNoteContent(e.target.value)}
                  placeholder="Eg. Prefers WhatsApp reminders, invoices to holding company, internal workflow tips."
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      fontSize: '0.875rem',
                    },
                  }}
                />

                {/* Existing Notes List Grouped by Year */}
                {notes.length > 0 && (
                  <Box>
                    <Stack spacing={2}>
                      {sortedYears.map((year, yearIndex) => (
                        <Box key={year}>
                          {/* Year Indicator */}
                          <Typography
                            variant="subtitle2"
                            sx={{
                              fontWeight: 'bold',
                              color: 'text.secondary',
                              mb: 1,
                              fontSize: '0.875rem',
                              textTransform: 'uppercase',
                              letterSpacing: '0.5px',
                            }}
                          >
                            {year}
                          </Typography>
                          
                          {/* Notes for this year */}
                          <Stack spacing={0.5}>
                            {notesByYear[year].map((note, noteIndex) => (
                              <Box key={note.id}>
                                <Box
                                  sx={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'flex-start',
                                    mb: 0.25,
                                  }}
                                >
                                  <Typography variant="body2" sx={{ color: 'text.primary', fontSize: '0.875rem', lineHeight: 1.4 }}>
                                    {note.content}
                                  </Typography>
                                  <Link
                                    component="button"
                                    onClick={() => handleDeleteNote(note.id)}
                                    sx={{
                                      color: 'error.main',
                                      fontSize: '0.875rem',
                                      textDecoration: 'none',
                                      cursor: 'pointer',
                                      ml: 2,
                                      flexShrink: 0,
                                      '&:hover': {
                                        textDecoration: 'underline',
                                      },
                                    }}
                                  >
                                    Delete
                                  </Link>
                                </Box>
                                <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem', lineHeight: 1.2 }}>
                                  Added by {note.addedBy} - {fDate(note.addedDate)}
                                </Typography>
                                {noteIndex < notesByYear[year].length - 1 && (
                                  <Box
                                    sx={{
                                      mt: 1,
                                      pt: 0.5,
                                      borderTop: `1px solid ${theme.palette.divider}`,
                                    }}
                                  />
                                )}
                              </Box>
                            ))}
                          </Stack>
                          
                          {/* Separator between years */}
                          {yearIndex < sortedYears.length - 1 && (
                            <Box
                              sx={{
                                mt: 2,
                                mb: 0.5,
                                borderTop: `2px solid ${theme.palette.divider}`,
                              }}
                            />
                          )}
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                )}
              </Stack>
            </Box>
          </Scrollbar>

          {/* Footer Actions */}
          <Box
            sx={{
              p: 3,
              borderTop: '1px solid',
              borderColor: 'divider',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: 2,
            }}
          >
            <Button variant="outlined" color="inherit" onClick={handleCancelNote}>
              Cancel
            </Button>
            <Button variant="contained" onClick={handleAddNote} disabled={!newNoteContent.trim()}>
              Save note
            </Button>
          </Box>
        </Box>
      </Drawer>
    </DashboardContent>
  );
}


