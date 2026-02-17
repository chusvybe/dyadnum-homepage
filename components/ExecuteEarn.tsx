"use client";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

export default function ExecuteEarn() {
    const [isHovered, setIsHovered] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    const ORBIT_SPEED = 20;

    const orbitTokens = [
        { name: "btc", image: "/btc.png", orbit: 2, angle: 0, size: 32 },
        { name: "sol", image: "/sol.png", orbit: 2, angle: 90, size: 32 },
        { name: "eth", image: "/eth.png", orbit: 2, angle: 180, size: 32 },
        { name: "arb", image: "/arb.png", orbit: 2, angle: 270, size: 32 },
        { name: "usdc", image: "/usdc.png", orbit: 1, angle: 45, size: 32 },
        { name: "base", image: "/base.png", orbit: 1, angle: 225, size: 32 },
    ];

    return (
        // Main Card - Removed full screen wrapper
        <div ref={ref} className="relative w-full max-w-[389px] md:max-w-none h-[480px] bg-[#0A0A0A] rounded-[48px] p-10 flex flex-col items-center justify-between overflow-hidden border border-white/5 shadow-2xl gap-10 mx-auto"
            style={{
                background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                boxShadow: "0px 0px 30px 0px #0000001A",
                border: "1px solid #414141",
                borderRadius: "32px",

            }}
        >

            {/* Atom Animation Area - Increased Height to Ensure Visibility */}
            <div className="relative w-full h-[320px] flex items-center justify-center">

                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: '174px',
                        height: '174px',
                        left: '50%',
                        top: '20%',
                        transform: 'translate(-50%, -50%)',
                        background: '#D9D9D9',
                        filter: 'blur(100px)',
                        opacity: 0.2,
                        zIndex: 0
                    }}
                />

                {/* Static Orbital Paths */}
                <div className="absolute rounded-full border-[0.5px] border-dashed border-white/10 w-[180px] h-[180px]" style={{
                    width: "180px",
                    height: "180px",
                    border: "0.5px dashed #565656",
                    strokeDasharray: "6 6",
                }} />
                <div className="absolute rounded-full border-[0.5px] border-dashed border-white/10 w-[280px] h-[280px]" style={{
                    width: "280px",
                    height: "280px",
                    border: "0.5px dashed #565656",
                    strokeDasharray: "6 6",
                }} />

                {/* Center Token: Slow 3D Spin */}
                <motion.div
                    className="relative z-30 cursor-pointer"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    animate={{ rotateY: isInView && isHovered ? 360 : 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    style={{
                        transformStyle: "preserve-3d",
                        perspective: "1000px",
                        willChange: "transform",
                        transform: "translateZ(0)"
                    }}
                >
                    <div className="w-[75px] h-[75px] relative">
                        <Image
                            src="/center-token.png"
                            alt="Center Token"
                            fill
                            className="object-contain"
                            draggable={false}
                        />
                    </div>
                </motion.div>

                {/* Orbiting Tokens Logic */}
                {isInView && orbitTokens.map((token) => {
                    // Radius matches the dashed circles
                    const radius = token.orbit === 1 ? 90 : 140;
                    const isInner = token.orbit === 1;

                    return (
                        <motion.div
                            key={token.name}
                            className="absolute flex items-center justify-center"
                            style={{
                                width: 1,
                                height: 1,
                                willChange: "transform",
                                transform: "translateZ(0)"
                            }} // Pivot point with GPU acceleration
                            animate={{
                                // Inner: Anti-Clockwise, Outer: Clockwise
                                rotate: isInner ? [token.angle, token.angle - 360] : [token.angle, token.angle + 360]
                            }}
                            transition={{
                                duration: ORBIT_SPEED,
                                repeat: Infinity,
                                ease: "linear",
                            }}
                        >
                            {/* The Token: Positioned at the radius distance */}
                            <motion.div
                                className="absolute"
                                style={{
                                    x: radius,
                                    width: token.size,
                                    height: token.size,
                                    willChange: "transform",
                                    transform: "translateZ(0)"
                                }}
                                animate={{
                                    // Counter-rotate to keep logo upright
                                    rotate: isInner ? [-(token.angle), -(token.angle - 360)] : [-(token.angle), -(token.angle + 360)]
                                }}
                                transition={{
                                    duration: ORBIT_SPEED,
                                    repeat: Infinity,
                                    ease: "linear",
                                }}
                            >
                                <Image
                                    src={token.image}
                                    alt={token.name}
                                    width={token.size}
                                    height={token.size}
                                    className="object-contain"
                                    draggable={false}
                                />
                            </motion.div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Text Content */}
            <div className="text-center z-10 pb-0 ">
                <h2 className="text-white text-[28px] font-semibold mb-2 tracking-tight">Execute & Earn</h2>
                <p className="text-gray-500 text-[15px]  leading-relaxed">
                    Trade on autopilot and earn passive income from curated strategies.
                </p>
            </div>

        </div>
    );
}