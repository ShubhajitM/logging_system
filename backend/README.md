# Logging System Backend

A Node.js/Express backend API for a logging system that uses a single JSON file as its database, as specified in the requirements.

## Technology Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Single JSON file storage using `node-json-db` library
- **Data Persistence**: File system-based storage (no external databases)

## 🏗️ Architecture Overview

The backend enabled log ingestion and retrieval

```
backend/
├── src/
│   ├── config/                    # Configuration and dependency injection
│   │   ├── database.js           # Database configuration
│   │   └── container.js          # Dependency injection container
│   ├── controllers/               # HTTP request handlers
│   │   └── logController.js      # Enhanced controller with both services
│   ├── services/                  # Business logic layer (SEPARATED)
│   │   ├── logIngestionService.js # Handles log ingestion operations
│   │   ├── logRetrievalService.js # Handles log retrieval and filtering
│   │   └── validationService.js  # Input validation logic
│   ├── database/                  # Data access layer
│   │   └── logRepository.js      # Data persistence operations
│   ├── middleware/                # Express middleware
│   │   └── errorHandler.js       # Error handling middleware
│   ├── routes/                    # Route definitions
│   │   └── logRoutes.js          # Enhanced routes with new endpoints
│   ├── utils/                     # Utility functions
│   │   └── logger.js             # Centralized logging
│   └── server.js                  # Main application entry point
├── package.json
└── README.md
```

## 🔧 Key Architectural Improvements

### 1. **Service Separation**
- **LogIngestionService**: Handles all log ingestion operations
- **LogRetrievalService**: Handles all log retrieval and filtering operations
- **ValidationService**: Shared validation logic between services

### 2. **Single Responsibility Principle**
- Each service has one clear, focused responsibility
- Easier to understand, test, and maintain
- Better code organization and readability

### 3. **Enhanced Functionality**
- Bulk log ingestion support
- Advanced search capabilities
- Log summary and analytics
- Specialized endpoints for common operations

## Data Persistence Implementation

This application uses a single JSON file as its database, as explicitly required by the assignment. The implementation uses the `node-json-db` library for convenience in reading from and writing to the JSON file.


## Log Data Schema

All log entries must conform to the following JSON schema:

| Field | Type | Description | Required |
|-------|------|-------------|----------|
| `level` | String | The severity level of the log. Must be one of: error, warn, info, debug | Yes |
| `message` | String | The primary log message. This field will be the target of full-text searches | Yes |
| `resourceId` | String | The identifier of the resource that generated the log | Yes |
| `timestamp` | String | The ISO 8601 formatted timestamp indicating when the log event occurred | Yes |
| `traceId` | String | A unique identifier used to correlate logs from a single request or transaction | Yes |
| `spanId` | String | A unique identifier for a specific operation or "span" within a trace | Yes |
| `commit` | String | The git commit hash of the code version that generated the log | Yes |
| `metadata` | Object | A nested JSON object containing additional, unstructured context relevant to the log entry | Yes |

### Example Log Entry

```json
{
  "level": "error",
  "message": "Failed to connect to database",
  "resourceId": "server-1234",
  "timestamp": "2023-09-15T08:00:00Z",
  "traceId": "abc-xyz-123",
  "spanId": "span-456",
  "commit": "5e5342f",
  "metadata": {
    "parentResourceId": "server-5678"
  }
}
```

## API Endpoints

### POST /logs
Ingests a single log entry and persists it to the JSON file database.

**Request Body**: A single JSON object that strictly conforms to the Log Data Schema defined above.

**Success Response**: 
- Status: 201 Created
- Body: The log object that was successfully created and stored

**Error Responses**:
- Status: 400 Bad Request - if the request body is missing, malformed, or fails schema validation
- Status: 500 Internal Server Error - for any other server-side failure during processing or persistence

Example
```sh
   curl --location 'http://localhost:8000/logs' \
   --header 'Content-Type: application/json' \
   --data '  {
      "level": "info",
      "message": "Error Occurred",
      "resourceId": "server-1234",
      "timestamp": "2023-09-15T09:00:00Z",
      "traceId": "abc-xyz-123",
      "spanId": "span-456",
      "commit": "5e5342f",
      "metadata": {
         "parentResourceId": "server-5678",
         "retryCount": 3
      }
   }
   '
```

### GET /logs
Retrieves a list of log entries with optional filtering.

**Query Parameters** (all optional):
- `level` (string): Filter by log level
- `message` (string): Full-text search in log messages
- `resourceId` (string): Filter by resource ID
- `startTimestamp` (ISO 8601 string): Filter logs from this timestamp onwards
- `endTimestamp` (ISO 8601 string): Filter logs up to this timestamp
- `traceId` (string): Filter by trace ID
- `spanId` (string): Filter by span ID
- `commit` (string): Filter by commit hash

**Features**:
- All filters are combinable using AND logic
- Full-text search is case-insensitive
- Results are sorted in reverse chronological order by timestamp
- Returns empty array if no logs match the criteria


Example:
```sh
curl --location 'http://localhost:3001/logs?message=%20DataBase&resourceId=server-1234&startTime=2023-09-15T08%3A00%3A00Z&endTime=2023-09-15T10%3A00%3A00Z'

```
**Success Response**:
- Status: 200 OK
- Body: JSON array of log objects that match all applied filter criteria

**Error Response**:
- Status: 500 Internal Server Error - for any server-side failure during data retrieval or filtering

### GET /health
Health check endpoint to verify the server is running.

**Response**:
- Status: 200 OK
- Body: `{"status": "OK", "timestamp": "..."}`

## Installation and Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```

3. **Start the production server**:
   ```bash
   npm start
   ```

The server will start on port 8000 by default. You can change this by setting the `PORT` environment variable.

## 🐳 Docker Image build

1. **Build and run manually**
   ```bash
   # Build the image
   docker build -t log-explorer-backend .
   
   # Run the container
   docker run -p 8000:8000 log-explorer-baekend
   ```

## CORS Configuration

The backend is configured with CORS enabled to allow frontend applications to communicate with the API.

## Error Handling

- Comprehensive input validation for all log entries
- Proper HTTP status codes for different error scenarios
- Detailed error messages for debugging
- Graceful handling of missing or corrupted data files
