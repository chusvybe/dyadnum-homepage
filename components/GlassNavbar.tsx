"use client";
import React, { useState, useRef, useLayoutEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import GlassButton from './glass-button';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [blobStyle, setBlobStyle] = useState({ left: 0, width: 0, opacity: 0 });

  useLayoutEffect(() => {
    const container = containerRef.current;
    const currentItem = itemsRef.current[currentOption - 1];

    if (container && currentItem) {
      const containerRect = container.getBoundingClientRect();
      const itemRect = currentItem.getBoundingClientRect();

      // Account for scroll offset and wrapper padding
      const scrollLeft = container.scrollLeft || 0;

      setBlobStyle({
        left: itemRect.left - containerRect.left + scrollLeft,
        width: itemRect.width,
        opacity: 1,
      });
    }
  }, [currentOption]);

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
      className="container mx-auto flex items-center justify-between w-full px-6 py-4 md:px-8 md:py-6 bg-transparent hide-scrollbar"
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
          transition: all 400ms cubic-bezier(1, 0.0, 0.4, 1);
        }
      `}</style>

      {/* Logo Section - Stays Top Left */}
      <div className="z-50">
        <Image
          className="dark:invert w-[210.35px] h-full object-contain"
          src="/page-logo.png"
          alt="Dyadnum logo"
          width={210.35}
          height={35}
          priority
          draggable={false}
        />
      </div>

      {/* Glassmorphism Navigation Menu 
          - Mobile: Fixed at bottom, centered.
          - Desktop: Relative position in the header.
      */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] md:relative md:bottom-auto md:left-auto md:translate-x-0">
        <div
          ref={containerRef}
          className="flex items-center p-1.5 rounded-full glass-container whitespace-nowrap overflow-x-auto no-scrollbar max-w-[90vw] md:max-w-none hide-scrollbar"
        >
          {/* Animated Background Blob */}
          <div
            className="glass-blob absolute top-1.5 bottom-1.5 z-0 rounded-full"
            style={{
              left: blobStyle.left,
              width: blobStyle.width,
              opacity: blobStyle.opacity,
            }}
          />

          {navLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              ref={(el) => { itemsRef.current[index] = el; }}
              onClick={(e) => {
                setCurrentOption(link.id);
                handleScroll(e, link.href);
              }}
              className={`relative z-10 px-4 py-2 md:px-5 md:py-2 rounded-full text-[11px] md:text-sm font-medium transition-colors duration-300 ${currentOption === link.id ? 'text-[#00df81]' : 'text-gray-400 hover:text-white'
                }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Early Access Button - Stays Top Right */}

      <div className="flex justify-end w-full sm:w-auto">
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
      </div>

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