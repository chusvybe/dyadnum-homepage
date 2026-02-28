"use client";
import { useInView } from "framer-motion";
import Image from "next/image";
import { cardBodyStyle } from "./GlassStyle";
import { useRef } from "react";

export default function FingerprintScan() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    // Glass theme variables (re-used)
    const glassVars: React.CSSProperties = {
        "--c-glass": "#bbbbbc",
        "--c-light": "#fff",
        "--c-dark": "#000",
        "--glass-reflex-dark": "2",
        "--glass-reflex-light": "0.3",
        "--saturation": "150%",
    } as React.CSSProperties;

    return (
        <div ref={ref} className="flex flex-col items-center justify-center min-h-full w-full max-w-[600px] lg:max-w-none p-8 relative overflow-hidden mx-auto"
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

            {/* Background Dots — CSS dot grid instead of 2,000 motion.div */}
            {isInView && <BackgroundGrid />}

            {/* Glowing Backdrop — GPU promoted */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 rounded-full pointer-events-none"
                style={{
                    filter: 'blur(100px)',
                    willChange: 'filter',
                    transform: 'translateZ(0)',
                }}
            />

            {/* Fingerprint Card Container */}
            <div className="relative z-10 w-[280px] h-[280px] flex flex-col items-center justify-center overflow-hidden"
                style={{
                    background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                    boxShadow: "0px 0px 30px 0px #0000001A",
                    border: "1px solid #414141",
                    borderRadius: "32px",
                }}
            >

                {/* Background Glow — GPU promoted */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: '150px',
                        height: '150px',
                        left: '50%',
                        top: '30%',
                        transform: 'translate(-50%, -50%) translateZ(0)',
                        background: '#D9D9D9',
                        opacity: 0.64,
                        filter: 'blur(150px)',
                        zIndex: 0,
                        borderRadius: "100px",
                        willChange: 'filter',
                    }}
                />

                {/* 1. Static Base Fingerprint (Dim) */}
                <div className="relative w-[160px] h-[160px] opacity-20 grayscale">
                    <Image
                        src="/fingerprint.png"
                        alt="Scan Base"
                        fill
                        className="object-contain"
                        draggable={false}
                    />
                </div>

                {/* 2. Lit Fingerprint — CSS @keyframes reveal-scan instead of framer-motion */}
                {isInView && (
                    <div
                        className="absolute w-[160px] h-[160px] z-10"
                        style={{
                            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
                            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
                            maskSize: "100% 40px",
                            WebkitMaskSize: "100% 40px",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            animation: "reveal-scan 4s ease-in-out infinite",
                            willChange: "transform",
                            transform: "translateZ(0)",
                        }}
                    >
                        <Image
                            src="/fingerprint.png"
                            alt="Scan Active"
                            fill
                            className="object-contain brightness-150 sepia-[1] hue-rotate-100 saturate-[3]"
                            draggable={false}
                        />
                    </div>
                )}

                {/* Laser Scanner — CSS @keyframes scan-laser (transform only) */}
                {isInView && <ScanningLaser />}

                {/* Status Text — CSS @keyframes pulse-text */}
                {isInView && <StatusText />}
            </div>

            {/* Text Content */}
            <div className="relative z-10 mt-12 text-center max-w-md">
                <h2 className="text-white text-[28px] font-medium mb-3 tracking-tight">
                    Adaptive 2FA Security
                </h2>
                <p className="text-[#A1A1AA] text-[16px] leading-relaxed">
                    From critical actions to irreversible withdrawals, security scales with the moment.
                </p>
            </div>
        </div>
    );
}

/**
 * BackgroundGrid — CSS dot grid pattern
 * Replaces 2,000 individual motion.div with a single div using
 * radial-gradient to create the dot pattern and CSS animation for shimmer.
 */
function BackgroundGrid() {
    return (
        <div
            className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none z-0"
            style={{
                // Create dot grid using CSS radial-gradient (no DOM elements needed)
                backgroundImage: "radial-gradient(circle, #D9D9D9 0.8px, transparent 0.8px)",
                backgroundSize: "12px 12px",
                // Radial mask for circular fade
                maskImage: "radial-gradient(circle, black 30%, transparent 60%)",
                WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 60%)",
                // CSS animation for shimmer effect
                animation: "dot-shimmer 3s ease-in-out infinite",
                willChange: "opacity",
                transform: "translateZ(0)",
            }}
        />
    );
}

/**
 * ScanningLaser — CSS transform: translateY() instead of top property
 * Avoids layout recalculation every frame.
 */
function ScanningLaser() {
    return (
        <div
            className="absolute left-0 right-0 h-[2px] z-30 flex items-center justify-center"
            style={{
                top: "30%", // Static initial position
                animation: "scan-laser 4s ease-in-out infinite",
                willChange: "transform",
                transform: "translateZ(0)",
            }}
        >
            {/* Laser Glow Effect */}
            <div className="w-4/5 h-full bg-emerald-400 shadow-[0_0_15px_2px_rgba(16,185,129,0.8)] relative">
                <div className="absolute inset-0 bg-white blur-[1px]" />
            </div>
        </div>
    );
}

/**
 * StatusText — CSS @keyframes pulse-text instead of framer-motion
 */
function StatusText() {
    return (
        <div
            className="absolute bottom-8 text-[10px] font-mono tracking-[0.3em] uppercase"
            style={{
                animation: "pulse-text 2s ease-in-out infinite",
                willChange: "opacity",
                transform: "translateZ(0)",
            }}
        >
            <span
                style={{
                    textShadow: "0 0 10px rgba(16, 185, 129, 0.8)",
                }}
            >- Scanning -</span>
        </div>
    );
}
