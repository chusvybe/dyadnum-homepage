"use client";
import React from 'react';
import BenefitCard from './BenefitCard';

interface BenefitItem {
  title: string;
  description: string;
  image: string;
  imageWidth?: number;
  imageHeight?: number;
  className?: string;
  imageClassName?: string;
  contentClassName?: string;
  isBackgroundImage?: boolean;
}

const benefitsData: BenefitItem[] = [
  {
    title: 'Adaptive 2FA Security',
    description: 'From critical actions to irreversible withdrawals, security scales with the moment.',
    image: '/benefit-1.webp',
    className: 'h-[450px]',
    imageWidth: 650,
    imageHeight: 337,
  },
  {
    title: 'AI-Powered Discipline',
    description: 'Monitors transactions, safeguards users, and guides every core decision with intelligent insight.',
    image: '/benefit-2.webp',
    className: 'h-[450px]',
  },
  {
    title: 'Unlimited 1% Cash Back',
    description: 'Spend crypto like cash with a virtual Visa or Mastercard linked to your account.',
    image: '/benefit-3.webp',
    className: 'h-[450px]',
  },
  {
    title: 'Instant Access & Borderless',
    description: 'Access deposits and withdrawals in seconds across 100+ authorized countries.',
    image: '/benefit-4.webp',
    className: 'h-[450px]',
    isBackgroundImage: true,
    imageWidth: 500,
    imageHeight: 0,
  },
];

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
      <div className="max-w-6xl mx-auto">
        {/* Top Row - Uneven columns (3:2 ratio) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 mb-6">
          <div className="md:col-span-3">
            <BenefitCard
              title={benefitsData[0].title}
              description={benefitsData[0].description}
              image={benefitsData[0].image}
              className={benefitsData[0].className}
              imageHeight={benefitsData[0].imageHeight}
              imageWidth={benefitsData[0].imageWidth}
              isBackgroundImage={benefitsData[0].isBackgroundImage}
            />
          </div>
          <div className="md:col-span-2">
            <BenefitCard
              title={benefitsData[1].title}
              description={benefitsData[1].description}
              image={benefitsData[1].image}
              className={benefitsData[1].className}
              imageHeight={benefitsData[1].imageHeight}
              imageWidth={benefitsData[1].imageWidth}
              isBackgroundImage={benefitsData[1].isBackgroundImage}
            />
          </div>
        </div>

        {/* Bottom Row - Uneven columns (2:3 ratio) */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          <div className="md:col-span-2">
            <BenefitCard
              title={benefitsData[2].title}
              description={benefitsData[2].description}
              image={benefitsData[2].image}
              className={benefitsData[2].className}
              imageWidth={benefitsData[2].imageWidth}
              imageHeight={benefitsData[2].imageHeight}
              isBackgroundImage={benefitsData[2].isBackgroundImage}
            />
          </div>
          <div className="md:col-span-3">
            <BenefitCard
              title={benefitsData[3].title}
              description={benefitsData[3].description}
              image={benefitsData[3].image}
              className={benefitsData[3].className}
              imageWidth={benefitsData[3].imageWidth}
              imageHeight={benefitsData[3].imageHeight}
              isBackgroundImage={benefitsData[3].isBackgroundImage}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
