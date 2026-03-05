/*
 * DEBUGGING SCRIPT FOR MOVIE CARD NAVIGATION ISSUE
 * ===============================================
 * 
 * This script will help identify why navigation from movie cards to details page isn't working.
 */

const axios = require('axios');

async function debugNavigationIssue() {
  console.log('🔍 Debugging Movie Card Navigation Issue...\n');
  
  // Test 1: Check if the API endpoint works
  console.log('1. Testing API endpoint /api/movies/:id...\n');
  
  try {
    // Get a sample movie from trending to test with
    const trendingResponse = await axios.get('http://localhost:5000/api/movies/trending');
    const sampleMovie = trendingResponse.data.results[0];
    
    console.log('Sample movie from trending API:');
    console.log('- ID:', sampleMovie.id);
    console.log('- Title:', sampleMovie.title);
    console.log('- Has tmdbId?', sampleMovie.tmdbId !== undefined);
    console.log('- Has _id?', sampleMovie._id !== undefined);
    console.log('');
    
    // Test if we can get the same movie using its ID
    console.log('2. Testing if we can retrieve the movie using its ID...\n');
    
    const movieDetailsResponse = await axios.get(`http://localhost:5000/api/movies/${sampleMovie.id}`);
    console.log('Movie details API call successful!');
    console.log('- Retrieved movie title:', movieDetailsResponse.data.title);
    console.log('- Retrieved movie ID:', movieDetailsResponse.data.tmdbId || movieDetailsResponse.data.id);
    console.log('');
    
    // Test 3: Check different ID formats
    console.log('3. Testing different ID formats...\n');
    
    // If the movie has a tmdbId, test with that
    if (sampleMovie.tmdbId) {
      try {
        const tmdbIdResponse = await axios.get(`http://localhost:5000/api/movies/${sampleMovie.tmdbId}`);
        console.log('✓ Successfully retrieved using tmdbId:', sampleMovie.tmdbId);
      } catch (error) {
        console.log('✗ Failed to retrieve using tmdbId:', sampleMovie.tmdbId, '-', error.response?.status);
      }
    }
    
    // If the movie has an _id, test with that
    if (sampleMovie._id) {
      try {
        const dbIdResponse = await axios.get(`http://localhost:5000/api/movies/${sampleMovie._id}`);
        console.log('✓ Successfully retrieved using _id:', sampleMovie._id);
      } catch (error) {
        console.log('✗ Failed to retrieve using _id:', sampleMovie._id, '-', error.response?.status);
      }
    }
    
    // Test with the regular id
    try {
      const idResponse = await axios.get(`http://localhost:5000/api/movies/${sampleMovie.id}`);
      console.log('✓ Successfully retrieved using id:', sampleMovie.id);
    } catch (error) {
      console.log('✗ Failed to retrieve using id:', sampleMovie.id, '-', error.response?.status);
    }
    
    console.log('\n4. Summary of findings:');
    console.log('- Sample movie ID:', sampleMovie.id);
    console.log('- Sample movie tmdbId:', sampleMovie.tmdbId);
    console.log('- Sample movie _id:', sampleMovie._id);
    console.log('- Movie details route works: YES');
    console.log('');
    
  } catch (error) {
    console.log('❌ Error during API tests:', error.message);
    console.log('Status:', error.response?.status);
    console.log('Data:', error.response?.data);
  }
  
  // Test 5: Check frontend routing
  console.log('5. Frontend routing considerations:');
  console.log('- Route is defined as: /movie/:id in App.js');
  console.log('- MovieDetails uses useParams() to get the ID');
  console.log('- MovieCard uses RouterLink to navigate to /movie/${movieId}');
  console.log('');
  
  console.log('6. Potential fixes to implement:');
  console.log('- Ensure MovieCard consistently uses the right ID field');
  console.log('- Verify the ID being passed matches what the backend expects');
  console.log('- Make sure axios calls in MovieDetails use the correct base URL');
  console.log('');
  
  console.log('🔧 The issue might be in the MovieCard component where different ID fields are being used.');
}

debugNavigationIssue().catch(console.error);