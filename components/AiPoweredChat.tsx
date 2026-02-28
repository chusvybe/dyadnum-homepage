"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import Image from "next/image";
import { cardBodyStyle } from "./GlassStyle";

interface Message {
    id: number;
    text: string;
    isUser: boolean;
}

export default function AiPoweredChat() {
    const [messages, setMessages] = useState<Message[]>([
        { id: 1, text: "Buy the dip. Remember, pigs get fat, hogs get slaughtered.", isUser: false },
        { id: 2, text: "You saved me! let's book some profit!", isUser: true },
        { id: 3, text: "Sell triggered. You're buying the dip that keeps dipping", isUser: false },
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isHovered, setIsHovered] = useState(false);
    const [isFocused, setIsFocused] = useState(false);

    // Auto-typing — using refs to avoid per-character re-renders
    const charIndexRef = useRef(0);
    const isDeletingRef = useRef(false);
    const autoMsgIndexRef = useRef(0);
    const [isAutoTyping, setIsAutoTyping] = useState(true);

    const autoMessages = [
        "Analyze my portfolio..",
        "Check market sentiment..",
        "Protect my profit on ETH..",
        "Show me trending alts..",
        "Best entry for BTC?"
    ];

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const chatContainerRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    // Viewport detection for performance optimization
    const viewportRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(viewportRef, { once: false, margin: "0px 0px -100px 0px" });

    // Auto-typing logic — only setInputValue triggers re-render
    // charIndex/isDeleting/autoMsgIndex are refs = zero re-renders
    useEffect(() => {
        if (isFocused || !isAutoTyping || !isInView) return;

        const timeout = setTimeout(() => {
            const currentMessage = autoMessages[autoMsgIndexRef.current];

            if (!isDeletingRef.current) {
                if (charIndexRef.current < currentMessage.length) {
                    charIndexRef.current += 1;
                    setInputValue(currentMessage.substring(0, charIndexRef.current));
                } else {
                    setTimeout(() => { isDeletingRef.current = true; setInputValue(v => v); }, 2000);
                }
            } else {
                if (charIndexRef.current > 0) {
                    charIndexRef.current -= 1;
                    setInputValue(currentMessage.substring(0, charIndexRef.current));
                } else {
                    isDeletingRef.current = false;
                    autoMsgIndexRef.current = (autoMsgIndexRef.current + 1) % autoMessages.length;
                    setInputValue("");
                }
            }
        }, isDeletingRef.current ? 50 : 100);

        return () => clearTimeout(timeout);
    }, [inputValue, isFocused, isAutoTyping, isInView]);

    const scrollToBottom = () => {
        if (chatContainerRef.current) {
            chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
        }
    };

    useEffect(() => {
        // Small delay to let the animation settle before scrolling
        const timer = setTimeout(scrollToBottom, 50);
        return () => clearTimeout(timer);
    }, [messages]);

    const handleSend = () => {
        if (inputValue.trim()) {
            const newMessage: Message = {
                id: Date.now(),
                text: inputValue,
                isUser: true,
            };
            setMessages([...messages, newMessage]);
            setInputValue("");

            // AI auto-response after 1 second
            setTimeout(() => {
                const aiResponses = [
                    "Great choice! Smart move to lock in profits.",
                    "Market's looking volatile. Stay cautious.",
                    "Remember to set your stop loss.",
                    "That's a risky play. Consider your position size.",
                ];
                const aiMessage: Message = {
                    id: Date.now() + 1,
                    text: aiResponses[Math.floor(Math.random() * aiResponses.length)],
                    isUser: false,
                };
                setMessages((prev) => [...prev, aiMessage]);
            }, 1000);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    // Glass theme variables
    const glassVars = {
        "--c-glass": "#bbbbbc",
        "--c-light": "#fff",
        "--c-dark": "#000",
        "--glass-reflex-dark": "2",
        "--glass-reflex-light": "0.3",
        "--saturation": "150%",
    } as React.CSSProperties;

    // Glassy style for AI messages — backdropFilter REMOVED (expensive during AnimatePresence)
    const glassyAiStyle: React.CSSProperties = {
        backgroundColor: "color-mix(in srgb, var(--c-glass) 12%, transparent)",
        boxShadow: `
            inset 0 0 0 1px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 10%), transparent),
            inset 1.8px 3px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 90%), transparent),
            inset -2px -2px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 80%), transparent),
            inset -0.3px -1px 4px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 12%), transparent),
            inset -3px -8px 1px -6px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 60%), transparent),
            inset -1.5px 2.5px 0px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 20%), transparent),
            inset 0px 3px 4px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 20%), transparent),
            inset 2px -6.5px 1px -4px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 10%), transparent),
            0px 1px 5px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 10%), transparent),
            0px 6px 16px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 8%), transparent)
        `,
    };

    // Glassy style for user messages — backdropFilter REMOVED (expensive during AnimatePresence)
    const glassyUserStyle: React.CSSProperties = {
        backgroundColor: "color-mix(in srgb, #24D366 24%, transparent)",
        boxShadow: `
            inset 0 0 0 1px color-mix(in srgb, #24D366 20%, transparent),
            inset 1.8px 3px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 60%), transparent),
            inset -2px -2px 0px -2px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 50%), transparent),
            inset -3px -8px 1px -6px color-mix(in srgb, var(--c-light) calc(var(--glass-reflex-light) * 40%), transparent),
            inset -0.3px -1px 4px 0px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 8%), transparent),
            inset -1.5px 2.5px 0px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 15%), transparent),
            inset 0px 3px 4px -2px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 15%), transparent),
            inset 2px -6.5px 1px -4px color-mix(in srgb, var(--c-dark) calc(var(--glass-reflex-dark) * 8%), transparent),
            0px 4px 16px 0px rgba(36, 211, 102, 0.15)
        `,
    };

    return (
        <div
            ref={viewportRef}
            className="relative w-full max-w-[600px] lg:max-w-none h-[640px] rounded-[48px] border flex flex-col overflow-hidden mx-auto"
            style={{ ...glassVars, ...cardBodyStyle, willChange: "transform", transform: "translateZ(0)" }}
        >

            {/* Decorative Glow Ellipse — GPU promoted */}
            <div
                className="absolute rounded-full pointer-events-none z-0"
                style={{
                    width: '150px',
                    height: '150px',
                    left: '-75px',
                    top: '-75px',
                    background: '#D9D9D9',
                    filter: 'blur(80px)',
                    opacity: 0.15,
                    willChange: 'filter',
                    transform: 'translateZ(0)',
                }}
            />

            {/* Glossy Top Shine Overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent rounded-[48px] pointer-events-none z-0" />

            {/* Chat Messages Container - Scrollable */}
            <div
                ref={chatContainerRef}
                className="flex-1 overflow-y-auto px-6 pt-8 pb-4 z-10 hide-scrollbar"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}

            >
                <div className="flex flex-col gap-3">
                    <AnimatePresence mode="sync">
                        {messages.map((message) => (
                            <motion.div
                                key={message.id}
                                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 20, scale: 0.95 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.3, ease: "easeOut" }}
                                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                                style={{ willChange: "transform", transform: "translateZ(0)" }}
                            >
                                {/* Message Bubble */}
                                <div
                                    className={`max-w-[85%] px-5 py-3.5 rounded-[28px] ${message.isUser ? 'rounded-br-[8px]' : 'rounded-bl-[8px]'
                                        }`}
                                    style={message.isUser ? glassyUserStyle : glassyAiStyle}
                                >
                                    <p className="text-white text-[15px] leading-relaxed m-0">
                                        {message.text}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                    <div ref={messagesEndRef} />
                </div>
            </div>

            {/* Input Bar - Matching exact design */}
            <div className="relative px-5 pb-6 pt-2 z-10">
                <div className="flex items-center gap-3">
                    {/* Logo Button - Custom styled circular button */}
                    <div className="shrink-0 w-[56px] h-[56px] rounded-[99px] flex items-center justify-center relative overflow-hidden"
                        style={{
                            background: "linear-gradient(180deg, #404040 0%, #000000 100%)",
                            boxShadow: `
                                0px 4.74px 9.49px 0px #0000007D,
                                0px 17.79px 17.79px 0px #0000006E,
                                0px 40.33px 24.91px 0px #00000040,
                                0px 72.36px 28.47px 0px #00000012,
                                0px 113.87px 32.03px 0px #00000003
                            `
                        }}
                    >
                        <div
                            className="relative w-[13.33px] h-[20px]"
                            style={{
                                background: "linear-gradient(180deg, #FEFEFE 0%, #9AA0A3 84.76%, #B8BCBE 100%)",
                                maskImage: "url('/logo.svg')",
                                WebkitMaskImage: "url('/logo.svg')",
                                maskSize: "contain",
                                WebkitMaskSize: "contain",
                                maskRepeat: "no-repeat",
                                WebkitMaskRepeat: "no-repeat",
                                maskPosition: "center",
                                WebkitMaskPosition: "center"
                            }}
                        />
                    </div>

                    {/* Glassy Pill Container - Contains input + mic button */}
                    <div
                        className="flex-1 flex items-center gap-2 p-1.5 rounded-full"
                        style={{
                            background: "rgba(30, 30, 30, 0.8)",
                            backdropFilter: "blur(12px)",
                            WebkitBackdropFilter: "blur(12px)",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            boxShadow: `
                                    inset 0 1px 0 rgba(255, 255, 255, 0.05),
                                    inset 0 -1px 0 rgba(0, 0, 0, 0.2),
                                    0 4px 16px rgba(0, 0, 0, 0.4)
                                `,
                        }}
                    >
                        {/* Inner Input Field Container */}
                        <div className="flex-1 relative flex items-center">
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder={isFocused ? "" : "Message.."}
                                value={inputValue}
                                onChange={(e) => {
                                    setInputValue(e.target.value);
                                    if (isAutoTyping) setIsAutoTyping(false);
                                }}
                                onFocus={() => {
                                    setIsFocused(true);
                                    if (isAutoTyping) {
                                        setInputValue("");
                                        setIsAutoTyping(false);
                                    }
                                }}
                                onBlur={() => setIsFocused(false)}
                                onKeyPress={handleKeyPress}
                                className="w-full px-2 py-2.5 rounded-full bg-[#181818] border border-white/5 text-white placeholder:text-[#666] text-[15px] outline-none focus:border-white/10 transition-all caret-transparent"
                            />

                            {/* Blinking Cursor — CSS @keyframes instead of framer-motion */}
                            {isInView && (inputValue !== "" || isFocused) && (
                                <div
                                    className="absolute pointer-events-none w-[2px] h-[20px] bg-[#24D366]"
                                    style={{
                                        left: `${Math.min(inputValue.length * 8.5 + 12, 180)}px`,
                                        display: isFocused ? 'block' : (isAutoTyping ? 'block' : 'none'),
                                        animation: 'blink-cursor 0.8s step-end infinite',
                                        willChange: 'opacity',
                                        transform: 'translateZ(0)',
                                    }}
                                />
                            )}
                        </div>

                        {/* Mic/Send Button - Inside the pill */}
                        <button
                            onClick={handleSend}
                            className="shrink-0 w-[44px] h-[44px] rounded-full flex items-center justify-center cursor-pointer transition-all active:scale-95"
                            style={{
                                background: "linear-gradient(180deg, #DCDCDC 0%, #969696 100%)",
                                boxShadow: `
                                        0 4px 12px rgba(0, 0, 0, 0.4),
                                        inset 0 1px 0 rgba(255, 255, 255, 0.6),
                                        inset 0 -1px 0 rgba(0, 0, 0, 0.2)
                                    `,
                            }}
                        >
                            {inputValue.trim() ? (
                                // Send icon
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="#363636" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            ) : (
                                // Mic icon matching the design
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                                    <path
                                        d="M12 2C10.34 2 9 3.79 9 6V10C9 12.21 10.34 14 12 14C13.66 14 15 12.21 15 10V6C15 3.79 13.66 2 12 2Z"
                                        stroke="#363636"
                                        strokeWidth="1.5"
                                    />
                                    <path
                                        d="M19 10C19 13.87 15.87 17 12 17C8.13 17 5 13.87 5 10"
                                        stroke="#363636"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                    <path
                                        d="M12 17V21"
                                        stroke="#363636"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Text Content */}
            <div className="text-center z-10 px-8 pb-8">
                <h2 className="text-white text-[24px] font-medium mb-2 tracking-tight leading-tight">
                    AI-Powered Discipline
                </h2>
                <p className="text-gray-500 text-[13px] leading-relaxed">
                    Monitors transactions, safeguards users, and guides every core decision with intelligent insight.
                </p>
            </div>

            {/* Background ambient glow — GPU promoted */}
            <div className="absolute bottom-[200px] left-1/2 -translate-x-1/2 w-[300px] h-[300px] bg-[#24D366]/5 blur-[100px] rounded-full pointer-events-none" style={{ willChange: "filter, transform", transform: "translateZ(0)" }} />
        </div>
    );
}