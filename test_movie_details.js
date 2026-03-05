const axios = require('axios');

async function testMovieDetails() {
  try {
    console.log('Testing movie details endpoint...');
    
    const response = await axios.get('http://localhost:5000/api/movies/550');
    console.log('Movie details response received');
    console.log('Movie title:', response.data.title);
    console.log('Movie ID:', response.data.tmdbId || response.data.id);
    
    // Check if the movie object has the expected structure
    console.log('Available fields:', Object.keys(response.data));
    
  } catch (error) {
    console.error('Movie details error:', error.response?.data || error.message);
  }
}

testMovieDetails();