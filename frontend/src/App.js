import { Box, Container, Typography } from '@mui/joy';
import { CssVarsProvider } from '@mui/joy/styles';
import { useState, useCallback } from 'react';

import FilterBar from './components/FilterBar';
import LogsViewer from './components/LogsViewer';
import useLogs from './hooks/useLogs';
import './styles/index.css';

function App() {
  const [filters, setFilters] = useState({
    message: '',
    level: '',
    resourceId: '',
    startTimestamp: '',
    endTimestamp: ''
  });

  const {
    logs,
    loading,
    error,
    totalCount,
    currentPage,
    pageSize,
    fetchLogs,
    onPageChange,
    onPageSizeChange
  } = useLogs();

  const handleFiltersChange = useCallback(
    newFilters => {
      setFilters(newFilters);
      // Reset to first page when filters change
      onPageChange(1);
      // Fetch logs with new filters
      fetchLogs(newFilters, 1, pageSize);
    },
    [onPageChange, fetchLogs, pageSize]
  );

  const clearFilters = () => {
    const clearedFilters = {
      message: '',
      level: '',
      resourceId: '',
      startTimestamp: '',
      endTimestamp: ''
    };
    setFilters(clearedFilters);
    onPageChange(1);
    fetchLogs(clearedFilters, 1, pageSize);
  };

  const handleRefresh = () => {
    fetchLogs(filters, currentPage, pageSize);
  };

  return (
    <CssVarsProvider>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.level1' }}>
        {/* Header */}
        <Box
          sx={{
            bgcolor: 'background.surface',
            borderBottom: '1px solid',
            borderColor: 'divider',
            py: 2
          }}
        >
          <Container maxWidth='xl'>
            <Typography
              level='h1'
              sx={{ color: 'primary.600', fontWeight: 'bold' }}
            >
              Log Explorer
            </Typography>
            <Typography level='body2' sx={{ color: 'text.secondary' }}>
              Search, filter, and analyze your application logs
            </Typography>
          </Container>
        </Box>

        {/* Main Content */}
        <Container maxWidth='xl' sx={{ py: 3 }}>
          {/* Filter Bar */}
          <FilterBar
            filters={filters}
            onFiltersChange={handleFiltersChange}
            onClearFilters={clearFilters}
          />

          {/* Logs Viewer */}
          <LogsViewer
            logs={logs}
            loading={loading}
            error={error}
            totalCount={totalCount}
            currentPage={currentPage}
            pageSize={pageSize}
            onRefresh={handleRefresh}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
          />
        </Container>
      </Box>
    </CssVarsProvider>
  );
}

export default App;
