"use client";
import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { cardBodyStyle } from "./GlassStyle";

export default function WalletCards() {
    const [isHovered, setIsHovered] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    return (
        <div ref={ref} className="relative w-full max-w-[500px] md:max-w-none h-[480px] rounded-[48px] border flex flex-col overflow-hidden p-10 justify-between mx-auto"
            style={cardBodyStyle}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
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
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[48px] pointer-events-none z-0" />

            {/* Animation Area */}
            <div className="relative w-full h-64 flex items-center justify-center mt-8">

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

                {/* Wallet Back Layer */}
                <div
                    className="absolute bottom-4 w-[266px] h-[200px] rounded-2xl border border-white/5 bg-[#222121]"
                    style={{
                        zIndex: 0,
                        boxShadow: "0px 4.04px 8.08px 0px #0000007D, 0px 15.14px 15.14px 0px #0000006E, 0px 34.32px 21.2px 0px #00000040, 0px 61.58px 24.23px 0px #00000012, 0px 96.91px 27.26px 0px #00000003"

                    }}
                />

                {/* Black Card (The one behind) */}
                {isInView && (
                    <motion.div
                        animate={{
                            y: isHovered ? -50 : 0,
                            rotate: isHovered ? 13 : 0,
                            scale: isHovered ? 1.05 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 20 }}
                        className="absolute w-[234px] h-[147px]"
                        style={{
                            zIndex: 1,
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        <Image src="/blackvisa-card.png" alt="Premium Card" width={234} height={147} draggable={false} />
                    </motion.div>
                )}

                {/* Silver/White Card (The one in front) */}
                {isInView && (
                    <motion.div
                        animate={{
                            y: isHovered ? -35 : 18,
                            rotate: isHovered ? -6 : 0,
                            scale: isHovered ? 1.05 : 1,
                        }}
                        transition={{ type: "spring", stiffness: 200, damping: 22 }}
                        className="absolute w-[234px] h-[147px]"
                        style={{
                            zIndex: 2,
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        <Image src="/visa-card.png" alt="Premium Card" width={234} height={147} draggable={false} />
                    </motion.div>
                )}

                {/* The Wallet Pocket (Glassmorphic) */}
                <div
                    className="absolute bottom-4 w-[270px] h-[121px] rounded-2xl overflow-hidden border border-white/10 shadow-inner"
                    style={{
                        zIndex: 10,
                        background: "linear-gradient(180deg, rgba(40,40,40,0.4) 0%, rgba(20,20,20,0.8) 100%)",
                        backdropFilter: "blur(12px)"
                    }}
                >
                    {/* Stitching Line */}
                    <div className="absolute inset-2 border border-dashed border-white/10 rounded-xl pointer-events-none" />

                    {/* Inner Shadow for Depth */}
                    <div className="absolute inset-0 shadow-[inset_0_2px_10px_rgba(0,0,0,0.5)]" />
                </div>
            </div>

            {/* Text Content */}
            <div className="relative z-20 text-center space-y-4">
                <h2 className="text-white text-[24px] font-medium mb-2 tracking-tight leading-tight">
                    Unlimited 1% Cash Back
                </h2>
                <p className="text-gray-400 text-[15px] leading-relaxed px-2">
                    Spend crypto like cash with a virtual Visa or Mastercard linked to your account.
                </p>
            </div>

            {/* Bottom Background Decoration */}
            <div
                className="absolute -bottom-20 w-[300px] h-[200px] bg-white opacity-[0.02] blur-[100px] rounded-full"
            />
        </div>
    );
}