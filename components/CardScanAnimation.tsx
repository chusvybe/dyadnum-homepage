"use client";
import { useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function
    CardScanAnimation() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    return (
        // Main Card Container
        <div
            ref={ref}
            className="relative w-full max-w-[600px] lg:max-w-none h-[480px] p-4 flex flex-col items-center justify-between overflow-hidden z-10 mx-auto"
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
                    filter: 'blur(80px)',
                    zIndex: 0,
                    borderRadius: "100px",
                    willChange: 'filter',
                }}
            />

            {/* Card Image Container */}
            <div className="relative w-[320px] h-[200px] flex items-center justify-center mt-12 overflow-hidden rounded-[20px]">
                <div className="relative w-full h-full overflow-hidden">
                    <Image
                        src="/card1.png"
                        alt="Dyadnum Card"
                        fill
                        className="object-contain"
                        priority
                        draggable={false}
                    />

                    {/* Scanning Green Light — CSS transform:translateX instead of left property */}
                    {isInView && (
                        <div
                            className="absolute inset-y-0 w-[150px] z-10"
                            style={{
                                background: "linear-gradient(90deg, rgba(34, 122, 67, 0) 0%, rgba(34, 122, 67, 0.4) 50%, rgba(34, 122, 67, 0) 100%)",
                                left: 0,
                                animation: "card-scan-sweep 2.5s linear infinite",
                                willChange: "transform",
                                transform: "translateZ(0)",
                            }}
                        />
                    )}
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
    );
}
