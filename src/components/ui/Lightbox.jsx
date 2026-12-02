import { useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Lightbox({ images, index, onClose, onNavigate }) {
  const handleKey = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((index + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + images.length) % images.length);
    },
    [index, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.classList.add('no-scroll');
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.classList.remove('no-scroll');
    };
  }, [handleKey]);

  if (index == null) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 backdrop-blur-sm">
      <button
        onClick={onClose}
        className="absolute right-6 top-6 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-warmwhite/20 text-warmwhite transition hover:border-orange hover:text-orange"
        aria-label="Close"
      >
        <X size={20} />
      </button>
      <button
        onClick={() => onNavigate((index - 1 + images.length) % images.length)}
        className="absolute left-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-warmwhite/20 text-warmwhite transition hover:border-orange hover:text-orange md:left-8"
        aria-label="Previous"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        onClick={() => onNavigate((index + 1) % images.length)}
        className="absolute right-4 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-warmwhite/20 text-warmwhite transition hover:border-orange hover:text-orange md:right-8"
        aria-label="Next"
      >
        <ChevronRight size={22} />
      </button>
      <img
        src={images[index]}
        alt={`Gallery image ${index + 1}`}
        className="max-h-[85vh] max-w-[90vw] object-contain"
      />
    </div>
  );
}