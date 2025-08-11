const Logger = require('../utils/logger');
const ErrorHandler = require('../middleware/errorHandler');

class LogController {
  constructor(logIngestionService, logRetrievalService) {
    this.logIngestionService = logIngestionService;
    this.logRetrievalService = logRetrievalService;
  }

  ingestLog = ErrorHandler.asyncHandler(async (req, res) => {
    const logData = req.body;
    Logger.info('Ingesting log entry', { traceId: logData.traceId, level: logData.level });
    
    const result = await this.logIngestionService.ingestLog(logData);
    Logger.info('Log ingested successfully', { traceId: result.traceId });
    
    res.status(201).json(result);
  });

  getLogs = ErrorHandler.asyncHandler(async (req, res) => {
    Logger.info('Retrieving logs', { filters: req.query });
    
    const logs = await this.logRetrievalService.getLogsWithFilters(req.query);
    Logger.info('Logs retrieved successfully', { count: logs.length });
    
    res.status(200).json(logs);
  });

  getLogsSummary = ErrorHandler.asyncHandler(async (req, res) => {
    Logger.info('Retrieving logs summary');
    
    const summary = await this.logRetrievalService.getLogsSummary();
    Logger.info('Logs summary retrieved successfully', { totalLogs: summary.total });
    
    res.status(200).json(summary);
  });

  getHealth = ErrorHandler.asyncHandler(async (req, res) => {
    Logger.debug('Health check requested');
    
    res.status(200).json({ 
      status: 'OK', 
      timestamp: new Date().toISOString(),
      uptime: process.uptime()
    });
  });
}

module.exports = LogController;
