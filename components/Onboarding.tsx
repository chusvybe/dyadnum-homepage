"use client";
import React from 'react';
import SpeedometerTile from './ZeroDragSetup';
import ExecuteEarn from './ExecuteEarn';
import CardScanAnimation from './CardScanAnimation';

const OnboardingSection = () => {
  return (
    <section className="py-24 px-6">
      {/* Header Section */}
      <div className="text-center mb-20">
        <button className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-medium mb-6 hover:bg-white/10 transition-colors">
          Get started
        </button>
        <h2 className="text-white text-4xl md:text-6xl font-light leading-tight tracking-tight">
          Effortless <span className="italic font-serif">onboarding</span>
        </h2>
        <p className="text-gray-400 mt-6 max-w-xl mx-auto text-sm md:text-base leading-relaxed">
          Execute trades, flip positions, and cash out profits to
          fiat all without ever leaving WhatsApp
        </p>
      </div>

      {/* Grid Container */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 place-items-center">
        <SpeedometerTile />
        <ExecuteEarn />
        <CardScanAnimation />
      </div>
    </section>
  );
};

export default OnboardingSection;