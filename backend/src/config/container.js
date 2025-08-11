const LogRepository = require('../database/logRepository');
const ValidationService = require('../services/validationService');
const LogIngestionService = require('../services/logIngestionService');
const LogRetrievalService = require('../services/logRetrievalService');
const LogController = require('../controllers/logController');

class Container {
  constructor() {
    this.services = new Map();
    this.initializeServices();
  }

  initializeServices() {
    // Register services in dependency order
    this.services.set('logRepository', new LogRepository());
    this.services.set('validationService', new ValidationService());
    
    // Services with dependencies
    this.services.set('logIngestionService', new LogIngestionService(
      this.services.get('logRepository'),
      this.services.get('validationService')
    ));
    
    this.services.set('logRetrievalService', new LogRetrievalService(
      this.services.get('logRepository'),
      this.services.get('validationService')
    ));
    
    this.services.set('logController', new LogController(
      this.services.get('logIngestionService'),
      this.services.get('logRetrievalService')
    ));
  }

  get(serviceName) {
    if (!this.services.has(serviceName)) {
      throw new Error(`Service '${serviceName}' not found in container`);
    }
    return this.services.get(serviceName);
  }

  getAllServices() {
    return Object.fromEntries(this.services);
  }
}

module.exports = Container;
