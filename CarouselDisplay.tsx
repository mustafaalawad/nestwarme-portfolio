import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbox } from './Lightbox';

export interface CarouselCard {
  title: string;
  description?: string;
  image?: string;
}

export interface CarouselSlide {
  type: 'image' | 'card' | 'scrollable-gallery';
  image?: string;
  cards?: CarouselCard[];
  caption?: string;
  items?: CarouselCard[];
}

interface CarouselDisplayProps {
  slides: CarouselSlide[];
}

export function CarouselDisplay({ slides }: CarouselDisplayProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollPosition, setScrollPosition] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  useEffect(() => {
    if (slides && slides.length > 0) {
      setCurrentSlide(0);
      setScrollPosition(0);
    }
  }, [slides]);

  // Collect all images from current section for lightbox
  const getAllImages = () => {
    const images: { image: string; title: string }[] = [];
    
    slides.forEach((slide) => {
      if (slide.type === 'image' && slide.image) {
        images.push({ image: slide.image, title: slide.caption || '' });
      } else if (slide.type === 'card' && slide.cards) {
        slide.cards.forEach((card) => {
          if (card.image) {
            images.push({ image: card.image, title: card.title });
          }
        });
      } else if (slide.type === 'scrollable-gallery' && slide.items) {
        slide.items.forEach((item) => {
          if (item.image) {
            images.push({ image: item.image, title: item.title });
          }
        });
      }
    });
    
    return images;
  };

  const allImages = getAllImages();

  const openLightbox = (imageUrl: string) => {
    const index = allImages.findIndex((img) => img.image === imageUrl);
    if (index !== -1) {
      setLightboxIndex(index);
      setLightboxOpen(true);
    }
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextLightboxImage = () => {
    if (lightboxIndex < allImages.length - 1) {
      setLightboxIndex(lightboxIndex + 1);
    }
  };

  const prevLightboxImage = () => {
    if (lightboxIndex > 0) {
      setLightboxIndex(lightboxIndex - 1);
    }
  };

  const nextSlide = () => {
    if (slides && slides.length > 0) {
      const currentSlideData = slides[currentSlide];
      if (currentSlideData?.type === 'scrollable-gallery' && currentSlideData.items) {
        const maxScroll = Math.max(0, currentSlideData.items.length - 2);
        if (scrollPosition < maxScroll) {
          setScrollPosition(prev => prev + 1);
        } else {
          setCurrentSlide((prev) => (prev + 1) % slides.length);
          setScrollPosition(0);
        }
      } else {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
        setScrollPosition(0);
      }
    }
  };

  const prevSlide = () => {
    if (slides && slides.length > 0) {
      const currentSlideData = slides[currentSlide];
      if (currentSlideData?.type === 'scrollable-gallery' && scrollPosition > 0) {
        setScrollPosition(prev => prev - 1);
      } else {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
        const prevSlideData = slides[(currentSlide - 1 + slides.length) % slides.length];
        if (prevSlideData?.type === 'scrollable-gallery' && prevSlideData.items) {
          setScrollPosition(Math.max(0, prevSlideData.items.length - 2));
        } else {
          setScrollPosition(0);
        }
      }
    }
  };

  const goToSlide = (index: number) => {
    if (slides && slides.length > 0 && index >= 0 && index < slides.length) {
      setCurrentSlide(index);
    }
  };

  if (!slides || slides.length === 0) {
    return (
      <div className="flex items-center justify-center h-full">
        <p style={{ color: 'var(--text-tertiary)', opacity: 0.5 }}>
          No content available
        </p>
      </div>
    );
  }

  const currentSlideData = slides[currentSlide];
  
  if (!currentSlideData) {
    return (
      <div className="flex items-center justify-center h-full">
        <p style={{ color: 'var(--text-tertiary)', opacity: 0.5 }}>
          No content available
        </p>
      </div>
    );
  }

  // Check if we need to show controls
  const isScrollableGallery = currentSlideData?.type === 'scrollable-gallery' && currentSlideData.items;
  const hasMultipleSlides = slides.length > 1;
  const showControls = hasMultipleSlides || (isScrollableGallery && currentSlideData.items && currentSlideData.items.length > 2);
  
  // Calculate pagination
  let totalPages = slides.length;
  let currentPage = currentSlide + 1;
  
  if (isScrollableGallery && currentSlideData.items) {
    totalPages = Math.max(1, currentSlideData.items.length - 1);
    currentPage = scrollPosition + 1;
  }

  // Calculate disabled states
  const isPrevDisabled = isScrollableGallery 
    ? scrollPosition === 0 
    : currentSlide === 0;
  const isNextDisabled = isScrollableGallery && currentSlideData.items
    ? scrollPosition >= currentSlideData.items.length - 2
    : currentSlide >= slides.length - 1;

  return (
    <div 
      className="w-full h-full flex flex-col"
      style={{ padding: 'var(--spacing-m)' }}
    >
      {/* Fixed height image container */}
      <div className="flex-1 relative overflow-hidden flex items-center justify-center" style={{ minHeight: '500px' }}>
        <div className="relative w-full max-w-4xl h-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {/* Rectangular images use fade transition */}
            {currentSlideData.type === 'image' && currentSlideData.image && (
              <motion.div
                key={`image-${currentSlide}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{ gap: 'var(--spacing-m)' }}
              >
                <div 
                  className="w-full overflow-hidden group cursor-pointer flex items-center justify-center"
                  style={{
                    borderRadius: 'var(--corner-card)',
                    boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)',
                    maxHeight: '85%'
                  }}
                  onClick={() => openLightbox(currentSlideData.image!)}
                >
                  <img 
                    src={currentSlideData.image}
                    alt={currentSlideData.caption || 'Carousel image'}
                    className="w-full h-auto object-contain transition-transform duration-500 ease-in-out group-hover:scale-105"
                    style={{ 
                      maxHeight: '100%',
                    }}
                  />
                </div>
                {currentSlideData.caption && (
                  <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                    {currentSlideData.caption}
                  </p>
                )}
              </motion.div>
            )}

            {/* Square images (cards) use horizontal slide transition */}
            {currentSlideData.type === 'card' && currentSlideData.cards && (
              <motion.div
                key={`card-${currentSlide}`}
                initial={{ x: 100 }}
                animate={{ x: 0 }}
                exit={{ x: -100 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center w-full"
              >
                <div 
                  className={`grid w-full ${
                    currentSlideData.cards.length === 1 
                      ? 'grid-cols-1' 
                      : 'grid-cols-1 md:grid-cols-2'
                  }`}
                  style={{ gap: 'var(--spacing-l)', maxWidth: '900px' }}
                >
                  {currentSlideData.cards.map((card, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center"
                      style={{ 
                        gap: 'var(--spacing-m)'
                      }}
                    >
                      {card.image && (
                        <div 
                          className="w-full aspect-square bg-cover bg-center overflow-hidden group cursor-pointer"
                          style={{
                            borderRadius: 'var(--corner-card)',
                            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)'
                          }}
                          onClick={() => openLightbox(card.image!)}
                        >
                          <div 
                            className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
                            style={{ 
                              backgroundImage: `url("${card.image}")`,
                            }}
                          />
                        </div>
                      )}
                      <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                        {card.title}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Scrollable gallery - shows 2 images at a time, scrolls one by one */}
            {currentSlideData.type === 'scrollable-gallery' && currentSlideData.items && (
              <div 
                key={`gallery-${currentSlide}`}
                className="absolute inset-0 flex items-center justify-center w-full overflow-hidden"
              >
                <div 
                  className="flex transition-transform duration-400 ease-in-out"
                  style={{ 
                    gap: 'var(--spacing-l)',
                    transform: `translateX(calc(-${scrollPosition} * (50% + var(--spacing-l) / 2)))`,
                    maxWidth: '900px',
                    width: '100%'
                  }}
                >
                  {currentSlideData.items.map((item, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center flex-shrink-0"
                      style={{ 
                        gap: 'var(--spacing-m)',
                        width: 'calc(50% - var(--spacing-l) / 2)'
                      }}
                    >
                      {item.image && (
                        <div 
                          className="w-full aspect-square bg-cover bg-center overflow-hidden group cursor-pointer"
                          style={{
                            borderRadius: 'var(--corner-card)',
                            boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.08)'
                          }}
                          onClick={() => openLightbox(item.image!)}
                        >
                          <div 
                            className="w-full h-full bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-110"
                            style={{ 
                              backgroundImage: `url("${item.image}")`,
                            }}
                          />
                        </div>
                      )}
                      <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Pinned pagination and navigation container at bottom */}
      {showControls && (
        <div 
          className="flex justify-between items-center w-full max-w-4xl mx-auto flex-shrink-0"
          style={{ marginTop: 'var(--spacing-l)', paddingTop: 'var(--spacing-m)' }}
        >
          {/* Left side - Pagination dots and text */}
          <div className="flex flex-col items-start" style={{ gap: 'var(--spacing-xs)' }}>
            {/* Pagination dots */}
            <div 
              className="flex"
              style={{ gap: 'var(--spacing-xs)' }}
            >
              {Array.from({ length: totalPages }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => {
                    if (isScrollableGallery) {
                      setScrollPosition(index);
                    } else {
                      goToSlide(index);
                    }
                  }}
                  className="rounded-full transition-colors cursor-pointer"
                  style={{
                    width: '10px',
                    height: '10px',
                    backgroundColor: (isScrollableGallery ? scrollPosition : currentSlide) === index 
                      ? 'var(--bg-brand-primary)' 
                      : 'var(--bg-neutral-hover)'
                  }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Pagination text */}
            <div 
              style={{ 
                color: 'var(--text-secondary)',
              }}
            >
              <span>{currentPage} / {totalPages}</span>
            </div>
          </div>

          {/* Right side - Navigation arrows */}
          <div className="flex items-center" style={{ gap: '12px' }}>
            <button
              onClick={prevSlide}
              disabled={isPrevDisabled}
              className="rounded-full shadow-md transition-all"
              style={{
                padding: 'var(--spacing-xs)',
                backgroundColor: isPrevDisabled ? 'rgba(200, 200, 200, 0.5)' : 'rgba(255, 255, 255, 0.7)',
                cursor: isPrevDisabled ? 'not-allowed' : 'pointer',
                opacity: isPrevDisabled ? 0.5 : 1
              }}
              aria-label="Previous slide"
            >
              <ChevronLeft 
                style={{ 
                  width: 'var(--size-icon-large)',
                  height: 'var(--size-icon-large)',
                  color: isPrevDisabled ? 'var(--text-disabled)' : 'var(--icon-default)' 
                }} 
              />
            </button>
            <button
              onClick={nextSlide}
              disabled={isNextDisabled}
              className="rounded-full shadow-md transition-all"
              style={{
                padding: 'var(--spacing-xs)',
                backgroundColor: isNextDisabled ? 'rgba(200, 200, 200, 0.5)' : 'rgba(255, 255, 255, 0.7)',
                cursor: isNextDisabled ? 'not-allowed' : 'pointer',
                opacity: isNextDisabled ? 0.5 : 1
              }}
              aria-label="Next slide"
            >
              <ChevronRight 
                style={{ 
                  width: 'var(--size-icon-large)',
                  height: 'var(--size-icon-large)',
                  color: isNextDisabled ? 'var(--text-disabled)' : 'var(--icon-default)' 
                }} 
              />
            </button>
          </div>
        </div>
      )}

      {/* Lightbox */}
      <Lightbox
        isOpen={lightboxOpen}
        images={allImages}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onNext={nextLightboxImage}
        onPrev={prevLightboxImage}
      />
    </div>
  );
}
