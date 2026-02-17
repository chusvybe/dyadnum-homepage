"use client";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { cardBodyStyle, glassVars } from "./GlassStyle";
import { useRef } from "react";

export default function GlobalAccess() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    // Moved Y coordinates down (higher numbers) to sit closer to the text
    const nodes = [
        { id: "america", label: "America", x: 17, y: 55 },
        { id: "europe", label: "Europe", x: 55, y: 35 },
        { id: "africa", label: "Africa", x: 48, y: 70 },
        { id: "asia", label: "Asia", x: 75, y: 50 },
    ];

    const getPath = (startId: string, endId: string, archHeight = -30) => {
        const s = nodes.find(n => n.id === startId)!;
        const e = nodes.find(n => n.id === endId)!;

        const cp1x = s.x + (e.x - s.x) * 0.33;
        const cp1y = Math.min(s.y, e.y) + archHeight;

        const cp2x = s.x + (e.x - s.x) * 0.76;
        const cp2y = Math.min(s.y, e.y) + archHeight;

        return `M ${s.x} ${s.y} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${e.x} ${e.y}`;
    };

    const connectionPaths = [
        getPath("america", "europe", -35),
        getPath("europe", "asia", -30),
        getPath("europe", "africa", -30),
        getPath("africa", "asia", -20),
        getPath("america", "africa", -20),

        "M -10 40 C -5 20, 10 20, 17 55",
        "M 75 50 C 85 30, 95 30, 110 45"
    ];

    return (
        <div ref={ref} className="flex flex-col items-center justify-between h-[480px] min-h-full w-full max-w-[700px] md:max-w-none p-8 relative overflow-hidden mx-auto"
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
                    filter: 'blur(80px)',
                    opacity: 0.15
                }}
            />
            <div className="absolute top-0 left-0 right-0 h-[75%] overflow-hidden">
                <Image
                    src="/geometric.png"
                    alt="World Map"
                    fill
                    className="object-cover opacity-60"
                    draggable={false}
                />

                {/* RENDERING NODES FIRST SO THEY ARE AT THE BOTTOM */}
                {nodes.map((node) => (
                    <div
                        key={node.id}
                        className="absolute z-10 px-5 py-2 rounded-full text-white text-xs font-medium border border-white/10"
                        style={{
                            left: `${node.x}%`,
                            top: `${node.y}%`,
                            transform: "translate(-50%, -50%)",
                            background: "rgba(33, 33, 33, 0.8)",
                            backdropFilter: "blur(12px)",
                            boxShadow: "0 4px 15px rgba(0,0,0,0.5)"
                        }}
                    >
                        {node.label}
                    </div>
                ))}

                {/* SVG CONNECTIONS RENDERED LAST TO STAY ON TOP */}
                <svg
                    viewBox="0 0 100 100"
                    className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
                    preserveAspectRatio="none"
                >
                    {connectionPaths.map((d, i) => (
                        <g key={i}>
                            <path
                                d={d}
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="0.2"
                                strokeOpacity="0.3"
                            />
                            {isInView && (
                                <motion.path
                                    d={d}
                                    fill="none"
                                    stroke="#24D366"
                                    strokeWidth="0.4"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                                    animate={{
                                        pathLength: [0, 0.9, 0],
                                        pathOffset: [0, 0.1, 1],
                                        opacity: [0, 1, 0]
                                    }}
                                    transition={{
                                        duration: 3,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                        delay: i * 0.7,
                                        repeatDelay: 0
                                    }}
                                    style={{
                                        filter: "drop-shadow(0 0 2px #24D366)",
                                        willChange: "opacity",
                                        transform: "translateZ(0)"
                                    }}
                                />
                            )}
                        </g>
                    ))}
                </svg>
            </div>

            <div className="mt-auto text-center z-30 px-6">
                <h2 className="text-white text-[28px] font-medium mb-3 tracking-tight">

                    Instant Access & Borderless
                </h2>
                <p className="text-gray-400 max-w-sm mx-auto">
                    Access deposits and withdrawals in seconds across 100+ authorized countries.
                </p>
            </div>
        </div>
    );
}