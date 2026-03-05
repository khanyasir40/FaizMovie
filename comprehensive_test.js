const axios = require('axios');

async function comprehensiveTest() {
  try {
    console.log('=== COMPREHENSIVE APPLICATION TEST ===\n');
    
    // Test 1: Regular User Registration/Login
    console.log('1. Testing Regular User Authentication...');
    const userRegisterResponse = await axios.post('http://localhost:5000/api/users', {
      name: 'Test User',
      email: 'testuser@example.com',
      password: 'password123'
    });
    console.log('✓ User registration successful');
    
    const userLoginResponse = await axios.post('http://localhost:5000/api/auth', {
      email: 'testuser@example.com',
      password: 'password123'
    });
    const userToken = userLoginResponse.data.token;
    console.log('✓ User login successful\n');
    
    // Test 2: Movie Interactions (Favorites, Watchlist, Ratings)
    console.log('2. Testing Movie Interactions...');
    
    // Add to favorites
    await axios.put('http://localhost:5000/api/users/favorites/550', {}, {
      headers: { 'x-auth-token': userToken }
    });
    console.log('✓ Add to favorites successful');
    
    // Add to watchlist
    await axios.put('http://localhost:5000/api/users/watchlist/550', {}, {
      headers: { 'x-auth-token': userToken }
    });
    console.log('✓ Add to watchlist successful');
    
    // Rate movie
    const ratingResponse = await axios.post('http://localhost:5000/api/users/ratings/550', 
      { rating: 8 }, 
      { headers: { 'x-auth-token': userToken } }
    );
    console.log('✓ Movie rating successful:', ratingResponse.data);
    
    // Test 3: Admin Login
    console.log('\n3. Testing Admin Authentication...');
    const adminLoginResponse = await axios.post('http://localhost:5000/api/admin/auth/login', {
      email: 'admin@example.com',
      password: 'admin123'
    });
    const adminToken = adminLoginResponse.data.token;
    console.log('✓ Admin login successful\n');
    
    // Test 4: Movie API Endpoints
    console.log('4. Testing Movie API Endpoints...');
    
    // Test trending movies
    const trendingResponse = await axios.get('http://localhost:5000/api/movies/trending');
    console.log('✓ Trending movies endpoint working - Found', trendingResponse.data.results?.length || 0, 'movies');
    
    // Test movie details
    const movieDetailResponse = await axios.get('http://localhost:5000/api/movies/550');
    console.log('✓ Movie details endpoint working - Title:', movieDetailResponse.data.title);
    
    // Test 5: User Data Retrieval
    console.log('\n5. Testing User Data Retrieval...');
    const userResponse = await axios.get('http://localhost:5000/api/auth', {
      headers: { 'x-auth-token': userToken }
    });
    console.log('✓ User data retrieval successful - User:', userResponse.data.name);
    
    console.log('\n=== ALL TESTS PASSED SUCCESSFULLY ===');
    console.log('\nApplication is ready for use!');
    console.log('\nCredentials:');
    console.log('- Regular User: testuser@example.com / password123');
    console.log('- Admin User: admin@example.com / admin123');
    
  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
  }
}

comprehensiveTest();