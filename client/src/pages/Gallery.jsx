import React, { useState } from 'react';

const galleryImages = [
  { src: '/assets/dish1.jpg', alt: 'Dish 1' },
  { src: '/assets/dish2.jpg', alt: 'Dish 2' },
  { src: '/assets/interior2.jpg', alt: 'Interior' }
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section>
      <h2>Gallery</h2>

      {/* Gallery grid */}
      <div className="gallery-grid">
        {galleryImages.map((img, i) => (
          <div
            key={i}
            className="gallery-card"
            onClick={() => setLightbox(img)}
          >
            <img src={process.env.PUBLIC_URL + img.src} alt={img.alt} />
            <div className="gallery-info">{img.caption}</div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={process.env.PUBLIC_URL + lightbox.src} alt={lightbox.alt} />
        </div>
      )}

      {/* Awards */}
      <h3>Awards</h3>
      <ul>
        <li>Culinary Excellence Award – 2022</li>
        <li>Restaurant of the Year – 2023</li>
        <li>Best Fine Dining Experience – Foodie Magazine, 2023</li>
      </ul>

      {/* Customer Reviews */}
      <h3>Customer Reviews</h3>
      <blockquote>“Exceptional ambiance and unforgettable flavors.” – Gourmet Review</blockquote>
      <blockquote>“A must-visit restaurant for food enthusiasts.” – The Daily Bite</blockquote>
    </section>
  );
}
