"use client";
import React from 'react';
import { EthIcon, ArbitrumIcon, BaseIcon, BnbIcon, SolanaIcon, BitcoinIcon } from './icon';

const AvailableOn = () => {
  const icons = [
    { component: EthIcon, name: 'Ethereum' },
    { component: ArbitrumIcon, name: 'Arbitrum' },
    { component: BaseIcon, name: 'Base' },
    { component: BnbIcon, name: 'Binance' },
    { component: SolanaIcon, name: 'Solana' },
    { component: BitcoinIcon, name: 'Bitcoin' },
  ];

  return (
    <section className="bg-black px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h2 className="text-white text-3xl md:text-5xl font-medium mb-16 text-center tracking-wide font-owners">
          Available on
        </h2>
        
        {/* Responsive Grid/Flex */}
        <div className="grid grid-cols-2 md:flex md:flex-wrap justify-center gap-12 md:gap-28 items-center">
          {icons.map((item, index) => (
            <div key={index} className="flex justify-center items-center group">
              <item.component 
                className="w-10 h-10 md:w-12 md:h-12 opacity-60 group-hover:opacity-100 transition-opacity duration-300" 
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AvailableOn;
