"use client";
import { motion } from "framer-motion";
import Image from "next/image";




export default function FingerprintScan() {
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
        <div className="flex items-center justify-center min-h-screen bg-black" style={glassVars}>


            <div className="flex flex-col items-center justify-center min-h-[600px] w-[400px] bg-[#0C0C0C] p-8 rounded-[32px] relative overflow-hidden">
                {/* Background Dots Animation */}
                {/* Background Dots Animation */}
                <BackgroundGrid />

                {/* Glowing Backdrop for Fingerprint Card */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-white/5 blur-[100px] rounded-full pointer-events-none" />

                {/* Fingerprint Card Container */}
                <div className="relative z-10 w-[280px] h-[280px] flex flex-col items-center justify-center overflow-hidden"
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
                    {/* Fingerprint Image */}
                    <div className="relative w-[160px] h-[160px]">
                        <Image
                            src="/fingerprint.png"
                            alt="Fingerprint"
                            fill
                            className="object-contain"
                        />
                        {/* Active Fingerprint Overlay (lit up by scan) - Optional refinement if needed */}
                    </div>

                    {/* Laser Scanner */}
                    <ScanningLaser />

                    {/* Scanning Text */}
                    <motion.div
                        className="absolute bottom-8 text-xs font-mono tracking-widest uppercase"
                        animate={{
                            color: ["#71717A", "#71717A", "#10B981", "#10B981", "#71717A"],
                            textShadow: ["0px 0px 0px rgba(16, 185, 129, 0)", "0px 0px 0px rgba(16, 185, 129, 0)", "0px 0px 10px rgba(16, 185, 129, 0.8)", "0px 0px 10px rgba(16, 185, 129, 0.8)", "0px 0px 0px rgba(16, 185, 129, 0)"]
                        }}
                        transition={{
                            duration: 4,
                            times: [0, 0.4, 0.45, 0.55, 0.6, 1],
                            repeat: Infinity,
                            ease: "linear"
                        }}
                    >
                        - Scanning -
                    </motion.div>
                </div>

                {/* Text Content */}
                <div className="relative z-10 mt-12 text-center max-w-md">
                    <h2 className="text-white text-[28px] font-medium mb-3 tracking-tight">
                        Adaptive 2FA Security
                    </h2>
                    <p className="text-[#A1A1AA] text-[16px] leading-relaxed">
                        From critical actions to irreversible withdrawals, security scales with the moment.
                    </p>
                </div>
            </div>
        </div>
    );
}

function BackgroundGrid() {
    // Generate a static grid of dots but animate their opacity
    return (
        <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] flex flex-wrap content-center justify-center gap-2 opacity-30 pointer-events-none z-0"
            style={{
                maskImage: "radial-gradient(circle, black 30%, transparent 70%)",
                WebkitMaskImage: "radial-gradient(circle, black 30%, transparent 70%)",
            }}
        >
            {Array.from({ length: 400 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1 h-1 bg-[#D9D9D9] rounded-full"
                    initial={{ opacity: 0.1 }}
                    animate={{ opacity: [0.1, 0.5, 0.1] }}
                    transition={{
                        duration: Math.random() * 3 + 2,
                        repeat: Infinity,
                        delay: Math.random() * 2,
                        ease: "easeInOut"
                    }}
                />
            ))}
        </div>
    );
}

function ScanningLaser() {
    return (
        <motion.div
            className="absolute left-0 right-0 h-[20px] z-20 flex items-center justify-center"
            initial={{ top: "10%" }}
            animate={{ top: ["10%", "80%", "80%", "10%"] }}
            transition={{
                duration: 4,
                times: [0, 0.45, 0.55, 1], // Scan down (0-45%), pause (45-55%), scan up (55-100%)
                repeat: Infinity,
                ease: "easeInOut"
            }}
        >
            {/* Provided SVG Green Laser */}
            <svg width="208" height="16" viewBox="0 0 208 16" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[120%]">
                <g filter="url(#filter0_f_1_4113)" style={{ mixBlendMode: "plus-lighter" }}>
                    <path d="M4 8.01779L104 4L204 8.00244L104 12.0005L4 8.01779Z" fill="url(#paint0_linear_1_4113)" />
                </g>
                <g filter="url(#filter1_f_1_4113)" style={{ mixBlendMode: "plus-lighter" }}>
                    <path d="M4 8.01779L104 4L204 8.00244L104 12.0005L4 8.01779Z" fill="url(#paint1_linear_1_4113)" />
                </g>
                <defs>
                    <filter id="filter0_f_1_4113" x="0" y="0" width="208" height="16.0004" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_1_4113" />
                    </filter>
                    <filter id="filter1_f_1_4113" x="0" y="0" width="208" height="16.0004" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="2" result="effect1_foregroundBlur_1_4113" />
                    </filter>
                    <linearGradient id="paint0_linear_1_4113" x1="3.99997" y1="8.00023" x2="204" y2="8.00023" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#136D35" />
                        <stop offset="1" stopColor="#136D35" />
                    </linearGradient>
                    <linearGradient id="paint1_linear_1_4113" x1="3.99997" y1="8.00023" x2="204" y2="8.00023" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#136D35" />
                        <stop offset="1" stopColor="#136D35" />
                    </linearGradient>
                </defs>
            </svg>
        </motion.div>
    );
}
