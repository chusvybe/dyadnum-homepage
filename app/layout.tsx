import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import localFont from "next/font/local";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({
    subsets: ["latin"],
    variable: "--font-geist-mono",
});

const InstrumentSerif = Instrument_Serif({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-instrumentSerif",
});
const ownersWide = localFont({
    src: [
        {
            path: "./fonts/Owners-Bold.otf",
            weight: "700",
            style: "normal",
        },
        {
            path: "./fonts/OwnersTRIALXNarrow-XLightItalic-BF64361ef502940.otf",
            weight: "200",
            style: "italic",
        },
        {
            path: "./fonts/OwnersTRIAL-MediumItalic-BF64361ef8678d8.otf",
            weight: "400",
            style: "italic",
        },
        {
            path: "./fonts/OwnersTRIALNarrow-Medium-BF64361ef5efe16.otf",
            weight: "500",
            style: "normal",
        },
        {
            path: "./fonts/OwnersTRIAL-BoldItalic-BF64361ef80490f.otf",
            weight: "700",
            style: "italic",
        },
        {
            path: "./fonts/OwnersTRIALNarrow-Medium-BF64361ef5efe16.otf",
            weight: "600",
            style: "italic",
        },
    ],
    variable: "--font-ownersWide",
});

export const metadata: Metadata = {
    title: {
        default: "Dyadnum • Homepage",
        template: "%s | Dyadnum",
    },
    description:
        "Join early access for enhanced rewards and exclusive features.",
    metadataBase: new URL("https://early.dyadnum.com"),

    // OpenGraph — Discord, WhatsApp, Facebook, LinkedIn, iMessage, etc. will use this
    openGraph: {
        title: "Dyadnum • Homepage",
        description:
            "Join early access for enhanced rewards and exclusive features.",
        url: "https://early.dyadnum.com",
        siteName: "Dyadnum",
        images: [
            {
                url: "https://early.dyadnum.com/og1.png",
                width: 1200,
                height: 630,
                alt: "Dyadnum Homepage",
            },
        ],

        locale: "en_US",
        type: "website",
    },

    twitter: {
        card: "summary_large_image",
        title: "Dyadnum • Homepage",
        description:
            "Join early access for enhanced rewards and exclusive features.",
        images: ["https://early.dyadnum.com/og1.png"],
        creator: "@dyadnum",
        site: "@dyadnum",
    },

    robots: {
        index: true,
        follow: true,
        nocache: true,
        googleBot: {
            index: true,
            follow: true,
            noimageindex: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },

    icons: {
        icon: [
            {
                url: "/favicon/favicon-16x16.png",
                sizes: "16x16",
                type: "image/png",
            },
            {
                url: "/favicon/favicon-32x32.png",
                sizes: "32x32",
                type: "image/png",
            },
            { url: "/favicon/favicon.ico", sizes: "any" },
        ],
        apple: "/favicon/apple-touch-icon.png",
    },
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 5,
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#ffffff" },
        { media: "(prefers-color-scheme: dark)", color: "#000000" },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en" className="bg-black" suppressHydrationWarning={true}>
            <head>
                {/* PWA / Mobile Web App */}
                <meta name="apple-mobile-web-app-capable" content="yes" />
                <meta
                    name="apple-mobile-web-app-status-bar-style"
                    content="black-translucent"
                />
                <meta name="theme-color" content="#000000" />

                {/* Discord-specific meta tags */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content="Dyadnum • Homepage"
                />
                <meta
                    name="twitter:description"
                    content="Join early access for enhanced rewards and exclusive features."
                />
                <meta
                    name="twitter:image"
                    content="https://early.dyadnum.com/og1.png"
                />

                {/* Additional Discord support */}
                <meta property="og:type" content="website" />
                <meta property="og:site_name" content="Dyadnum" />
            </head>

            <body
                className={`${geist.variable} ${geistMono.variable} ${ownersWide.variable} ${InstrumentSerif.variable} font-sans antialiased bg-black text-white select-none`}
            >
                {/* SVG filters for glass effects */}
                <svg style={{ position: "absolute", width: 0, height: 0 }}>
                    <defs>
                        <filter id="glass-distortion">
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.02"
                                numOctaves="1"
                                result="turbulence"
                                seed="1"
                            />
                            <feDisplacementMap
                                in2="turbulence"
                                in="SourceGraphic"
                                scale="1"
                                xChannelSelector="R"
                                yChannelSelector="G"
                            />
                        </filter>
                    </defs>
                </svg>
                {children}
                <Analytics />
            </body>
        </html>
    );
}
