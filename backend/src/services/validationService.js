class ValidationService {
  constructor() {
    this.validLevels = ['error', 'warn', 'info', 'debug'];
    this.requiredFields = ['level', 'message', 'resourceId', 'timestamp', 'traceId', 'spanId', 'commit', 'metadata'];
  }

  validateLogSchema(logData) {
    // Check if all required fields exist
    for (const field of this.requiredFields) {
      if (!(field in logData)) {
        return { valid: false, error: `Missing required field: ${field}` };
      }
    }

    // Validate level field
    if (!this.validLevels.includes(logData.level)) {
      return { 
        valid: false, 
        error: `Invalid level. Must be one of: ${this.validLevels.join(', ')}` 
      };
    }

    // Validate timestamp format (ISO 8601)
    if (!this.isValidTimestamp(logData.timestamp)) {
      return { 
        valid: false, 
        error: 'Invalid timestamp format. Must be ISO 8601 format' 
      };
    }

    // Validate that metadata is an object
    if (typeof logData.metadata !== 'object' || logData.metadata === null) {
      return { 
        valid: false, 
        error: 'Metadata must be an object' 
      };
    }

    return { valid: true };
  }

  isValidTimestamp(timestamp) {
    const timestampRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;
    return timestampRegex.test(timestamp);
  }

  validateQueryParameters(queryParams) {
    const validParams = {};
    const allowedParams = [
      'level', 'message', 'resourceId', 'startTimestamp', 
      'endTimestamp', 'traceId', 'spanId', 'commit'
    ];

    for (const [key, value] of Object.entries(queryParams)) {
      if (allowedParams.includes(key) && value !== undefined && value !== '') {
        validParams[key] = value;
      }
    }

    return validParams;
  }
}

module.exports = ValidationService;
