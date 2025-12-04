import React from "react";

const galleryImages = [
  "/assets/img/gallery/gallery-1.jpg",
  "/assets/img/gallery/gallery-2.jpg",
  "/assets/img/gallery/gallery-3.jpg",
  "/assets/img/gallery/gallery-4.jpg",
  "/assets/img/gallery/gallery-5.jpg",
  "/assets/img/gallery/gallery-6.jpg",
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-4">Gallery</h2>
        <p className="text-center text-gray-600 mb-8">
          A glimpse of our ambience and dishes.
        </p>

        <div className="grid sm:grid-cols-3 gap-4">
          {galleryImages.map((src) => (
            <div key={src} className="overflow-hidden rounded-lg">
              <img
                src={src}
                alt="Restaurant gallery"
                className="w-full h-40 object-cover hover:scale-105 transition-transform duration-200"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
