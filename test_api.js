const axios = require('axios');

async function testAPI() {
  try {
    console.log('Testing authentication endpoints...');
    
    // Test login endpoint
    const loginResponse = await axios.post('http://localhost:5000/api/auth', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    console.log('Login response:', loginResponse.data);
    
    // Test user registration if login fails
    if (loginResponse.status !== 200) {
      console.log('Login failed, trying registration...');
      const registerResponse = await axios.post('http://localhost:5000/api/users', {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });
      console.log('Registration response:', registerResponse.data);
    }
    
  } catch (error) {
    console.error('API Test Error:', error.response?.data || error.message);
  }
}

testAPI();