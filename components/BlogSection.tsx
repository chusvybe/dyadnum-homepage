"use client";
import React, { useRef, useEffect } from 'react';
import Image from 'next/image';
import { useSlider } from '@/hooks/useSlider';
import BlogCard from './BlogCard';

const blogData = [
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog-1.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog-2.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog-3.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog-2.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
];

const BlogSection = () => {
  const { currentIndex, next, prev } = useSlider({ totalItems: blogData.length });
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollContainerRef.current) {
      const scrollAmount = currentIndex * (400 + 24); // Card width + gap
      scrollContainerRef.current.scrollTo({
        left: scrollAmount,
        behavior: 'smooth',
      });
    }
  }, [currentIndex]);

  return (
    <section className="py-24 px-6 bg-black overflow-hidden">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-medium mb-6 hover:bg-white/10 transition-colors">
          Blog
        </button>
        <h2 className="text-white text-4xl md:text-6xl font-light leading-tight tracking-tight">
          Dyadnum <span className="italic font-serif">dispatches</span>
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Where the sharpest minds in crypto spill the trades,<br />tools, and tactics that actually move the market
        </p>
      </div>

      {/* Carousel Container */}
      <div className="relative max-w-7xl mx-auto px-4">
        {/* Navigation Arrows */}
        <div className="absolute top-1/2 -left-12 -translate-y-1/2 z-10 hidden md:block">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            ←
          </button>
        </div>
        <div className="absolute top-1/2 -right-12 -translate-y-1/2 z-10 hidden md:block">
          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-white/10 bg-white/5 flex items-center justify-center text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-sm"
          >
            →
          </button>
        </div>

        {/* Scrollable Area / Grid */}
        <div 
          ref={scrollContainerRef}
          className="flex flex-col md:flex-row gap-6 md:overflow-x-auto hide-scrollbar pb-8 md:scroll-smooth snap-y md:snap-x snap-mandatory"
        >
          {blogData.map((post, index) => (
            <div key={index} className="snap-center md:snap-start">
              <BlogCard {...post} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer Button */}
      <div className="mt-16 text-center">
        <button className="group relative px-8 py-4 bg-white/5 border border-white/10 rounded-full overflow-hidden transition-all duration-500 hover:border-white/20">
          {/* Glassy Slide Effect Layer */}
          <div className="absolute inset-0 w-0 bg-white/10 transition-all duration-500 group-hover:w-full" />
          
          <span className="relative text-white font-medium flex items-center gap-2">
            Visit Our Blog 
            <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
          </span>
        </button>
      </div>
    </section>
  );
};

export default BlogSection;
