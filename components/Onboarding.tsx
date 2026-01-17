"use client";
import React from 'react';
import Card from './Card';

const onboardingData = [
  {
    title: 'Zero-Drag Setup',
    description: 'Start in seconds, create and fund your wallet effortlessly.',
    image: '/onboarding-1.webp', // The section screenshot containing the gauge
    hasGlow: true,
    imageWidth: 330.98,
    imageHeight: 180,
    
  },
  {
    title: 'Execute & Earn',
    description: 'Trade on autopilot and earn passive income from curated strategies.',
    image: '/onboarding-2.webp', // The section screenshot containing the orbit
    hasGlow: true,
    
    imageWidth: 260,
    imageHeight: 220,
  },
  {
    title: 'Turn Profits into Fiat',
    description: 'Cash out or spend instantly anywhere with our virtual debit card.',
    image: '/onboarding-3.webp', // The section screenshot containing the card
    
    hasGlow: true,
    imageWidth: 293.93,
    imageHeight: 172,
  },
];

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

      {/* Grid Container using Mapping */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        {onboardingData.map((item, index) => (
          <Card
            key={index}
            title={item.title}
            description={item.description}
            image={item.image}
            imageWidth={item.imageWidth}
            imageHeight={item.imageHeight}
            hasGlow={item.hasGlow}
          />
        ))}
      </div>
    </section>
  );
};

export default OnboardingSection;