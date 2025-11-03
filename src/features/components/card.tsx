'use client';

import Image from 'next/image';
import { StoryCardProps } from '../types/cardTypes';

export default function StoryCard({ title, description, imageSrc, altText }: StoryCardProps) {
  return (
    <div className="flex flex-col items-center bg-coffe rounded-lg shadow-lg overflow-hidden hover:scale-105 transition-transform duration-300">
      {/* Image */}
      <div className="relative w-full h-48 md:h-56 lg:h-64"> 
        <Image
          src={imageSrc}
          alt={altText || title}
          fill
          className="object-cover"
        />
      </div>

      {/* Text */}
      <div className="p-4 md:p-6 text-center md:text-left">
        <h3 className="text-xl md:text-2xl font-bold text-dark mb-2">{title}</h3>
        <p className="text-base md:text-lg text-dark/80">{description}</p>
      </div>
    </div>
  );
}
