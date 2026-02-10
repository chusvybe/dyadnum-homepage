"use client";
import React from 'react';
import Image from 'next/image';
import GlassButton from './glass-button';

const Footer = () => {
  const links = {
    SOCIALS: [
      { label: 'Instagram', href: '#' },
      { label: 'WhatsApp', href: '#' },
      { label: 'X (Twitter)', href: 'https://x.com/intent/follow?screen_name=Dyadnum' }
    ],
    RESOURCES: [
      { label: 'Early Access', href: 'https://early.dyadnum.com/' },
      { label: 'Docs', href: 'https://docs.dyadnum.com/' },
      { label: 'Blog', href: '#' }
    ],
    LEGAL: [
      { label: 'Terms & Conditions', href: 'https://docs.dyadnum.com/' },
      { label: 'Privacy Policy', href: 'https://docs.dyadnum.com/' }
    ]
  };

  return (
    <footer className="bg-black pt-32 overflow-hidden space-grotesk">
      <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 px-4">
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
              <li key={link.label}>
                <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2 md:pl-10">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">RESOURCES</h4>
          <ul className="space-y-4">
            {links.RESOURCES.map(link => (
              <li key={link.label}>
                <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">LEGAL</h4>
          <ul className="space-y-4">
            {links.LEGAL.map(link => (
              <li key={link.label}>
                <a href={link.href} className="text-gray-400 hover:text-white text-sm transition-colors duration-300">{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Column */}
        <div className="md:col-span-3">
          <h4 className="text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-8">NEWSLETTER</h4>
          <div className="flex flex-row gap-3 mb-6">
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
      <div className="relative w-full pointer-events-none select-none overflow-hidden">
        <div className="w-full flex justify-center">
          <svg width="2560" height="500" viewBox="0 0 2560 726" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[250px] md:h-[500px] w-auto">
            <g filter="url(#filter0_n_938_90)">
              <path d="M539.92 454.048L619.708 133.253H704.43L563.775 646.523C547.324 702.457 515.244 726.311 465.069 726.311H410.779V661.331H446.149C470.825 661.331 483.986 649.814 491.389 626.783L498.793 600.461L371.297 133.253H459.31L539.92 454.048Z" fill="url(#paint0_linear_938_90)" />
              <path fillRule="evenodd" clipRule="evenodd" d="M1357.03 575.785H1271.49L1272.31 516.561C1249.28 560.156 1213.91 583.188 1170.31 583.188C1081.48 583.188 1025.55 501.754 1025.55 354.518C1025.55 209.75 1082.3 125.85 1170.31 125.85C1213.91 125.85 1248.46 148.881 1271.49 191.654V0H1357.03V575.785ZM1190.88 190.832C1139.88 190.832 1111.09 242.653 1111.09 354.518C1111.09 466.385 1139.88 518.206 1190.88 518.206C1241.88 518.206 1271.49 465.563 1271.49 354.518C1271.49 242.652 1241.88 190.832 1190.88 190.832Z" fill="url(#paint1_linear_938_90)" />
              <path d="M1824.57 454.048C1824.57 495.175 1848.42 518.206 1885.44 518.206C1912.58 518.206 1936.44 504.223 1951.24 482.837V133.253H2035.97V575.785H1951.24V535.479C1929.03 564.268 1895.31 583.188 1855.01 583.188C1784.27 583.188 1739.85 537.125 1739.85 468.032V133.253H1824.57V454.048Z" fill="url(#paint2_linear_938_90)" />
              <path fillRule="evenodd" clipRule="evenodd" d="M854.899 124.206C939.621 124.206 990.619 171.913 990.619 257.458V575.785H907.543V534.657C884.511 563.447 849.964 581.543 811.304 581.543C741.387 581.543 696.147 536.303 696.147 468.032C696.147 398.115 747.145 361.1 821.997 326.553C884.51 297.763 907.542 274.732 907.543 241.83C907.543 210.574 885.334 189.187 851.61 189.186C810.482 189.186 784.982 220.443 780.869 278.021H703.551C708.486 185.074 767.709 124.206 854.899 124.206ZM907.543 335.6C896.027 347.938 879.576 357.809 856.544 370.147C809.659 396.469 780.047 418.678 780.047 460.628C780.047 495.997 803.901 518.206 836.802 518.206C864.769 518.206 891.914 504.224 907.543 482.015V335.6Z" fill="url(#paint3_linear_938_90)" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M131.608 0C269.796 0 360.276 100.351 360.276 288.714C360.276 476.256 268.151 575.785 128.317 575.785H0V0H131.608ZM88.835 500.11H127.495C217.153 500.11 270.62 433.483 270.62 288.714C270.619 142.301 217.153 76.4968 127.495 76.4968H88.835V500.11Z" fill="url(#paint4_linear_938_90)" />
              <path d="M1581.02 125.85C1651.76 125.85 1697 171.913 1697 241.007V575.785H1611.46V254.99C1611.46 213.863 1588.43 190.832 1551.41 190.832C1524.27 190.832 1500.41 204.815 1485.61 226.201V575.785H1400.06V133.253H1485.61V172.735C1507.82 144.769 1540.72 125.85 1581.02 125.85Z" fill="url(#paint5_linear_938_90)" />
              <path d="M2449.78 125.85C2517.23 125.85 2560 171.913 2560 241.007V575.785H2474.45V249.232C2474.45 212.218 2453.07 190.832 2419.34 190.832C2395.49 190.832 2374.93 203.17 2361.76 222.088C2362.59 227.846 2362.59 234.426 2362.59 241.007V575.785H2277.04V249.232C2277.04 212.218 2256.48 190.832 2224.4 190.832C2199.72 190.832 2178.34 203.993 2165.18 223.734V575.785H2079.63V133.253H2165.18V175.203C2185.74 146.414 2218.64 125.85 2258.12 125.85C2300.07 125.85 2332.15 146.415 2349.43 180.139C2369.99 148.06 2405.36 125.85 2449.78 125.85Z" fill="url(#paint6_linear_938_90)" />
            </g>
            <defs>
              <filter id="filter0_n_938_90" x="0" y="0" width="2560" height="726.311" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                <feTurbulence type="fractalNoise" baseFrequency="0.66666668653488159 0.66666668653488159" stitchTiles="stitch" numOctaves="3" result="noise" seed="8258" />
                <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
                <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                  <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 " />
                </feComponentTransfer>
                <feComposite operator="in" in2="shape" in="coloredNoise1" result="noise1Clipped" />
                <feFlood floodColor="rgba(0, 0, 0, 0.3)" result="color1Flood" />
                <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
                <feMerge result="effect1_noise_938_90">
                  <feMergeNode in="shape" />
                  <feMergeNode in="color1" />
                </feMerge>
              </filter>
              <linearGradient id="paint0_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint1_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint2_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint3_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint4_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint5_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
              <linearGradient id="paint6_linear_938_90" x1="1280" y1="0" x2="1280" y2="726.311" gradientUnits="userSpaceOnUse">
                <stop stop-color="#3C3C3C" />
                <stop offset="1" stop-color="#09090B" stop-opacity="0" />
              </linearGradient>
            </defs>
          </svg>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
