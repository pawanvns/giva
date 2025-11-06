import { useState } from 'react';
import styles from './ImageGallery.module.css';
import clsx from 'clsx';

interface ImageGalleryProps {
  images: string[];
  alt: string;
  className?: string;
}

export function ImageGallery({ images, alt, className }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  if (images.length === 0) {
    return (
      <div className={clsx(styles.gallery, className)}>
        <img
          src="/images/placeholder.jpg"
          alt={alt}
          className={styles.mainImage}
        />
      </div>
    );
  }

  return (
    <div className={clsx(styles.gallery, className)}>
      <div className={styles.mainContainer}>
        <img
          src={images[selectedIndex] || '/images/placeholder.jpg'}
          alt={`${alt} - Image ${selectedIndex + 1}`}
          className={styles.mainImage}
          onError={(e) => {
            (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
          }}
        />
      </div>
      {images.length > 1 && (
        <div className={styles.thumbnails}>
          {images.map((image, index) => (
            <button
              key={index}
              className={clsx(
                styles.thumbnail,
                index === selectedIndex && styles.active
              )}
              onClick={() => setSelectedIndex(index)}
              aria-label={`View image ${index + 1}`}
            >
              <img
                src={image}
                alt={`${alt} thumbnail ${index + 1}`}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

