const express = require('express');
const cors = require('cors');

// Import container and routes
const Container = require('./config/container');
const createLogRoutes = require('./routes/logRoutes');
const ErrorHandler = require('./middleware/errorHandler');
const Logger = require('./utils/logger');

class Server {
  constructor() {
    this.app = express();
    this.port = process.env.PORT || 8000;
    this.container = new Container();
    this.setupMiddleware();
    this.setupRoutes();
    this.setupErrorHandling();
  }

  setupMiddleware() {
    // CORS middleware
    this.app.use(cors());
    
    // JSON parsing middleware
    this.app.use(express.json());
    
    // Request logging middleware
    this.app.use((req, res, next) => {
      Logger.info(`${req.method} ${req.path}`, {
        url: req.url,
        method: req.method,
        userAgent: req.get('User-Agent'),
        ip: req.ip
      });
      next();
    });
  }

  setupRoutes() {
    // Get controller from container and create routes
    const logController = this.container.get('logController');
    const logRoutes = createLogRoutes(logController);
    this.app.use('/', logRoutes);
  }

  setupErrorHandling() {
    // 404 handler
    this.app.use(ErrorHandler.notFound);
    
    // Global error handler
    this.app.use(ErrorHandler.handleError);
  }

  start() {
    this.app.listen(this.port, () => {
      Logger.info(`Logging system backend server running on port ${this.port}`);
    });
  }
}

// Create and start server
const server = new Server();
server.start();
