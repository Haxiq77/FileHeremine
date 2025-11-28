'use client';

import { useState, useCallback } from 'react';
import type { TableHeadCellProps } from 'src/components/table';

import Box from '@mui/material/Box';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import TableBody from '@mui/material/TableBody';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Switch from '@mui/material/Switch';
import Tooltip from '@mui/material/Tooltip';
import Divider from '@mui/material/Divider';
import Link from '@mui/material/Link';
import { useTheme } from '@mui/material/styles';

import { varAlpha } from 'minimal-shared/utils';

import { DashboardContent } from 'src/layouts/dashboard';
import { paths } from 'src/routes/paths';
import { Iconify } from 'src/components/iconify';
import { Editor } from 'src/components/editor';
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

// Email Template Data Type
type IEmailTemplate = {
  id: string;
  subject: string;
  body: string;
  status: string;
};

export function OverviewPbcSettingsView() {
  const theme = useTheme();
  const [currentTab, setCurrentTab] = useState('request-templates');
  const [currentSubpage, setCurrentSubpage] = useState('audit');
  const [serviceType, setServiceType] = useState('audit');
  const [requestDirection, setRequestDirection] = useState('provided-by-client');
  const [expandedDescriptionId, setExpandedDescriptionId] = useState<string | null>(null);
  const [editingRowId, setEditingRowId] = useState<string | null>(null);
  const [editingRowIdProvidedToClient, setEditingRowIdProvidedToClient] = useState<string | null>(null);
  const [editingRowIdProvidedByClient, setEditingRowIdProvidedByClient] = useState<string | null>(null);
  const [editingRowIdInternal, setEditingRowIdInternal] = useState<string | null>(null);

  // Request Items State
  type IRequestItem = {
    id: string;
    section: string;
    requestTitle: string;
    description: string;
    clientAction: string;
    reminderPolicy: string;
    dueOffset: string;
    isActive: boolean;
  };

  const [requestItemsProvidedToClient, setRequestItemsProvidedToClient] = useState<IRequestItem[]>([
    {
      id: '1',
      section: 'Bank & cash',
      requestTitle: 'Upload bank statements',
      description: 'Please upload 12 months of bank statements for all active bank accounts. PDF or image format is',
      clientAction: 'review',
      reminderPolicy: '3 days',
      dueOffset: '7 days [dateline]',
      isActive: true,
    },
    {
      id: '2',
      section: 'Fixed assets',
      requestTitle: 'Fixed asset register',
      description: 'Latest fixed asset listing in Excel, including asset description, date of purchase, cost, accumulated',
      clientAction: 'approve',
      reminderPolicy: '7 days',
      dueOffset: '5 days [dateline]',
      isActive: true,
    },
  ]);

  const [requestItemsProvidedByClient, setRequestItemsProvidedByClient] = useState<IRequestItem[]>([
    {
      id: '1',
      section: 'Bank & cash',
      requestTitle: 'Upload bank statements',
      description: 'Please upload 12 months of bank statements for all active bank accounts. PDF or image format is',
      clientAction: 'review',
      reminderPolicy: '3 days',
      dueOffset: '7 days [dateline]',
      isActive: true,
    },
    {
      id: '2',
      section: 'Fixed assets',
      requestTitle: 'Fixed asset register',
      description: 'Latest fixed asset listing in Excel, including asset description, date of purchase, cost, accumulated',
      clientAction: 'approve',
      reminderPolicy: '7 days',
      dueOffset: '5 days [dateline]',
      isActive: true,
    },
  ]);

  const [requestItemsInternal, setRequestItemsInternal] = useState<IRequestItem[]>([
    {
      id: '1',
      section: 'Internal review',
      requestTitle: 'Internal audit checklist',
      description: 'Complete internal audit checklist for compliance review. Include all required documentation and sign-offs from relevant departments.',
      clientAction: '',
      reminderPolicy: '5 days',
      dueOffset: '10 days [dateline]',
      isActive: true,
    },
    {
      id: '2',
      section: 'Quality assurance',
      requestTitle: 'QA review documentation',
      description: 'Submit quality assurance review documentation including test results, validation reports, and compliance certificates.',
      clientAction: '',
      reminderPolicy: '7 days',
      dueOffset: '14 days [dateline]',
      isActive: true,
    },
  ]);

  const handleAddRequestItem = useCallback(
    (direction: 'provided-to-client' | 'provided-by-client' | 'internal') => {
      const newItem: IRequestItem = {
        id: `new-${Date.now()}`,
        section: '',
        requestTitle: '',
        description: '',
        clientAction: '',
        reminderPolicy: '',
        dueOffset: '',
        isActive: true,
      };
      if (direction === 'provided-to-client') {
        setRequestItemsProvidedToClient((prev) => [...prev, newItem]);
      } else if (direction === 'provided-by-client') {
        setRequestItemsProvidedByClient((prev) => [...prev, newItem]);
      } else {
        setRequestItemsInternal((prev) => [...prev, newItem]);
      }
    },
    []
  );

  const handleRemoveRequestItem = useCallback(
    (id: string, direction: 'provided-to-client' | 'provided-by-client' | 'internal') => {
      if (direction === 'provided-to-client') {
        setRequestItemsProvidedToClient((prev) => prev.filter((item) => item.id !== id));
      } else if (direction === 'provided-by-client') {
        setRequestItemsProvidedByClient((prev) => prev.filter((item) => item.id !== id));
      } else {
        setRequestItemsInternal((prev) => prev.filter((item) => item.id !== id));
      }
    },
    []
  );

  const handleUpdateRequestItem = useCallback(
    (
      id: string,
      field: keyof IRequestItem,
      value: string | boolean,
      direction: 'provided-to-client' | 'provided-by-client' | 'internal'
    ) => {
      if (direction === 'provided-to-client') {
        setRequestItemsProvidedToClient((prev) =>
          prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
      } else if (direction === 'provided-by-client') {
        setRequestItemsProvidedByClient((prev) =>
          prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
      } else {
        setRequestItemsInternal((prev) =>
          prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
        );
      }
    },
    []
  );

  const handleToggleActive = useCallback(
    (id: string, direction: 'provided-to-client' | 'provided-by-client' | 'internal') => {
      if (direction === 'provided-to-client') {
        setRequestItemsProvidedToClient((prev) =>
          prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
        );
      } else if (direction === 'provided-by-client') {
        setRequestItemsProvidedByClient((prev) =>
          prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
        );
      } else {
        setRequestItemsInternal((prev) =>
          prev.map((item) => (item.id === id ? { ...item, isActive: !item.isActive } : item))
        );
      }
    },
    []
  );

  // Email Templates State
  const [selectedReminderFlow, setSelectedReminderFlow] = useState('pbc-reminder');
  const [emailTemplateName, setEmailTemplateName] = useState('PBC reminder email');
  const [subjectLine, setSubjectLine] = useState('Reminder: Outstanding documents for {{company_name}} ({{period}})');
  const [emailBody, setEmailBody] = useState(
    '<p>Hi {{client_name}},</p><p>This is a friendly reminder that there are still outstanding documents required for {{company_name}} ({{period}}).</p><p>You can view the full list and upload the pending items using the link below:<br>{{pbc_portal_link}}</p><p>Due date: {{due_date}}</p><p>If you have already submitted these documents, please ignore this email.</p>'
  );

  const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  }, []);

  const handleChangeSubpage = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentSubpage(newValue);
    setServiceType(newValue); // Update service type when subpage changes
  }, []);

  const handleServiceTypeChange = useCallback((value: string) => {
    setServiceType(value);
    setCurrentSubpage(value); // Sync subpage with service type
  }, []);

  const handleRequestDirectionChange = useCallback((value: string) => {
    setRequestDirection(value);
  }, []);

  // Helper function to render a table for a specific request direction
  const renderTable = useCallback((
    direction: 'provided-by-client' | 'provided-to-client' | 'internal',
    title: string,
    items: IRequestItem[],
    editingRowId: string | null,
    setEditingRowId: (id: string | null) => void
  ) => {
    return (
      <Card key={direction}>
        <Box sx={{ p: 3 }}>
          {/* Header with Title and Add Template Button */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
              {title}
            </Typography>
            <Button
              variant="contained"
              startIcon={<Iconify icon="solar:add-circle-bold" />}
              onClick={() => {
                handleAddRequestItem(direction);
              }}
            >
              Add template
            </Button>
          </Box>

          {/* Request Items Table */}
          <Table size="small" sx={{ minWidth: 800 }}>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>SECTION</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>TITLE</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>
                  DESCRIPTION / INSTRUCTIONS
                </TableCell>
                {direction === 'provided-to-client' && (
                  <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>CLIENT'S ACTION</TableCell>
                )}
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>REMINDER POLICY</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>DUE OFFSET</TableCell>
                <TableCell sx={{ fontWeight: 'bold', bgcolor: 'background.neutral' }}>ACTIONS</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {items.map((item) => {
                const isEditing = editingRowId === item.id;
                return (
                  <TableRow 
                    key={item.id} 
                    hover 
                    sx={{ 
                      '& .MuiTableCell-root': { py: 1 },
                      opacity: item.isActive ? 1 : 0.6,
                      ...(!item.isActive && {
                        '& *': {
                          color: 'text.disabled !important',
                        },
                      }),
                    }}
                  >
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
                          onChange={() => handleToggleActive(item.id, direction)}
                          color="primary"
                          disabled={false}
                        />
                        <Box sx={{ flex: 1, minWidth: 0 }}>
                      {isEditing ? (
                        <Select
                          size="small"
                          value={item.section || ''}
                          onChange={(e) =>
                            handleUpdateRequestItem(
                              item.id,
                              'section',
                              e.target.value,
                              direction
                            )
                          }
                          displayEmpty
                          disabled={!item.isActive}
                          sx={{ minWidth: 150, textTransform: 'none' }}
                        >
                          {!item.section && <MenuItem value="">Select section</MenuItem>}
                          {direction === 'internal'
                            ? [
                                <MenuItem key="internal-review" value="Internal review">
                                  Internal review
                                </MenuItem>,
                                <MenuItem key="quality-assurance" value="Quality assurance">
                                  Quality assurance
                                </MenuItem>,
                                <MenuItem key="compliance-check" value="Compliance check">
                                  Compliance check
                                </MenuItem>,
                                <MenuItem key="process-doc" value="Process documentation">
                                  Process documentation
                                </MenuItem>,
                                <MenuItem key="risk-assessment" value="Risk assessment">
                                  Risk assessment
                                </MenuItem>,
                                <MenuItem key="other-internal" value="Other">
                                  Other
                                </MenuItem>,
                              ]
                            : [
                                <MenuItem key="bank-cash" value="Bank & cash">
                                  Bank & cash
                                </MenuItem>,
                                <MenuItem key="fixed-assets" value="Fixed assets">
                                  Fixed assets
                                </MenuItem>,
                                <MenuItem key="accounts-receivable" value="Accounts receivable">
                                  Accounts receivable
                                </MenuItem>,
                                <MenuItem key="inventory" value="Inventory">
                                  Inventory
                                </MenuItem>,
                                <MenuItem key="other" value="Other">
                                  Other
                                </MenuItem>,
                              ]}
                        </Select>
                      ) : (
                        <Typography variant="body2">{item.section || '-'}</Typography>
                      )}
                        </Box>
                      </Stack>
                    </TableCell>
                    <TableCell>
                      {isEditing ? (
                        <TextField
                          size="small"
                          value={item.requestTitle}
                          onChange={(e) =>
                            handleUpdateRequestItem(
                              item.id,
                              'requestTitle',
                              e.target.value,
                              direction
                            )
                          }
                          placeholder="Request title"
                          disabled={!item.isActive}
                          sx={{ width: '100%' }}
                          slotProps={{
                            input: {
                              sx: { textTransform: 'none' },
                            },
                          }}
                        />
                      ) : (
                        <Typography variant="body2">{item.requestTitle || '-'}</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {isEditing ? (
                        <Box sx={{ position: 'relative', width: '100%' }}>
                          {expandedDescriptionId === item.id && (
                            <IconButton
                              size="small"
                              onClick={() => setExpandedDescriptionId(null)}
                              sx={{
                                position: 'absolute',
                                top: 4,
                                right: 4,
                                zIndex: 1,
                                bgcolor: 'background.paper',
                                '&:hover': {
                                  bgcolor: 'action.hover',
                                },
                              }}
                            >
                              <Iconify icon="solar:close-circle-bold" width={18} />
                            </IconButton>
                          )}
                          <TextField
                            size="small"
                            multiline
                            rows={expandedDescriptionId === item.id ? 5 : 1}
                            value={item.description}
                            onChange={(e) =>
                              handleUpdateRequestItem(
                                item.id,
                                'description',
                                e.target.value,
                                direction
                              )
                            }
                            onDoubleClick={() => setExpandedDescriptionId(item.id)}
                            placeholder="Description / Instructions"
                            sx={{ 
                              width: '100%',
                              '& .MuiInputBase-root': {
                                overflow: expandedDescriptionId === item.id ? 'auto' : 'hidden',
                              },
                              '& .MuiInputBase-input': {
                                overflow: expandedDescriptionId === item.id ? 'auto !important' : 'hidden !important',
                                overflowY: expandedDescriptionId === item.id ? 'auto !important' : 'hidden !important',
                              },
                              '& textarea': {
                                overflow: expandedDescriptionId === item.id ? 'auto !important' : 'hidden !important',
                                overflowY: expandedDescriptionId === item.id ? 'auto !important' : 'hidden !important',
                              },
                            }}
                            slotProps={{
                              input: {
                                sx: { 
                                  textTransform: 'none', 
                                  fontSize: '0.875rem',
                                },
                              },
                            }}
                          />
                        </Box>
                      ) : (
                        <Tooltip title={item.description || '-'} arrow placement="top">
                          <Typography 
                            variant="body2" 
                            sx={{ 
                              maxWidth: 350,
                              maxHeight: 60,
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              display: '-webkit-box',
                              WebkitLineClamp: 3,
                              WebkitBoxOrient: 'vertical',
                              lineHeight: 1.5,
                              wordBreak: 'break-word',
                            }}
                          >
                            {item.description || '-'}
                          </Typography>
                        </Tooltip>
                      )}
                    </TableCell>
                    {direction === 'provided-to-client' && (
                      <TableCell sx={{ textAlign: 'center' }}>
                        {isEditing ? (
                          <Select
                            size="small"
                            value={item.clientAction}
                            onChange={(e) =>
                              handleUpdateRequestItem(
                                item.id,
                                'clientAction',
                                e.target.value,
                                direction
                              )
                            }
                            disabled={!item.isActive}
                            sx={{ minWidth: 150, textTransform: 'none', mx: 'auto' }}
                          >
                            <MenuItem value="review">Review</MenuItem>
                            <MenuItem value="approve">Approve</MenuItem>
                            <MenuItem value="sign">Sign</MenuItem>
                          </Select>
                        ) : (
                          <Typography variant="body2" sx={{ textTransform: 'capitalize', textAlign: 'center' }}>{item.clientAction || '-'}</Typography>
                        )}
                      </TableCell>
                    )}
                    <TableCell sx={{ textAlign: 'center', verticalAlign: 'middle' }}>
                      {isEditing ? (
                        <Select
                          size="small"
                          value={item.reminderPolicy}
                          onChange={(e) =>
                            handleUpdateRequestItem(
                              item.id,
                              'reminderPolicy',
                              e.target.value,
                              direction
                            )
                          }
                          disabled={!item.isActive}
                          sx={{ minWidth: 150, textTransform: 'none', mx: 'auto' }}
                        >
                          <MenuItem value="3 days">3 days</MenuItem>
                          <MenuItem value="7 days">7 days</MenuItem>
                          <MenuItem value="14 days">14 days</MenuItem>
                          <MenuItem value="30 days">30 days</MenuItem>
                        </Select>
                      ) : (
                        <Typography variant="body2" sx={{ textAlign: 'center' }}>{item.reminderPolicy || '-'}</Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      {isEditing ? (
                        <Select
                          size="small"
                          value={item.dueOffset}
                          onChange={(e) =>
                            handleUpdateRequestItem(
                              item.id,
                              'dueOffset',
                              e.target.value,
                              direction
                            )
                          }
                          disabled={!item.isActive}
                          sx={{ minWidth: 150, textTransform: 'none' }}
                          renderValue={(value) => {
                            if (!value) return '-';
                            const parts = value.split(' [dateline]');
                            return (
                              <Box component="span">
                                {parts[0]}
                                {parts[1] !== undefined && (
                                  <Box component="span" sx={{ color: 'text.secondary' }}>
                                    {' [dateline]'}
                                  </Box>
                                )}
                              </Box>
                            );
                          }}
                        >
                          <MenuItem value="7 days [dateline]">
                            <Box component="span">7 days <Box component="span" sx={{ color: 'text.secondary' }}>[dateline]</Box></Box>
                          </MenuItem>
                          <MenuItem value="5 days [dateline]">
                            <Box component="span">5 days <Box component="span" sx={{ color: 'text.secondary' }}>[dateline]</Box></Box>
                          </MenuItem>
                          <MenuItem value="3 days [dateline]">
                            <Box component="span">3 days <Box component="span" sx={{ color: 'text.secondary' }}>[dateline]</Box></Box>
                          </MenuItem>
                          <MenuItem value="1 day [dateline]">
                            <Box component="span">1 day <Box component="span" sx={{ color: 'text.secondary' }}>[dateline]</Box></Box>
                          </MenuItem>
                        </Select>
                      ) : (
                        <Typography variant="body2">
                          {item.dueOffset ? (
                            (() => {
                              const parts = item.dueOffset.split(' [dateline]');
                              return (
                                <>
                                  {parts[0]}
                                  {parts[1] !== undefined && (
                                    <Box component="span" sx={{ color: 'text.secondary' }}>
                                      {' [dateline]'}
                                    </Box>
                                  )}
                                </>
                              );
                            })()
                          ) : (
                            '-'
                          )}
                        </Typography>
                      )}
                    </TableCell>
                    <TableCell>
                      <Stack direction="row" spacing={1} alignItems="center">
                        <IconButton
                          size="small"
                          onClick={() => {
                            if (editingRowId === item.id) {
                              setEditingRowId(null);
                            } else {
                              setEditingRowId(item.id);
                            }
                          }}
                          sx={{
                            color: isEditing ? 'primary.main' : 'text.secondary',
                          }}
                        >
                          <Iconify icon="solar:pen-bold" width={18} />
                        </IconButton>
                        <Link
                          component="button"
                          onClick={() =>
                            handleRemoveRequestItem(item.id, direction)
                          }
                          sx={{
                            color: 'error.main',
                            cursor: 'pointer',
                            textDecoration: 'none',
                            typography: 'body2',
                            '&:hover': {
                              textDecoration: 'underline',
                            },
                          }}
                        >
                          Delete
                        </Link>
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </Box>
      </Card>
    );
  }, [serviceType, expandedDescriptionId, handleAddRequestItem, handleUpdateRequestItem, handleRemoveRequestItem]);

  const TABS = [
    { value: 'request-templates', label: 'Request templates & reminders' },
    { value: 'email-templates', label: 'Email reminder templates' },
  ];

  const SUBPAGES = [
    { value: 'audit', label: 'Audit', path: paths.dashboard.pbcSettings.requestTemplates.subpage1 },
    { value: 'accounting', label: 'Accounting', path: paths.dashboard.pbcSettings.requestTemplates.subpage2 },
    { value: 'tax', label: 'Tax', path: paths.dashboard.pbcSettings.requestTemplates.subpage3 },
    { value: 'secretarial', label: 'Secretarial', path: paths.dashboard.pbcSettings.requestTemplates.subpage4 },
  ];

  // const SERVICE_TYPES = [
  //   { value: 'audit', label: 'Audit' },
  //   { value: 'accounting', label: 'Accounting' },
  //   { value: 'tax', label: 'Tax' },
  //   { value: 'secretarial', label: 'Secretarial' },
  // ];

  const REQUEST_DIRECTIONS = [
    { value: 'provided-by-client', label: 'Provided by client' },
    { value: 'provided-to-client', label: 'Provided to client' },
    { value: 'internal', label: 'Internal' },
  ];

  // Reminder Flows
  const REMINDER_FLOWS = [
    { id: 'pbc-reminder', label: 'PBC reminder', description: 'For outstanding documents' },
    { id: 'overdue-reminder', label: 'Overdue reminder', description: 'After due date passes' },
    { id: 'payment-reminder', label: 'Payment reminder', description: 'Unpaid invoices' },
    { id: 'submission-confirmation', label: 'Submission confirmation', description: 'When client uploads files' },
  ];

  // Available Placeholders
  const PLACEHOLDERS = [
    '{{client_name}}',
    '{{company_name}}',
    '{{period}}',
    '{{due_date}}',
    '{{reminder_count}}',
    '{{pbc_portal_link}}',
  ];

  // Email Templates Handlers
  const handleReminderFlowChange = useCallback((flowId: string) => {
    setSelectedReminderFlow(flowId);
    // Reset form when switching flows
    setEmailTemplateName(`${REMINDER_FLOWS.find((f) => f.id === flowId)?.label} email`);
    setSubjectLine('');
    setEmailBody('');
  }, []);

  const handleInsertPlaceholder = useCallback((placeholder: string) => {
    // Insert placeholder at cursor position in editor
    setEmailBody((prev) => {
      // Simple append for now - in a real implementation, would insert at cursor
      return prev + placeholder;
    });
  }, []);

  const handleSaveTemplate = useCallback(() => {
    // Save template logic here
    console.log('Saving template:', { emailTemplateName, subjectLine, emailBody });
  }, [emailTemplateName, subjectLine, emailBody]);

  const handleDiscardChanges = useCallback(() => {
    // Reset to default values
    setEmailTemplateName('PBC reminder email');
    setSubjectLine('Reminder: Outstanding documents for {{company_name}} ({{period}})');
    setEmailBody(
      '<p>Hi {{client_name}},</p><p>This is a friendly reminder that there are still outstanding documents required for {{company_name}} ({{period}}).</p><p>You can view the full list and upload the pending items using the link below:<br>{{pbc_portal_link}}</p><p>Due date: {{due_date}}</p><p>If you have already submitted these documents, please ignore this email.</p>'
    );
  }, []);

  return (
    <DashboardContent maxWidth="xl">
      <Card>
        {/* Header with Tabs */}
        <Box sx={{ p: 2.5 }}>
          <Tabs
            value={currentTab}
            onChange={handleChangeTab}
            sx={{
              flex: 1,
              boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
            }}
          >
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} />
            ))}
          </Tabs>
        </Box>

        {/* Tab Content */}
        <Box sx={{ p: 3 }}>
          {currentTab === 'request-templates' && (
            <Box>
              {/* Subpages Navigation */}
              <Box sx={{ mb: 1, mt: -1 }}>
                <Tabs
                  value={currentSubpage}
                  onChange={handleChangeSubpage}
                  sx={{
                    flex: 1,
                    boxShadow: `inset 0 -2px 0 0 ${varAlpha(theme.vars.palette.grey['500Channel'], 0.08)}`,
                  }}
                >
                  {SUBPAGES.map((subpage) => (
                    <Tab key={subpage.value} value={subpage.value} label={subpage.label} />
                  ))}
                </Tabs>
              </Box>

              {/* All 3 Tables Displayed Simultaneously */}
              <Stack spacing={4} sx={{ mt: 2 }}>
                {/* Provided by client Table */}
                {renderTable(
                  'provided-by-client',
                  'Provided by client',
                  requestItemsProvidedByClient,
                  editingRowIdProvidedByClient,
                  setEditingRowIdProvidedByClient
                )}

                {/* Provided to client Table */}
                {renderTable(
                  'provided-to-client',
                  'Provided to client',
                  requestItemsProvidedToClient,
                  editingRowIdProvidedToClient,
                  setEditingRowIdProvidedToClient
                )}

                {/* Internal Table */}
                {renderTable(
                  'internal',
                  'Internal',
                  requestItemsInternal,
                  editingRowIdInternal,
                  setEditingRowIdInternal
                )}
              </Stack>
            </Box>
          )}

          {currentTab === 'email-templates' && (
            <Grid container spacing={3}>
              {/* Left Sidebar - Reminder Flows */}
              <Grid size={{ xs: 12, md: 3 }}>
                <Card>
                  <Box sx={{ p: 2 }}>
                    <Typography variant="subtitle2" sx={{ mb: 2, fontWeight: 'bold', textTransform: 'uppercase' }}>
                      REMINDER FLOWS
                    </Typography>
                    <Stack spacing={1}>
                      {REMINDER_FLOWS.map((flow) => (
                        <Box
                          key={flow.id}
                          onClick={() => handleReminderFlowChange(flow.id)}
                          sx={{
                            p: 1.5,
                            borderRadius: 1,
                            cursor: 'pointer',
                            bgcolor: selectedReminderFlow === flow.id ? 'primary.main' : 'transparent',
                            color: selectedReminderFlow === flow.id ? 'common.white' : 'text.primary',
                            '&:hover': {
                              bgcolor: selectedReminderFlow === flow.id ? 'primary.dark' : 'action.hover',
                            },
                          }}
                        >
                          <Typography variant="subtitle2" sx={{ fontWeight: 500 }}>
                            {flow.label}
                          </Typography>
                          <Typography
                            variant="caption"
                            sx={{
                              color: selectedReminderFlow === flow.id ? 'common.white' : 'text.secondary',
                              display: 'block',
                              mt: 0.5,
                            }}
                          >
                            {flow.description}
                          </Typography>
                        </Box>
                      ))}
                    </Stack>
                  </Box>
                </Card>
              </Grid>

              {/* Main Content - Email Template Editor */}
              <Grid size={{ xs: 12, md: 9 }}>
                <Card>
                  <Box sx={{ p: 3 }}>
                    <Stack spacing={3}>
                      {/* Email template name */}
                      <TextField
                        fullWidth
                        label="Email template name"
                        value={emailTemplateName}
                        onChange={(e) => setEmailTemplateName(e.target.value)}
                      />

                      {/* Subject line */}
                      <TextField
                        fullWidth
                        label="Subject line"
                        value={subjectLine}
                        onChange={(e) => setSubjectLine(e.target.value)}
                      />

                      {/* Available placeholders */}
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                          Available placeholders
                        </Typography>
                        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                          {PLACEHOLDERS.map((placeholder) => (
                            <Chip
                              key={placeholder}
                              label={placeholder}
                              onClick={() => handleInsertPlaceholder(placeholder)}
                              sx={{
                                cursor: 'pointer',
                                fontFamily: 'monospace',
                                '&:hover': {
                                  bgcolor: 'action.hover',
                                },
                              }}
                            />
                          ))}
                        </Stack>
                      </Box>

                      {/* Body Editor */}
                      <Box>
                        <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                          Body
                        </Typography>
                        <Editor
                          value={emailBody}
                          onChange={(html) => setEmailBody(html)}
                          placeholder="Write something awesome..."
                          sx={{ maxHeight: 480 }}
                        />
                      </Box>

                      {/* Template description */}
                      <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                        This template is used for automatic PBC reminders before the due date.
                      </Typography>

                      {/* Action Buttons */}
                      <Stack direction="row" spacing={2} justifyContent="flex-end">
                        <Button variant="outlined" onClick={handleDiscardChanges}>
                          Discard changes
                        </Button>
                        <Button
                          variant="contained"
                          startIcon={<Iconify icon="solar:check-circle-bold" />}
                          onClick={handleSaveTemplate}
                        >
                          Save template
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                </Card>
              </Grid>
            </Grid>
          )}
        </Box>
      </Card>
    </DashboardContent>
  );
}

