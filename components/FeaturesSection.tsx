"use client";
import React from 'react';
import LimitOrders from './LimitOrders';
import NotificationAlert from './NotificationAlert';
import CryptoToFiat from './CryptoToFiat';
import CryptoControl from './CryptoControl';
import ShieldCard from './ShieldCard';


const FeaturesSection = () => {
  return (
    <section className="py-24 px-6">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-medium mb-6 hover:bg-white/10 transition-colors">
          Features
        </button>
        <h2 className="text-white text-4xl md:text-6xl font-light leading-tight tracking-tight">
          Features at your <span className="italic font-serif">fingertips</span>
        </h2>
        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
          Everything a power trader needs, hidden inside the app<br />you already live in
        </p>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Row - 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center">
          <LimitOrders />
          <NotificationAlert />
          <CryptoToFiat />
        </div>

        {/* Bottom Row - 2 columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 place-items-center">
          <CryptoControl />
          <ShieldCard />
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
