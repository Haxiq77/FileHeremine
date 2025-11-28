'use client';

import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import InputLabel from '@mui/material/InputLabel';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import { useTheme } from '@mui/material/styles';

import { varAlpha } from 'minimal-shared/utils';
import { CONFIG } from 'src/global-config';

import { DashboardContent } from 'src/layouts/dashboard';
import { Iconify } from 'src/components/iconify';
import { CustomBreadcrumbs } from 'src/components/custom-breadcrumbs';
import { paths } from 'src/routes/paths';
import { fData } from 'src/utils/format-number';
import { UploadAvatar } from 'src/components/upload/avatar/upload-avatar';

// ----------------------------------------------------------------------

const TABS = [
  { value: 'basic', label: 'Basic Information' },
  { value: 'additional', label: 'Additional Details' },
];

export function OverviewCompanyProfileView() {
  const theme = useTheme();
  const [currentTab, setCurrentTab] = useState('basic');
  const [companyLogo, setCompanyLogo] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    companyName: 'Sunway Construction Group Berhad',
    registrationNo: '437658683',
    addressLine1: 'dfggb',
    addressLine2: 'Jalan hgvudm, efg b',
    zip: '56780',
    state: 'Selangor',
    city: 'United Kingdom',
    country: 'Madagascar',
    contactPerson: 'Donald Trumph',
    mobilePhone: '+44 1234 56789',
    businessPhone: '',
    businessEmail: 'Sunway@admin.com',
    businessFax: '',
    website: '',
    taxId: '',
    gstNumber: '',
    companyType: '',
    yearEstablished: '',
    numberOfEmployees: '',
    registrationDate: '',
    companyStatus: 'active',
    description: '',
  });

  const handleChange = useCallback(
    (field: string) => (event: React.ChangeEvent<HTMLInputElement | { value: unknown }>) => {
      setFormData((prev) => ({
        ...prev,
        [field]: typeof event.target.value === 'string' ? event.target.value : String(event.target.value),
      }));
    },
    []
  );

  const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  }, []);

  const handleLogoUpload = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setCompanyLogo(acceptedFiles[0]);
    }
  }, []);

  const handleSubmit = useCallback(
    (event: React.FormEvent) => {
      event.preventDefault();
      // Handle form submission
      console.log('Form data:', formData);
    },
    [formData]
  );

  const handleReset = useCallback(() => {
    setFormData({
      companyName: '',
      registrationNo: '',
      addressLine1: '',
      addressLine2: '',
      zip: '',
      state: '',
      city: '',
      country: '',
      contactPerson: '',
      mobilePhone: '',
      businessPhone: '',
      businessEmail: '',
      businessFax: '',
      website: '',
      taxId: '',
      gstNumber: '',
      companyType: '',
      yearEstablished: '',
      numberOfEmployees: '',
      registrationDate: '',
      companyStatus: 'active',
      description: '',
    });
    setCompanyLogo(null);
  }, []);

  return (
    <DashboardContent
      sx={{
        maxWidth: '1440px !important',
      }}
    >
      <CustomBreadcrumbs
        heading="Company Profile"
        links={[
          { name: 'Dashboard', href: paths.dashboard.root },
          { name: 'Company Profile' },
        ]}
        sx={{ mb: 3 }}
      />

      {/* Header Card with Company Logo */}
      <Card sx={{ mb: 3, overflow: 'hidden' }}>
        <Box
          sx={[
            (theme) => ({
              ...theme.mixins.bgGradient({
                images: [
                  `linear-gradient(0deg, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)}, ${varAlpha(theme.vars.palette.primary.darkerChannel, 0.8)})`,
                  `url(${CONFIG.assetsDir}/assets/images/mock/cover/cover-3.webp)`,
                ],
              }),
              p: 3,
              display: 'flex',
              alignItems: 'center',
              gap: 3,
              color: 'common.white',
            }),
          ]}
        >
          <Box sx={{ flexShrink: 0 }}>
            <UploadAvatar
              value={companyLogo}
              onDrop={handleLogoUpload}
              sx={{
                width: 100,
                height: 100,
                borderRadius: 2,
                border: 'solid 3px',
                borderColor: 'common.white',
              }}
              helperText={
                <Typography
                  variant="caption"
                  sx={{
                    mt: 1,
                    display: 'block',
                    textAlign: 'center',
                    color: 'rgba(255, 255, 255, 0.7)',
                    fontSize: '0.7rem',
                  }}
                >
                  Company Logo
                </Typography>
              }
            />
          </Box>
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 1 }}>
              <Typography variant="h5" sx={{ color: 'common.white', fontWeight: 'bold' }}>
                {formData.companyName || 'Company Name'}
              </Typography>
              <Chip
                label={formData.companyStatus === 'active' ? 'Active' : 'Inactive'}
                color={formData.companyStatus === 'active' ? 'success' : 'default'}
                size="small"
                sx={{
                  bgcolor: formData.companyStatus === 'active' ? 'rgba(76, 175, 80, 0.2)' : 'rgba(255, 255, 255, 0.2)',
                  color: 'common.white',
                  border: '1px solid rgba(255, 255, 255, 0.3)',
                }}
              />
            </Stack>
            <Typography variant="body2" sx={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '0.875rem' }}>
              Registration No: {formData.registrationNo || 'N/A'}
            </Typography>
          </Box>
        </Box>

        {/* Tabs */}
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={currentTab} onChange={handleChangeTab} sx={{ px: 3 }}>
            {TABS.map((tab) => (
              <Tab key={tab.value} value={tab.value} label={tab.label} />
            ))}
          </Tabs>
        </Box>
      </Card>

      {/* Tab Content */}
      <form onSubmit={handleSubmit}>
        {currentTab === 'basic' && (
          <Card>
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* CORPORATE INFO */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Iconify icon="solar:user-id-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      CORPORATE INFO
                    </Typography>
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Company Name *"
                        value={formData.companyName}
                        onChange={handleChange('companyName')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:user-id-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Registration No. *"
                        value={formData.registrationNo}
                        onChange={handleChange('registrationNo')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:file-text-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Company Status *</InputLabel>
                        <Select
                          value={formData.companyStatus}
                          label="Company Status *"
                          onChange={handleChange('companyStatus')}
                        >
                          <MenuItem value="active">Active</MenuItem>
                          <MenuItem value="inactive">Inactive</MenuItem>
                          <MenuItem value="suspended">Suspended</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Company Type</InputLabel>
                        <Select
                          value={formData.companyType}
                          label="Company Type"
                          onChange={handleChange('companyType')}
                        >
                          <MenuItem value="sdn-bhd">Sdn Bhd</MenuItem>
                          <MenuItem value="bhd">Bhd</MenuItem>
                          <MenuItem value="enterprise">Enterprise</MenuItem>
                          <MenuItem value="partnership">Partnership</MenuItem>
                          <MenuItem value="sole-proprietorship">Sole Proprietorship</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>

                <Divider />

                {/* ADDRESS INFO */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Iconify icon="custom:location-fill" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      ADDRESS INFO
                    </Typography>
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Address Line 1 *"
                        value={formData.addressLine1}
                        onChange={handleChange('addressLine1')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="custom:location-fill" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12 }}>
                      <TextField
                        fullWidth
                        label="Address Line 2"
                        value={formData.addressLine2}
                        onChange={handleChange('addressLine2')}
                        size="small"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Zip *"
                        value={formData.zip}
                        onChange={handleChange('zip')}
                        size="small"
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>State *</InputLabel>
                        <Select
                          value={formData.state}
                          label="State *"
                          onChange={handleChange('state')}
                        >
                          <MenuItem value="Selangor">Selangor</MenuItem>
                          <MenuItem value="Kuala Lumpur">Kuala Lumpur</MenuItem>
                          <MenuItem value="Johor">Johor</MenuItem>
                          <MenuItem value="Penang">Penang</MenuItem>
                          <MenuItem value="Perak">Perak</MenuItem>
                          <MenuItem value="Sabah">Sabah</MenuItem>
                          <MenuItem value="Sarawak">Sarawak</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>City *</InputLabel>
                        <Select
                          value={formData.city}
                          label="City *"
                          onChange={handleChange('city')}
                        >
                          <MenuItem value="Kuala Lumpur">Kuala Lumpur</MenuItem>
                          <MenuItem value="Petaling Jaya">Petaling Jaya</MenuItem>
                          <MenuItem value="Johor Bahru">Johor Bahru</MenuItem>
                          <MenuItem value="George Town">George Town</MenuItem>
                          <MenuItem value="Ipoh">Ipoh</MenuItem>
                          <MenuItem value="Kota Kinabalu">Kota Kinabalu</MenuItem>
                          <MenuItem value="Kuching">Kuching</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Country *</InputLabel>
                        <Select
                          value={formData.country}
                          label="Country *"
                          onChange={handleChange('country')}
                        >
                          <MenuItem value="Malaysia">Malaysia</MenuItem>
                          <MenuItem value="Singapore">Singapore</MenuItem>
                          <MenuItem value="Thailand">Thailand</MenuItem>
                          <MenuItem value="Indonesia">Indonesia</MenuItem>
                          <MenuItem value="Philippines">Philippines</MenuItem>
                        </Select>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>

                <Divider />

                {/* CONTACT INFO */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Iconify icon="solar:phone-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      CONTACT INFO
                    </Typography>
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Contact Person"
                        value={formData.contactPerson}
                        onChange={handleChange('contactPerson')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:user-id-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Mobile Phone"
                        value={formData.mobilePhone}
                        onChange={handleChange('mobilePhone')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:phone-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Business Phone"
                        value={formData.businessPhone}
                        onChange={handleChange('businessPhone')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:phone-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Business Email"
                        value={formData.businessEmail}
                        onChange={handleChange('businessEmail')}
                        type="email"
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:letter-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Business Fax"
                        value={formData.businessFax}
                        onChange={handleChange('businessFax')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:file-text-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Website"
                        value={formData.website}
                        onChange={handleChange('website')}
                        placeholder="https://www.example.com"
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:copy-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                  </Grid>
                </Box>
              </Stack>
            </Box>
          </Card>
        )}

        {currentTab === 'additional' && (
          <Card>
            <Box sx={{ p: 3 }}>
              <Stack spacing={4}>
                {/* BUSINESS DETAILS */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Iconify icon="solar:file-text-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      BUSINESS DETAILS
                    </Typography>
                  </Stack>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Tax ID / Income Tax No."
                        value={formData.taxId}
                        onChange={handleChange('taxId')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:file-text-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="GST Number"
                        value={formData.gstNumber}
                        onChange={handleChange('gstNumber')}
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:file-text-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Year Established"
                        value={formData.yearEstablished}
                        onChange={handleChange('yearEstablished')}
                        placeholder="YYYY"
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:calendar-date-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Registration Date"
                        value={formData.registrationDate}
                        onChange={handleChange('registrationDate')}
                        placeholder="DD/MM/YYYY"
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:calendar-date-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        fullWidth
                        label="Number of Employees"
                        value={formData.numberOfEmployees}
                        onChange={handleChange('numberOfEmployees')}
                        placeholder="e.g., 50-100"
                        size="small"
                        InputProps={{
                          startAdornment: (
                            <Iconify icon="solar:users-group-rounded-bold" width={18} sx={{ mr: 1, color: 'text.secondary' }} />
                          ),
                        }}
                      />
                    </Grid>
                  </Grid>
                </Box>

                <Divider />

                {/* COMPANY DESCRIPTION */}
                <Box>
                  <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
                    <Iconify icon="solar:file-text-bold" width={20} sx={{ color: 'primary.main' }} />
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                      COMPANY DESCRIPTION
                    </Typography>
                  </Stack>
                  <TextField
                    fullWidth
                    multiline
                    rows={6}
                    label="About Company"
                    value={formData.description}
                    onChange={handleChange('description')}
                    placeholder="Enter company description, business activities, and other relevant information..."
                    size="small"
                  />
                </Box>
              </Stack>
            </Box>
          </Card>
        )}

        {/* Action Buttons */}
        <Card sx={{ mt: 3 }}>
          <Box sx={{ p: 3 }}>
            <Stack direction="row" spacing={2} justifyContent="flex-end">
              <Button variant="outlined" onClick={handleReset}>
                Reset
              </Button>
              <Button type="submit" variant="contained">
                Save Changes
              </Button>
            </Stack>
          </Box>
        </Card>
      </form>
    </DashboardContent>
  );
}
