"use client";

import { useState } from 'react';
import SocialPostCard from './SocialPostCard';
import { tweets } from '@/data/tweets';
import { mockTweetData } from '@/data/mockTweets';

export default function TestimonialsSection() {
  const [pausedRow, setPausedRow] = useState<string | null>(null);

  // Split tweets into two rows sequentially (odds/evens to interleave)
  const topRowTweets = tweets.filter((_, i) => i % 2 === 0);
  const bottomRowTweets = tweets.filter((_, i) => i % 2 === 1);

  const cardClass = "sm:w-[480px] md:w-[500px] lg:w-[510px] xl:w-[520px] 2xl:w-[580px] h-[410px] sm:h-[380px] lg:h-[400px] xl:h-[440px]";

  const renderRow = (rowTweets: string[], type: 'top' | 'bottom') => {
    // Ensure the scrolling content is wide enough to fill any screen before looping
    // We duplicate the row enough times to exceed 5000px, then double that for the marquee
    let baseList = [...rowTweets];
    // Estimate card width (max 800px + 16px gap)
    while (baseList.length * 816 < 5000) {
      baseList = [...baseList, ...rowTweets];
    }
    const duplicatedTweets = [...baseList, ...baseList];

    const animationClass = type === 'top' ? 'animate-scroll-left delay-100' : 'animate-scroll-right delay-100';

    return (
      <div
        className="relative"
        onMouseEnter={() => setPausedRow(type)}
        onMouseLeave={() => setPausedRow(null)}
      >
        <div className="flex gap-4 overflow-hidden">
          <div
            className={`flex gap-4 ${animationClass} w-max will-change-transform`}
            style={{
              animationPlayState: pausedRow === type ? 'paused' : 'running'
            }}
          >
            {duplicatedTweets.map((id, index) => (
              <div
                key={`${type}-${id}-${index}`}
                className={cardClass}
              >
                <SocialPostCard
                  tweetData={mockTweetData[id]}
                  isLoading={false}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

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
        <div className="space-y-2 mx-auto ">
          {renderRow(topRowTweets, 'top')}
          {renderRow(bottomRowTweets, 'bottom')}
        </div>
      </div>
    </div>
  );
}
