
import React from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import img1 from '../../../img/z7534383670273_cb9381b070b31fb98bcf3c37a24b7888.jpg';
import img2 from '../../../img/z7534383681240_07d2c1c09f8b7471279814df0b3901f9.jpg';
import img3 from '../../../img/z7534383688306_e781f87805ad93bde2bc2cf3d31d43b6.jpg';
import img4 from '../../../img/z7534383670273_cb9381b070b31fb98bcf3c37a24b7888.jpg';

const photos = [
  {
    url: img1,
    alt: 'Romantic sunset'
  },
  {
    url: img2,
    alt: 'Pink flowers'
  },
  // {
  //   url: img3,
  //   alt: 'Holding hands'
  // },
  // {
  //   url: img4,
  //   alt: 'Cozy evening'
  // }
];

export const PhotoGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4 w-full max-w-lg mx-auto p-4">
      {photos.map((photo, index) => (
        <div 
          key={index} 
          className="aspect-square rounded-2xl overflow-hidden border-4 border-white shadow-lg rotate-[-2deg] odd:rotate-[2deg] transition-transform hover:rotate-0 hover:scale-105"
        >
          <ImageWithFallback 
            src={photo.url} 
            alt={photo.alt} 
            className="w-full h-full object-cover"
          />
        </div>
      ))}
    </div>
  );
};
