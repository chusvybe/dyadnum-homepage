"use client";
import { useState, useRef, useLayoutEffect } from "react";

const GlassButton = ({
    onClick,
    children,
    className,
    isDark,
}: {
    onClick?: () => void;
    children?: React.ReactNode;
    className?: string;
    isDark?: boolean;
}) => {
    const [theme, setTheme] = useState<string>("light");
    const [prevOption, setPrevOption] = useState(1);
    const [currentOption, setCurrentOption] = useState(1);

    // Theme variable definitions
    const themeVars = {
        light: {
            "--c-glass": "#bbbbbc",
            "--c-light": "#fff",
            "--c-dark": "#000",
            "--c-content": "#224",
            "--c-action": "#0052f5",
            "--c-bg": "#E8E8E9",
            "--glass-reflex-dark": 1,
            "--glass-reflex-light": 1,
            "--saturation": "150%",
        },
        dark: {
            "--c-glass": "#bbbbbc",
            "--c-light": "#fff",
            "--c-dark": "#000",
            "--c-content": "#e1e1e1",
            "--c-action": "#03d5ff",
            "--c-bg": "#1b1b1d",
            "--glass-reflex-dark": 2,
            "--glass-reflex-light": 0.3,
            "--saturation": "150%",
        },
        dim: {
            "--c-light": "#99deff",
            "--c-dark": "#20001b",
            "--c-glass": "hsl(335 250% 74% / 1)",
            "--c-content": "#d5dbe2",
            "--c-action": "#ff48a9",
            "--c-bg": "#152433",
            "--glass-reflex-dark": 2,
            "--glass-reflex-light": 0.7,
            "--saturation": "200%",
        },
    };

    const handleThemeChange = (newTheme: string, optionIndex: number) => {
        setPrevOption(currentOption);
        setCurrentOption(optionIndex);
        setTheme(newTheme);
    };

    const containerRef = useRef<HTMLFieldSetElement>(null);
    const itemsRef = useRef<(HTMLLabelElement | null)[]>([]);

    useLayoutEffect(() => {
        const container = containerRef.current;
        const currentItem = itemsRef.current[currentOption - 1];

        if (container && currentItem) {
            const containerRect = container.getBoundingClientRect();
            const itemRect = currentItem.getBoundingClientRect();
        }
    }, [currentOption]);

    return (
        <div
            className={`liquid-theme-wrapper ${isDark ? "text-white" : "text-black"
                }`}
            // @ts-expect-error kljl
            style={themeVars["light"]}
        >
            {/* Switcher Controls */}
            <fieldset
                ref={containerRef}
                style={{
                    borderRadius: "99em",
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
                    transition: "background-color 400ms cubic-bezier(1, 0, 0.4, 1), box-shadow 400ms cubic-bezier(1, 0, 0.4, 1)"
                }}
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

export default GlassButton;
