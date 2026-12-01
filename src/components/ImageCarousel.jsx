import { useState, useEffect, useRef, useCallback } from 'react';
import './ImageCarousel.css';

/**
 * Interactive, responsive image carousel built with React Hooks.
 * Supports infinite looping, autoplay with hover pause/resume, manual play/pause,
 * clickable dot indicators, keyboard arrow navigation, and touch swipe.
 */
function ImageCarousel({ images = [], autoPlayInterval = 3000 }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const carouselRef = useRef(null);
  const intervalRef = useRef(null);
  const touchStartXRef = useRef(null);

  const totalImages = images.length;

  const goToNext = useCallback(() => {
    if (totalImages === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
  }, [totalImages]);

  const goToPrevious = useCallback(() => {
    if (totalImages === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex - 1 + totalImages) % totalImages);
  }, [totalImages]);

  const goToSlide = useCallback(
    (index) => {
      if (index < 0 || index >= totalImages) return;
      setCurrentIndex(index);
    },
    [totalImages]
  );

  const togglePlayPause = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  // Keep currentIndex within bounds if the images prop changes dynamically.
  useEffect(() => {
    if (totalImages > 0 && currentIndex >= totalImages) {
      setCurrentIndex(0);
    }
  }, [totalImages, currentIndex]);

  // Automatic slideshow effect: advances every `autoPlayInterval` ms unless paused or hovered.
  useEffect(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    if (!isPlaying || isHovered || totalImages <= 1) {
      return undefined;
    }

    intervalRef.current = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % totalImages);
    }, autoPlayInterval);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, isHovered, totalImages, autoPlayInterval, currentIndex]);

  // Keyboard navigation using Left and Right arrow keys.
  useEffect(() => {
    const handleKeyDown = (event) => {
      const targetTag = event.target?.tagName?.toLowerCase();
      if (targetTag === 'input' || targetTag === 'textarea' || targetTag === 'select') {
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        goToNext();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        goToPrevious();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [goToNext, goToPrevious]);

  const handleTouchStart = (event) => {
    touchStartXRef.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event) => {
    if (touchStartXRef.current === null) return;
    const touchEndX = event.changedTouches[0]?.clientX;
    if (typeof touchEndX !== 'number') return;

    const deltaX = touchStartXRef.current - touchEndX;
    const swipeThreshold = 45;

    if (deltaX > swipeThreshold) {
      goToNext();
    } else if (deltaX < -swipeThreshold) {
      goToPrevious();
    }

    touchStartXRef.current = null;
  };

  if (totalImages === 0) {
    return (
      <div className="carousel-empty" role="status">
        No destination images available to display.
      </div>
    );
  }

  const activeImage = images[currentIndex];
  const autoplayStatusLabel = !isPlaying
    ? 'Paused'
    : isHovered
      ? 'Paused on hover'
      : 'Autoplay';

  return (
    <section
      ref={carouselRef}
      className="carousel-wrapper"
      aria-roledescription="carousel"
      aria-label="Travel destinations image carousel"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="carousel-frame">
        {/* Top overlay bar: counter and autoplay control */}
        <div className="carousel-topbar">
          <div className="carousel-counter" aria-live="polite">
            <span className="carousel-counter-current">{currentIndex + 1}</span>
            <span className="carousel-counter-sep">/</span>
            <span className="carousel-counter-total">{totalImages}</span>
          </div>

          <button
            type="button"
            className={`carousel-play-toggle ${isPlaying && !isHovered ? 'is-active' : ''}`}
            onClick={togglePlayPause}
            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
            aria-pressed={!isPlaying}
          >
            <span className="status-dot" aria-hidden="true" />
            {isPlaying ? (
              <svg
                className="control-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <rect x="6" y="5" width="4" height="14" rx="1.2" />
                <rect x="14" y="5" width="4" height="14" rx="1.2" />
              </svg>
            ) : (
              <svg
                className="control-icon"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M8 5.14v13.72a1 1 0 0 0 1.5.86l11-6.86a1 1 0 0 0 0-1.72l-11-6.86a1 1 0 0 0-1.5.86z" />
              </svg>
            )}
            <span className="play-toggle-text">{autoplayStatusLabel}</span>
          </button>
        </div>

        {/* Sliding image track */}
        <div
          className="carousel-track"
          style={{ transform: `translate3d(-${currentIndex * 100}%, 0, 0)` }}
        >
          {images.map((image, index) => (
            <div
              key={image.id}
              className={`carousel-slide ${index === currentIndex ? 'is-current' : ''}`}
              aria-hidden={index !== currentIndex}
            >
              <img
                src={image.url}
                alt={image.alt || image.title}
                className="carousel-image"
                draggable={false}
              />
            </div>
          ))}
        </div>

        {/* Bottom gradient scrim & caption */}
        <div className="carousel-scrim" aria-hidden="true" />
        <div className="carousel-caption" key={activeImage.id ?? currentIndex}>
          {activeImage.location && (
            <span className="carousel-location">{activeImage.location}</span>
          )}
          <h2 className="carousel-title">{activeImage.title}</h2>
          <p className="carousel-description">{activeImage.description}</p>
        </div>

        {/* Previous / Next navigation buttons */}
        <button
          type="button"
          className="carousel-nav-btn carousel-nav-prev"
          onClick={goToPrevious}
          aria-label="Previous image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <button
          type="button"
          className="carousel-nav-btn carousel-nav-next"
          onClick={goToNext}
          aria-label="Next image"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>

      {/* Navigation indicators below the image */}
      <div className="carousel-footer">
        <div className="carousel-dots" role="tablist" aria-label="Choose a destination slide">
          {images.map((image, index) => {
            const isActive = index === currentIndex;
            return (
              <button
                key={image.id}
                type="button"
                role="tab"
                className={`carousel-dot ${isActive ? 'is-active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}: ${image.title}`}
                aria-selected={isActive}
              />
            );
          })}
        </div>

        <p className="carousel-hint">
          Use <kbd>←</kbd> <kbd>→</kbd> arrow keys or hover to pause
        </p>
      </div>
    </section>
  );
}

export default ImageCarousel;
