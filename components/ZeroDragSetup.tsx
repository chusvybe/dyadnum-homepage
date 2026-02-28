"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function SpeedometerTile() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    return (
        // Main Card Container
        <div ref={ref} className="relative w-full max-w-[600px] lg:max-w-none h-[480px] p-10 flex flex-col items-center justify-between overflow-hidden mx-auto"

            style={{
                background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                boxShadow: "0px 0px 30px 0px #0000001A",
                border: "1px solid #414141",
                borderRadius: "32px",
            }}
        >

            {/* Gauge Container — tall enough to hold the semicircle arc + needle */}
            <div className="relative w-full flex items-end justify-center" style={{ height: '220px' }}>

                {/* Background Glow */}
                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: '200px',
                        height: '200px',
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%) translateZ(0)',
                        background: '#D9D9D9',
                        filter: 'blur(120px)',
                        opacity: 0.2,
                        zIndex: 0,
                        willChange: 'filter',
                    }}
                />

                {/* The Arc (Background Gauge) — centered via left:50% / translateX(-50%) */}
                <div
                    className="absolute"
                    style={{
                        width: '240px',
                        height: '120px',
                        left: '50%',
                        bottom: '80px',           // sits above needle pivot
                        transform: 'translateX(-50%)',
                        borderRadius: '240px 240px 0 0',
                        border: '0.91px solid transparent',
                        backgroundOrigin: 'border-box',
                        backgroundClip: 'padding-box, border-box',
                        position: 'absolute',
                        zIndex: 10
                    }}
                >
                    {/* Border gradient overlay */}
                    <div
                        className="absolute inset-0"
                        style={{
                            borderRadius: '240px 240px 0 0',
                            padding: '0.91px',
                            background: 'radial-gradient(100% 100% at 50% 0%, #FFFFFF 0%, rgba(0, 0, 0, 0) 100%)',
                            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                            WebkitMaskComposite: 'xor',
                            maskComposite: 'exclude',
                            pointerEvents: 'none'
                        }}
                    />
                </div>

                {/* Needle pivot — sits at the bottom-center of the gauge area */}
                <div className="absolute z-20" style={{ bottom: '80px', left: '50%', transform: 'translateX(-50%)' }}>

                    {/* Rotating Needle with Radial Glow */}
                    {isInView && (
                        <motion.div
                            style={{
                                position: "absolute",
                                bottom: "0px",
                                left: "50%",
                                transformOrigin: "center bottom",
                                transform: "translateX(-50%)",
                                willChange: "transform",
                            }}
                            animate={{
                                rotate: [-100, 100, 70, 100, -100]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                times: [0, 0.3, 0.5, 0.7, 1],
                                ease: "easeInOut",
                                repeatDelay: 0
                            }}
                        >
                            {/* Radial Glow */}
                            <div
                                className="absolute rounded-full pointer-events-none"
                                style={{
                                    width: '120px',
                                    height: '110px',
                                    left: '50%',
                                    bottom: '-20px',
                                    transform: 'translateX(-50%) translateZ(0)',
                                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 40%, rgba(255, 255, 255, 0) 70%)',
                                    filter: 'blur(25px)',
                                    zIndex: -1,
                                    willChange: 'filter',
                                }}
                            />

                            {/* Needle Body */}
                            <svg
                                width="8"
                                height="120"
                                viewBox="0 0 8 140"
                                className="absolute bottom-0 left-1/2 -translate-x-1/2"
                                style={{ overflow: 'visible' }}
                            >
                                <defs>
                                    <linearGradient id="needleGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                        <stop offset="0%" stopColor="rgba(255, 255, 255, 0.3)" />
                                        <stop offset="30%" stopColor="rgba(255, 255, 255, 0.7)" />
                                        <stop offset="100%" stopColor="rgba(255, 255, 255, 0.95)" />
                                    </linearGradient>
                                    <filter id="needleGlow">
                                        <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                        <feMerge>
                                            <feMergeNode in="coloredBlur" />
                                            <feMergeNode in="SourceGraphic" />
                                        </feMerge>
                                    </filter>
                                </defs>
                                <path
                                    d="M 4 0 L 1 130 L 4 140 L 7 130 Z"
                                    fill="url(#needleGradient)"
                                    style={{
                                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.5))'
                                    }}
                                />
                            </svg>

                            {/* Glowing Circle at Tip of Needle */}
                            <div
                                className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-[20px] h-[20px] bg-white rounded-full"
                                style={{
                                    boxShadow: "0 0 30px rgba(255, 255, 255, 0.9), 0 0 50px rgba(255, 255, 255, 0.5), 0 0 70px rgba(255, 255, 255, 0.2)"
                                }}
                            />
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Text Content */}
            <div className="text-center z-10 pb-4">
                <h2 className="text-white text-[32px] font-semibold mb-3 tracking-tight">
                    Zero-Drag Setup
                </h2>
                <p className="text-gray-500 text-[15px] leading-relaxed px-6 max-w-[320px]">
                    Start in seconds, create and fund your wallet effortlessly.
                </p>
            </div>


        </div>
    );
}

