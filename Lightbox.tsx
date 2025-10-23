import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useEffect } from 'react';

interface LightboxImage {
  image: string;
  title: string;
}

interface LightboxProps {
  isOpen: boolean;
  images: LightboxImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export function Lightbox({ 
  isOpen, 
  images, 
  currentIndex, 
  onClose, 
  onNext, 
  onPrev 
}: LightboxProps) {
  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNext, onPrev]);

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex];
  const hasPrev = currentIndex > 0;
  const hasNext = currentIndex < images.length - 1;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.9)', zIndex: 9999 }}
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="fixed flex items-center justify-center cursor-pointer transition-all hover:scale-110"
            style={{
              top: 'var(--spacing-l)',
              right: 'var(--spacing-l)',
              width: '48px',
              height: '48px',
              borderRadius: 'var(--corner-ring)',
              backgroundColor: 'var(--bg-surface-default)',
              color: 'var(--text-default)',
              zIndex: 10001,
            }}
            aria-label="Close lightbox"
          >
            <X size={24} />
          </button>

          {/* Image container */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            style={{ padding: 'var(--spacing-xl)', zIndex: 10000 }}
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className="relative flex flex-col items-center justify-center max-w-full max-h-full"
                style={{ gap: 'var(--spacing-m)' }}
              >
                <img
                  src={currentImage.image}
                  alt={currentImage.title}
                  className="max-w-full max-h-[calc(100vh-120px)] object-contain"
                  style={{
                    borderRadius: 'var(--corner-card)',
                  }}
                />
                
                {/* Image title */}
                {currentImage.title && (
                  <div
                    style={{
                      color: 'var(--text-inverse)',
                      textAlign: 'center',
                    }}
                  >
                    {currentImage.title}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation arrows */}
            {hasPrev && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPrev();
                }}
                className="absolute flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                style={{
                  left: 'var(--spacing-l)',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--corner-ring)',
                  backgroundColor: 'var(--bg-surface-default)',
                  color: 'var(--text-default)',
                  zIndex: 10001,
                }}
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>
            )}

            {hasNext && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onNext();
                }}
                className="absolute flex items-center justify-center cursor-pointer transition-all hover:scale-110"
                style={{
                  right: 'var(--spacing-l)',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--corner-ring)',
                  backgroundColor: 'var(--bg-surface-default)',
                  color: 'var(--text-default)',
                  zIndex: 10001,
                }}
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            )}
          </div>

          {/* Pagination indicator */}
          <div
            className="fixed bottom-0 left-0 right-0 flex items-center justify-center"
            style={{
              padding: 'var(--spacing-l)',
              color: 'var(--text-inverse)',
              zIndex: 10001,
            }}
          >
            <span>{currentIndex + 1} / {images.length}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
