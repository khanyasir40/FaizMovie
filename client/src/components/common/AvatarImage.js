import React, { useState } from 'react';
import PropTypes from 'prop-types';

const AvatarImage = ({ src, alt = 'Avatar', fallbackSrc = '/static/images/avatar/default.jpg', ...props }) => {
  const [imgSrc, setImgSrc] = useState(src);

  const handleError = () => {
    // If the avatar image fails to load, use the fallback
    setImgSrc(fallbackSrc);
  };

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={handleError}
      {...props}
    />
  );
};

AvatarImage.propTypes = {
  src: PropTypes.string.isRequired,
  alt: PropTypes.string,
  fallbackSrc: PropTypes.string,
};

export default AvatarImage;