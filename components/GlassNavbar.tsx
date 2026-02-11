"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import GlassButton from './glass-button';
import { motion } from 'framer-motion';

const navLinks = [
  { name: 'Home', href: '/', id: 1 },
  { name: 'Features', href: '#features', id: 2 },
  { name: 'Benefits', href: '#benefits', id: 3 },
  { name: 'Blog', href: '#blog', id: 4 },
  { name: 'FAQ', href: '#faq', id: 5 },
  { name: 'Docs', href: 'https://docs.dyadnum.com/', id: 6 },
];

const GlassNavbar = () => {
  const [currentOption, setCurrentOption] = useState(1);

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const id = href.substring(1);
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
        // Update URL hash without jumping
        window.history.pushState(null, '', href);
      }
    }
  };

  const glassVars = {
    "--c-glass": "#bbbbbc",
    "--c-light": "#fff",
    "--c-dark": "#000",
    "--c-content": "#94a3b8",
    "--c-action": "#00df81",
    "--glass-reflex-dark": "2",
    "--glass-reflex-light": "0.3",
    "--saturation": "150%",
  } as React.CSSProperties;

  return (
    <nav
      className="mx-auto flex items-center justify-between w-full h-12 md:h-[50px] md:px-6 lg:px-[100px] bg-transparent hide-scrollbar max-w-[402px] md:max-w-none lg:max-w-[1440px] 2xl:max-w-[1920px]"
      style={glassVars}
    >
      <style>{`
        .glass-container {
          background-color: color-mix(in srgb, var(--c-glass) 12%, transparent);
          backdrop-filter: blur(12px) url(#liquid-filter) saturate(var(--saturation));
          -webkit-backdrop-filter: blur(12px) saturate(var(--saturation));
          box-shadow: 
            inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 10%), transparent),
            inset 1.8px 3px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 90%), transparent), 
            0px 10px 30px -5px rgba(0, 0, 0, 0.5);
        }

        .glass-blob {
          background-color: color-mix(in srgb, var(--c-glass) 12%, #FFFFFF1A);
          box-shadow: 
            inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 10%), transparent),
            inset 2px 1px 0px -1px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 90%), transparent);
        }
      `}</style>

      {/* Logo Section - Stays Top Left */}
      <motion.div layout className="z-50 shrink-0">
        <Image
          className="dark:invert w-[150px] md:w-[160px] lg:w-[210.35px] h-full object-contain"
          src="/page-logo.png"
          alt="Dyadnum logo"
          width={210.35}
          height={35}
          priority
          draggable={false}
        />
      </motion.div>

      {/* Glassmorphism Navigation Menu 
          - Mobile: Fixed at bottom, centered.
          - Desktop: Relative position in the header.
      */}
      <motion.div
        layout
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-100 md:relative md:bottom-auto md:left-auto md:translate-x-0 shrink mx-2"
      >
        <div
          className="flex items-center p-1.5 rounded-full glass-container whitespace-nowrap overflow-x-auto no-scrollbar max-w-[90vw] md:max-w-none hide-scrollbar"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                setCurrentOption(link.id);
                handleScroll(e, link.href);
              }}
              className={`relative z-10 px-4 py-2 md:px-3 lg:px-5 md:py-2 rounded-full text-[11px] md:text-[12px] lg:text-sm font-medium transition-colors duration-300 ${currentOption === link.id ? 'text-[#00df81]' : 'text-gray-400 hover:text-white'
                }`}
            >
              {currentOption === link.id && (
                <motion.div
                  layoutId="nav-indicator"
                  className="glass-blob absolute inset-0 z-[-1] rounded-full"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                />
              )}
              {link.name}
            </Link>
          ))}
        </div>
      </motion.div>

      {/* Early Access Button - Stays Top Right */}

      <motion.div layout className="flex justify-end w-auto shrink-0">
        <GlassButton isDark={true} className="text-xs">
          <button
            type="submit"
            onClick={() => window.open('https://open.dyadnum.com/', '_blank')}

            className="cursor-pointer gap-2 px-4 py-2 w-[126px] h-12 md:w-[150px] md:h-12.5 "
          >
            <div className="flex items-center justify-center gap-2 text-green-500 text-sm md:text-base">
              Start Trading

            </div>
          </button>
        </GlassButton>
      </motion.div>

      {/* SVG Liquid Filter */}
      <svg className="absolute w-0 h-0 invisible">
        <filter id="liquid-filter" primitiveUnits="objectBoundingBox">
          <feGaussianBlur in="SourceGraphic" stdDeviation="0.04" result="blur" />
          <feDisplacementMap in="blur" scale="0.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
    </nav>
  );
};

export default GlassNavbar;