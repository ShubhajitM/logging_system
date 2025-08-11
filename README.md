# Log Ingestion and Querying System

A complete full-stack logging system with React frontend and Node.js backend, designed for efficient log ingestion, storage, and querying with a modern web interface.

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture](#architecture)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Bonus Challenges](#bonus-challenges)
- [Deployment](#-deployment)
- [Additional Documentation](#api-documentation)

## 🏗️ Overview

This system provides a comprehensive solution for log management with:

- **Frontend**: Modern React application with Joy UI for log exploration and filtering
- **Backend**: Node.js API with Express for log ingestion and retrieval
- **Storage**: JSON-based storage with support for structured log data
- **Containerization**: Full Docker support for easy deployment

## 🏛️ Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   React Frontend│    │  Node.js Backend│    │  JSON Storage   │
│   (Port 3000)   │◄──►│   (Port 8000)   │◄──►│   (logs.json)   │
│                 │    │                 │    │                 │
│ • Log Explorer  │    │ • REST API      │    │ • Structured    │
│ • Filtering     │    │ • Log Ingestion │    │   Log Data      │
│ • Pagination    │    │ • Query Engine  │    │                 │
│                 │    │ • Validation    │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

## 🚀 Quick Start

### Prerequisites

- Docker and Docker Compose installed
- Git for cloning the repository

### Full Stack Deployment

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd logging_system
   ```

2. **Start the entire application**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - Backend Health: http://localhost:8000/health

### Individual Service Deployment

```bash
# Start only backend
docker-compose up --build backend

# Start only frontend
docker-compose up --build frontend

# Start in background
docker-compose up -d --build

# View logs
docker-compose logs -f

# Stop all services
docker-compose down
```

## 📁 Project Structure

```
logging_system/
├── frontend/                 # React application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── config/         # Configuration files
│   │   └── styles/         # CSS and styling
│   ├── public/             # Static assets
│   ├── Dockerfile          # Frontend Docker image
│   ├── package.json        # Frontend dependencies
│   └── README.md           # Frontend documentation
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/    # API controllers
│   │   ├── services/       # Business logic
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── database/       # Data access layer
│   │   └── utils/          # Utility functions
│   ├── logs.json           # Sample log data
│   ├── Dockerfile          # Backend Docker image
│   ├── package.json        # Backend dependencies
│   └── README.md           # Backend documentation
├── docker-compose.yml      # Main orchestration file
└── README.md              # This file
```


## Bonus Challenges

This project includes two bonus challenges that demonstrate advanced development practices:

### 1. Containerization 🐳

**Implementation**:
- **Backend Dockerfile**: Multi-stage build with Node.js 18 Alpine, proper security practices, and health checks
- **Frontend Dockerfile**: Nginx-based production build with optimized static file serving
- **Root docker-compose.yml**: Orchestrates both services with proper networking, volumes, and environment configuration
- **Single Command Deployment**: `docker-compose up -d` builds and runs the entire application

**Benefits**:
- Consistent development and production environments
- Easy deployment across different systems
- Isolated service dependencies
- Scalable architecture ready for production

### 2. Unit Testing 🧪
    **Add meaningful unit tests for critical application logic, specifically the backend filtering function with tests covering various combinations of filters.**

## 📖 Additional Documentation

- **[Backend Documentation](./backend/README.md)** - Detailed backend API documentation, architecture, and development guide
- **[Frontend Documentation](./frontend/README.md)** - React application documentation, component guide, and UI/UX details

## 🚀 Deployment

- #### Build and run in production mode
```bash
# Build and Start Services in background
docker-compose up -d
# View logs
docker-compose logs -f
# Stop all services
docker-compose down
```