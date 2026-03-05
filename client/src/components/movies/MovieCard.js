// Enhanced MovieCard with Improved Navigation and Interactions
import React, { useState, useCallback, useMemo } from 'react';
import { 
  Card, 
  CardContent, 
  CardActionArea, 
  Typography, 
  Box, 
  Chip, 
  Rating,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Alert,
  IconButton
} from '@mui/material';
import { 
  Favorite, 
  FavoriteBorder, 
  Bookmark, 
  BookmarkBorder, 
  Star 
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import LazyCardMedia from './LazyCardMedia';

const MovieCard = React.memo(({ movie, showRating = true, collectionType, onRemove, onRate, onRatingUpdate, ...props }) => {
  const navigate = useNavigate();
  const { 
    isAuthenticated, 
    user, 
    addToFavorites, 
    removeFromFavorites, 
    addToWatchlist, 
    removeFromWatchlist, 
    rateMovie 
  } = useAuth();
  

  
  const [showRatingDialog, setShowRatingDialog] = useState(false);
  const [rating, setRating] = useState(0);
  const [ratingError, setRatingError] = useState(null);
  
  // Ensure we have a valid movie ID with proper prioritization (convert to string for consistency)
  const movieId = useMemo(() => {
    const id = movie.tmdbId || movie.id || movie._id;
    return id ? String(id) : null;
  }, [movie]);
  
  // Check if movie is in user's favorites (handle string/number comparison)
  const isFavorite = useMemo(() => {
    if (!isAuthenticated || !user?.favorites || !movieId) return false;
    return user.favorites.some(fav => String(fav) === String(movieId));
  }, [isAuthenticated, user?.favorites, movieId]);
  
  // Check if movie is in user's watchlist (handle string/number comparison)
  const isInWatchlist = useMemo(() => {
    if (!isAuthenticated || !user?.watchlist || !movieId) return false;
    return user.watchlist.some(item => String(item) === String(movieId));
  }, [isAuthenticated, user?.watchlist, movieId]);
  
  // Get user's rating for this movie (handle string/number comparison)
  const userRating = useMemo(() => {
    if (!isAuthenticated || !user?.ratings || !movieId) return 0;
    const ratingObj = user.ratings.find(r => String(r.movie) === String(movieId));
    return ratingObj ? ratingObj.rating : 0;
  }, [isAuthenticated, user?.ratings, movieId]);
  
  // Enhanced favorite toggle with optimistic UI update
  const handleFavoriteToggle = useCallback(async (e) => {
    // Stop event propagation to prevent triggering card navigation
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    
    if (!isAuthenticated) {
      alert('Please login to add movies to favorites');
      return;
    }
    
    console.log('Toggling favorite for movie:', movieId, 'Current state:', isFavorite);
    
    try {
      const action = isFavorite ? 'remove' : 'add';
      const result = await (isFavorite ? removeFromFavorites(movieId) : addToFavorites(movieId));
      
      if (result?.success) {
        console.log(`Successfully ${action}ed favorite`);
      } else {
        throw new Error(result?.message || `Failed to ${action} favorite`);
      }
    } catch (err) {
      console.error('Favorite toggle failed:', err);
      alert(err.message || 'Failed to update favorites. Please try again.');
      // Revert optimistic update if needed
    }
  }, [isAuthenticated, isFavorite, movieId, addToFavorites, removeFromFavorites]);
  
  // Enhanced watchlist toggle with optimistic UI update
  const handleWatchlistToggle = useCallback(async (e) => {
    // Stop event propagation to prevent triggering card navigation
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    
    if (!isAuthenticated) {
      alert('Please login to add movies to watchlist');
      return;
    }
    
    console.log('Toggling watchlist for movie:', movieId, 'Current state:', isInWatchlist);
    
    // Optimistic UI update
    // The visual state is already handled by the isInWatchlist derived from user.watchlist
    
    try {
      const action = isInWatchlist ? 'remove' : 'add';
      const result = await (isInWatchlist ? removeFromWatchlist(movieId) : addToWatchlist(movieId));
      
      if (result?.success) {
        console.log(`Successfully ${action}ed to watchlist`);
      } else {
        throw new Error(result?.message || `Failed to ${action} watchlist`);
      }
    } catch (err) {
      console.error('Watchlist toggle failed:', err);
      alert(err.message || 'Failed to update watchlist. Please try again.');
      // Revert optimistic update if needed
    }
  }, [isAuthenticated, isInWatchlist, movieId, addToWatchlist, removeFromWatchlist]);
  
  // Enhanced rating handler
  const handleRatingClick = useCallback((e) => {
    // Stop event propagation to prevent triggering card navigation
    if (e && typeof e.stopPropagation === 'function') {
      e.stopPropagation();
    }
    
    if (!isAuthenticated) {
      alert('Please login to rate movies');
      return;
    }
    
    setRating(userRating || 0);
    setRatingError(null);
    setShowRatingDialog(true);
  }, [isAuthenticated, userRating]);
  
  // Enhanced rating submission with optimistic UI update
  const handleRatingSubmit = useCallback(async () => {
    if (rating === 0) {
      setRatingError('Please select a rating between 1 and 10');
      return;
    }
    
    // Optimistic UI update
    // The visual state is already handled by the userRating derived from user.ratings
    
    try {
      const response = await rateMovie(movieId, rating);
      
      if (response?.success) {
        console.log('Rating submitted successfully');
        setShowRatingDialog(false);
        setRatingError(null);
      } else {
        throw new Error('Server returned unsuccessful response');
      }
    } catch (error) {
      console.error('Rating submission error:', error);
      setRatingError('Failed to submit rating. Please try again.');
    }
  }, [rating, movieId, rateMovie]);
  
  // Format release date
  const formatReleaseDate = useCallback((dateString) => {
    if (!dateString) return 'Unknown';
    const date = new Date(dateString);
    return date.getFullYear();
  }, []);
  
  // Defensive: fallback for genres
  const safeGenres = useMemo(() => Array.isArray(movie.genres) ? movie.genres : [], [movie.genres]);
  
  // Don't render card if no valid ID
  if (!movieId) {
    console.warn('Movie card skipped - no valid ID found:', movie);
    return null;
  }
  
  return (
    <Card className="movie-card" sx={{ 
      height: '100%', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      position: 'relative',
      '&:hover': {
        transform: 'translateY(-4px)',
        boxShadow: 6
      }
    }}>
      {/* Main Card Content with Navigation */}
      <CardActionArea 
        onClick={() => navigate(`/movie/${movieId}`)}
        sx={{ 
          flexGrow: 1,
          textDecoration: 'none',
          cursor: 'pointer',
          position: 'relative',
          zIndex: 1,
          '&:hover': {
            textDecoration: 'none'
          },
          '&:focus': {
            outline: 'none'
          }
        }}
      >
        <LazyCardMedia posterPath={movie.poster_path} title={movie.title} />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {movie.title}
          </Typography>
          
          {/* Rating Display */}
          {showRating && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Rating 
                name="read-only" 
                value={movie.vote_average ? movie.vote_average / 2 : 0} 
                precision={0.5} 
                readOnly 
                size="small"
                sx={{ pointerEvents: 'none' }}
              />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1, pointerEvents: 'none' }}>
                {movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}/10
              </Typography>
            </Box>
          )}
          
          <Typography variant="body2" color="text.secondary">
            {formatReleaseDate(movie.release_date)}
          </Typography>
          
          {/* Genre Chips */}
          {safeGenres.length > 0 && (
            <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {safeGenres.slice(0, 2).map((genre, index) => (
                <Chip 
                  key={index} 
                  label={genre} 
                  size="small" 
                  sx={{ fontSize: '0.7rem', pointerEvents: 'none' }} 
                />
              ))}
            </Box>
          )}
        </CardContent>
      </CardActionArea>
      
      {/* Interactive Action Buttons (Only for authenticated users) */}
      {isAuthenticated && (
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            p: 1,
            borderTop: '1px solid rgba(0,0,0,0.12)',
            position: 'relative',
            zIndex: 2,
            backgroundColor: 'background.paper'
          }}
        >
          {/* Favorite Button */}
          <IconButton
            onClick={handleFavoriteToggle}
            sx={{ 
              color: isFavorite ? 'primary.main' : 'text.secondary',
              '&:hover': {
                color: 'primary.main',
                backgroundColor: 'rgba(25, 118, 210, 0.08)'
              },
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            size="small"
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite ? <Favorite fontSize="small" /> : <FavoriteBorder fontSize="small" />}
          </IconButton>
                    
          {/* Watchlist Button */}
          <IconButton
            onClick={handleWatchlistToggle}
            sx={{ 
              color: isInWatchlist ? 'secondary.main' : 'text.secondary',
              '&:hover': {
                color: 'secondary.main',
                backgroundColor: 'rgba(97, 97, 97, 0.08)'
              },
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            size="small"
            title={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            {isInWatchlist ? <Bookmark fontSize="small" /> : <BookmarkBorder fontSize="small" />}
          </IconButton>
                    
          {/* Rating Button */}
          <IconButton
            onClick={handleRatingClick}
            sx={{ 
              color: userRating > 0 ? 'warning.main' : 'text.secondary',
              '&:hover': {
                color: 'warning.main',
                backgroundColor: 'rgba(255, 152, 0, 0.08)'
              },
              cursor: 'pointer',
              transition: 'all 0.2s ease'
            }}
            size="small"
            title={userRating > 0 ? `Your rating: ${userRating}/10` : 'Rate this movie'}
          >
            <Star fontSize="small" />
          </IconButton>
        </Box>
      )}
      
      {/* Rating Dialog */}
      <Dialog open={showRatingDialog} onClose={() => setShowRatingDialog(false)}>
        <DialogTitle>Rate Movie</DialogTitle>
        <DialogContent>
          {ratingError && (
            <Alert severity="error" sx={{ mb: 2 }}>{ratingError}</Alert>
          )}
          <Box sx={{ textAlign: 'center', py: 2 }}>
            <Typography variant="h6" gutterBottom>
              {movie.title}
            </Typography>
            <Rating
              value={rating}
              onChange={(event, newValue) => {
                setRating(newValue);
                setRatingError(null);
              }}
              size="large"
              max={10}
            />
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {rating}/10
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setShowRatingDialog(false)}>Cancel</Button>
          <Button 
            onClick={handleRatingSubmit} 
            variant="contained" 
            disabled={rating === 0}
            color="primary"
          >
            Submit Rating
          </Button>
        </DialogActions>
      </Dialog>
    </Card>
  );
});

export default MovieCard;