const dbConfig = require('../config/database');

class LogRepository {
  constructor() {
    this.db = dbConfig.getInstance();
  }

  async getAllLogs() {
    try {
      // Get the logs array from the database
      const data = await this.db.getData('/logs');
      
      // Ensure we return an array
      if (Array.isArray(data)) {
        return data;
      } else if (data && Array.isArray(data.logs)) {
        return data.logs;
      } else {
        return [];
      }
    } catch (error) {
      console.error('Error getting logs:', error);
      return [];
    }
  }

  async saveLogs(logs) {
    try {
      // Ensure logs is an array
      if (!Array.isArray(logs)) {
        throw new Error('Logs must be an array');
      }
      
      await this.db.push('/logs', logs);
      return true;
    } catch (error) {
      throw new Error(`Failed to save logs: ${error.message}`);
    }
  }

  async addLog(logData) {
    try {
      const existingLogs = await this.getAllLogs();
      const updatedLogs = [...existingLogs, logData];
      await this.saveLogs(updatedLogs);
      return logData;
    } catch (error) {
      throw new Error(`Failed to add log: ${error.message}`);
    }
  }

  async addLogs(logsArray) {
    try {
      const existingLogs = await this.getAllLogs();
      const updatedLogs = [...existingLogs, ...logsArray];
      await this.saveLogs(updatedLogs);
      return logsArray;
    } catch (error) {
      throw new Error(`Failed to add logs: ${error.message}`);
    }
  }

  async clearLogs() {
    try {
      await this.db.push('/logs', []);
      return true;
    } catch (error) {
      throw new Error(`Failed to clear logs: ${error.message}`);
    }
  }

  async getLogsCount() {
    try {
      const logs = await this.getAllLogs();
      return logs.length;
    } catch (error) {
      return 0;
    }
  }
}

module.exports = LogRepository;
