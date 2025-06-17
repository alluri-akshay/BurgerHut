import React, { useState, useEffect } from "react";

const galleryImages = [
  "/images/image1.jpg",
  "/images/image2.jpg",
  "/images/image3.jpg",
  "/images/image4.jpg",
  "/images/image5.jpg",
  "/images/image6.jpg",
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  // Escape key to close lightbox
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedImage(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section
      id="gallery"
      className="bg-[#0f172a] text-white py-20 px-6 sm:px-12 relative overflow-hidden"
    >
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-yellow-400 mb-4">
          Gallery
        </h2>
        <p className="text-gray-300 text-lg">
          A taste that’s worth capturing – our delicious moments!
        </p>
      </div>

      {/* Animated Scroll Row */}
      <div className="relative overflow-hidden">
        <div className="flex gap-6 w-max animate-scroll-x">
          {[...galleryImages, ...galleryImages].map((src, index) => (
            <div
              key={index}
              className="min-w-[280px] sm:min-w-[300px] h-64 rounded-2xl overflow-hidden shadow-xl group cursor-pointer hover:ring-4 hover:ring-yellow-400 hover:ring-opacity-50 transition-all duration-300"
              onClick={() => setSelectedImage(src)}
            >
              <img
                src={src}
                alt={`Gallery ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black bg-opacity-80 flex items-center justify-center p-4"
          onClick={(e) => {
            // Only close if background is clicked
            if (e.target === e.currentTarget) {
              setSelectedImage(null);
            }
          }}
        >
          <img
            src={selectedImage}
            alt="Selected preview"
            className="max-w-full max-h-[90vh] rounded-xl shadow-2xl transition duration-500"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
