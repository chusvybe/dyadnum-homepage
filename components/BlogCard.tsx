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
  authorImage = "/logo3d.png" // Default to logo if no author image
}) => {
  return (
    <div className="flex-shrink-0 w-full md:w-[400px] h-[550px] rounded-[32px] border border-white/10 bg-[#141416] overflow-hidden group hover:border-white/20 transition-all duration-500 flex flex-col">
      {/* Image Container */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        {/* Seamless Blend Overlay */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#141416] via-[#141416]/80 to-transparent" />
      </div>

      {/* Content Container */}
      <div className="p-8 flex flex-col flex-1">
        <h3 className="text-white text-2xl font-medium mb-4 leading-snug group-hover:text-gray-200 transition-colors">
          {title}
        </h3>
        <p className="text-gray-400 text-sm leading-relaxed mb-8 line-clamp-3">
          {description}
        </p>

        {/* Author Footer */}
        <div className="mt-auto flex items-center gap-3">
          <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/10">
            <Image
              src={authorImage}
              alt={author}
              fill
              className="object-cover"
            />
          </div>
          <div className="flex gap-2 text-xs">
            <span className="text-gray-300 font-medium">{author}</span>
            <span className="text-gray-500">{date}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
