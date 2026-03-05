const axios = require('axios');

async function testMovieEndpoints() {
  try {
    console.log('Testing movie interaction endpoints...');
    
    // First login to get token
    const loginResponse = await axios.post('http://localhost:5000/api/auth', {
      email: 'test@example.com',
      password: 'password123'
    });
    
    const token = loginResponse.data.token;
    console.log('Got auth token:', token.substring(0, 20) + '...');
    
    // Test rating a movie
    console.log('Testing movie rating...');
    const ratingResponse = await axios.post(
      'http://localhost:5000/api/users/ratings/550', 
      { rating: 8 },
      { headers: { 'x-auth-token': token } }
    );
    
    console.log('Rating response:', ratingResponse.data);
    
    // Test adding to favorites
    console.log('Testing add to favorites...');
    const favoriteResponse = await axios.put(
      'http://localhost:5000/api/users/favorites/550',
      {},
      { headers: { 'x-auth-token': token } }
    );
    
    console.log('Favorite response:', favoriteResponse.data);
    
    // Test adding to watchlist
    console.log('Testing add to watchlist...');
    const watchlistResponse = await axios.put(
      'http://localhost:5000/api/users/watchlist/550',
      {},
      { headers: { 'x-auth-token': token } }
    );
    
    console.log('Watchlist response:', watchlistResponse.data);
    
  } catch (error) {
    console.error('Movie API Test Error:', error.response?.data || error.message);
  }
}

testMovieEndpoints();