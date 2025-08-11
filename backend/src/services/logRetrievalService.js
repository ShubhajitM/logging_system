class LogRetrievalService {
  constructor(logRepository, validationService) {
    this.logRepository = logRepository;
    this.validationService = validationService;
  }

  async getLogs(filters = {}) {
    // Get all logs from repository
    const logs = await this.logRepository.getAllLogs();
    
    // Ensure logs is an array
    if (!Array.isArray(logs)) {
      console.error('Logs is not an array:', typeof logs, logs);
      return [];
    }
    
    // Apply filters if any
    let filteredLogs = logs;
    if (Object.keys(filters).length > 0) {
      filteredLogs = this.filterLogs(logs, filters);
    }

    // Sort by timestamp in reverse chronological order
    return this.sortLogsByTimestamp(filteredLogs);
  }

  async getLogsWithFilters(queryParams) {
    const validatedFilters = this.validationService.validateQueryParameters(queryParams);
    return await this.getLogs(validatedFilters);
  }

  async getLogsByLevel(level) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => log.level === level);
  }

  async getLogsByResourceId(resourceId) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => log.resourceId === resourceId);
  }

  async getLogsByTimeRange(startTime, endTime) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => {
      const logTime = new Date(log.timestamp);
      const start = new Date(startTime);
      const end = new Date(endTime);
      return logTime >= start && logTime <= end;
    });
  }

  async searchLogsByMessage(searchTerm) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => 
      log.message.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }

  async getLogsByTraceId(traceId) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => log.traceId === traceId);
  }

  async getLogsByCommit(commit) {
    const logs = await this.logRepository.getAllLogs();
    if (!Array.isArray(logs)) return [];
    return logs.filter(log => log.commit === commit);
  }

  async getLogsSummary() {
    const logs = await this.logRepository.getAllLogs();
    
    if (!Array.isArray(logs)) {
      return {
        total: 0,
        byLevel: {},
        byResource: {},
        recentActivity: []
      };
    }
    
    const summary = {
      total: logs.length,
      byLevel: {},
      byResource: {},
      recentActivity: []
    };

    // Count by level
    logs.forEach(log => {
      summary.byLevel[log.level] = (summary.byLevel[log.level] || 0) + 1;
    });

    // Count by resource
    logs.forEach(log => {
      summary.byResource[log.resourceId] = (summary.byResource[log.resourceId] || 0) + 1;
    });

    // Get recent activity (last 10 logs)
    summary.recentActivity = logs
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 10);

    return summary;
  }

  filterLogs(logs, filters) {
    // Ensure logs is an array
    if (!Array.isArray(logs)) {
      console.error('filterLogs: logs is not an array:', typeof logs);
      return [];
    }

    return logs.filter(log => {
      // Apply level filter
      if (filters.level && log.level !== filters.level) {
        return false;
      }

      // Apply message filter (full-text search)
      if (filters.message && !log.message.toLowerCase().includes(filters.message.toLowerCase())) {
        return false;
      }

      // Apply resourceId filter
      if (filters.resourceId && log.resourceId !== filters.resourceId) {
        return false;
      }

      // Apply timestamp range filter
      if (filters.startTimestamp) {
        const startTime = new Date(filters.startTimestamp);
        const logTime = new Date(log.timestamp);
        if (logTime < startTime) {
          return false;
        }
      }

      if (filters.endTimestamp) {
        const endTime = new Date(filters.endTimestamp);
        const logTime = new Date(log.timestamp);
        if (logTime > endTime) {
          return false;
        }
      }

      // Apply traceId filter
      if (filters.traceId && log.traceId !== filters.traceId) {
        return false;
      }

      // Apply spanId filter
      if (filters.spanId && log.spanId !== filters.spanId) {
        return false;
      }

      // Apply commit filter
      if (filters.commit && log.commit !== filters.commit) {
        return false;
      }

      return true;
    });
  }

  sortLogsByTimestamp(logs) {
    if (!Array.isArray(logs)) return [];
    return logs.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  }
}

module.exports = LogRetrievalService;
