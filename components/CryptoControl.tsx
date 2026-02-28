"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect, useRef, useMemo } from "react";
import { cardBodyStyle } from "./GlassStyle";

// Icon data
const icons = [
    { src: "/dollar-circle.png", alt: "Dollar", id: "0" },
    { src: "/exchange.png", alt: "Exchange", id: "1" },
    { src: "/globe.png", alt: "Globe", id: "2" },
    { src: "/square-lock.png", alt: "Security", id: "3" },
    { src: "/wallet.png", alt: "Wallet", id: "4" },
];

// Glassy icon wrapper style
const glassIconStyle: React.CSSProperties = {
    borderRadius: "50%",
    backgroundColor: "color-mix(in srgb, var(--c-glass) 12%, transparent)",
    backdropFilter: "blur(8px) saturate(var(--saturation))",
    WebkitBackdropFilter: "blur(8px) saturate(var(--saturation))",
    boxShadow: `
        inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 10%), transparent),
        inset 1.8px 3px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 90%), transparent),
        inset -2px -2px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 80%), transparent),
        inset -3px -8px 1px -6px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 60%), transparent),
        inset -0.3px -1px 4px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 12%), transparent),
        inset -1.5px 2.5px 0px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 20%), transparent),
        inset 0px 3px 4px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 20%), transparent),
        inset 2px -6.5px 1px -4px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 10%), transparent),
        0px 1px 5px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 10%), transparent),
        0px 6px 16px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 8%), transparent)
    `,
};

// SVG Paths derived from user provided SVG
const paths = [
    // Icon 0 (Leftmost)
    "M0.613362 0C0.613362 0 0.613362 37.135 25.8804 37.135 L 197.517 37.135 L 197.517 180.998",
    // Icon 1
    "M98.7589 0C98.7589 0 98.7589 37.138 124.026 37.138 L 197.517 37.138 L 197.517 180.998",
    // Icon 2 (Center)
    "M 197.517 0 L 197.517 36.8419 L 197.517 180.998",
    // Icon 3
    "M295.049 0C295.049 0 295.049 37.1457 269.782 37.1457 L 197.517 37.1457 L 197.517 180.998",
    // Icon 4 (Rightmost)
    "M393.194 0C393.194 0 393.194 37.1365 367.927 37.1365 L 197.517 37.1365 L 197.517 180.998",
];

export default function CryptoControl() {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    // 1. Native Intersection Observer replacement for useInView
    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsInView(entry.isIntersecting);
            },
            { rootMargin: "0px 0px -100px 0px" }
        );
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    // 2. RequestAnimationFrame Loop replacement for setInterval
    // 0: none, 1: icon 0, 2: icon 1, etc.
    const [activePath, setActivePath] = useState<number>(-1);
    const activePathRef = useRef<number>(-1);

    useEffect(() => {
        if (!isInView) return;

        let animationFrameId: number;
        const startTime = performance.now();

        const tick = (time: number) => {
            const elapsed = time - startTime;
            const cycleTime = elapsed % 8000;

            let newActive = -1;
            if (cycleTime < 1200) newActive = 0;
            else if (cycleTime < 2400) newActive = 1;
            else if (cycleTime < 3600) newActive = 2;
            else if (cycleTime < 4800) newActive = 3;
            else if (cycleTime < 6000) newActive = 4;
            // 6000-8000ms delay block

            if (activePathRef.current !== newActive) {
                activePathRef.current = newActive;
                setActivePath(newActive);
            }

            animationFrameId = requestAnimationFrame(tick);
        };

        animationFrameId = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(animationFrameId);
    }, [isInView]);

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
        // Main Card
        <div
            ref={ref}
            className="flex flex-col items-center justify-center min-h-full w-full max-w-[600px] lg:max-w-none relative overflow-hidden mx-auto"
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
                    filter: 'blur(100px)',
                    opacity: "200px"
                }}
            />

            {/* Icons Row */}
            <div className="relative z-20 flex justify-center gap-3 sm:gap-6 mt-12 mb-0 w-full px-6 sm:px-4">
                {useMemo(() => icons.map((icon, index) => (
                    <div key={index} className="relative group">
                        {/* Active Glow behind icon */}
                        <motion.div
                            className="absolute inset-0 rounded-full bg-[#24D366] blur-xl"
                            animate={{
                                opacity: activePath === index ? 0.4 : 0,
                                scale: activePath === index ? 1.2 : 1
                            }}
                            transition={{ duration: 0.5 }}
                            style={{
                                willChange: "transform, opacity",
                                transformStyle: "preserve-3d",
                                transform: "translateZ(0)"
                            }}
                        />

                        {/* Icon Wrapper */}
                        <div
                            className="relative w-[56px] h-[56px] sm:w-[72px] sm:h-[72px] rounded-full flex items-center justify-center pt-1"
                            style={glassIconStyle}
                        >
                            <Image
                                src={icon.src}
                                alt={icon.alt}
                                width={32}
                                height={32}
                                quality={90}
                                className="object-contain opacity-90 group-hover:scale-110 transition-transform duration-300 w-6 h-6 sm:w-8 sm:h-8"
                                draggable={false}
                            />
                        </div>
                    </div>
                )), [activePath])}
            </div>

            {/* Central Connections Area */}
            <div className="relative w-full h-[300px] flex justify-center">

                {/* Main SVG Lines Container */}
                <div className="absolute top-[-10px] w-full flex justify-center">
                    <svg width="394" height="181" viewBox="0 0 394 181" fill="none" className="overflow-visible w-full h-auto max-w-[394px]">
                        {/* Static Background Lines from user SVG */}
                        <g className="opacity-30">
                            <line x1="197.517" y1="36.5111" x2="197.517" y2="180.998" stroke="#343434" strokeWidth="1.22682" />
                            <line x1="197.517" y1="0.195251" x2="197.517" y2="36.8419" stroke="#343434" strokeWidth="1.22682" />
                            {/* Horizontal connection bar */}
                            <line x1="25.8804" y1="37.1374" x2="367.928" y2="37.1374" stroke="#343434" strokeWidth="1.22682" />
                            {/* Vertical Curves */}
                            <path d="M98.7589 0.0031139C98.7589 0.0031139 98.7589 37.138 124.026 37.138" stroke="#343434" strokeWidth="1.22682" />
                            <path d="M295.049 0.0107433C295.049 0.0107433 295.049 37.1457 269.782 37.1457" stroke="#343434" strokeWidth="1.22682" />
                            <path d="M393.194 0.00158802C393.194 0.00158802 393.194 37.1365 367.927 37.1365" stroke="#343434" strokeWidth="1.22682" />
                            <path d="M0.613362 6.21396e-05C0.613362 6.21396e-05 0.613362 37.135 25.8804 37.135" stroke="#343434" strokeWidth="1.22682" />
                        </g>

                        {/* Animated Green Paths */}
                        {useMemo(() => isInView && paths.map((pathD, i) => (
                            <motion.path
                                key={i}
                                d={pathD}
                                stroke="url(#gl-gradient)"
                                strokeWidth="2"
                                fill="none"
                                strokeLinecap="round"
                                initial={{ pathLength: 0, opacity: 0 }}
                                animate={activePath === i ? {
                                    pathLength: [0, 1],
                                    opacity: [1, 1, 0]
                                } : { pathLength: 0, opacity: 0 }}
                                transition={{
                                    duration: 1.5,
                                    ease: "easeInOut",
                                    times: [0, 1]
                                }}
                                style={{
                                    willChange: "opacity",
                                    transform: "translateZ(0)"
                                }}
                            />
                        )), [isInView, activePath])}

                        {/* Gradient Defs */}
                        <defs>
                            <linearGradient id="gl-gradient" x1="0" y1="0" x2="1" y2="1">
                                <stop offset="0%" stopColor="#24D366" stopOpacity="0" />
                                <stop offset="50%" stopColor="#24D366" />
                                <stop offset="100%" stopColor="#24D366" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>

                {/* Arcs Container - Positioned absolutely in relation to the center line end */}
                <div className="absolute top-[80px] w-full flex flex-col items-center justify-center">
                    {/* Outer Arc */}
                    <div className="absolute top-0">
                        <svg width="246" height="246" viewBox="0 0 246 246" fill="none">
                            <rect x="0.613408" y="0.613408" width="244.136" height="244.136" rx="122.068" fill="url(#paint0_linear_outer)" fillOpacity="0.16" />
                            <rect x="0.613408" y="0.613408" width="244.136" height="244.136" rx="122.068" stroke="url(#paint1_linear_outer)" strokeWidth="1.22682" />
                            <defs>
                                <linearGradient id="paint0_linear_outer" x1="122.682" y1="0" x2="122.682" y2="245.363" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4D4D50" stopOpacity="0.16" />
                                    <stop offset="0.644231" stopColor="#4D4D50" stopOpacity="0" />
                                </linearGradient>
                                <linearGradient id="paint1_linear_outer" x1="122.682" y1="0" x2="122.682" y2="245.363" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4B4B4F" />
                                    <stop offset="0.644272" stopColor="#4B4B4F" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>

                    {/* Inner Arc */}
                    <div className="absolute top-[35px]">
                        <svg width="175" height="175" viewBox="0 0 175 175" fill="none">
                            <rect x="0.613408" y="0.613408" width="172.981" height="172.981" rx="86.4906" fill="url(#paint0_linear_inner)" fillOpacity="0.24" />
                            <rect x="0.613408" y="0.613408" width="172.981" height="172.981" rx="86.4906" stroke="url(#paint1_linear_inner)" strokeWidth="1.22682" />
                            <defs>
                                <linearGradient id="paint0_linear_inner" x1="87.104" y1="0" x2="87.104" y2="174.208" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4D4D50" stopOpacity="0.24" />
                                    <stop offset="0.639463" stopColor="#4D4D50" stopOpacity="0" />
                                </linearGradient>
                                <linearGradient id="paint1_linear_inner" x1="87.104" y1="0" x2="87.104" y2="174.208" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#4B4B4F" />
                                    <stop offset="0.642466" stopColor="#4B4B4F" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </div>


                    {/* Hourglass Icon */}
                    <div className="absolute top-[90px] z-10">
                        {/* Green glow behind hourglass when active */}
                        <motion.div
                            className="absolute inset-0 bg-[#24D366] blur-2xl rounded-full"
                            animate={{ opacity: activePath !== -1 ? 0.3 : 0 }}
                            style={{
                                willChange: "opacity",
                                transform: "translateZ(0)"
                            }}
                        />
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
                                filter: 'blur(80px)',
                                zIndex: 0,
                                borderRadius: "100px",
                            }}
                        />
                        <Image
                            src="/logo.svg"
                            alt="Hourglass"
                            width={26}
                            height={26}
                            quality={90}
                            className="opacity-80"
                            draggable={false}
                        />
                    </div>

                </div>

            </div>

            {/* Text Content */}
            <div className="z-10 mt-auto pb-12 px-8 text-center w-full pt-8">
                <h2 className="text-white text-[28px] font-semibold mb-3 tracking-tight">
                    Control over your crypto
                </h2>
                <p className="text-gray-500 text-[14px] leading-relaxed max-w-sm mx-auto">
                    Dyadnum consolidates fragmented protocols and applications into one coherent trading experience.
                </p>
            </div>
        </div>
    );
}
