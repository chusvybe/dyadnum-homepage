"use client";
import { useInView } from "framer-motion";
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
        // Main Card
        <div ref={ref} className="relative w-full max-w-[600px] lg:max-w-none h-[480px] bg-[#0A0A0A] rounded-[48px] p-10 flex flex-col items-center justify-between overflow-hidden border border-white/5 shadow-2xl gap-10 mx-auto"
            style={{
                background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                boxShadow: "0px 0px 30px 0px #0000001A",
                border: "1px solid #414141",
                borderRadius: "32px",
            }}
        >

            {/* Atom Animation Area */}
            <div className="relative w-full h-[320px] flex items-center justify-center">

                {/* Background glow — GPU promoted */}
                <div
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: '174px',
                        height: '174px',
                        left: '50%',
                        top: '20%',
                        transform: 'translate(-50%, -50%) translateZ(0)',
                        background: '#D9D9D9',
                        filter: 'blur(100px)',
                        opacity: 0.2,
                        zIndex: 0,
                        willChange: 'filter',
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

                {/* Center Token */}
                <div
                    className="relative z-30 cursor-pointer"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                    style={{
                        transform: isHovered && isInView ? "rotateY(360deg) translateZ(0)" : "rotateY(0deg) translateZ(0)",
                        transition: "transform 1.5s ease-in-out",
                        transformStyle: "preserve-3d",
                        perspective: "1000px",
                        willChange: "transform",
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
                </div>

                {/* Orbiting Tokens — CSS @keyframes instead of framer-motion */}
                {orbitTokens.map((token) => {
                    const radius = token.orbit === 1 ? 90 : 140;
                    const isInner = token.orbit === 1;

                    return (
                        <div
                            key={token.name}
                            className="absolute flex items-center justify-center"
                            style={{
                                width: 1,
                                height: 1,
                                // CSS custom properties for keyframes
                                "--start-angle": `${token.angle}deg`,
                                "--radius": `${radius}px`,
                                // CSS animation instead of JS
                                animation: isInView
                                    ? `${isInner ? "orbit-ccw" : "orbit-cw"} ${ORBIT_SPEED}s linear infinite`
                                    : "none",
                                willChange: "transform",
                            } as React.CSSProperties}
                        >
                            {/* Token positioned at radius, counter-rotating to stay upright */}
                            <div
                                className="absolute"
                                style={{
                                    width: token.size,
                                    height: token.size,
                                    "--start-angle": `${token.angle}deg`,
                                    "--radius": `${radius}px`,
                                    animation: isInView
                                        ? `${isInner ? "counter-ccw" : "counter-cw"} ${ORBIT_SPEED}s linear infinite`
                                        : "none",
                                    willChange: "transform",
                                } as React.CSSProperties}
                            >
                                <Image
                                    src={token.image}
                                    alt={token.name}
                                    width={token.size}
                                    height={token.size}
                                    className="object-contain"
                                    draggable={false}
                                />
                            </div>
                        </div>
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