const axios = require('axios');

async function checkMovieStructure() {
  try {
    console.log('Checking movie data structure...\n');
    
    // Check trending movies
    console.log('1. Checking trending movies structure:');
    const trendingResponse = await axios.get('http://localhost:5000/api/movies/trending');
    if (trendingResponse.data.results && trendingResponse.data.results.length > 0) {
      const sampleMovie = trendingResponse.data.results[0];
      console.log('Sample movie keys:', Object.keys(sampleMovie));
      console.log('ID field:', sampleMovie.id || sampleMovie.tmdbId || sampleMovie._id || 'NOT FOUND');
      console.log('Sample movie ID value:', sampleMovie.id || sampleMovie.tmdbId || sampleMovie._id);
    }
    
    // Check popular movies
    console.log('\n2. Checking popular movies structure:');
    const popularResponse = await axios.get('http://localhost:5000/api/movies/popular');
    if (popularResponse.data.results && popularResponse.data.results.length > 0) {
      const sampleMovie = popularResponse.data.results[0];
      console.log('Sample movie keys:', Object.keys(sampleMovie));
      console.log('ID field:', sampleMovie.id || sampleMovie.tmdbId || sampleMovie._id || 'NOT FOUND');
      console.log('Sample movie ID value:', sampleMovie.id || sampleMovie.tmdbId || sampleMovie._id);
    }
    
    // Check a specific movie
    console.log('\n3. Checking specific movie structure:');
    const movieResponse = await axios.get('http://localhost:5000/api/movies/550');
    const movie = movieResponse.data;
    console.log('Movie keys:', Object.keys(movie));
    console.log('ID field:', movie.id || movie.tmdbId || movie._id || 'NOT FOUND');
    console.log('Movie ID value:', movie.id || movie.tmdbId || movie._id);
    
  } catch (error) {
    console.error('Error:', error.message);
  }
}

checkMovieStructure();