"use client";
import { motion } from "framer-motion";

export default function SpeedometerTile() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            {/* Main Card Container */}

            
            <div className="relative w-[380px] h-[480px] bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-10 flex flex-col items-center justify-between overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.8)]"
            
                style={{
                    background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416);",
                    boxShadow: "0px 0px 30px 0px #0000001A",
                    border: "1px solid #414141",
                    borderRadius: "32px",

                }}
            >

                {/* Gauge Container */}
                <div className="relative w-full h-10 flex items-center justify-center mt-4">

                    {/* Background Glow */}
                    <div
                        className="absolute rounded-full pointer-events-none"
                        style={{
                            width: '174px',
                            height: '174px',
                            left: '50%',
                            top: '20%',
                            transform: 'translate(-50%, -50%)',
                            background: '#D9D9D9',
                            filter: 'blur(120px)',
                            opacity: 0.2,
                            zIndex: 0
                        }}
                    />

                    {/* The Arc (Background Gauge) - Using Conic Gradient */}
                    <div
                        className="absolute"
                        style={{
                            width: '240px',
                            height: '120px',
                            left: '40%',
                            top: '20px',
                            transform: 'translateX(-50%)',
                            borderRadius: '240px 240px 0 0',
                            background: '',
                            border: '0.91px solid transparent',
                            backgroundOrigin: 'border-box',
                            backgroundClip: 'padding-box, border-box',
                            position: 'relative',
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

                    {/* Indicator Container - positioned at arc center bottom */}
                    <div className="absolute bottom-[-50px] left-1/2 -translate-x-1/2 z-20">

                        {/* Rotating Needle with Radial Glow */}
                        <motion.div
                            style={{
                                position: "absolute",
                                bottom: "0px",
                                left: "50%",
                                transformOrigin: "center bottom",
                                transform: "translateX(-50%)",
                            }}
                            animate={{
                                rotate: [-100, 100, 70, 100, -100]
                            }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                times: [0, 0.3, 0.5, 0.7, 1],
                                ease: "easeInOut"
                            }}
                        >
                            {/* Radial Glow that follows the needle */}
                            <div
                                className="absolute rounded-full pointer-events-none"
                                style={{
                                    width: '120px',
                                    height: '110px',
                                    left: '50%',
                                    bottom: '-20px',
                                    transform: 'translateX(-50%)',
                                    background: 'radial-gradient(circle, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 40%, rgba(255, 255, 255, 0) 70%)',
                                    filter: 'blur(25px)',
                                    zIndex: -1
                                }}
                            />

                            {/* Needle Body - Tapered shape */}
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

                                {/* Needle shape - pointed at top, wider at bottom */}
                                <path
                                    d="M 4 0 L 1 130 L 4 140 L 7 130 Z"
                                    fill="url(#needleGradient)"
                                    filter="url(#needleGlow)"
                                    style={{
                                        filter: 'drop-shadow(0 0 8px rgba(255, 255, 255, 0.5))'
                                    }}
                                />
                            </svg>

                            {/* Glowing Circle at Top of Needle */}
                            <div
                                className="absolute -top-[10px] left-1/2 -translate-x-1/2 w-[20px] h-[20px] bg-white rounded-full"
                                style={{
                                    boxShadow: "0 0 30px rgba(255, 255, 255, 0.9), 0 0 50px rgba(255, 255, 255, 0.5), 0 0 70px rgba(255, 255, 255, 0.2)"
                                }}
                            />
                        </motion.div>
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
        </div>
    );
}