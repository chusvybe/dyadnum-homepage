"use client";
import React from 'react';
import FingerprintScan from './FingerprintScan';
import AiPoweredChat from './AiPoweredChat';
import WalletCards from './WalletCards';
import GlobalAccess from './GlobalAccess';

const BenefitsSection = () => {
  return (
    <section className="py-24 px-6">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-medium mb-6 hover:bg-white/10 transition-colors">
          Benefits
        </button>
        <h2 className="text-white text-4xl md:text-6xl font-light leading-tight tracking-tight">
          Additional <span className="italic font-serif">benefits</span> across<br />the ecosystem
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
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
