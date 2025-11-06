import { useState, useEffect, ReactNode } from 'react';
import styles from './Carousel.module.css';
import clsx from 'clsx';

interface CarouselProps {
  children: ReactNode[];
  autoPlay?: boolean;
  interval?: number;
  showDots?: boolean;
  showArrows?: boolean;
  className?: string;
}

export function Carousel({
  children,
  autoPlay = true,
  interval = 5000,
  showDots = true,
  showArrows = true,
  className,
}: CarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!autoPlay || children.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % children.length);
    }, interval);

    return () => clearInterval(timer);
  }, [autoPlay, interval, children.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + children.length) % children.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % children.length);
  };

  if (children.length === 0) return null;

  return (
    <div className={clsx(styles.carousel, className)}>
      <div className={styles.slides}>
        {children.map((child, index) => (
          <div
            key={index}
            className={clsx(
              styles.slide,
              index === currentIndex && styles.active
            )}
            aria-hidden={index !== currentIndex}
          >
            {child}
          </div>
        ))}
      </div>

      {showArrows && children.length > 1 && (
        <>
          <button
            className={clsx(styles.arrow, styles.prev)}
            onClick={goToPrevious}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <button
            className={clsx(styles.arrow, styles.next)}
            onClick={goToNext}
            aria-label="Next slide"
          >
            ›
          </button>
        </>
      )}

      {showDots && children.length > 1 && (
        <div className={styles.dots} role="tablist">
          {children.map((_, index) => (
            <button
              key={index}
              className={clsx(styles.dot, index === currentIndex && styles.active)}
              onClick={() => goToSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
              role="tab"
              aria-selected={index === currentIndex}
            />
          ))}
        </div>
      )}
    </div>
  );
}

