// Reusable Glass Style
export const glassStyle: React.CSSProperties = {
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
};


export const cardBodyStyle: React.CSSProperties = {
  background:
    "linear-gradient(0deg, rgba(16, 16, 16, 0.3), rgba(16, 16, 16, 0.3)), linear-gradient(0deg, #141416, #000000)",
  boxShadow: "0px 0px 30px 0px #0000001A",
  border: "1px solid #414141",
  borderRadius: "32px",
};

  // Glass theme variables
   export const glassVars = {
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