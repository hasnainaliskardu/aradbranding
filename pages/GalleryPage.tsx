import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { GALLERY_IMAGES } from '../constants';

const GalleryItem = ({ image }: { image: typeof GALLERY_IMAGES[0] }) => {
    return (
        <div className="group relative overflow-hidden rounded-lg shadow-lg aspect-square scroll-animation">
            <img src={image.src} alt={image.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-500 flex flex-col justify-end p-4">
                <h3 className="text-white text-xl font-bold transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    {image.title}
                </h3>
                <p className="text-gold text-sm transform translate-y-full group-hover:translate-y-0 transition-transform duration-500" style={{transitionDelay: '100ms'}}>
                    {image.category}
                </p>
            </div>
        </div>
    );
}

const GalleryPage = () => {
    useScrollAnimation();
  return (
    <div className="pt-16">
      {/* Page Header */}
      <section className="py-20 bg-royal-blue text-white text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 animate-fade-in-up">
          <h1 className="text-4xl md:text-5xl font-extrabold">Our Gallery</h1>
          <p className="mt-4 text-lg max-w-3xl mx-auto">A visual journey through our operations, products, and global presence.</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-light-bg dark:bg-dark-bg">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                {GALLERY_IMAGES.map((image) => (
                    <GalleryItem key={image.id} image={image} />
                ))}
            </div>
        </div>
      </section>
    </div>
  );
};

export default GalleryPage;