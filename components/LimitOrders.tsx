"use client";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState, useMemo } from "react";
import { cardBodyStyle, glassVars } from "./GlassStyle";

export default function LimitOrders() {
    const ref = useRef<HTMLDivElement>(null);
    const [isInView, setIsInView] = useState(false);

    // Native IntersectionObserver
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

    // Motion value for animation progress (0 to 1)
    const progress = useMotionValue(0);

    // Transform progress to different values for each element
    const takeProfitY = useTransform(progress, [0, 0.5, 1], [80, 40, 80]);
    const stopLossY = useTransform(progress, [0, 0.5, 1], [200, 220, 200]);
    const graphScale = useTransform(progress, [0, 0.5, 1], [1, 1.1, 1]);
    const takeProfitPercent = useTransform(progress, [0, 0.5, 1], [7, 15, 7]);
    const stopLossPercent = useTransform(progress, [0, 0.5, 1], [2, 5, 2]);
    const pulseOpacity = useTransform(progress, [0, 0.5, 1], [0.6, 1, 0.6]);

    // Native requestAnimationFrame loop
    useEffect(() => {
        if (!isInView) return;

        let animationFrameId: number;
        const startTime = performance.now();
        const DURATION = 4000; // 4s cycle

        const tick = (time: number) => {
            const elapsed = time - startTime;
            // 0 -> 1 -> 0 over 8000ms totally
            const cycle = (elapsed % (DURATION * 2)) / DURATION;
            const currentVal = cycle <= 1 ? cycle : 2 - cycle;

            // easeInOutSine
            const easedVal = -(Math.cos(Math.PI * currentVal) - 1) / 2;

            progress.set(easedVal);

            animationFrameId = requestAnimationFrame(tick);
        };

        animationFrameId = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(animationFrameId);
    }, [progress, isInView]);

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
            {/* Grid Background */}
            <div className="absolute inset-0 z-0 opacity-20 bg-[#141416]"
                style={{
                    backgroundImage: "linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)",
                    backgroundSize: "40px 40px"
                }}
            />

            {/* Content Container */}
            <div className="relative w-full h-[300px] mt-8 z-10">
                {/* The Graph */}
                {useMemo(() => isInView && (
                    <motion.div
                        className="absolute inset-x-0 top-0 h-[241px] w-full flex items-start"
                        style={{
                            scaleY: graphScale,
                            transformOrigin: "bottom",
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        <svg width="100%" height="100%" viewBox="0 0 391 243" fill="none" preserveAspectRatio="none" className="w-full h-full">
                            <defs>
                                <linearGradient id="graphGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="rgba(36, 211, 102, 0.2)" />
                                    <stop offset="100%" stopColor="rgba(36, 211, 102, 0)" />
                                </linearGradient>
                            </defs>

                            {/* Fill under the graph */}
                            <path
                                d="M-123.52 138.491C-123.52 138.491 -92.4292 118.722 -78.7346 118.722C-59.6328 118.722 -47.2742 122.393 -29.8784 122.393C-9.96509 122.393 3.47222 142.551 19.7182 140.79C39.7048 138.624 58.258 248.838 77.8275 241.974C89.3013 237.949 98.8676 53.3874 110.768 54.2604C122.612 55.1292 143.709 40.7566 159.625 39.6067C183.246 37.9002 195.527 14.6289 217.734 13.1611C235.13 12.0112 253.636 13.1611 275.473 13.1611C298.001 13.1611 310.686 0.0280376 333.213 0.513114C352.981 0.938814 364.673 10.8614 382.439 10.8614C401.954 10.8614 412.446 10.2175 431.665 10.8614C446.705 11.3653 470.158 13.1611 470.158 13.1611 L 470.158 243 L -123.52 243 Z"
                                fill="url(#graphGradient)"
                            />

                            {/* The Line */}
                            <path
                                d="M-123.52 138.491C-123.52 138.491 -92.4292 118.722 -78.7346 118.722C-59.6328 118.722 -47.2742 122.393 -29.8784 122.393C-9.96509 122.393 3.47222 142.551 19.7182 140.79C39.7048 138.624 58.258 248.838 77.8275 241.974C89.3013 237.949 98.8676 53.3874 110.768 54.2604C122.612 55.1292 143.709 40.7566 159.625 39.6067C183.246 37.9002 195.527 14.6289 217.734 13.1611C235.13 12.0112 253.636 13.1611 275.473 13.1611C298.001 13.1611 310.686 0.0280376 333.213 0.513114C352.981 0.938814 364.673 10.8614 382.439 10.8614C401.954 10.8614 412.446 10.2175 431.665 10.8614C446.705 11.3653 470.158 13.1611 470.158 13.1611"
                                stroke="#24D366"
                                strokeWidth="2"
                                strokeLinecap="round"
                            />
                        </svg>
                    </motion.div>
                ), [isInView, graphScale])}

                {/* Take Profit Line & Indicator */}
                {isInView && (
                    <motion.div
                        className="absolute left-0 w-full top-0"
                        style={{
                            y: takeProfitY,
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        {/* Green Line */}
                        <svg width="100%" height="2" viewBox="0 0 391 2" fill="none" preserveAspectRatio="none">
                            <path d="M0 1L391 1" stroke="url(#paint0_linear_tp)" strokeWidth="2" />
                            <defs>
                                <linearGradient id="paint0_linear_tp" x1="0" y1="1.5" x2="391" y2="1.5" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="#24D366" stopOpacity="0" />
                                    <stop offset="0.5" stopColor="#24D366" />
                                    <stop offset="1" stopColor="#24D366" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Pill */}
                        <div className="absolute left-1/2 -translate-x-1/2 -top-[16px] bg-[#2E3330] border border-[#24D366]/30 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
                            <span className="text-white text-sm font-medium">Take Profit</span>
                            <motion.span
                                className="text-[#24D366] text-sm font-bold"
                                style={{ opacity: pulseOpacity }}
                            >
                                <motion.span>+7%</motion.span>
                            </motion.span>
                        </div>


                    </motion.div>
                )}

                {/* Stop Loss Line & Indicator */}
                {isInView && (
                    <motion.div
                        className="absolute left-0 w-full top-0"
                        style={{
                            y: stopLossY,
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        {/* White Line */}
                        <svg width="100%" height="1" viewBox="0 0 391 1" fill="none" preserveAspectRatio="none">
                            <path d="M0 0.5L391 0.5" stroke="url(#paint0_linear_sl)" />
                            <defs>
                                <linearGradient id="paint0_linear_sl" x1="0" y1="1" x2="391" y2="1" gradientUnits="userSpaceOnUse">
                                    <stop stopColor="white" stopOpacity="0" />
                                    <stop offset="0.5" stopColor="white" />
                                    <stop offset="1" stopColor="white" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                        </svg>

                        {/* Pill */}
                        <div className="absolute left-1/2 -translate-x-1/2 -top-[16px] bg-[#2A2A2A] border border-white/20 rounded-full px-4 py-1.5 flex items-center gap-2 shadow-lg">
                            <span className="text-white text-sm font-medium">Stop Loss</span>
                            <motion.span
                                className="text-gray-400 text-sm font-bold"
                                style={{ opacity: pulseOpacity }}
                            >
                                <motion.span>-2%</motion.span>
                            </motion.span>
                        </div>


                    </motion.div>
                )}
            </div>

            {/* Text Content */}
            <div className="text-center z-10 pb-8 pt-4">
                <h2 className="text-white text-[28px] font-semibold mb-2 tracking-tight">
                    Limit & DCA Orders
                </h2>
                <p className="text-gray-500 text-[15px] leading-relaxed px-8">
                    Automated limit and DCA orders execute trades seamlessly while away
                </p>
            </div>
        </div>
    );
}