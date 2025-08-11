import {
  Refresh,
  ExpandMore,
  ExpandLess,
  ContentCopy,
  Info,
  Warning,
  Error,
  BugReport,
  FirstPage,
  LastPage,
  NavigateNext,
  NavigateBefore
} from '@mui/icons-material';
import {
  Card,
  CardContent,
  Typography,
  Table,
  Sheet,
  Button,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Alert,
  CircularProgress,
  Divider,
  Grid,
  Select,
  Option
} from '@mui/joy';
import React, { useState } from 'react';

const LogsViewer = ({
  logs,
  loading,
  error,
  onRefresh,
  totalCount,
  currentPage,
  pageSize,
  onPageChange,
  onPageSizeChange
}) => {
  const [expandedLogs, setExpandedLogs] = useState(new Set());

  const toggleLogExpansion = logId => {
    setExpandedLogs(prev => {
      const newSet = new Set(prev);
      if (newSet.has(logId)) {
        newSet.delete(logId);
      } else {
        newSet.add(logId);
      }
      return newSet;
    });
  };

  const copyLogData = async log => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(log, null, 2));
      // You could add a toast notification here
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  };

  const getLogLevelIcon = level => {
    switch (level?.toLowerCase()) {
      case 'error':
        return <Error sx={{ color: 'danger.500' }} />;
      case 'warn':
        return <Warning sx={{ color: 'warning.500' }} />;
      case 'info':
        return <Info sx={{ color: 'primary.500' }} />;
      case 'debug':
        return <BugReport sx={{ color: 'neutral.500' }} />;
      default:
        return <Info sx={{ color: 'neutral.500' }} />;
    }
  };

  const getLogLevelColor = level => {
    switch (level?.toLowerCase()) {
      case 'error':
        return 'danger';
      case 'warn':
        return 'warning';
      case 'info':
        return 'primary';
      case 'debug':
        return 'neutral';
      default:
        return 'neutral';
    }
  };

  const formatTimestamp = timestamp => {
    if (!timestamp) return 'N/A';
    try {
      return new Date(timestamp).toLocaleString();
    } catch {
      return timestamp;
    }
  };

  const truncateText = (text, maxLength = 100) => {
    if (!text) return 'N/A';
    return text.length > maxLength
      ? `${text.substring(0, maxLength)}...`
      : text;
  };

  // Calculate pagination info
  const totalPages = Math.ceil((totalCount || logs?.length || 0) / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = Math.min(
    currentPage * pageSize,
    totalCount || logs?.length || 0
  );

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisiblePages = 5;

    if (totalPages <= maxVisiblePages) {
      // Show all pages if total is small
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  // Loading state
  if (loading) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <CircularProgress size='lg' />
          <Typography level='body1' sx={{ mt: 2, color: 'text.secondary' }}>
            Loading logs...
          </Typography>
        </CardContent>
      </Card>
    );
  }

  // Error state
  if (error) {
    return (
      <Card>
        <CardContent>
          <Alert color='danger' variant='soft' sx={{ mb: 2 }}>
            <Typography level='body1' sx={{ fontWeight: 'bold' }}>
              Error Loading Logs
            </Typography>
            <Typography level='body2'>{error}</Typography>
          </Alert>
          <Button
            variant='solid'
            color='primary'
            onClick={onRefresh}
            startDecorator={<Refresh />}
          >
            Retry
          </Button>
        </CardContent>
      </Card>
    );
  }

  // Empty state
  if (!logs || logs.length === 0) {
    return (
      <Card>
        <CardContent sx={{ textAlign: 'center', py: 8 }}>
          <Typography level='h4' sx={{ mb: 2, color: 'text.secondary' }}>
            No Logs Found
          </Typography>
          <Typography level='body1' sx={{ mb: 3, color: 'text.secondary' }}>
            No log entries match your current filters. Try adjusting your search
            criteria.
          </Typography>
          <Button
            variant='outlined'
            color='primary'
            onClick={onRefresh}
            startDecorator={<Refresh />}
          >
            Refresh
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card sx={{ boxShadow: 'sm' }}>
      <CardContent>
        {/* Header */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            mb: 3
          }}
        >
          <Box>
            <Typography level='h4'>Log Results</Typography>
            <Typography level='body2' sx={{ color: 'text.secondary' }}>
              Showing {`${startIndex + 1}`.toLocaleString()} -{' '}
              {endIndex.toLocaleString()} of{' '}
              {(totalCount || logs.length).toLocaleString()} log entries
            </Typography>
          </Box>
          <Button
            variant='outlined'
            color='primary'
            onClick={onRefresh}
            startDecorator={<Refresh />}
          >
            Refresh
          </Button>
        </Box>

        <Divider sx={{ mb: 2 }} />

        {/* Logs Table */}
        <Sheet sx={{ overflow: 'auto', borderRadius: 'sm' }}>
          <Table>
            <thead>
              <tr>
                <th style={{ width: '50px' }}></th>
                <th style={{ width: '120px' }}>Level</th>
                <th style={{ width: '180px' }}>Timestamp</th>
                <th style={{ width: '150px' }}>Resource ID</th>
                <th style={{ width: '120px' }}>Trace ID</th>
                <th>Message</th>
                <th style={{ width: '80px' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {logs.slice(startIndex, endIndex).map((log, index) => {
                // Create a unique key using multiple properties to avoid duplicates
                const uniqueKey = `${log.traceId || 'no-trace'}-${log.timestamp || 'no-time'}-${index}`;
                const isExpanded = expandedLogs.has(uniqueKey);

                return (
                  <React.Fragment key={uniqueKey}>
                    {/* Main Log Row */}
                    <tr
                      sx={{
                        '&:hover': { bgcolor: 'background.level1' },
                        cursor: 'pointer'
                      }}
                      onClick={() => toggleLogExpansion(uniqueKey)}
                    >
                      <td>
                        <IconButton
                          size='sm'
                          variant='plain'
                          onClick={e => {
                            e.stopPropagation();
                            toggleLogExpansion(uniqueKey);
                          }}
                        >
                          {isExpanded ? <ExpandLess /> : <ExpandMore />}
                        </IconButton>
                      </td>
                      <td>
                        <Box
                          sx={{ display: 'flex', alignItems: 'center', gap: 1 }}
                        >
                          {getLogLevelIcon(log.level)}
                          <Chip
                            size='sm'
                            variant='soft'
                            color={getLogLevelColor(log.level)}
                          >
                            {log.level || 'unknown'}
                          </Chip>
                        </Box>
                      </td>
                      <td>
                        <Typography
                          level='body2'
                          sx={{ fontFamily: 'monospace' }}
                        >
                          {formatTimestamp(log.timestamp)}
                        </Typography>
                      </td>
                      <td>
                        <Typography
                          level='body2'
                          sx={{ fontFamily: 'monospace' }}
                        >
                          {truncateText(log.resourceId, 20)}
                        </Typography>
                      </td>
                      <td>
                        <Typography
                          level='body2'
                          sx={{ fontFamily: 'monospace' }}
                        >
                          {truncateText(log.traceId, 12)}
                        </Typography>
                      </td>
                      <td>
                        <Typography level='body2'>
                          {truncateText(log.message, 80)}
                        </Typography>
                      </td>
                      <td>
                        <Tooltip title='Copy log data'>
                          <IconButton
                            size='sm'
                            variant='plain'
                            onClick={e => {
                              e.stopPropagation();
                              copyLogData(log);
                            }}
                          >
                            <ContentCopy />
                          </IconButton>
                        </Tooltip>
                      </td>
                    </tr>

                    {/* Expanded Details Row */}
                    {isExpanded && (
                      <tr>
                        <td colSpan={7}>
                          <Box
                            sx={{
                              p: 2,
                              bgcolor: 'background.level1',
                              borderTop: '1px solid',
                              borderColor: 'divider'
                            }}
                          >
                            <Grid container spacing={2}>
                              {/* Full Message */}
                              <Grid xs={12}>
                                <Typography
                                  level='body2'
                                  sx={{ fontWeight: 'bold', mb: 1 }}
                                >
                                  Full Message:
                                </Typography>
                                <Box
                                  sx={{
                                    p: 2,
                                    bgcolor: 'background.surface',
                                    borderRadius: 'sm',
                                    border: '1px solid',
                                    borderColor: 'divider'
                                  }}
                                >
                                  <Typography
                                    level='body2'
                                    sx={{
                                      fontFamily: 'monospace',
                                      whiteSpace: 'pre-wrap'
                                    }}
                                  >
                                    {log.message || 'No message available'}
                                  </Typography>
                                </Box>
                              </Grid>

                              {/* Additional Fields */}
                              <Grid xs={12} md={6}>
                                <Typography
                                  level='body2'
                                  sx={{ fontWeight: 'bold', mb: 1 }}
                                >
                                  Additional Details:
                                </Typography>
                                <Box sx={{ space: 1 }}>
                                  {log.spanId && (
                                    <Box sx={{ mb: 1 }}>
                                      <Typography
                                        level='body3'
                                        sx={{ color: 'text.secondary' }}
                                      >
                                        Span ID:
                                      </Typography>
                                      <Typography
                                        level='body2'
                                        sx={{ fontFamily: 'monospace' }}
                                      >
                                        {log.spanId}
                                      </Typography>
                                    </Box>
                                  )}
                                  {log.commit && (
                                    <Box sx={{ mb: 1 }}>
                                      <Typography
                                        level='body3'
                                        sx={{ color: 'text.secondary' }}
                                      >
                                        Commit:
                                      </Typography>
                                      <Typography
                                        level='body2'
                                        sx={{ fontFamily: 'monospace' }}
                                      >
                                        {log.commit}
                                      </Typography>
                                    </Box>
                                  )}
                                </Box>
                              </Grid>

                              {/* Metadata */}
                              {log.metadata &&
                                Object.keys(log.metadata).length > 0 && (
                                  <Grid xs={12} md={6}>
                                    <Typography
                                      level='body2'
                                      sx={{ fontWeight: 'bold', mb: 1 }}
                                    >
                                      Metadata:
                                    </Typography>
                                    <Box
                                      sx={{
                                        p: 2,
                                        bgcolor: 'background.surface',
                                        borderRadius: 'sm',
                                        border: '1px solid',
                                        borderColor: 'divider'
                                      }}
                                    >
                                      <pre
                                        style={{
                                          margin: 0,
                                          fontSize: '0.875rem',
                                          fontFamily: 'monospace'
                                        }}
                                      >
                                        {JSON.stringify(log.metadata, null, 2)}
                                      </pre>
                                    </Box>
                                  </Grid>
                                )}
                            </Grid>
                          </Box>
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </Table>
        </Sheet>

        {/* Pagination Controls */}
        {totalPages > 1 && (
          <Box
            sx={{
              mt: 3,
              pt: 2,
              borderTop: '1px solid',
              borderColor: 'divider'
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 2
              }}
            >
              {/* Page Size Selector */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography level='body2' sx={{ color: 'text.secondary' }}>
                  Show:
                </Typography>
                <Select
                  value={pageSize}
                  onChange={(e, value) => onPageSizeChange(value)}
                  size='sm'
                  sx={{ minWidth: 80 }}
                >
                  <Option value={2}>2</Option>
                  <Option value={10}>10</Option>
                  <Option value={25}>25</Option>
                  <Option value={50}>50</Option>
                  <Option value={100}>100</Option>
                  <Option value={250}>250</Option>
                  <Option value={500}>500</Option>
                </Select>
                <Typography level='body2' sx={{ color: 'text.secondary' }}>
                  per page
                </Typography>
              </Box>

              {/* Pagination Info */}
              <Typography level='body2' sx={{ color: 'text.secondary' }}>
                Page {currentPage} of {totalPages}
              </Typography>

              {/* Custom Pagination Controls */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <IconButton
                  size='sm'
                  variant='outlined'
                  disabled={currentPage === 1}
                  onClick={() => onPageChange(1)}
                  title='First page'
                >
                  <FirstPage />
                </IconButton>
                <IconButton
                  size='sm'
                  variant='outlined'
                  disabled={currentPage === 1}
                  onClick={() => onPageChange(currentPage - 1)}
                  title='Previous page'
                >
                  <NavigateBefore />
                </IconButton>

                {/* Page Numbers */}
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                  {getPageNumbers().map((page, index) => (
                    <React.Fragment key={index}>
                      {page === '...' ? (
                        <Typography
                          level='body2'
                          sx={{
                            px: 1,
                            py: 0.5,
                            color: 'text.secondary',
                            alignSelf: 'center'
                          }}
                        >
                          ...
                        </Typography>
                      ) : (
                        <Button
                          size='sm'
                          variant={currentPage === page ? 'solid' : 'outlined'}
                          color={currentPage === page ? 'primary' : 'neutral'}
                          onClick={() => onPageChange(page)}
                          sx={{ minWidth: 32, height: 32 }}
                        >
                          {page}
                        </Button>
                      )}
                    </React.Fragment>
                  ))}
                </Box>

                <IconButton
                  size='sm'
                  variant='outlined'
                  disabled={currentPage === totalPages}
                  onClick={() => onPageChange(currentPage + 1)}
                  title='Next page'
                >
                  <NavigateNext />
                </IconButton>
                <IconButton
                  size='sm'
                  variant='outlined'
                  disabled={currentPage === totalPages}
                  onClick={() => onPageChange(totalPages)}
                  title='Last page'
                >
                  <LastPage />
                </IconButton>
              </Box>
            </Box>
          </Box>
        )}

        {/* Footer */}
        <Box
          sx={{
            mt: 3,
            pt: 2,
            borderTop: '1px solid',
            borderColor: 'divider',
            textAlign: 'center'
          }}
        >
          <Typography level='body2' sx={{ color: 'text.secondary' }}>
            Click on any log entry to expand and view full details
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default LogsViewer;
