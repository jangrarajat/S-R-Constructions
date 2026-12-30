import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight } from 'lucide-react';

export default function BeforeAfterSlider({ 
  beforeImage, 
  afterImage, 
  beforeLabel = 'Before', 
  afterLabel = 'After',
  className = '' 
}) {
  const containerRef = useRef(null);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  const onPointerDown = (e) => {
    e.preventDefault();
    setIsDragging(true);
    handleMove(e.clientX);
  };

  const onPointerMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onPointerUp = () => {
    setIsDragging(false);
  };

  // Keyboard support
  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') setSliderPosition((prev) => Math.max(0, prev - 5));
    if (e.key === 'ArrowRight') setSliderPosition((prev) => Math.min(100, prev + 5));
  };

  useEffect(() => {
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointermove', onPointerMove);
    return () => {
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [isDragging]);

  return (
    <div 
      ref={containerRef}
      className={`relative aspect-[16/9] w-full overflow-hidden select-none cursor-ew-resize ${className}`}
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      tabIndex={0}
      role="slider"
      aria-valuenow={sliderPosition}
      aria-valuemin="0"
      aria-valuemax="100"
      aria-label="Before and after comparison slider"
    >
      {/* After Image (Background) */}
      <img
        src={afterImage}
        alt={afterLabel}
        className="absolute inset-0 h-full w-full object-cover"
        draggable={false}
      />
      <div className="absolute top-4 right-4 bg-ink/80 px-3 py-1 text-xs font-display uppercase tracking-widest text-warmwhite backdrop-blur-md">
        {afterLabel}
      </div>

      {/* Before Image (Clipped) */}
      <div 
        className="absolute inset-0 h-full w-full"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
        <img
          src={beforeImage}
          alt={beforeLabel}
          className="absolute inset-0 h-full w-full object-cover"
          draggable={false}
        />
        <div className="absolute top-4 left-4 bg-ink/80 px-3 py-1 text-xs font-display uppercase tracking-widest text-warmwhite backdrop-blur-md">
          {beforeLabel}
        </div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 z-10 flex w-1 cursor-ew-resize items-center justify-center bg-orange"
        style={{ left: `${sliderPosition}%`, transform: 'translateX(-50%)' }}
      >
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-orange text-ink shadow-xl">
          <ArrowLeftRight size={18} />
        </div>
      </div>
    </div>
  );
}