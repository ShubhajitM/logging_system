import axios from 'axios';
import { useState, useEffect, useCallback } from 'react';

import { getApiUrl, getApiTimeout } from '../config/environment';

const useLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(2);

  const fetchLogs = useCallback(async (filters = {}, page = 1, size = 25) => {
    setLoading(true);
    setError(null);

    try {
      // Build query parameters
      const params = {
        page,
        pageSize: size,
        ...filters
      };

      // Remove empty values
      Object.keys(params).forEach(key => {
        if (
          params[key] === '' ||
          params[key] === null ||
          params[key] === undefined
        ) {
          delete params[key];
        }
      });

      const response = await axios.get(getApiUrl('/logs'), {
        params,
        timeout: getApiTimeout()
      });

      // Handle both array and paginated response formats
      if (response.data && typeof response.data === 'object') {
        if (Array.isArray(response.data)) {
          // Simple array response
          setLogs(response.data);
          setTotalCount(response.data.length);
        } else if (response.data.logs && Array.isArray(response.data.logs)) {
          // Paginated response
          setLogs(response.data.logs);
          setTotalCount(
            response.data.totalCount ||
              response.data.total ||
              response.data.logs.length
          );
        } else {
          // Fallback
          setLogs([]);
          setTotalCount(0);
        }
      } else {
        setLogs([]);
        setTotalCount(0);
      }
    } catch (err) {
      console.error('Error fetching logs:', err);
      setError(err.response?.data?.message || 'Failed to fetch logs');
      setLogs([]);
      setTotalCount(0);
    } finally {
      setLoading(false);
    }
  }, []);

  // Handle page change
  const handlePageChange = useCallback(newPage => {
    setCurrentPage(newPage);
  }, []);

  // Handle page size change
  const handlePageSizeChange = useCallback(newSize => {
    setPageSize(newSize);
    setCurrentPage(1); // Reset to first page when changing page size
  }, []);

  // Initial fetch
  useEffect(() => {
    fetchLogs({}, currentPage, pageSize);
  }, [fetchLogs, currentPage, pageSize]);

  return {
    logs,
    loading,
    error,
    totalCount,
    currentPage,
    pageSize,
    fetchLogs,
    onPageChange: handlePageChange,
    onPageSizeChange: handlePageSizeChange
  };
};

export default useLogs;
