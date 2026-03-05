import React from 'react';
import { CardMedia } from '@mui/material';

const LazyCardMedia = ({ posterPath, title, ...props }) => {
  const imageUrl = posterPath 
    ? `https://image.tmdb.org/t/p/w500${posterPath}`
    : '/static/images/default-poster.jpg'; // Fallback image
  
  const handleClick = (e) => {
    console.log('LazyCardMedia clicked!', e.target);
    // Don't stop propagation to allow navigation to work
  };

  return (
    <CardMedia
      component="img"
      height="300"
      image={imageUrl}
      alt={title}
      {...props}
      sx={{
        objectFit: 'cover',
        ...props.sx
      }}
      onClick={handleClick}
      onError={(e) => {
        // Fallback to default image on error
        e.target.src = '/static/images/default-poster.jpg';
      }}
    />
  );
};

export default LazyCardMedia;