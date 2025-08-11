const axios = require('axios');

const BASE_URL = 'http://localhost:8000';

// Sample log entries for testing
const sampleLogs = [
  {
    level: "error",
    message: "Failed to connect to database",
    resourceId: "server-1234",
    timestamp: "2023-09-15T08:00:00Z",
    traceId: "abc-xyz-123",
    spanId: "span-456",
    commit: "5e5342f",
    metadata: {
      parentResourceId: "server-5678",
      retryCount: 3
    }
  },
  {
    level: "info",
    message: "User authentication successful",
    resourceId: "auth-service-001",
    timestamp: "2023-09-15T08:01:00Z",
    traceId: "def-uvw-456",
    spanId: "span-789",
    commit: "7f8a9b1",
    metadata: {
      userId: "user-123",
      sessionId: "sess-456"
    }
  },
  {
    level: "warn",
    message: "High memory usage detected",
    resourceId: "monitor-001",
    timestamp: "2023-09-15T08:02:00Z",
    traceId: "ghi-rst-789",
    spanId: "span-012",
    commit: "9c0d1e2",
    metadata: {
      memoryUsage: "85%",
      threshold: "80%"
    }
  },
  {
    level: "debug",
    message: "Processing request parameters",
    resourceId: "api-gateway-001",
    timestamp: "2023-09-15T08:03:00Z",
    traceId: "jkl-mno-012",
    spanId: "span-345",
    commit: "3f4g5h6",
    metadata: {
      requestId: "req-789",
      method: "POST"
    }
  }
];

async function testHealthEndpoint() {
  try {
    console.log('Testing health endpoint...');
    const response = await axios.get(`${BASE_URL}/health`);
    console.log('✅ Health check passed:', response.data);
    return true;
  } catch (error) {
    console.error('❌ Health check failed:', error.message);
    return false;
  }
}

async function testLogIngestion() {
  try {
    console.log('\nTesting log ingestion...');
    
    for (let i = 0; i < sampleLogs.length; i++) {
      const log = sampleLogs[i];
      console.log(`Ingesting log ${i + 1}/${sampleLogs.length}: ${log.level} - ${log.message}`);
      
      const response = await axios.post(`${BASE_URL}/logs`, log);
      console.log(`✅ Log ${i + 1} ingested successfully (ID: ${response.data.traceId})`);
    }
    
    return true;
  } catch (error) {
    console.error('Log ingestion failed:', error.response?.data || error.message);
    return false;
  }
}

async function testLogRetrieval() {
  try {
    console.log('\nTesting log retrieval...');
    
    // Test 1: Get all logs
    console.log('1. Getting all logs...');
    const allLogsResponse = await axios.get(`${BASE_URL}/logs`);
    console.log(`✅ Retrieved ${allLogsResponse.data.length} logs`);
    
    // Test 2: Filter by level
    console.log('2. Filtering by level "error"...');
    const errorLogsResponse = await axios.get(`${BASE_URL}/logs?level=error`);
    console.log(`✅ Retrieved ${errorLogsResponse.data.length} error logs`);
    
    // Test 3: Filter by message (full-text search)
    console.log('3. Searching for "database" in messages...');
    const databaseLogsResponse = await axios.get(`${BASE_URL}/logs?message=database`);
    console.log(`✅ Retrieved ${databaseLogsResponse.data.length} logs containing "database"`);
    
    // Test 4: Filter by resourceId
    console.log('4. Filtering by resourceId "server-1234"...');
    const resourceLogsResponse = await axios.get(`${BASE_URL}/logs?resourceId=server-1234`);
    console.log(`✅ Retrieved ${resourceLogsResponse.data.length} logs for resource "server-1234"`);
    
    // Test 5: Combined filters
    console.log('5. Combined filters: level=info AND message=authentication...');
    const combinedResponse = await axios.get(`${BASE_URL}/logs?level=info&message=authentication`);
    console.log(`Retrieved ${combinedResponse.data.length} logs with combined filters`);
    
    return true;
  } catch (error) {
    console.error('Log retrieval failed:', error.response?.data || error.message);
    return false;
  }
}

async function testInvalidLog() {
  try {
    console.log('\nTesting invalid log validation...');
    
    const invalidLog = {
      level: "invalid_level",
      message: "This should fail validation",
      resourceId: "test-001",
      timestamp: "invalid-timestamp",
      traceId: "test-123",
      spanId: "span-001",
      commit: "abc123",
      metadata: "not-an-object"
    };
    
    try {
      await axios.post(`${BASE_URL}/logs`, invalidLog);
      console.log('❌ Invalid log was accepted (should have been rejected)');
      return false;
    } catch (error) {
      if (error.response?.status === 400) {
        console.log('✅ Invalid log correctly rejected with 400 status');
        console.log('Error message:', error.response.data.error);
        return true;
      } else {
        console.log('❌ Unexpected error response:', error.response?.status);
        return false;
      }
    }
  } catch (error) {
    console.error('❌ Invalid log test failed:', error.message);
    return false;
  }
}

async function runAllTests() {
  console.log('🚀 Starting API Tests...\n');
  
  const results = [];
  
  results.push(await testHealthEndpoint());
  results.push(await testLogIngestion());
  results.push(await testLogRetrieval());
  results.push(await testInvalidLog());
  
  console.log('\n📊 Test Results Summary:');
  const passed = results.filter(r => r).length;
  const total = results.length;
  console.log(`Passed: ${passed}/${total}`);
  
  if (passed === total) {
    console.log('🎉 All tests passed! The backend API is working correctly.');
  } else {
    console.log('❌ Some tests failed. Please check the backend server.');
  }
}

// Check if axios is available, if not, provide instructions
try {
  require('axios');
  runAllTests();
} catch (error) {
  console.log('❌ Axios not found. Please install it first:');
  console.log('npm install axios');
  console.log('\nThen run: node test-api.js');
}
