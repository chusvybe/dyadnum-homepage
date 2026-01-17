"use client";
import React from 'react';
import Image from 'next/image';

interface FeatureCardProps {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  title, 
  description, 
  image,
  imageWidth = 300,
  imageHeight = 200,
  className = "",
  imageClassName = "",
  contentClassName = ""
}) => {
  return (
    <div className={`relative group rounded-[32px] border border-[#414141] bg-[#141416] transition-all duration-500 hover:border-white/20 p-6 flex flex-col h-[450px] overflow-hidden ${className}`}>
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
      
      {/* Image Container */}
      <div className={`relative w-full flex items-start justify-center flex-1 ${imageClassName}`}>
        <div className="relative" style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }}>
          <Image
            src={image}
            alt={title}
            width={imageWidth}
            height={imageHeight}
            className="object-contain"
          />
        </div>
      </div>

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

export default FeatureCard;
