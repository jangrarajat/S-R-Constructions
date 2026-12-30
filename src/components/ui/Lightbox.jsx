import { useEffect, useCallback, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images = [], index, onClose, onNavigate }) {
  const [touchStartX, setTouchStartX] = useState(null);

  const goPrev = useCallback(() => {
    if (!images.length) return;
    onNavigate((index - 1 + images.length) % images.length);
  }, [index, images.length, onNavigate]);

  const goNext = useCallback(() => {
    if (!images.length) return;
    onNavigate((index + 1) % images.length);
  }, [index, images.length, onNavigate]);

  useEffect(() => {
    if (index == null) return;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') goNext();
      else if (e.key === 'ArrowLeft') goPrev();
    };

    document.addEventListener('keydown', handleKey);

    // Lock scroll on <html> and <body> (both, for safety across browsers)
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    document.body.classList.add('no-scroll');

    return () => {
      document.removeEventListener('keydown', handleKey);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      document.body.classList.remove('no-scroll');
    };
  }, [index, goNext, goPrev, onClose]);

  if (index == null || !images.length) return null;

  const src = images[index];
  const multiple = images.length > 1;

  const content = (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/95 backdrop-blur-sm"
      style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
      onClick={onClose}
      onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchStartX == null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (dx > 50) goPrev();
        else if (dx < -50) goNext();
        setTouchStartX(null);
      }}
    >
      {/* Close */}
      <button
        onClick={(e) => { e.stopPropagation(); onClose(); }}
        aria-label="Close"
        className="absolute right-4 top-4 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:right-8 md:top-8"
      >
        <X size={24} />
      </button>

      {/* Prev */}
      {multiple && (
        <button
          onClick={(e) => { e.stopPropagation(); goPrev(); }}
          aria-label="Previous"
          className="absolute left-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:left-8 md:h-14 md:w-14"
        >
          <ChevronLeft size={26} />
        </button>
      )}

      {/* Next */}
      {multiple && (
        <button
          onClick={(e) => { e.stopPropagation(); goNext(); }}
          aria-label="Next"
          className="absolute right-2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/30 md:right-8 md:h-14 md:w-14"
        >
          <ChevronRight size={26} />
        </button>
      )}

      {/* Image */}
      <img
        src={src}
        alt={`Gallery image ${index + 1}`}
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] max-w-[92vw] select-none object-contain shadow-2xl"
      />

      {/* Counter */}
      {multiple && (
        <div className="absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full bg-white/15 px-4 py-1.5 font-display text-xs tracking-[0.18em] text-white">
          {index + 1} / {images.length}
        </div>
      )}
    </div>
  );

  // Render into document.body so no parent transform/overflow can trap it
  return createPortal(content, document.body);
}