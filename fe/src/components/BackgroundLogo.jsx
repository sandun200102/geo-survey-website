import React, { useState, useEffect } from 'react';

const BackgroundLogo = ({ 
  imageName = "zzzz.webp", 
  desktopTop = "0%", 
  desktopLeft = "-1%", 
  mobileTop = "2%", 
  mobileLeft = "50%",
  desktopRotation = "0deg", 
  mobileRotation = "0deg" 
}) => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 1025);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const containerStyle = {
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    zIndex: 10,
    overflow: 'hidden',
    opacity: 0.9,
    background: 'transparent',
    // Added display: none here if you want the whole container gone on mobile
    display: isMobile ? 'none' : 'block', 
  };

  const imageStyle = {
    position: 'absolute',
    transition: 'all 0.3s ease',
    top: isMobile ? mobileTop : desktopTop,
    left: isMobile ? mobileLeft : desktopLeft,
    transform: isMobile 
      ? `translateX(-50%) rotate(${mobileRotation})` 
      : `rotate(${desktopRotation})`,
    width: isMobile ? '400px' : '500px',
  };

  // Return null if mobile to prevent the component from rendering anything
  if (isMobile) return null;

  return (
    <div style={containerStyle}>
      <img 
        src={`/images/${imageName}`} 
        alt="Background Decorative Logo" 
        style={imageStyle}
        onError={(e) => console.error(`Image failed to load: ${imageName}`)}
      />
    </div>
  );
};

export default BackgroundLogo;