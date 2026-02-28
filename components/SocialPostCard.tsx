"use client";
import React from 'react';
import Image from 'next/image';
import {
    HeartIcon,
    RetweetIcon,
    LinkedInIcon,
    RedditIcon,
    InfoIcon,
    TwitterXIcon,
    BadgeIcon
} from './icon';
import { TweetData } from '@/data/tweets';

interface SocialPostCardProps {
    tweetData?: TweetData;
    isLoading?: boolean;
}

const linkifyMentions = (text: string) => {
    const parts = text.split(/(@\w+)/g);
    return parts.map((part, i) => {
        if (part.startsWith('@')) {
            const username = part.slice(1);
            return (
                <a
                    key={i}
                    href={`https://x.com/${username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D9BF0] hover:underline"
                    onClick={(e) => e.stopPropagation()}
                >
                    {part}
                </a>
            );
        }
        return part;
    });
};

const SkeletonRow = ({ width, height = "12px", className = "" }: { width: string, height?: string, className?: string }) => (
    <div
        className={`bg-white/5 animate-pulse rounded-full ${className}`}
        style={{ width, height }}
    />
);

const SocialPostCard: React.FC<SocialPostCardProps> = React.memo(({ tweetData, isLoading }) => {
    if (isLoading) {
        return (
            <div className="w-full max-w-[580px] h-[400px] sm:h-[410px] rounded-[32px] bg-[#141416] border-[1.13px] border-[#414141] p-5 sm:p-8 flex flex-col space-grotesk overflow-hidden">
                {/* Header Skeleton */}
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-white/5 animate-pulse shrink-0" />
                        <div className="flex flex-col gap-2">
                            <SkeletonRow width="120px" height="14px" />
                            <SkeletonRow width="80px" height="10px" />
                        </div>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-white/5 animate-pulse" />
                </div>

                {/* Body Skeleton */}
                <div className="grow flex flex-col gap-3 mb-6 px-2">
                    <SkeletonRow width="90%" />
                    <SkeletonRow width="85%" />
                    <SkeletonRow width="40%" />
                </div>

                {/* Footer Skeleton */}
                <div className="w-full h-0 border-t-[0.57px] border-white/10 mb-6" />
                <div className="flex items-center gap-8">
                    <SkeletonRow width="24px" height="14px" />
                    <SkeletonRow width="24px" height="14px" />
                    <SkeletonRow width="60px" height="14px" />
                    <SkeletonRow width="60px" height="14px" />
                </div>
            </div>
        );
    }

    if (!tweetData) {
        return (
            <div className="w-full max-w-[580px] h-[360px] sm:h-[400px] rounded-[32px] bg-[#141416] border-[1.13px] border-[#414141] p-5 sm:p-8 flex items-center justify-center">
                <div className="text-white/50 text-center">
                    <p>Tweet data unavailable</p>
                    <p className="text-xs mt-2 opacity-50">Check your API configuration</p>
                </div>
            </div>
        );
    }

    const { data, includes } = tweetData;
    const author = includes.users[0];
    const metrics = data.public_metrics;

    const formattedDate = new Date(data.created_at).toLocaleString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const tweetUrl = encodeURIComponent(`https://x.com/${author.username}/status/${data.id}`);
    const tweetText = encodeURIComponent(data.text || '');

    return (
        <div
            className="w-full max-w-[580px] h-full sm:h-[400px] rounded-[32px] bg-[#141416] border-[1.13px] border-[#414141] p-5 sm:p-8 flex flex-col space-grotesk overflow-hidden"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <a
                    href={`https://x.com/${author.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 group/author"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <Image
                            src={author.profile_image_url}
                            alt={author.name}
                            fill
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col min-w-0">
                        <div className="flex items-center gap-1">
                            <span className="text-white font-medium text-lg sm:text-lg leading-none truncate group-hover/author:underline">{author.name}</span>
                            <BadgeIcon width={16} height={16} className="text-[#1D9BF0] shrink-0" />
                        </div>
                        <span className="text-white/30 text-sm truncate">@{author.username}</span>
                    </div>
                </a>
                <a
                    href={`https://x.com/${author.username}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                >
                    <TwitterXIcon width={24} height={24} className="text-white opacity-80 shrink-0 hover:opacity-100 transition-opacity" />
                </a>
            </div>

            {/* Body Content */}
            <div className="text-white/90 text-[15px] leading-[1.6] mb-6 px-2 grow">
                <p className="whitespace-pre-wrap">
                    {linkifyMentions(data.text)}
                </p>
            </div>

            {/* Timestamp */}
            <div className="flex justify-between items-center mb-6">
                <div className="text-gray-500 text-sm">
                    {formattedDate}
                </div>
                <InfoIcon width={16} height={16} className="text-gray-500 hover:text-gray-300 cursor-pointer" />
            </div>

            {/* Bottom Line */}
            <div className="w-full h-0 border-t-[0.57px] border-white/20 mb-6" />

            {/* Action Footer */}
            <div className="flex items-center gap-8 text-white/30 text-sm">
                <a
                    href={`https://twitter.com/intent/like?tweet_id=${data.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 group cursor-pointer hover:text-[#F91880] transition-colors"
                >
                    <HeartIcon width={16} height={15} className="group-hover:fill-current" />
                    <span className="font-medium">{metrics.like_count}</span>
                </a>
                <a
                    href={`https://twitter.com/intent/retweet?tweet_id=${data.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 group cursor-pointer hover:text-[#00BA7C] transition-colors"
                >
                    <RetweetIcon width={19} height={15} className="group-hover:fill-current" />
                    <span className="font-medium">{metrics.retweet_count}</span>
                </a>
                <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${tweetUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 group cursor-pointer hover:text-[#0A66C2] transition-colors"
                >
                    <LinkedInIcon width={14} height={14} className="group-hover:fill-current" />
                    <span className="font-medium">LinkedIn</span>
                </a>
                <a
                    href={`https://www.reddit.com/submit?url=${tweetUrl}&title=${tweetText}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-2 group cursor-pointer hover:text-[#FF4500] transition-colors"
                >
                    <RedditIcon width={16} height={16} className="group-hover:fill-current" />
                    <span className="font-medium">Reddit</span>
                </a>
            </div>
        </div>
    );
});

SocialPostCard.displayName = "SocialPostCard";

export default SocialPostCard;
