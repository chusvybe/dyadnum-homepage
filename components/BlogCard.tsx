"use client";
import React from 'react';
import Image from 'next/image';

interface BlogCardProps {
  title: string;
  description: string;
  image: string;
  author: string;
  date: string;
  authorImage?: string;
}

const BlogCard: React.FC<BlogCardProps> = ({
  title,
  description,
  image,
  author,
  date,
  authorImage = "/whitebg-logo.png"
}) => {
  return (
    <div className="w-full h-full rounded-[24px] md:rounded-[32px] border border-white/10 bg-[#141416] overflow-hidden group hover:border-white/20 transition-all duration-500 flex flex-col space-grotesk">
      {/* Image: Proportional scaling with aspect ratio */}
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 768px) 85vw, (max-width: 1200px) 45vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Vignette Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#141416] via-[#141416]/70 to-transparent" />
      </div>

      {/* Content: Fluid padding and typography */}
      <div className="p-6 md:p-8 flex flex-col flex-1 min-h-[220px]">
        <h3 className="text-white text-lg sm:text-xl md:text-2xl font-medium mb-3 leading-snug group-hover:text-gray-200 transition-colors line-clamp-2">
          {title}
        </h3>
        <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 line-clamp-3 md:line-clamp-4">
          {description}
        </p>

        {/* Footer */}
        <div className="mt-auto flex items-center gap-3">
          <div className="relative w-7 h-7 md:w-8 md:h-8 rounded-full overflow-hidden border border-white/10 bg-white/5">
            <Image
              src={authorImage}
              alt={author}
              fill
              className="object-contain p-1"
            />
          </div>
          <div className="flex flex-wrap items-center gap-x-2 text-[10px] md:text-sm">
            <span className="text-gray-300 font-medium whitespace-nowrap">{author}</span>
            <span className="text-gray-600">•</span>
            <span className="text-gray-500 whitespace-nowrap">{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;