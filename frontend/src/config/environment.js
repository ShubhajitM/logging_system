// Environment configuration
const config = {
  // API Configuration
  API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8000',
  API_TIMEOUT: parseInt(process.env.REACT_APP_API_TIMEOUT) || 10000
};

// Helper function to get full API URL
export const getApiUrl = endpoint => {
  return `${config.API_BASE_URL}${endpoint}`;
};

// Helper function to get API timeout
export const getApiTimeout = () => {
  return config.API_TIMEOUT;
};

export default config;
