"use client";
import React from 'react';
import Image from 'next/image';

interface CardProps {
  title: string;
  description: string;
  image: string;
  imageWidth: number;
  imageHeight: number;
  hasGlow?: boolean;
}

const Card: React.FC<CardProps> = ({ title, description, image, imageWidth, imageHeight, hasGlow = false }) => {
  return (
    <div className="relative group rounded-[32px] border border-white/10 bg-[#141416] transition-all duration-500 hover:border-white/20 hover:bg-[#141416] flex flex-col items-center justify-between h-[500px] w-[350px] mx-auto overflow-hidden">
      {/* Glossy Top Shine Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[32px] pointer-events-none z-10" />

      {/* Center Glow Ellipse - Behind Illustration */}
      {hasGlow && (
        <div 
          className="absolute rounded-full pointer-events-none"
          style={{
            width: '174px',
            height: '174px',
            left: '50%',
            top: '20%',
            transform: 'translate(-50%, -50%)',
            background: '#D9D9D9',
            filter: 'blur(100px)',
            opacity: 0.2,
            zIndex: 0
          }}
        />
      )}

      {/* Illustration Container - Takes more space */}
      <div className="w-full flex items-center justify-center flex-1 relative z-[5] pt-8">
        <div style={{ width: `${imageWidth}px`, height: `${imageHeight}px` }}>
          <Image
            src={image}
            alt={title}
            width={imageWidth}
            height={imageHeight}
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* Content Section - Takes less space */}
      <div className="text-center relative z-10 flex flex-col w-full px-6 pb-8">
        <h3 className="text-white text-xl font-medium mb-3">
          {title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed">
          {description}
        </p>
      </div>
    </div>
  );
};

export default Card;
