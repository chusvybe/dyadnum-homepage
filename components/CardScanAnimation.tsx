"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function CardScanAnimation() {
    return (
        <div className="flex items-center justify-center min-h-screen bg-black">
            {/* Wrapper for positioning glow relative to card */}
            <div className="relative">

                {/* Main Card Container */}
                <div
                    className="relative w-[389px] h-[480px] p-4 flex flex-col items-center justify-between overflow-hidden z-10"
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
                            filter: 'blur(80px)',
                            zIndex: 0,
                            borderRadius: "100px",
                        }}
                    />

                    {/* Card Image Container - Increased height and centering */}
                    <div className="relative w-[329px] h-[380px] flex pt-40 items-center justify-center overflow-hidden">
                        {/* Card Image */}
                        <div className="relative w-full h-[380px]">
                            <Image
                                src="/card.png"
                                alt="Dyadnum Card"
                                fill
                                className="object-cover"
                                priority
                            />

                            {/* Single Scanning Green Light Effect */}
                            <motion.div
                                className="absolute left-1/2 top-1 bottom-0 w-[300px] h-[205px]"
                                style={{
                                    background: "linear-gradient(90deg, rgba(0, 0, 0, 0) 60%, rgba(34, 122, 67, 0.5) 100%)",
                                    transform: "skewX(-20deg) translateX(-50%)", // Slight skew for dynamic feel
                                    width: "300px",
                                }}
                                initial={{ x: "-100%" }}
                                animate={{ x: "100%" }}
                                transition={{
                                    duration: 3,
                                    repeat: Infinity,
                                    ease: "linear",
                                    repeatDelay: 0.5
                                }}

                            />
                        </div>
                    </div>

                    {/* Text Content */}
                    <div className="text-center z-10">
                        <h2 className="text-white text-[28px] font-semibold mb-2 tracking-tight">
                            Turn Profits into Fiat
                        </h2>
                        <p className="text-gray-500 text-[15px] leading-relaxed px-6">
                            Cash out or spend instantly anywhere with our virtual debit card.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
