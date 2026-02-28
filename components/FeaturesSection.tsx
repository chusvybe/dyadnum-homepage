"use client";
import React from 'react';
import LimitOrders from './LimitOrders';
import NotificationAlert from './NotificationAlert';
import CryptoToFiat from './CryptoToFiat';
import CryptoControl from './CryptoControl';
import ShieldCard from './ShieldCard';


const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-6">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1 rounded-full h-[32px] bg-[#FFFFFF1A] text-white text-xs font-medium mb-6 hover:bg-white/10 transition-colors space-grotesk"
          style={{
            background: "#FFFFFF1A",
            backdropFilter: "blur(10px)",
          }}
        >
          Features
        </button>
        <h2 className="text-white text-[32px] sm:text-4xl md:text-[64px] leading-tight tracking-wide font-owners"
          style={{
            background: "linear-gradient(0deg, #FFFFFF 0%, #999999 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Features at your <br /> <span className="italic font-instrument-serif">fingertips</span>
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-sm md:text-xl leading-relaxed space-grotesk">
          Everything a power trader needs, hidden inside the app<br />you already live in
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Row - 3 columns on lg+, 1 column on mobile/tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <LimitOrders />
          <NotificationAlert />
          <CryptoToFiat />
        </div>

        {/* Bottom Row - 2 columns on lg+, 1 column on mobile/tablet */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <CryptoControl />
          <ShieldCard />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
