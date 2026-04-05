import React from 'react';
import citiesData from '../data/cities.json';

const Gallery = () => {
  // Flatten all city images into a single array for the gallery
  const allImages = citiesData.reduce((acc, city) => {
    const imagesWithMetadata = city.images.map(img => ({
      src: img,
      alt: city.name,
      id: city.id
    }));
    return [...acc, ...imagesWithMetadata];
  }, []);

  return (
    <div className="page-container">
      <h2 className="page-title">Photo Gallery</h2>
      <div className="gallery-grid">
        {allImages.map((img, index) => (
          <div key={`${img.id}-${index}`} className="gallery-item">
            <img src={img.src} alt={img.alt} className="gallery-image" />
            <div className="gallery-overlay">
              <span>{img.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
