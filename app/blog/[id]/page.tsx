"use client";
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import GlassNavbar from '@/components/GlassNavbar';
import Footer from '@/components/Footer';
import { blogPosts } from '@/data/blogPosts';

// ─── Social share icons ───────────────────────────────────────────────────────
const TwitterIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);

const DiscordIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286z" />
    </svg>
);

const LinkedInIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
);

// ─── Article body content (lorem-style placeholder) ───────────────────────────
const articleBody = [
    {
        type: 'paragraph' as const,
        content: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque vel elit porttitor, consectetur ante tincidunt, suscipit justo. Sed eu consequat risus. Pellentesque consectetur accumsan orci id rhoncus. Donec viverra maximus tellus ac pharetra. Mauris rhoncus quis dui in ultricies. Fusce lobortis metus ut dolor consequat tempus. Praesent vel massa vitae orci pulvinar volutpat. Proin pharetra urna ut sollicitudin maximus. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Morbi gravida velit a tempus venenatis. Sed id libero lobortis, eleifend lacus a, aliquam nisi. Nunc vestibulum metus cursus pharetra laoreet. Mauris facilisis nisl libero, eget rutrum ante aliquam facilisis. Phasellus auctor eu libero ac dapibus.',
    },
    {
        type: 'image' as const,
        content: '/blog-2.webp',
    },
    {
        type: 'heading' as const,
        content: 'Sed faucibus nulla nulla',
    },
    {
        type: 'paragraph' as const,
        content: 'Sed faucibus nulla nulla, eget condimentum dui ornare a. Integer congue pharetra gravida. Proin massa ligula, imperdiet sit amet blandit vel, elementum ac ante. Sed ultrices dui a nisi auctor consectetur. Praesent dignissim eros quis purus venenatis, sed volutpat magna cursus. Phasellus tempor libero vel ligula gravida, et efficitur quam molestie. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Aliquam eu ligula nec lacus sollicitudin tempus. In quam urna. Mauris vitae tortor pulvinar, vestibulum lacus a, porta massa.',
    },
    {
        type: 'paragraph' as const,
        content: 'Suspendisse potenti. Curabitur interdum mi et ante placerat, nec efficitur pharetra. Mauris in nulla dictum, consequat orci ac, aliquet eros. Etiam porttitor erat eget nulla cursus eleifend. Fusce gravida metus eget euismod dignissim. Ut eget eros elit.',
    },
    {
        type: 'heading' as const,
        content: 'Building for the future',
    },
    {
        type: 'paragraph' as const,
        content: 'Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Donec velit neque, auctor sit amet aliquam vel, ullamcorper sit amet ligula. Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Nulla porttitor accumsan tincidunt. Curabitur arcu erat, accumsan id imperdiet et, porttitor at sem. Vivamus magna justo, lacinia eget consectetur sed, convallis at tellus.',
    },
    {
        type: 'paragraph' as const,
        content: 'Praesent sapien massa, convallis a pellentesque nec, egestas non nisi. Donec sollicitudin molestie malesuada. Quisque velit nisi, pretium ut lacinia in, elementum id enim. Vestibulum ac diam sit amet quam vehicula elementum sed sit amet dui. Curabitur aliquet quam id dui posuere blandit.',
    },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BlogDetailPage() {
    const params = useParams();
    const postId = Number(params.id);
    const post = blogPosts.find(p => p.id === postId);

    if (!post) {
        return (
            <div className="min-h-screen bg-black text-white flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-4xl font-medium mb-4">Post not found</h1>
                    <Link href="/blog" className="text-[#00df81] hover:underline">
                        ← Back to Blog
                    </Link>
                </div>
            </div>
        );
    }

    // Related posts: same category, excluding current, max 3
    const relatedPosts = blogPosts
        .filter(p => p.category === post.category && p.id !== post.id)
        .slice(0, 3);

    const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
    const shareTitle = encodeURIComponent(post.title);

    return (
        <div className="min-h-screen bg-black text-white">
            {/* ── Navbar ── */}
            <header className="w-full sticky top-0 z-50 px-4 md:px-6 lg:px-[100px] py-4 bg-black/80 backdrop-blur-xl border-b border-white/5 max-w-[1440px] 2xl:max-w-[1920px] mx-auto">
                <GlassNavbar />
            </header>

            {/* ── Article Header ── */}
            <div className="max-w-[820px] mx-auto px-4 md:px-6 pt-12">
                {/* Breadcrumb */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2 text-sm mb-8"
                >
                    <Link
                        href="/blog"
                        className="text-gray-400 hover:text-white transition-colors flex items-center gap-1.5"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                            <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                        Blog
                    </Link>
                    <span className="text-gray-600">/</span>
                    <span className="text-white font-medium">{post.category}</span>
                </motion.div>

                {/* Title */}
                <motion.h1
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.05 }}
                    className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight leading-tight mb-5"
                    style={{
                        background: 'linear-gradient(0deg, #FFFFFF 0%, #999999 100%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                    }}
                >
                    {post.title}
                </motion.h1>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
                >
                    {post.description}
                </motion.p>

                {/* Author + Share */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 }}
                    className="flex items-center justify-between mb-12 pb-8 border-b border-white/10"
                >
                    {/* Author */}
                    <div className="flex items-center gap-3">
                        <div className="relative w-8 h-8 shrink-0">
                            <Image
                                src="/whitebg-logo.png"
                                alt={post.author}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-gray-300 font-medium">{post.author}</span>
                            <span className="text-gray-600">·</span>
                            <span className="text-gray-500">{post.date}</span>
                        </div>
                    </div>

                    {/* Share */}
                    <div className="flex items-center gap-3">
                        <span className="text-gray-500 text-sm hidden sm:inline">Share article</span>
                        <a
                            href={`https://twitter.com/intent/tweet?text=${shareTitle}&url=${encodeURIComponent(shareUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <TwitterIcon />
                        </a>
                        <a
                            href="https://discord.gg/dyadnum"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <DiscordIcon />
                        </a>
                        <a
                            href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            <LinkedInIcon />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* ── Hero Image (wider than body on desktop) ── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="relative max-w-[1000px] mx-auto px-4 md:px-6 mb-14"
            >
                <div className="relative w-full aspect-16/10 rounded-[16px] md:rounded-[20px] overflow-hidden border border-white/10">
                    <Image
                        src="/blog-headImage.webp"
                        alt={post.title}
                        fill
                        quality={90}
                        sizes="(max-width: 768px) 100vw, 1000px"
                        className="object-cover"
                        priority
                        draggable={false}
                    />
                </div>
            </motion.div>

            {/* ── Article Body ── */}
            <article className="max-w-[820px] mx-auto px-4 md:px-6 pb-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="space-y-8"
                >
                    {articleBody.map((block, idx) => {
                        if (block.type === 'heading') {
                            return (
                                <h2 key={idx} className="text-white text-xl md:text-2xl font-semibold mt-4">
                                    {block.content}
                                </h2>
                            );
                        }
                        if (block.type === 'image') {
                            return (
                                <div
                                    key={idx}
                                    className="relative w-full aspect-16/10 rounded-[12px] md:rounded-[16px] overflow-hidden border border-white/10 my-4"
                                >
                                    <Image
                                        src={block.content}
                                        alt="Article illustration"
                                        fill
                                        quality={85}
                                        sizes="(max-width: 820px) 100vw, 820px"
                                        className="object-cover"
                                        draggable={false}
                                    />
                                </div>
                            );
                        }
                        return (
                            <p key={idx} className="text-gray-400 text-sm md:text-[15px] leading-[1.85] tracking-wide">
                                {block.content}
                            </p>
                        );
                    })}
                </motion.div>
            </article>

            {/* ── Related Posts ── */}
            {relatedPosts.length > 0 && (
                <section className="max-w-[1240px] mx-auto px-4 md:px-6 lg:px-0 pb-24">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-white text-2xl md:text-3xl font-medium tracking-tight font-owners">
                            {post.category}
                        </h2>
                        <Link
                            href="/blog"
                            className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/15 text-white text-sm hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                        >
                            See all posts
                            <svg width="11" height="11" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.5312 0H12.2812V9H10.7812V2.5625L1.5625 11.7812L1.03125 12.3125L0 11.25L0.53125 10.7188L9.75 1.5H3.28125V0H11.5312Z" fill="white" />
                            </svg>
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {relatedPosts.map((relPost) => (
                            <Link key={relPost.id} href={`/blog/${relPost.id}`}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35 }}
                                    className="w-full rounded-[20px] md:rounded-[24px] border border-white/10 bg-[#0e0e10] overflow-hidden group hover:border-white/20 transition-all duration-500 flex flex-col"
                                >
                                    <div className="relative w-full aspect-4/3 overflow-hidden">
                                        <Image
                                            src={relPost.image}
                                            alt={relPost.title}
                                            fill
                                            quality={85}
                                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                            draggable={false}
                                        />
                                        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-[#0e0e10] via-[#0e0e10]/50 to-transparent" />
                                    </div>
                                    <div className="p-5 md:p-7 flex flex-col flex-1">
                                        <h3 className="text-white text-base md:text-xl font-medium mb-2 leading-snug group-hover:text-gray-200 transition-colors line-clamp-2">
                                            {relPost.title}
                                        </h3>
                                        <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-5 line-clamp-3">
                                            {relPost.description}
                                        </p>
                                        <div className="mt-auto flex items-center gap-3">
                                            <div className="relative w-6 h-6 md:w-7 md:h-7 shrink-0">
                                                <Image src="/whitebg-logo.png" alt={relPost.author} fill className="object-contain" />
                                            </div>
                                            <div className="flex flex-wrap items-center gap-x-2 text-[10px] md:text-xs">
                                                <span className="text-gray-300 font-medium whitespace-nowrap">{relPost.author}</span>
                                                <span className="text-gray-600">·</span>
                                                <span className="text-gray-500 whitespace-nowrap">{relPost.date}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            <Footer />
        </div>
    );
}
