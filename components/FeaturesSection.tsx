"use client";
import React from 'react';
import FeatureCard from './FeatureCard';

interface FeatureItem {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
}

const featuresData: FeatureItem[] = [
  {
    title: 'Limit & DCA Orders',
    description: 'Automate limit and DCA orders execute trades seamlessly while away.',
    image: '/feature-1.webp',
  },
  {
    title: 'Notification Alert',
    description: 'Get real-time updates on your account activity, transactions, and trades.',
    image: '/feature-2.webp',
  },
  {
    title: 'Crypto to Fiat',
    description: 'Easily convert between currencies and set up off-ramps via our virtual card here.',
    image: '/feature-3.webp',
    imageWidth: 400,
    imageHeight: 0,
    className: "pt-10",
  },
  {
    title: 'Control over your crypto',
    description: 'Quick and convenient, requires no seedphrase and application was one secure trading experience.',
    image: '/feature-4.webp',
    imageWidth: 451,
    imageHeight: 0,
    contentClassName: "w-[390px] mx-auto",
  },
  {
    title: 'Non-Custodial Wallets',
    description: 'Your keys stay in your hands, meaning transaction is verifiable and runs secure with your approval.',
    image: '/bg-f5.webp',
     imageWidth: 510,
    imageHeight: 0,
    contentClassName: "w-[390px] mx-auto",
    
  },
] as const;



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
      <div className="max-w-6xl mx-auto">
        {/* Top Row - 3 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          {(featuresData.slice(0, 3) as FeatureItem[]).map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              imageWidth={"imageWidth" in feature ? feature.imageWidth : undefined}
              imageHeight={"imageHeight" in feature ? feature.imageHeight : undefined}
              className={feature.className}
              imageClassName={feature.imageClassName}
              contentClassName={feature.contentClassName}
            />
          ))}
        </div>

        {/* Bottom Row - 2 columns on desktop, 1 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {(featuresData.slice(3, 5) as FeatureItem[]).map((feature, index) => (
            <FeatureCard
              key={index + 3}
              title={feature.title}
              description={feature.description}
              image={feature.image}
              imageWidth={"imageWidth" in feature ? feature.imageWidth : undefined}
              imageHeight={"imageHeight" in feature ? feature.imageHeight : undefined}
              className={feature.className}
              imageClassName={feature.imageClassName}
              contentClassName={feature.contentClassName}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
