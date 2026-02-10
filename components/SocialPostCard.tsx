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

const SocialPostCard: React.FC = () => {
    return (
        <div
            className="w-full max-w-[580px] min-h-[300px] sm:min-h-[350px] rounded-[32px] bg-[#141416] border-[1.13px] border-[#414141] p-5 sm:p-8 flex flex-col space-grotesk overflow-hidden"
        >
            {/* Header */}
            <div className="flex justify-between items-start mb-6">
                <div className="flex items-center gap-3">

                    <Image
                        src="/whitebg-logo.png"
                        alt="Dyadnum Logo"
                        width={48}
                        height={48}
                        className="object-contain"
                    />
                    <div className="flex items-center gap-2">
                        <span className="text-white font-medium text-lg sm:text-xl leading-none">Dyadnum</span>
                        <BadgeIcon width={16} height={16} className="text-white" />
                        <span className="text-white/30 text-lg sm:text-xl ml-1">@Dyadnum</span>
                    </div>
                </div>
                <TwitterXIcon width={24} height={24} className="text-white opacity-80" />
            </div>

            {/* Body Content */}
            <div className="text-white/90 text-[15px] leading-[1.6] mb-6 px-2">
                <p>
                    Dyadnum has partnered with <a href="https://x.com/mayan" target="_blank" rel="noopener noreferrer" className="underline cursor-pointer">@MayanFinance</a>, the intent-based cross-chain engine built on <a href="https://x.com/wormhole" target="_blank" rel="noopener noreferrer" className="underline cursor-pointer">@Wormhole</a>&apos;s liquidity routing infrastructure, bringing cross-chain execution into WhatsApp.
                </p>
                <p className="my-2">•</p>
                <p>
                    Expanding our cross-chain reach with seamless swaps and unified liquidity.
                </p>
            </div>

            {/* Timestamp */}
            <div className="flex justify-between items-center mb-6">
                <div className="text-gray-500 text-sm">
                    9:15 PM · Dec 12, 2025
                </div>
                <InfoIcon width={16} height={16} className="text-gray-500 hover:text-gray-300 cursor-pointer" />
            </div>

            {/* Bottom Line */}
            <div className="w-full h-0 border-t-[0.57px] border-white/20 mb-6" />

            {/* Action Footer */}
            <div className="flex items-center gap-8 text-white/30 text-sm">
                <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                    <HeartIcon width={16} height={15} className="group-hover:fill-current" />
                    <span className="font-medium">36</span>
                </div>
                <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                    <RetweetIcon width={19} height={15} className="group-hover:fill-current" />
                    <span className="font-medium">Retweet</span>
                </div>
                <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                    <LinkedInIcon width={14} height={14} className="group-hover:fill-current" />
                    <span className="font-medium">LinkedIn</span>
                </div>
                <div className="flex items-center gap-2 group cursor-pointer hover:text-white transition-colors">
                    <RedditIcon width={16} height={16} className="group-hover:fill-current" />
                    <span className="font-medium">Reddit</span>
                </div>
            </div>
        </div>
    );
};

export default SocialPostCard;
