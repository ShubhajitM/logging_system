const express = require('express');
const LogController = require('../controllers/logController');

function createLogRoutes(logController) {
  const router = express.Router();

  // Health check endpoint
  router.get('/health', (req, res) => logController.getHealth(req, res));

  // Log ingestion endpoints
  router.post('/logs', (req, res) => logController.ingestLog(req, res));

  // Log retrieval endpoints
  router.get('/logs', (req, res) => logController.getLogs(req, res));
  router.get('/logs/summary', (req, res) => logController.getLogsSummary(req, res));

  return router;
}

module.exports = createLogRoutes;
