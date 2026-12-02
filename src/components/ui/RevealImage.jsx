import { useEffect, useRef } from 'react';
import { revealImage } from '../../utils/animations';

export default function RevealImage({ src, alt, className = '', imgClassName = '', ...rest }) {
  const wrapperRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    revealImage(wrapperRef.current, imgRef.current);
  }, []);

  return (
    <div ref={wrapperRef} className={`reveal-wrapper ${className}`} {...rest}>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}