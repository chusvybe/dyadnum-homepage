"use client";
import React from 'react';
import Image from 'next/image';
import GlassButton from './glass-button';

const Footer = () => {
  const links = {
    SOCIALS: ['Instagram', 'WhatsApp', 'X (Twitter)', 'Telegram'],
    RESOURCES: ['Early Access', 'Docs', 'Blog', 'API'],
    LEGAL: ['Terms & Conditions', 'Privacy Policy']
  };

  return (
    <footer className="bg-black pt-32 pb-10 overflow-hidden border-t border-white/5 space-grotesk">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 mb-32 px-4">
        {/* Brand Column */}
        <div className="md:col-span-4">
          <div className="mb-8">
            <Image 
              src="/logo-text.png" 
              alt="Dyadnum" 
              width={140} 
              height={35} 
              className="object-contain"
            />
          </div>
          <p className="text-gray-400 text-sm leading-relaxed mb-10 max-w-sm">
            Dyadnum brings crypto into WhatsApp — the world's most personal, universal messaging app. We've foregrounded the power of native, in-chat trading, WhatsApp is where users still lack real-time access.
          </p>
          <p className="text-gray-600 text-xs">
            Dyadnum © Copyright 2026. All Rights Reserved.
          </p>
        </div>

        {/* Navigation Columns */}
        <div className="md:col-span-1">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">SOCIALS</h4>
          <ul className="space-y-4">
            {links.SOCIALS.map(link => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 md:pl-10">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">RESOURCES</h4>
          <ul className="space-y-4">
            {links.RESOURCES.map(link => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">LEGAL</h4>
          <ul className="space-y-4">
            {links.LEGAL.map(link => (
              <li key={link}>
                <a href="#" className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-3">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">NEWSLETTER</h4>
          <div className="flex flex-col sm:flex-row gap-3 mb-6">
            <input 
              type="email" 
              placeholder="hello@dyadnum.com"
              className="bg-[#141416] border border-white/5 rounded-3xl px-5 py-3.5 text-white placeholder:text-gray-700 focus:outline-none focus:border-white/10 transition-all flex-1 min-w-0 text-sm"
            />
           
            <GlassButton isDark={true} className="">
              <button
                type="submit"

                className="cursor-pointer gap-2 px-6 py-2 w-[118px] h-[3.125rem]"
              >
                <div className="flex items-center justify-center gap-2">
                  Subscribe

                </div>
              </button>
            </GlassButton>
          </div>
          <p className="text-gray-600 text-[10px] leading-relaxed">
            Your inbox is safe with us. We don't send spam, and we'll only reach out when we have meaningful updates to share. Frequency: 0-2 times per week or for urgent communication.
          </p>
        </div>
      </div>

      {/* Large Background Logo */}
      <div className="relative w-full flex justify-end mt-10 pointer-events-none select-none overflow-hidden">
        <div className="w-[100%] h-auto flex justify-center">
          <Image 
            src="/ft-logo.webp" 
            alt="DYADNUM" 
            width={1920} 
            height={600} 
            className="w-full h-auto opacity-80 object-contain"
            priority
          />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
