import React, { useState, useEffect } from 'react';

const ads = [
  { id: 1, src: "/images/drone.jpg", title: "Drones Survey", sub: "Available", accent: "#60a5fa" },
  { id: 2, src: "/images/bow.webp", title: "Bore Drilling", sub: "Available", accent: "#f97316" },
  { id: 3, src: "/images/land.jpg", title: "Land Survey", sub: "Available", accent: "#fbbf24" },
  { id: 4, src: "/images/img11.jpg", title: "Thermal Survey", sub: "Available", accent: "#f47226" },
];

const MobileAdSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-slide Timer logic
  useEffect(() => {
    if (!isVisible || isPaused) return;
    
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === ads.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [isVisible, isPaused]);

  // If the user dismissed the ad, don't render anything
  if (!isVisible) return null;

  return (
    /* Visibility Logic: 
       'block' makes it show by default.
       'lg:hidden' hides it at 1024px and wider (standard Tailwind 'lg' is 1024px).
       To be precise for "under 1025px", this is the correct standard utility.
    */
    <div 
      className="w-full px-4 py-4 max-[1025px]:block hidden" 
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      {/* Header Label & Close Button */}
      <div className="flex items-center justify-between mb-2 px-1">
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-3 bg-green-500"></span>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-500 font-bold">
            Featured Services
          </span>
        </div>
        
        <button 
          onClick={() => setIsVisible(false)}
          className="text-stone-400 p-1 hover:text-stone-600 transition-colors"
          aria-label="Close Advert"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      
      {/* Main Slider Container */}
      <div className="relative h-56 md:h-72 w-full overflow-hidden rounded-2xl shadow-xl bg-stone-950 border border-white/10">
        {ads.map((ad, index) => {
          const isActive = index === currentIndex;
          return (
            <div
              key={ad.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
              }`}
            >
              {/* Background Image with Ken Burns (zoom) effect */}
              <img 
                src={ad.src} 
                alt={ad.title} 
                className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-110' : 'scale-100'
                }`} 
              />
              
              {/* Dark Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/40 to-transparent" />
              
              {/* Content Box */}
              <div className="absolute inset-0 flex flex-col justify-center p-8 w-3/4">
                <p className={`text-green-400 text-[10px] font-black tracking-[.2em] uppercase mb-2 transition-all duration-700 ${
                  isActive ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}>
                  {ad.sub}
                </p>
                <h4 className={`text-white text-2xl md:text-4xl font-bold leading-tight transition-all duration-700 delay-100 ${
                  isActive ? 'translate-x-0 opacity-100' : '-translate-x-4 opacity-0'
                }`}>
                  {ad.title}
                </h4>

                {/* Index Counter */}
                <span className="text-white/40 text-[11px] font-mono mt-4">
                   {String(index + 1).padStart(2, '0')} — {String(ads.length).padStart(2, '0')}
                </span>
              </div>

              {/* Individual Slide Progress Bar */}
              <div className="absolute bottom-0 left-0 w-full h-[4px] bg-white/10">
                <div 
                  className="h-full bg-green-500 transition-all linear"
                  style={{ 
                    width: isActive && !isPaused ? '100%' : '0%', 
                    transitionDuration: isActive && !isPaused ? '5000ms' : '0ms' 
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Dots */}
      <div className="flex gap-2 mt-4 justify-center">
        {ads.map((_, i) => (
          <button 
            key={i} 
            onClick={() => setCurrentIndex(i)}
            className={`h-1.5 rounded-full transition-all duration-500 ${
              i === currentIndex ? 'w-8 bg-green-500' : 'w-2 bg-stone-700'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default MobileAdSlider;