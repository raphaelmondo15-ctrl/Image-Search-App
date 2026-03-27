import React from "react";

const ImageModal = ({ image, onClose }) => {
  if (!image) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
      onClick={onClose} // close when clicking outside
    >
      <div
        className="bg-white rounded-lg overflow-hidden max-w-3xl w-full"
        onClick={(e) => e.stopPropagation()} // prevent closing when clicking modal content
      >
        {/* Image */}
        <img
          src={image.urls.regular}
          alt={image.alt_description || "Image"}
          className="w-full object-contain"
        />

        {/* Description */}
        {image.alt_description && (
          <div className="p-4 text-gray-700">{image.alt_description}</div>
        )}

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-1 hover:bg-opacity-80 transition"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default ImageModal;