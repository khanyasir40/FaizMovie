const axios = require('axios');

async function testNumericIds() {
  try {
    console.log('Testing with numeric movie IDs...');
    
    // First login to get token
    const loginResponse = await axios.post('http://localhost:5000/api/auth', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    
    // Test with a numeric ID from trending movies
    const numericMovieId = 1306368;
    
    // Test rating with numeric ID
    console.log(`Testing rating movie ${numericMovieId}...`);
    const ratingResponse = await axios.post(
      `http://localhost:5000/api/users/ratings/${numericMovieId}`, 
      { rating: 9 },
      { headers: { 'x-auth-token': token } }
    );
    
    console.log('Numeric ID Rating response:', ratingResponse.data);
    
    // Test favorites with numeric ID
    console.log(`Testing favorites for movie ${numericMovieId}...`);
    const favoriteResponse = await axios.put(
      `http://localhost:5000/api/users/favorites/${numericMovieId}`,
      {},
      { headers: { 'x-auth-token': token } }
    );
    
    console.log('Numeric ID Favorite response:', favoriteResponse.data);
    
  } catch (error) {
    console.error('Numeric ID Test Error:', error.response?.data || error.message);
  }
}

testNumericIds();