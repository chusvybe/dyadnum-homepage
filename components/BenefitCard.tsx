"use client";
import React from 'react';
import Image from 'next/image';

interface BenefitCardProps {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
  isBackgroundImage?: boolean;
}

const BenefitCard: React.FC<BenefitCardProps> = ({ 
  title, 
  description, 
  image,
  imageWidth = 300,
  imageHeight = 200,
  className = "",
  imageClassName = "",
  contentClassName = "",
  isBackgroundImage = false
}) => {
  return (
    <div className={`relative group rounded-[32px] border border-[#414141] bg-[#141416] transition-all duration-500 hover:border-white/20 p-6 flex flex-col justify-end overflow-hidden ${className}`}>
      {/* Decorative Glow Ellipse */}
      <div 
        className="absolute rounded-full pointer-events-none"
        style={{
          width: '150px',
          height: '150px',
          left: '-75px',
          top: '-75px',
          background: '#D9D9D9',
          filter: 'blur(80px)',
          opacity: 0.15
        }}
      />
      {/* Glossy Top Shine Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[32px] pointer-events-none" />
      
      {/* Background Image */}
      {isBackgroundImage && (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[32px]">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover" // Removed opacity to show exact colors
          />
          {/* Subtle gradient to ensure text readability at the bottom */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
      )}
  
      {/* Image Container (Legacy/Default) */}
      {!isBackgroundImage && (
        <div className={`relative w-full flex items-center justify-center flex-1 ${imageClassName}`}>
          <div className="relative w-full h-full flex items-center justify-center">
            <Image
              src={image}
              alt={title}
              width={imageWidth}
              height={imageHeight}
              className="object-contain max-w-full max-h-full"
            />
          </div>
        </div>
      )}

      {/* Content Section */}
      <div className={`relative z-10 ${contentClassName}`}>
        <h3 className="text-white text-lg font-medium mb-2 text-center">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed text-center">
          {description}
        </p>
      </div>
    </div>
  );
};

export default BenefitCard;
