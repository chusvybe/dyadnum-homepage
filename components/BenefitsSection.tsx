"use client";
import React from 'react';
import FingerprintScan from './FingerprintScan';
import AiPoweredChat from './AiPoweredChat';
import WalletCards from './WalletCards';
import GlobalAccess from './GlobalAccess';

const BenefitsSection = () => {
  return (
    <section id="benefits" className="py-24 px-6">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1 rounded-full h-[32px] bg-[#FFFFFF1A] text-white text-xs font-medium mb-6 hover:bg-white/10 transition-colors space-grotesk"
          style={{
            background: "#FFFFFF1A",
            backdropFilter: "blur(10px)",
          }}
        >
          Benefits
        </button>
        <h2 className="text-white text-[32px] sm:text-4xl md:text-[64px] leading-tight tracking-tight font-owners"

          style={{
            background: "linear-gradient(0deg, #FFFFFF 0%, #999999 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Additional <span className="italic font-instrument-serif">benefits</span> across<br />the ecosystem
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-sm md:text-xl leading-relaxed space-grotesk">
          Discover extra advantages and what makes us different
        </p>
      </div>

      {/* Benefits Grid */}
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Row - Uneven columns (3:2 ratio) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="md:col-span-3">
            <FingerprintScan />
          </div>
          <div className="md:col-span-2">
            <AiPoweredChat />
          </div>
        </div>

        {/* Bottom Row - Uneven columns (2:3 ratio) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="md:col-span-2">
            <WalletCards />
          </div>
          <div className="md:col-span-3">
            <GlobalAccess />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
