"use client";

import { useState, useEffect } from 'react';
import SocialPostCard from './SocialPostCard';
import { tweets, TweetData } from '@/data/tweets';

export default function TestimonialsSection() {
  const [pausedRow, setPausedRow] = useState<string | null>(null);
  const [tweetDataMap, setTweetDataMap] = useState<Record<string, TweetData>>({});
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchTweets = async () => {
      setLoading(true);
      const results: Record<string, TweetData> = {};

      try {
        await Promise.all(
          tweets.map(async (id) => {
            try {
              const res = await fetch(`/api/tweet?id=${id}`);
              if (res.ok) {
                results[id] = await res.json();
              }
            } catch (err) {
              console.error(`Failed to fetch tweet ${id}:`, err);
            }
          })
        );
        setTweetDataMap(results);
      } catch (err) {
        console.error('Error fetching tweets:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchTweets();
  }, []);

  // Split tweets into two rows
  const topRowTweets = tweets.slice(0, Math.ceil(tweets.length / 2));
  const bottomRowTweets = tweets.slice(Math.ceil(tweets.length / 2));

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
        <div className="space-y-8 max-w-[2990px] mx-auto">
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
                {/* Render cards twice for seamless loop */}
                {[...topRowTweets, ...topRowTweets].map((id, index) => (
                  <div
                    key={`${id}-${index}`}
                    className="shrink-0 w-[calc(100vw-40px)] md:w-[580px] h-[410px] sm:h-[400px]"
                  >
                    <SocialPostCard
                      tweetData={tweetDataMap[id]}
                      isLoading={loading && !tweetDataMap[id]}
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
                className="flex gap-6 animate-scroll-right w-max"
                style={{
                  animationPlayState: pausedRow === 'bottom' ? 'paused' : 'running'
                }}
              >
                {/* Render cards twice for seamless loop */}
                {[...bottomRowTweets, ...bottomRowTweets].map((id, index) => (
                  <div
                    key={`${id}-${index}`}
                    className="shrink-0 w-[calc(100vw-40px)] md:w-[580px] h-[410px] sm:h-[400px]"
                  >
                    <SocialPostCard
                      tweetData={tweetDataMap[id]}
                      isLoading={loading && !tweetDataMap[id]}
                    />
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
