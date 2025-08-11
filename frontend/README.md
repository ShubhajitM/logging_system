# Log Explorer - React Frontend

React frontend for a logging system with search, filter, and analysis capabilities

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Docker (optional, for containerized deployment)

### Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm start
   ```
   
   The app will be available at [http://localhost:3000](http://localhost:3000)

## 🐳 Docker Image build

1. **Build and run manually**
   ```bash
   # Build the image
   docker build -t log-explorer-frontend .
   
   # Run the container
   docker run -p 3000:3000 log-explorer-frontend
   ```

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/                    # Source code
│   ├── components/         # React components
│   ├── config/            # Configuration files
│   ├── hooks/             # Custom React hooks
│   ├── styles/            # CSS and styling
│   └── utils/             # Utility functions
├── .env                    # Environment template
├── Dockerfile             # Production Docker image
└── README.md              # This file
```