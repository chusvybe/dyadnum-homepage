"use client";

"use client";

import { useState } from 'react';
import Image from 'next/image';

export default function TestimonialsSection() {
  const [pausedRow, setPausedRow] = useState<string | null>(null);

  // Using tweet.webp for all tweets
  const topRowTweets: string[] = Array(6).fill('/tweet.webp');
  const bottomRowTweets: string[] = Array(6).fill('/tweet.webp');

  return (
    <div className="min-h-screen bg-black py-20 overflow-hidden">
      <div className="">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-4 py-2 bg-gray-800 rounded-full mb-6">
            <span className="text-gray-400 text-sm">Testimonials</span>
          </div>
          <h2 className="text-5xl font-bold text-white mb-4">
            What our users say
            <br />
            <span className="italic font-light">about us</span>
          </h2>
          <p className="text-gray-400 text-lg mt-6">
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
                className="flex gap-6 animate-scroll-left"
                style={{
                  animationPlayState: pausedRow === 'top' ? 'paused' : 'running'
                }}
              >
                {[...topRowTweets, ...topRowTweets].map((tweet: string, index: number) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[450px] h-[250px] rounded-xl border border-gray-800 overflow-hidden relative"
                  >
                    <Image 
                      src={tweet} 
                      alt={`Tweet ${index + 1}`}
                      fill
                      className="object-cover"
                    />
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
                className="flex gap-6 animate-scroll-right"
                style={{
                  animationPlayState: pausedRow === 'bottom' ? 'paused' : 'running'
                }}
              >
                {[...bottomRowTweets, ...bottomRowTweets].map((tweet: string, index: number) => (
                  <div
                    key={index}
                    className="flex-shrink-0 w-[450px] h-[250px] rounded-xl border border-gray-800 overflow-hidden relative"
                  >
                    <Image 
                      src={tweet} 
                      alt={`Tweet ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        @keyframes scroll-right {
          0% {
            transform: translateX(-50%);
          }
          100% {
            transform: translateX(0);
          }
        }

        .animate-scroll-left {
          animation: scroll-left 60s linear infinite;
        }

        .animate-scroll-right {
          animation: scroll-right 60s linear infinite;
        }
      `}</style>
    </div>
  );
}