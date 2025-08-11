class LogIngestionService {
  constructor(logRepository, validationService) {
    this.logRepository = logRepository;
    this.validationService = validationService;
  }

  async ingestLog(logData) {
    // Validate log data
    const validation = this.validationService.validateLogSchema(logData);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    // Add log to repository
    return await this.logRepository.addLog(logData);
  }

  async ingestMultipleLogs(logsArray) {
    const results = [];
    const errors = [];

    for (const logData of logsArray) {
      try {
        const result = await this.ingestLog(logData);
        results.push(result);
      } catch (error) {
        errors.push({
          logData,
          error: error.message
        });
      }
    }

    return {
      successful: results,
      failed: errors,
      totalProcessed: logsArray.length,
      successCount: results.length,
      failureCount: errors.length
    };
  }

  async validateLogData(logData) {
    return this.validationService.validateLogSchema(logData);
  }

  async isLogDuplicate(traceId, spanId, timestamp) {
    try {
      const existingLogs = await this.logRepository.getAllLogs();
      return existingLogs.some(log => 
        log.traceId === traceId && 
        log.spanId === spanId && 
        log.timestamp === timestamp
      );
    } catch (error) {
      // If we can't check for duplicates, assume it's not a duplicate
      return false;
    }
  }
}

module.exports = LogIngestionService;
