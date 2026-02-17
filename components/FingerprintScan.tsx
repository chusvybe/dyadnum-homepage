"use client";
import { motion, useInView } from "framer-motion";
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
        <div ref={ref} className="flex flex-col items-center justify-center min-h-full w-full max-w-[700px] md:max-w-none p-8 relative overflow-hidden mx-auto"
            style={{ ...glassVars, ...cardBodyStyle }}
        >
            {/* Decorative Glow Ellipse */}
            <div
                className="absolute rounded-full pointer-events-none z-0"
                style={{
                    width: '150px',
                    height: '150px',
                    left: '-75px',
                    top: '-75px',
                    background: '#D9D9D9',
                    filter: 'blur(80px)',
                    opacity: 0.15
                }}
            />

            {/* Glossy Top Shine Overlay */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[48px] pointer-events-none z-0" /> */}
            {/* Background Dots Animation */}
            {/* Background Dots Animation */}
            {isInView && <BackgroundGrid />}

            {/* Glowing Backdrop for Fingerprint Card */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

            {/* Fingerprint Card Container */}
            <div className="relative z-10 w-[280px] h-[280px] flex flex-col items-center justify-center overflow-hidden"
                style={{
                    background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                    boxShadow: "0px 0px 30px 0px #0000001A",
                    border: "1px solid #414141",
                    borderRadius: "32px",
                }}
            >

                {/* Background Glow - Behind the card */}
                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: '150px',
                        height: '150px',
                        left: '50%',
                        top: '30%', // Positioned at the top edge of the card area
                        transform: 'translate(-50%, -50%)', // Pull it up so center is at top edge
                        background: '#D9D9D9',
                        opacity: 0.64,
                        filter: 'blur(150px)',
                        zIndex: 0,
                        borderRadius: "100px",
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

                {/* 2. Lit Fingerprint (Revealed by Laser) - Uses maskImage to create illumination effect */}
                {isInView && (
                    <motion.div
                        className="absolute w-[160px] h-[160px] z-10"
                        style={{
                            // Creates a "window" of light that follows the laser
                            maskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
                            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 15%, black 85%, transparent)",
                            maskSize: "100% 40px", // Height of the "light" window
                            WebkitMaskSize: "100% 40px",
                            maskRepeat: "no-repeat",
                            WebkitMaskRepeat: "no-repeat",
                            willChange: "transform",
                            transformStyle: "preserve-3d",
                            transform: "translateZ(0)"
                        }}
                        animate={{
                            // Synced with ScanningLaser times array for perfect alignment
                            maskPosition: ["0% -50px", "0% 210px", "0% 210px", "0% -50px"],
                        }}
                        transition={{
                            duration: 4,
                            times: [0, 0.45, 0.55, 1], // Must match ScanningLaser times
                            repeat: Infinity,
                            ease: "easeInOut",
                            repeatDelay: 0
                        }}
                    >
                        {/* Color Processing: sepia + hue-rotate tints the fingerprint green without needing a second image */}
                        <Image
                            src="/fingerprint.png"
                            alt="Scan Active"
                            fill
                            className="object-contain brightness-150 sepia-[1] hue-rotate-100 saturate-[3]"
                            draggable={false}
                        />
                    </motion.div>
                )}

                {/* Laser Scanner */}
                {isInView && <ScanningLaser />}

                {/* Status Text */}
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

function BackgroundGrid() {
    // Generate a static grid of dots but animate their opacity
    return (
        <div
            className="absolute top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] flex flex-wrap content-center justify-center gap-2 opacity-30 pointer-events-none z-0"
            style={{
                maskImage: "radial-gradient(circle, black 50%, transparent 60%)",
                WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 60%)",
            }}
        >
            {Array.from({ length: 2000 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1 h-1 bg-[#D9D9D9] rounded-full"
                    initial={{ opacity: 0.1 }}
                    animate={{ opacity: [0.1, 0.5, 0.1] }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
}

function ScanningLaser() {
    return (
        <motion.div
            className="absolute left-0 right-0 h-[2px] z-30 flex items-center justify-center"
            initial={{ top: "30%" }}
            animate={{ top: ["30%", "65%", "65%", "30%"] }}
            transition={{
                duration: 4,
                times: [0, 0.45, 0.55, 1],
                repeat: Infinity,
                ease: "easeInOut"
            }}
        >
            {/* Laser Glow Effect */}
            <div className="w-4/5 h-full bg-emerald-400 shadow-[0_0_15px_2px_rgba(16,185,129,0.8)] relative">
                <div className="absolute inset-0 bg-white blur-[1px]" />
            </div>
        </motion.div>
    );
}

function StatusText() {
    return (
        <motion.div
            className="absolute bottom-8 text-[10px] font-mono tracking-[0.3em] uppercase"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
        >
            <span className=""
                style={{
                    textShadow: "0 0 10px rgba(16, 185, 129, 0.8)",

                }}
            >- Scanning -</span>
        </motion.div>
    );
}


