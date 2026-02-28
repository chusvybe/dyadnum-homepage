"use client";
import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import { cardBodyStyle } from "./GlassStyle";

// Helper to generate mock notifications
const generateNotification = (id: number) => {
    const messages = [
        "Hmm...James transferred ($14,846.73)",
        "$XPL Buy Executed • you're chasing a red candle. Recheck your entry logic!",
        "You're up 30% today, and remember, taking profits never hurt anyone.",
        "Large volume spike detected in BTC/USDT pair.",
        "Your limit order for ETH has been filled successfully.",
        "New login detected from a new device.",
        "System maintenance scheduled for 02:00 AM UTC.",
        "Withdrawal request of 500 USDC processed.",
    ];
    const times = ["3m ago", "5m ago", "5m ago", "10m ago", "12m ago", "1h ago", "2h ago", "1d ago"];

    const index = id % messages.length;
    return {
        id,
        title: "Dyadnum",
        message: messages[index],
        time: times[index]
    };
};

export default function NotificationAlert() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: false, margin: "0px 0px -100px 0px" });

    const [notifications, setNotifications] = useState([
        generateNotification(0),
        generateNotification(1),
        generateNotification(2),
    ]);
    const [nextId, setNextId] = useState(3);
    const [hoveredId, setHoveredId] = useState<number | null>(null);
    const [shouldRing, setShouldRing] = useState(false);

    // Glass theme variables
    const glassVars = {
        "--c-glass": "#bbbbbc",
        "--c-light": "#fff",
        "--c-dark": "#000",
        "--c-content": "#e1e1e1",
        "--c-action": "#03d5ff",
        "--c-bg": "#1b1b1d",
        "--glass-reflex-dark": "2",
        "--glass-reflex-light": "0.3",
        "--saturation": "150%",
    } as React.CSSProperties;

    const removeNotification = (id: number) => {
        setNotifications((prev) => {
            const filtered = prev.filter((n) => n.id !== id);
            // Add a new one to the bottom
            const newNotif = generateNotification(nextId);
            setShouldRing(true);
            setTimeout(() => setShouldRing(false), 500);
            return [...filtered, newNotif];
        });
        setNextId((prev) => prev + 1);
    };

    return (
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

            {/* Glossy Top Shine Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[48px] pointer-events-none z-0" />
            {/* Bell Icon with Ring Animation */}
            <div className="relative z-50 mt-10 mb-8 ">
                <div
                    className="relative w-[72px] h-[72px] rounded-full flex items-center justify-center shadow-lg pt-5"
                    style={{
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
                    }}
                >
                    {/* Bell SVG with shake animation */}
                    <motion.svg
                        width="72"
                        height="72"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        animate={shouldRing && isInView ? {
                            rotate: [0, -15, 15, -15, 15, -10, 10, 0],
                        } : {}}
                        transition={{ duration: 0.6, ease: "easeInOut" }}
                        style={{
                            willChange: "transform",
                            transform: "translateZ(0)"
                        }}
                    >
                        <path d="M16.2633 9.58945L9.27335 11.4414C8.80122 11.5665 8.31701 11.2851 8.19191 10.8129C8.13184 10.5863 8.16431 10.3449 8.28215 10.1421L8.49647 9.77331C8.69635 9.42935 8.75142 9.02005 8.64952 8.6355L8.29662 7.30355C7.80155 5.43505 8.91502 3.51896 10.7835 3.02389C12.652 2.52885 14.5681 3.64227 15.0632 5.5108L15.4161 6.84275C15.5179 7.22725 15.7685 7.5556 16.1124 7.7555L16.4812 7.9698C16.684 8.0877 16.8317 8.28125 16.8918 8.508C17.0169 8.98015 16.7354 9.46435 16.2633 9.58945Z" fill="white" />
                        <path d="M14.029 10.521C14.1351 11.0214 13.6785 11.3897 13.0092 11.5671C12.3399 11.7444 11.7113 11.5636 11.6052 11.0632" stroke="#666666" strokeWidth="1.2" strokeLinecap="round" />
                    </motion.svg>
                </div>

                {/* Glow behind bell - GPU promoted */}
                <div className="absolute inset-0 bg-white/5 blur-2xl rounded-full -z-10" style={{ willChange: "filter" }} />
            </div>

            {/* Stack Container */}
            <div className="relative w-full px-10 flex-1 flex flex-col items-center justify-start">
                <div className="relative w-full flex flex-col gap-3">
                    <AnimatePresence initial={false} mode="popLayout">
                        {notifications.slice(0, 3).map((note, index) => {
                            const isTop = index === 0;
                            const isSecond = index === 1;
                            const isThird = index === 2;
                            const zIndex = 30 - index * 10;

                            // Stacking effect for last card
                            let stackOffset = 0;
                            let stackScale = 1;
                            let stackOpacity = 1;

                            if (isThird) {
                                // Stack multiple cards behind the third one
                                stackOffset = 8;
                                stackScale = 0.96;
                                stackOpacity = 0.7;
                            }

                            return (
                                <motion.div
                                    key={note.id}
                                    initial={{ opacity: 0, y: 100, scale: 0.95 }}
                                    animate={{
                                        opacity: stackOpacity,
                                        y: stackOffset,
                                        scale: stackScale,
                                        zIndex: zIndex
                                    }}
                                    exit={{
                                        opacity: 0,
                                        scale: 0.9,
                                        x: -100,
                                        transition: { duration: 0.3 }
                                    }}
                                    transition={{
                                        type: "spring",
                                        stiffness: 500,
                                        damping: 40,
                                    }}
                                    className="relative w-full"
                                    style={{
                                        marginTop: isSecond ? '0px' : isThird ? '-6px' : '0px',
                                        willChange: "transform, opacity",
                                        transform: "translateZ(0)"
                                    }}
                                    onMouseEnter={() => isTop && setHoveredId(note.id)}
                                    onMouseLeave={() => setHoveredId(null)}
                                >

                                    <div className="relative">
                                        {/* Card Content with Glass Effect */}
                                        <div
                                            className="relative overflow-hidden p-4"
                                            style={{
                                                borderRadius: "24px",
                                                backgroundColor: "color-mix(in srgb, var(--c-glass) 6%, #1A1A1A)",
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
                                                transition: "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)"
                                            }}
                                        >
                                            <div className="flex gap-2 items-start">
                                                {/* Icon */}
                                                <div className="shrink-0 flex items-center justify-center w-[32px] h-[32px]">
                                                    <Image
                                                        src="/logo-3D.png"
                                                        alt="Logo"
                                                        width={32}
                                                        height={32}
                                                        quality={90}
                                                        className="object-contain w-full h-full"
                                                        draggable={false}
                                                    />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center justify-between">
                                                        <h3 className="text-white text-[11px] font-semibold">{note.title}</h3>
                                                        <span className="text-[#4D4D4D] text-[11px]">{note.time}</span>
                                                    </div>
                                                    <p className="text-white text-[13px] leading-snug line-clamp-2"
                                                        style={{
                                                            fontWeight: 400,
                                                            fontSize: "11.04px",
                                                            lineHeight: "13.25px",
                                                            letterSpacing: "-0.17px",

                                                        }}
                                                    >
                                                        {note.message}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Close Button - Top Right */}
                                        <AnimatePresence>
                                            {isTop && hoveredId === note.id && (
                                                <motion.button
                                                    initial={{ opacity: 0, scale: 0.5 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    exit={{ opacity: 0, scale: 0.5 }}
                                                    transition={{ duration: 0.2 }}
                                                    className="absolute -top-2 -right-2 z-50 cursor-pointer"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        removeNotification(note.id);
                                                    }}
                                                >
                                                    <div className="w-7 h-7 bg-[#2A2A2A] hover:bg-[#333333] rounded-full flex items-center justify-center shadow-lg border border-white/10 transition-colors">
                                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                                            <path d="M9 3L3 9M9 9L3 3" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                                                        </svg>
                                                    </div>
                                                </motion.button>
                                            )}
                                        </AnimatePresence>
                                    </div>

                                    {/* Stacked cards indicator at bottom */}
                                    {isThird && (
                                        <>
                                            <div
                                                className="absolute left-7 right-7 -z-10 rounded-b-[20px]  w-[calc(90%-24px)] "
                                                style={{
                                                    bottom: '-12px',
                                                    height: '24px',
                                                    background: 'linear-gradient(to bottom, rgba(40,40,40,0.9) 0%, rgba(30,30,30,0.6) 180%)',

                                                    backgroundColor: "color-mix(in srgb, var(--c-glass) 12%, #0000006E)",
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
                                                    transition: "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)"
                                                }}
                                            />
                                            <div
                                                className="absolute left-3 right-3 -z-10 rounded-b-[20px]"
                                                style={{
                                                    bottom: '-6px',
                                                    height: '24px',
                                                    background: 'linear-gradient(to bottom, rgba(40,40,40,0.9) 0%, rgba(30,30,30,0.6) 180%)',

                                                    backgroundColor: "color-mix(in srgb, var(--c-glass) 12%, #0000006E)",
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
                                                    transition: "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)"
                                                }}
                                            />

                                        </>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </div>

            {/* Text Content */}
            <div className="text-center z-10 px-8 pb-10 pt-6">
                <h2 className="text-white text-[28px] font-semibold mb-2 tracking-tight">
                    Notification Alert
                </h2>
                <p className="text-gray-500 text-[14px] leading-relaxed">
                    Get real-time updates on your account activity, transactions, and trades.
                </p>
            </div>
        </div>
    );
}