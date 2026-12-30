import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../../utils/animations';

export default function RevealImage({ src, alt, className = '', imgClassName = '', ...rest }) {
  const wrapperRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <div 
      ref={wrapperRef} 
      className={`relative overflow-hidden ${className}`} 
      {...rest} 
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={(e) => {
          // If image fails to load, try a fallback or force show
          e.target.style.opacity = '1';
          setIsLoaded(true);
        }}
        className={`h-full w-full object-cover transition-all duration-1000 ease-out ${
          isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
        } ${imgClassName}`}
        style={{ display: 'block', minHeight: '100%', width: '100%' }}
      />
      
      {/* Placeholder background while loading */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-starry/50 animate-pulse" />
      )}
    </div>
  );
}