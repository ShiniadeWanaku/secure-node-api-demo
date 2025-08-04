#!/usr/bin/env node

/**
 * Simple API test script
 * Tests all the main endpoints of the secure API
 */

const BASE_URL = 'http://localhost:3000';

// Helper function to make HTTP requests
async function makeRequest(url, options = {}) {
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });

    const data = await response.json();
    return { status: response.status, data };
  } catch (error) {
    console.error(`Error making request to ${url}:`, error.message);
    return { status: 0, data: { error: error.message } };
  }
}

async function testAPI() {
  console.log('🧪 Testing Secure Node.js API\n');

  // Test 1: Health check
  console.log('1️⃣ Testing health check...');
  const health = await makeRequest(`${BASE_URL}/health`);
  console.log(`   Status: ${health.status}`);
  console.log(`   Response:`, health.data);
  console.log('');

  // Test 2: Register a new user
  console.log('2️⃣ Testing user registration...');
  const registerData = {
    username: 'testuser',
    email: 'test@example.com',
    password: 'password123'
  };
  
  const register = await makeRequest(`${BASE_URL}/api/v1/auth/register`, {
    method: 'POST',
    body: JSON.stringify(registerData)
  });
  console.log(`   Status: ${register.status}`);
  console.log(`   Response:`, register.data);
  console.log('');

  // Test 3: Login with admin user
  console.log('3️⃣ Testing login with default admin...');
  const loginData = {
    username: 'admin',
    password: 'password123'
  };
  
  const login = await makeRequest(`${BASE_URL}/api/v1/auth/login`, {
    method: 'POST',
    body: JSON.stringify(loginData)
  });
  console.log(`   Status: ${login.status}`);
  console.log(`   Response:`, login.data);
  
  if (login.status !== 200) {
    console.log('❌ Login failed, cannot continue with protected route tests');
    return;
  }
  
  const token = login.data.token;
  console.log('');

  // Test 4: Access protected profile
  console.log('4️⃣ Testing protected profile endpoint...');
  const profile = await makeRequest(`${BASE_URL}/api/v1/protected/profile`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  console.log(`   Status: ${profile.status}`);
  console.log(`   Response:`, profile.data);
  console.log('');

  // Test 5: Access protected data
  console.log('5️⃣ Testing protected data endpoint...');
  const data = await makeRequest(`${BASE_URL}/api/v1/protected/data`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  console.log(`   Status: ${data.status}`);
  console.log(`   Response:`, data.data);
  console.log('');

  // Test 6: Test admin endpoint
  console.log('6️⃣ Testing admin endpoint...');
  const admin = await makeRequest(`${BASE_URL}/api/v1/protected/admin`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  console.log(`   Status: ${admin.status}`);
  console.log(`   Response:`, admin.data);
  console.log('');

  // Test 7: Test without authentication
  console.log('7️⃣ Testing protected endpoint without token...');
  const noAuth = await makeRequest(`${BASE_URL}/api/v1/protected/profile`);
  console.log(`   Status: ${noAuth.status}`);
  console.log(`   Response:`, noAuth.data);
  console.log('');

  console.log('✅ API testing completed!');
}

// Check if fetch is available (Node.js 18+)
if (typeof fetch === 'undefined') {
  console.log('❌ This test script requires Node.js 18+ (fetch API)');
  console.log('Run: npm install node-fetch for older Node.js versions');
  process.exit(1);
}

testAPI().catch(console.error);
