"use client";
import React, { useRef, useEffect } from 'react';
import { useSlider } from '@/hooks/useSlider';
import BlogCard from './BlogCard';
import GlassButton from './glass-button';
import Link from 'next/link';

interface BlogPost {
  title: string;
  description: string;
  image: string;
  author: string;
  date: string;
}

const blogData: BlogPost[] = [
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog1.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog2.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
  {
    title: 'The New Way Of Trading',
    description: 'Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.',
    image: '/blog3.webp',
    author: 'Dyadnum',
    date: 'Dec 31, 2025',
  },
];

const BlogSection: React.FC = () => {
  const { currentIndex, next, prev } = useSlider({ totalItems: blogData.length });
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const firstCard = container.querySelector('.card-wrapper') as HTMLElement;

        if (firstCard) {
          // Calculate dynamic width + gap for smooth scrolling at any screen size
          const cardWidth = firstCard.offsetWidth;
          const gap = parseInt(window.getComputedStyle(container).gap) || 24;

          container.scrollTo({
            left: currentIndex * (cardWidth + gap),
            behavior: 'smooth',
          });
        }
      }
    };

    handleScroll();
    // Re-calculate on window resize to keep current card centered
    window.addEventListener('resize', handleScroll);
    return () => window.removeEventListener('resize', handleScroll);
  }, [currentIndex]);

  return (
    <section id="blog" className="py-24 px-4 md:px-6 bg-black overflow-hidden space-grotesk">
      {/* Header */}
      <div className="text-center mb-16 md:mb-20">
        <button className="px-4 py-1 rounded-full h-[32px] bg-[#FFFFFF1A] text-white text-sm mb-6 hover:bg-white/10 transition-colors space-grotesk"
          style={{
            background: "#FFFFFF1A",
            backdropFilter: "blur(10px)",
          }}
        >
          Blog
        </button>
        <h2 className="text-white text-[32px] sm:text-4xl md:text-[64px] leading-tight tracking-tight font-owners"

          style={{
            background: "linear-gradient(0deg, #FFFFFF 0%, #999999 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Dyadnum <span className="italic font-instrument-serif">dispatches</span>
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-xs sm:text-sm md:text-base leading-relaxed px-4">
          Where the sharpest minds in crypto spill the trades,<br className="hidden sm:block" />
          tools, and tactics that actually move the market
        </p>
      </div>

      {/* Carousel */}
      <div className="relative max-w-7xl mx-auto group">
        {/* Nav Arrows - Hidden on mobile, visible on hover for desktop */}
        <div className="absolute top-1/2 -left-4 lg:-left-15 -translate-y-1/2 z-10 hidden lg:block">
          <button
            onClick={prev}
            className="w-12 h-12 rounded-full border border-white/10 bg-black/50 flex items-center justify-center text-white hover:bg-white/20 transition-all backdrop-blur-md"
          >
            ←
          </button>
        </div>
        <div className="absolute top-1/2 -right-4 lg:-right-15 -translate-y-1/2 z-10 hidden lg:block">
          <button
            onClick={next}
            className="w-12 h-12 rounded-full border border-white/10 bg-black/50 flex items-center justify-center text-white hover:bg-white/20 transition-all backdrop-blur-md"
          >
            →
          </button>
        </div>

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-auto hide-scrollbar gap-4 md:gap-6 pb-8 snap-x snap-mandatory px-4 md:px-0"
        >
          {blogData.map((post, index) => (
            <div
              key={index}
              className="card-wrapper flex-shrink-0 pt-5 snap-center w-[85%] sm:w-[45%] lg:w-[31%]"
            >
              <BlogCard {...post} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}

      <div className="mt-16 flex justify-center">
        <Link href="/blog">
          <GlassButton isDark={true} className="text-base w-[168px]">
            <button className="w-full py-4 px-8 flex items-center justify-center gap-2 group relative overflow-hidden cursor-pointer">
              <span className="relative text-white font-medium flex items-center gap-2">
                Visit Our Blog
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M11.5312 0H12.2812V9H10.7812V2.5625L1.5625 11.7812L1.03125 12.3125L0 11.25L0.53125 10.7188L9.75 1.5H3.28125V0H11.5312Z" fill="white" />
                </svg>
              </span>
            </span>
          </button>
        </GlassButton>
        </Link>
      </div>
    </section>
  );
};

export default BlogSection;