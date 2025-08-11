import { Search, Filter, Clear } from '@mui/icons-material';
import {
  Card,
  CardContent,
  Typography,
  Input,
  Select,
  Option,
  Button,
  Grid,
  Box,
  Chip,
  Divider
} from '@mui/joy';
import { useState, useEffect, useCallback } from 'react';

const FilterBar = ({ filters, onFiltersChange, onClearFilters }) => {
  const [localFilters, setLocalFilters] = useState(filters);
  const [hasActiveFilters, setHasActiveFilters] = useState(false);

  // Check if any filters are active
  useEffect(() => {
    const active = Object.values(localFilters).some(
      value => value !== undefined && value !== null && value !== ''
    );
    setHasActiveFilters(active);
  }, [localFilters]);

  // Update local filters
  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
  };

  // Apply filters
  const applyFilters = useCallback(() => {
    onFiltersChange(localFilters);
  }, [localFilters, onFiltersChange]);

  // Clear all filters
  const handleClearFilters = () => {
    const clearedFilters = {
      message: '',
      level: '',
      resourceId: '',
      startTimestamp: '',
      endTimestamp: ''
    };
    setLocalFilters(clearedFilters);
    onClearFilters();
  };

  // Auto-apply filters after a delay (for better UX)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasActiveFilters) {
        applyFilters();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [localFilters, hasActiveFilters, applyFilters]);

  return (
    <Card sx={{ mb: 3, boxShadow: 'sm' }}>
      <CardContent>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Filter sx={{ mr: 1, color: 'primary.500' }} />
          <Typography level='h4' sx={{ flex: 1 }}>
            Search & Filter Logs
          </Typography>
          <Box sx={{ display: 'flex', gap: 1 }}>
            {hasActiveFilters && (
              <Button
                variant='outlined'
                color='neutral'
                size='sm'
                onClick={handleClearFilters}
                startDecorator={<Clear />}
              >
                Clear All
              </Button>
            )}
            <Button
              variant='solid'
              color='primary'
              size='sm'
              onClick={applyFilters}
              startDecorator={<Search />}
            >
              Search
            </Button>
          </Box>
        </Box>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <Box sx={{ mb: 3 }}>
            <Typography level='body2' sx={{ mb: 1, color: 'text.secondary' }}>
              Active Filters:
            </Typography>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              {Object.entries(localFilters).map(([key, value]) => {
                if (!value) return null;
                return (
                  <Chip
                    key={key}
                    variant='soft'
                    color='primary'
                    size='sm'
                    onDelete={() => handleFilterChange(key, '')}
                  >
                    {key}: {value}
                  </Chip>
                );
              })}
            </Box>
          </Box>
        )}

        <Divider sx={{ mb: 3 }} />

        {/* Filter Controls */}
        <Grid container spacing={3}>
          {/* Message Search - Full Width */}
          <Grid xs={12}>
            <Input
              placeholder='Enter keywords to search in log messages...'
              value={localFilters.message}
              onChange={e => handleFilterChange('message', e.target.value)}
              size='lg'
              startDecorator={<Search />}
              sx={{
                fontSize: '1rem'
              }}
            />
          </Grid>

          {/* Level Filter */}
          <Grid xs={12} md={4}>
            <Select
              placeholder='Select log level'
              value={localFilters.level}
              onChange={(e, value) => handleFilterChange('level', value)}
              size='lg'
            >
              <Option value=''>All Levels</Option>
              <Option value='error'>Error</Option>
              <Option value='warn'>Warning</Option>
              <Option value='info'>Info</Option>
              <Option value='debug'>Debug</Option>
            </Select>
          </Grid>

          {/* Resource ID */}
          <Grid xs={12} md={4}>
            <Input
              placeholder='e.g. server-1234'
              value={localFilters.resourceId}
              onChange={e => handleFilterChange('resourceId', e.target.value)}
              size='lg'
            />
          </Grid>

          {/* Start Time */}
          <Grid xs={12} md={4}>
            <Input
              type='datetime-local'
              value={localFilters.startTimestamp}
              onChange={e =>
                handleFilterChange('startTimestamp', e.target.value)
              }
              size='lg'
            />
          </Grid>

          {/* End Time */}
          <Grid xs={12} md={4}>
            <Input
              type='datetime-local'
              value={localFilters.endTimestamp}
              onChange={e => handleFilterChange('endTimestamp', e.target.value)}
              size='lg'
            />
          </Grid>

          {/* Quick Time Presets */}
          <Grid xs={12} md={8}>
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Typography level='body2' sx={{ mr: 1, alignSelf: 'center' }}>
                Quick Time Ranges:
              </Typography>
              {[
                { label: 'Last Hour', hours: 1 },
                { label: 'Last 6 Hours', hours: 6 },
                { label: 'Last 24 Hours', hours: 24 },
                { label: 'Last 7 Days', hours: 168 }
              ].map(({ label, hours }) => (
                <Button
                  key={label}
                  variant='outlined'
                  size='sm'
                  onClick={() => {
                    const endTimestamp = new Date().toISOString().slice(0, 16);
                    const startTimestamp = new Date(
                      Date.now() - hours * 60 * 60 * 1000
                    )
                      .toISOString()
                      .slice(0, 16);
                    setLocalFilters(prev => ({
                      ...prev,
                      startTimestamp,
                      endTimestamp
                    }));
                  }}
                >
                  {label}
                </Button>
              ))}
            </Box>
          </Grid>
        </Grid>

        {/* Filter Summary */}
        <Box
          sx={{ mt: 3, pt: 2, borderTop: '1px solid', borderColor: 'divider' }}
        >
          <Typography level='body2' sx={{ color: 'text.secondary' }}>
            {hasActiveFilters
              ? `Filters applied: ${Object.values(localFilters).filter(v => v).length} active`
              : 'No filters applied - showing all logs'}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default FilterBar;
