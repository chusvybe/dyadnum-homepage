"use client";
import { useInView } from "framer-motion";
import Image from "next/image";
import React, { useRef } from "react";
import { cardBodyStyle, glassVars } from "./GlassStyle";

export default function NonCustodialWallets() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

  return (
    // Main Card
    <div
      ref={ref}
      className="flex flex-col items-center justify-center min-h-full w-full max-w-[600px] lg:max-w-none relative overflow-hidden mx-auto"
      style={{ ...glassVars, ...cardBodyStyle }}
    >

      {/* Decorative Glow Ellipse — GPU promoted */}
      <div
        className="absolute rounded-full pointer-events-none z-0"
        style={{
          width: '150px',
          height: '150px',
          left: '-75px',
          top: '-75px',
          background: '#D9D9D9',
          filter: 'blur(80px)',
          opacity: 0.15,
          willChange: 'filter',
          transform: 'translateZ(0)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at center, transparent 0%, #0A0A0A 85%), linear-gradient(to bottom, transparent 70%, #0A0A0A 100%)",
        }}
      />
      {/* TOP SECTION: Masked Background & Animation */}
      <div className="relative w-full h-[320px] ">
        {/* Masked BG */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/mask-bg.png"
            alt="code background"
            fill
            quality={60}
            className="object-cover opacity-80"
            draggable={false}
          />
        </div>

        {/* Rotating Green Beam — CSS @keyframes beam-rotate (fixes duplicate transform bug) */}
        <div className="absolute inset-0 flex items-center justify-center">
          {isInView && (
            <div
              className="absolute w-[800px] h-[800px] z-10"
              style={{
                background:
                  "conic-gradient(from 0deg, rgba(34, 211, 102, 0.9) 0deg, rgba(34, 211, 102, 0.1) 15deg, transparent 100deg)",
                maskImage:
                  "radial-gradient(circle, black 15%, transparent 60%)",
                WebkitMaskImage:
                  "radial-gradient(circle, black 15%, transparent 60%)",
                animation: "beam-rotate 4s linear infinite",
                willChange: "transform",
              }}
            />
          )}
        </div>
        {/* Central Shield Icon */}
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="relative w-[180px] h-[180px]">
            <Image
              src="/bitcoin-shield1.png"
              alt="Bitcoin Shield"
              fill
              priority
              quality={100}
              className="object-contain"
              draggable={false}
            />
          </div>
        </div>

        {/* Center glow — GPU promoted */}
        <div
          className="absolute pointer-events-none"
          style={{
            width: "150px",
            height: "150px",
            left: "50%",
            top: "30%",
            transform: "translate(-50%, -50%) translateZ(0)",
            background: "#D9D9D9",
            opacity: 0.64,
            filter: "blur(80px)",
            zIndex: 0,
            borderRadius: "100px",
            willChange: "filter",
          }}
        />
      </div>

      {/* BOTTOM SECTION: Text Content */}
      <div className="relative z-30 text-center px-10 pb-12 mt-auto">
        <h2 className="text-white text-[28px] font-semibold mb-3 tracking-tight">
          Non-Custodial Wallets
        </h2>
        <p className="text-gray-500 text-[15px] leading-relaxed">
          Your keys stay in your hands; every transaction is verifiable and
          only moves with your approval.
        </p>
      </div>
    </div>
  );
}
