const axios = require('axios');

async function testAdminLogin() {
  try {
    console.log('Testing admin login...');
    
    const response = await axios.post('http://localhost:5000/api/admin/auth/login', {
      email: 'admin@example.com',
      password: 'admin123'
    });
    
    console.log('Admin login response:', response.data);
    
  } catch (error) {
    console.error('Admin login error:', error.response?.data || error.message);
  }
}

testAdminLogin();