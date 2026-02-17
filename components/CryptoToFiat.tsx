"use client";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import { useState, useRef } from "react";

// Reusable Glass Style
const glassStyle: React.CSSProperties = {
    borderRadius: "999px", // Slightly more rounded to match design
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

export default function CryptoToFiat() {
    const [isSwapped, setIsSwapped] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    // Toggle state for swap animation
    const handleSwap = () => {
        setIsSwapped(!isSwapped);
    };

    // Glass theme variables
    const glassVars: React.CSSProperties = {
        "--c-glass": "#bbbbbc",
        "--c-light": "#fff",
        "--c-dark": "#000",
        "--glass-reflex-dark": "2",
        "--glass-reflex-light": "0.3",
        "--saturation": "150%",
    } as React.CSSProperties;


    // Reusable Glass Style
    const glassStyle: React.CSSProperties = {
        borderRadius: "999px", // Slightly more rounded to match design
        backgroundColor: "color-mix(in srgb, var(--c-glass) 6%,  #1A1A1A)",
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
    return (
        // Main Card
        <div
            ref={ref}
            className="relative w-full max-w-[500px] md:max-w-none h-[600px] shadow-2xl flex flex-col items-center justify-center p-4 sm:p-8 overflow-hidden mx-auto"
            style={{
                ...glassVars,
                background: "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #141416)",
                boxShadow: "0px 0px 30px 0px #0000001A",
                border: "1px solid #414141",
                borderRadius: "32px",
            }}
        >
            <div className="relative w-full max-w-[400px] flex flex-col gap-1 z-10"> {/* Adjusted width constraint */}

                {/* Input Area */}
                <div className="flex flex-col gap-2 relative">
                    <span className="text-[#6F6F6F] text-[13px] ml-1.5">You send</span>
                    <motion.div
                        layout
                        className="relative h-[88px] w-full flex items-center justify-between px-6 sm:px-10 cursor-pointer group"
                        style={{
                            ...glassStyle,
                            willChange: "transform",
                            transformStyle: "preserve-3d",
                            transform: "translateZ(0)"
                        }}
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                        {/* Left: Amount & Balance */}
                        <div className="flex flex-col tracking-tight">
                            <span className="text-white text-[28px] tracking-tight">$69.42</span>
                            <span className="text-[#6F6F6F] text-[12px] tracking-tight">Balance: $732.34</span>
                        </div>

                        {/* Right: Divider & Asset */}
                        <div className="flex items-center gap-4 h-full">
                            {/* Vertical Divider */}
                            <div className="w-px h-10 bg-white/10" />

                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                    <Image src="/usdt.png" alt="USDT" width={38} height={38} quality={90} draggable={false} />
                                </div>
                                <div className="flex flex-col items-start">
                                    <div className="text-white text-[17px] font-medium leading-tight text-left">USDT</div>
                                    <div className="text-[#6F6F6F] text-[12px] font-medium text-left">Tether</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div
                    className="absolute pointer-events-none"
                    style={{
                        width: '100px',
                        height: '100px',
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
                {/* Swap Button Area - Overlapping */}
                <div className="relative h-4 flex items-center justify-center z-20 mt-9">
                    <motion.button
                        onClick={handleSwap}
                        whileTap={{ scale: 0.9, rotate: 180 }}
                        whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.08)" }}
                        className="w-10 h-10 rounded-full flex items-center justify-center"
                        style={{
                            ...glassStyle,
                            willChange: "transform",
                            transformStyle: "preserve-3d",
                            transform: "translateZ(0)"
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                            <path d="M7 10v12" />
                            <path d="M17 14v-12" />
                            <path d="M4 13l3 3l3 -3" />
                            <path d="M20 5l-3 -3l-3 3" />
                        </svg>
                    </motion.button>
                </div>

                {/* Output Area */}
                <div className="flex flex-col gap-2 relative">
                    <span className="text-[#6F6F6F] text-[13px] ml-1.5">You receive</span>
                    <motion.div
                        layout
                        className="relative h-[88px] w-full flex items-center justify-between px-10 cursor-pointer group"
                        style={{
                            ...glassStyle,
                            willChange: "transform",
                            transformStyle: "preserve-3d",
                            transform: "translateZ(0)"
                        }}
                        whileHover={{ scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 400, damping: 25 }}
                    >
                        {/* Left: Amount & Balance */}
                        <div className="flex flex-col gap-0.5">
                            <span className="text-white text-[28px] font-medium tracking-tight">$69.42</span>
                            <span className="text-[#6F6F6F] text-[13px]">Balance: $24,000.34</span>
                        </div>

                        {/* Right: Divider & Asset */}
                        <div className="flex items-center gap-4 h-full">
                            {/* Vertical Divider */}
                            <div className="w-px h-10 bg-white/10" />

                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full overflow-hidden flex items-center justify-center bg-transparent shrink-0">
                                    <Image src="/usd.png" alt="USD" width={38} height={38} quality={90} className="object-contain" draggable={false} />
                                </div>
                                <div className="text-left flex flex-col items-start">
                                    <div className="text-white text-[17px] font-medium leading-tight">USD</div>
                                    <div className="text-gray-500 text-[11px] font-medium">US Dollars</div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Footer Text */}
            <div className="mt-20 text-center">
                <h2 className="text-white text-[28px] font-semibold mb-3 tracking-tight">
                    Crypto to Fiat
                </h2>
                <p className="text-gray-500 text-[14px] leading-relaxed max-w-[320px] mx-auto text-center">
                    Easily convert between currencies and on or off-ramp via our vetted partners.
                </p>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-white/5 blur-[80px] rounded-full pointer-events-none" />
        </div>
    );
}