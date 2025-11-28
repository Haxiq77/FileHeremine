'use client';

import type { Breakpoint } from '@mui/material/styles';

import { useState, useCallback } from 'react';
import { useBoolean } from 'minimal-shared/hooks';
import { useSearchParams, useRouter, usePathname } from 'src/routes/hooks';

import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Collapse from '@mui/material/Collapse';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import { useTheme } from '@mui/material/styles';

import { Logo } from 'src/components/logo';
import { Iconify } from 'src/components/iconify';
import { Scrollbar } from 'src/components/scrollbar';
import { NavUpgrade } from '../components/nav-upgrade';
import { NavToggleButton } from '../components/nav-toggle-button';
import { layoutClasses } from '../core';
import { mergeClasses, varAlpha } from 'minimal-shared/utils';
import { styled } from '@mui/material/styles';

// ----------------------------------------------------------------------

type YearEndItem = {
  id: string;
  year: string;
  month: string;
  categories: {
    id: string;
    name: string;
    completed: number;
    total: number;
  }[];
};

const yearEndData: YearEndItem[] = [
  {
    id: '2026-December',
    year: '2026',
    month: 'December',
    categories: [
      { id: 'tax', name: 'Tax', completed: 0, total: 4 },
      { id: 'audit', name: 'Audit', completed: 0, total: 3 },
      { id: 'account', name: 'Account', completed: 0, total: 2 },
      { id: 'secretary', name: 'Secretary', completed: 0, total: 1 },
    ],
  },
  {
    id: '2025-December',
    year: '2025',
    month: 'December',
    categories: [
      { id: 'tax', name: 'Tax', completed: 0, total: 4 },
      { id: 'audit', name: 'Audit', completed: 0, total: 3 },
      { id: 'account', name: 'Account', completed: 0, total: 2 },
      { id: 'secretary', name: 'Secretary', completed: 0, total: 1 },
    ],
  },
];

export type NavYearEndProps = {
  sx?: any;
  layoutQuery?: Breakpoint;
  cssVars?: any;
};

export function NavYearEnd({
  sx,
  layoutQuery = 'md',
  cssVars,
  ...other
}: NavYearEndProps) {
  const theme = useTheme();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  const selectedCategory = searchParams.get('category') || 'tax';
  const [expandedYearEnd, setExpandedYearEnd] = useState<string | null>('2026-December');
  const [selectedYearEnd, setSelectedYearEnd] = useState<string>('2026-December');
  const isCollapsed = useBoolean(false);

  const handleToggleYearEnd = useCallback((id: string) => {
    setExpandedYearEnd((prev) => (prev === id ? null : id));
  }, []);

  const handleSelectCategory = useCallback(
    (categoryId: string) => {
      // Update URL with selected category
      const params = new URLSearchParams(searchParams.toString());
      params.set('category', categoryId);
      router.push(`${pathname}?${params.toString()}`);
    },
    [searchParams, pathname, router]
  );

  const renderContent = () => {
    if (isCollapsed.value) {
      return (
        <>
          <Scrollbar fillContent>
            <Box sx={{ px: 0.5, py: 2, flex: '1 1 auto', display: 'flex', flexDirection: 'column', gap: 1, alignItems: 'center' }}>
              {yearEndData.map((yearEnd) => {
                const isSelected = selectedYearEnd === yearEnd.id;
                return (
                  <Box
                    key={yearEnd.id}
                    onClick={() => {
                      setSelectedYearEnd(yearEnd.id);
                      isCollapsed.onFalse();
                    }}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 0.5,
                      p: 1,
                      borderRadius: 1.5,
                      cursor: 'pointer',
                      bgcolor: isSelected ? 'success.lighter' : 'transparent',
                      '&:hover': {
                        bgcolor: isSelected ? 'success.lighter' : 'action.hover',
                      },
                      width: '100%',
                    }}
                  >
                    <Iconify
                      icon="solar:file-text-bold"
                      width={18}
                      sx={{ color: isSelected ? 'success.main' : 'text.secondary', flexShrink: 0 }}
                    />
                    <Typography
                      variant="caption"
                      sx={{
                        color: isSelected ? 'success.main' : 'text.secondary',
                        fontWeight: isSelected ? 600 : 400,
                        fontSize: '0.65rem',
                        textAlign: 'center',
                      }}
                    >
                      {yearEnd.year}
                    </Typography>
                  </Box>
                );
              })}
            </Box>
          </Scrollbar>
        </>
      );
    }

    return (
      <>
        {expandedYearEnd && (
          <Box sx={{ pl: 3.5, pt: 2.5, pb: 1 }}>
            <Logo />
          </Box>
        )}

        <Scrollbar fillContent>
          {expandedYearEnd ? (
            <Box sx={{ px: 2, flex: '1 1 auto' }}>
              <Typography
                variant="overline"
                sx={{
                  color: 'text.secondary',
                  fontSize: '0.75rem',
                  fontWeight: 'medium',
                  textTransform: 'uppercase',
                  mb: 2,
                  display: 'block',
                }}
              >
                YEAR END
              </Typography>
              <Stack spacing={0.5}>
              {yearEndData.map((yearEnd) => {
                const isExpanded = expandedYearEnd === yearEnd.id;
                const isSelected = selectedYearEnd === yearEnd.id;
                return (
                  <Box key={yearEnd.id}>
                    <Box
                      onClick={() => handleToggleYearEnd(yearEnd.id)}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.5,
                        p: 1.5,
                        borderRadius: 1.5,
                        cursor: 'pointer',
                        bgcolor: isSelected ? 'success.lighter' : 'transparent',
                        '&:hover': {
                          bgcolor: isSelected ? 'success.lighter' : 'action.hover',
                        },
                      }}
                    >
                      <Iconify
                        icon="solar:file-text-bold"
                        width={18}
                        sx={{ color: isSelected ? 'success.main' : 'text.secondary', flexShrink: 0 }}
                      />
                      <Typography
                        variant="body2"
                        sx={{
                          flex: 1,
                          color: isSelected ? 'success.main' : 'text.primary',
                          fontWeight: isSelected ? 600 : 400,
                        }}
                      >
                        {yearEnd.year} - {yearEnd.month}
                      </Typography>
                      <Iconify
                        icon={isExpanded ? 'eva:arrow-ios-downward-fill' : 'eva:arrow-ios-forward-fill'}
                        width={16}
                        sx={{ color: isSelected ? 'success.main' : 'text.secondary', flexShrink: 0 }}
                      />
                    </Box>
                    <Collapse in={isExpanded}>
                      <Box sx={{ pl: 5, pr: 1.5, pb: 1 }}>
                        <Stack spacing={0.5}>
                          {yearEnd.categories.map((category) => {
                            const isCategorySelected = selectedCategory === category.id && isSelected;
                            return (
                              <Box
                                key={category.id}
                                onClick={() => handleSelectCategory(category.id)}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  p: 1,
                                  borderRadius: 0.75,
                                  cursor: 'pointer',
                                  bgcolor: isCategorySelected ? 'action.selected' : 'transparent',
                                  '&:hover': {
                                    bgcolor: isCategorySelected ? 'action.selected' : 'action.hover',
                                  },
                                  position: 'relative',
                                  '&::before': {
                                    content: '""',
                                    position: 'absolute',
                                    left: -12,
                                    top: 0,
                                    bottom: 0,
                                    width: '2px',
                                    bgcolor: 'divider',
                                  },
                                }}
                              >
                                <Typography
                                  variant="body2"
                                  sx={{
                                    color: isCategorySelected ? 'primary.main' : 'text.primary',
                                    fontSize: '0.875rem',
                                  }}
                                >
                                  {category.name}
                                </Typography>
                                <Chip
                                  label={`${category.completed}/${category.total}`}
                                  size="small"
                                  sx={{
                                    height: 20,
                                    fontSize: '0.7rem',
                                    bgcolor: 'primary.lighter',
                                    color: 'primary.main',
                                    fontWeight: 'medium',
                                  }}
                                />
                              </Box>
                            );
                          })}
                        </Stack>
                      </Box>
                    </Collapse>
                  </Box>
                );
              })}
              </Stack>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: '100%' }}>
              {/* Empty space when no year is expanded */}
            </Box>
          )}
        </Scrollbar>

        {/* Show NavUpgrade only when no year is expanded */}
        {!expandedYearEnd && <NavUpgrade />}
      </>
    );
  };

  return (
    <>
      <NavRoot
        isNavMini={isCollapsed.value}
        layoutQuery={layoutQuery}
        className={mergeClasses([layoutClasses.nav.root, layoutClasses.nav.vertical])}
        sx={sx}
        {...other}
      >
        {/* Toggle Button - Same position as regular sidebar */}
        <NavToggleButton
          isNavMini={isCollapsed.value}
          onClick={isCollapsed.onToggle}
          sx={[
            (theme) => ({
              display: 'none',
              [theme.breakpoints.up(layoutQuery)]: { display: 'inline-flex' },
            }),
          ]}
        />
        {renderContent()}
      </NavRoot>
    </>
  );
}

// ----------------------------------------------------------------------

const NavRoot = styled(Box, {
  shouldForwardProp: (prop: string) => !['isNavMini', 'layoutQuery'].includes(prop),
})<{ isNavMini: boolean; layoutQuery: Breakpoint }>(({ theme, isNavMini, layoutQuery }) => ({
  top: 0,
  left: 0,
  height: '100%',
  display: 'none',
  position: 'fixed',
  flexDirection: 'column',
  zIndex: 'var(--layout-nav-zIndex)',
  backgroundColor: 'var(--layout-nav-bg)',
  width: isNavMini ? 'var(--layout-nav-mini-width)' : 'var(--layout-nav-vertical-width)',
  borderRight: `1px solid var(--layout-nav-border-color, ${varAlpha(theme.vars.palette.grey['500Channel'], 0.12)})`,
  transition: theme.transitions.create(['width'], {
    easing: 'var(--layout-transition-easing)',
    duration: 'var(--layout-transition-duration)',
  }),
  [theme.breakpoints.up(layoutQuery)]: { display: 'flex' },
}));

