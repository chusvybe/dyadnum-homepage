export const tweets = [
  "1994250444663631900", // 2025-11-28 — UnidentifiedDao AMA
  "2019541411532796202", // 2025-12-12 — Dyadnum is now live
  "2021290369669832749", // 2025-12-13 — Polygon: WhatsApp trading bot
  "2019926783546544300", // 2025-12-14 — Turnkey: non-custodial wallets
  "2019547487540031947", // 2025-12-15 — Coinbase Dev: Onramp
  "2012850888013136072", // 2025-12-16 — Dyadnum: GitBook live
  "2003423746041008424", // 2025-12-17 — Dyadnum: 6,000+ waitlist
  "1997715669916565810", // 2025-12-18 — Wormhole: waitlist open
  "1994461648950616403", // 2025-12-19 — Mayan: partnership
  "2025995423803142294", // 2026-02-23 — Arbitrum: trade on WhatsApp
  "2028518129542844638", // 2026-03-02 17:09 — Polygon: crosschain swaps live
  "2028529732401467742", // 2026-03-02 17:55 — Wormhole Ecosystem: trade engine live
  "2028529901490332005", // 2026-03-02 17:56 — Mayan: easy as sending a message
];

export interface TweetData {
  data: {
    id: string;
    text: string;
    created_at: string;
    public_metrics: {
      retweet_count: number;
      reply_count: number;
      like_count: number;
      quote_count: number;
      bookmark_count: number;
      impression_count: number;
    };
    edit_history_tweet_ids: string[];
    author_id: string;
  };
  includes: {
    users: Array<{
      id: string;
      name: string;
      username: string;
      profile_image_url: string;
    }>;
  };
}
