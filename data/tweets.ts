export const tweets = [
  "2019541411532796202",
  "2021290369669832749",
  "2019926783546544300",
  "2019547487540031947",
  "2012850888013136072",
  "2003423746041008424",
  "1997715669916565810",
  "1994461648950616403",
  "2025995423803142294",
  "1994250444663631900",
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
