"use client";
import { useRef } from "react";

const GlassButton = ({
    children,
    isDark,
}: {
    onClick?: () => void;
    children?: React.ReactNode;
    className?: string;
    isDark?: boolean;
}) => {
    const containerRef = useRef<HTMLFieldSetElement>(null);

    return (
        <div
            className={`liquid-theme-wrapper ${isDark ? "text-white" : "text-black"}`}
            style={{
                "--c-glass": "#bbbbbc",
                "--c-light": "#fff",
                "--c-dark": "#000",
                "--c-content": "#224",
                "--c-action": "#0052f5",
                "--c-bg": "#E8E8E9",
                "--glass-reflex-dark": 1,
                "--glass-reflex-light": 1,
                "--saturation": "150%",
            } as React.CSSProperties}
        >
            <fieldset
                ref={containerRef}
                style={glassButtonStyle}
            >
                <div
                    className={
                        isDark
                            ? "text-white cursor-pointer"
                            : "text-black cursor-pointer"
                    }
                >
                    {children}
                </div>
            </fieldset>
        </div>
    );
};

// Hoisted to module scope — never recreated
const glassButtonStyle: React.CSSProperties = {
    borderRadius: "99em",
    backgroundColor: "color-mix(in srgb, var(--c-glass) 4%, #FFFFFF03)",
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
};

export default GlassButton;
