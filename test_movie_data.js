const axios = require('axios');

async function testMovieData() {
  try {
    console.log('Testing movie data retrieval...');
    
    // Test getting a movie by ID
    const movieResponse = await axios.get('http://localhost:5000/api/movies/550');
    console.log('Movie data:', {
      id: movieResponse.data.id,
      title: movieResponse.data.title,
      type: typeof movieResponse.data.id
    });
    
    // Test trending movies to see the format
    const trendingResponse = await axios.get('http://localhost:5000/api/movies/trending');
    console.log('First trending movie:', {
      id: trendingResponse.data.results[0]?.id,
      title: trendingResponse.data.results[0]?.title,
      type: typeof trendingResponse.data.results[0]?.id
    });
    
  } catch (error) {
    console.error('Movie Data Test Error:', error.response?.data || error.message);
  }
}

testMovieData();