"use client";

import { useState } from 'react';
import SocialPostCard from './SocialPostCard';

export default function TestimonialsSection() {
  const [pausedRow, setPausedRow] = useState<string | null>(null);

  // We can just use numbers for the count since we mapped them to components
  const rowSize = 6;

  return (
    <div className="min-h-screen bg-black py-20 overflow-hidden relative z-10">
      <div className="">
        {/* Header */}
        <div className="text-center mb-16">
          <button className="px-4 py-1 rounded-full h-[32px] bg-[#FFFFFF1A] text-white text-xs font-medium mb-6 hover:bg-white/10 transition-colors space-grotesk"
            style={{
              background: "#FFFFFF1A",
              backdropFilter: "blur(10px)",
            }}
          >
            Testimonials
          </button>
          <h2 className="text-[32px] sm:text-4xl md:text-[64px] mb-4 font-instrument-serif"
            style={{
              background: "linear-gradient(0deg, #FFFFFF 0%, #999999 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}  
          >
            What our users say
            <br />
            <span className="font-instrument-serif font-normal italic">about us</span>
          </h2>
          <p className="text-gray-400 text-lg mt-6 space-grotesk">
            Learn what truly makes our users passionate about our
            <br />
            product and services
          </p>
        </div>

        {/* Testimonials Container */}
        <div className="space-y-8">
          {/* Top Row - Scrolling Left */}
          <div
            className="relative"
            onMouseEnter={() => setPausedRow('top')}
            onMouseLeave={() => setPausedRow(null)}
          >
            <div className="flex gap-6 overflow-hidden">
              <div
                className="flex gap-6 animate-scroll-left w-max"
                style={{
                  animationPlayState: pausedRow === 'top' ? 'paused' : 'running'
                }}
              >
                {[...Array(rowSize * 2)].map((_, index) => (
                  <div
                    key={index}
                    className="shrink-0 w-[calc(100vw-40px)] md:w-[580px]"
                  >
                    <SocialPostCard />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Row - Scrolling Right */}
          <div
            className="relative"
            onMouseEnter={() => setPausedRow('bottom')}
            onMouseLeave={() => setPausedRow(null)}
          >
            <div className="flex gap-6 overflow-hidden">
              <div
                className="flex gap-6 animate-scroll-right w-max"
                style={{
                  animationPlayState: pausedRow === 'bottom' ? 'paused' : 'running'
                }}
              >
                {[...Array(rowSize * 2)].map((_, index) => (
                  <div
                    key={index}
                    className="shrink-0 w-[calc(100vw-40px)] md:w-[580px]"
                  >
                    <SocialPostCard />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
