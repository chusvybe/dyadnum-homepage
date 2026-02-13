import { NextResponse } from "next/server";
import { mockTweetData } from "@/data/mockTweets";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const tweetId = searchParams.get("id");

  if (!tweetId) {
    return NextResponse.json({ error: "ID required" }, { status: 400 });
  }

  // Use mock data as primary source as requested (no credits)
  if (mockTweetData[tweetId]) {
    return NextResponse.json(mockTweetData[tweetId]);
  }

  try {
    const token = process.env.X_BEARER_TOKEN;
    if (!token) {
      return NextResponse.json(
        { error: "API configuration error (token missing)" },
        { status: 500 },
      );
    }

    const res = await fetch(
      `https://api.twitter.com/2/tweets/${tweetId}?tweet.fields=public_metrics,created_at&expansions=author_id&user.fields=name,username,profile_image_url`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Twitter API error (${res.status}):`, errorText);
      return NextResponse.json(
        { error: "Twitter API error", details: errorText },
        { status: res.status },
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error: any) {
    console.error("Error fetching tweet:", error);
    return NextResponse.json(
      { error: "Failed to fetch tweet", message: error.message },
      { status: 500 },
    );
  }
}
