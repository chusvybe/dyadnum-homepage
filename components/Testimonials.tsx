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

  const cardClass = "shrink-0 w-[calc(100vw-40px)] sm:w-[420px] md:w-[480px] xl:w-[520px] h-[410px] sm:h-[400px]";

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
        <div className="space-y-8 mx-auto">
          {/* Top Row - Scrolling Left */}
          {/* On screens >= 1440px this row shows ALL tweets in a single row */}
          <div
            className="relative"
            onMouseEnter={() => setPausedRow('top')}
            onMouseLeave={() => setPausedRow(null)}
          >
            <div className="flex gap-6 overflow-hidden">
              {/* Default: top half of tweets */}
              <div
                className="flex gap-6 animate-scroll-left w-max desktop:hidden will-change-transform"
                style={{
                  animationPlayState: pausedRow === 'top' ? 'paused' : 'running'
                }}
              >
                {[...topRowTweets, ...topRowTweets].map((id, index) => (
                  <div
                    key={`top-sm-${id}-${index}`}
                    className={cardClass}
                  >
                    <SocialPostCard
                      tweetData={tweetDataMap[id]}
                      isLoading={loading && !tweetDataMap[id]}
                    />
                  </div>
                ))}
              </div>

              {/* Wide screens (1440px+): all tweets in one row */}
              <div
                className="hidden desktop:flex gap-6 animate-scroll-left w-max will-change-transform"
                style={{
                  animationPlayState: pausedRow === 'top' ? 'paused' : 'running'
                }}
              >
                {[...tweets, ...tweets].map((id, index) => (
                  <div
                    key={`top-lg-${id}-${index}`}
                    className={cardClass}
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

          {/* Bottom Row - Scrolling Right — hidden on screens >= 1440px */}
          <div
            className="relative desktop:hidden"
            onMouseEnter={() => setPausedRow('bottom')}
            onMouseLeave={() => setPausedRow(null)}
          >
            <div className="flex gap-6 overflow-hidden">
              <div
                className="flex gap-6 animate-scroll-right w-max will-change-transform"
                style={{
                  animationPlayState: pausedRow === 'bottom' ? 'paused' : 'running'
                }}
              >
                {[...bottomRowTweets, ...bottomRowTweets].map((id, index) => (
                  <div
                    key={`bottom-${id}-${index}`}
                    className={cardClass}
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


