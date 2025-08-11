const { JsonDB } = require('node-json-db');
const { Config } = require('node-json-db/dist/lib/JsonDBConfig');

class DatabaseConfig {
  constructor() {
    this.db = null;
  }

  initialize() {
    if (!this.db) {
      this.db = new JsonDB(new Config('logs', true, false, '/'));
    }
    return this.db;
  }

  getInstance() {
    if (!this.db) {
      this.initialize();
    }
    return this.db;
  }
}

module.exports = new DatabaseConfig();
