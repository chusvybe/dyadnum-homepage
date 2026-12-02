"use client";
import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import GlassNavbar from '@/components/GlassNavbar';
import Footer from '@/components/Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts, CATEGORIES } from '@/data/blogPosts';
import type { BlogPost, Category } from '@/data/blogPosts';

// ─── Blog Card ─────────────────────────────────────────────────────────────────
interface BlogCardProps {
    post: BlogPost;
    size?: 'large' | 'medium' | 'small';
}

const BlogCardComponent: React.FC<BlogCardProps> = ({ post, size = 'medium' }) => {
    const isLarge = size === 'large';
    const isSmall = size === 'small';

    return (
        <Link href={`/blog/${post.id}`}>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className={`w-full h-full rounded-[20px] md:rounded-[24px] border border-white/10 bg-[#0e0e10] overflow-hidden group hover:border-white/20 transition-all duration-500 flex flex-col cursor-pointer`}
            >
                {/* Image */}
                <div className={`relative w-full overflow-hidden ${isLarge ? 'aspect-video' : 'aspect-4/3'}`}>
                    <Image
                        src={post.image}
                        alt={post.title}
                        fill
                        quality={85}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        draggable={false}
                    />
                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-[#0e0e10] via-[#0e0e10]/50 to-transparent" />
                </div>

                {/* Content */}
                <div className={`${isSmall ? 'p-4 md:p-5' : 'p-5 md:p-7'} flex flex-col flex-1`}>
                    <h3 className={`text-white font-medium mb-2 leading-snug group-hover:text-gray-200 transition-colors line-clamp-2 ${isLarge ? 'text-xl md:text-2xl' : isSmall ? 'text-sm md:text-base' : 'text-base md:text-xl'}`}>
                        {post.title}
                    </h3>
                    <p className={`text-gray-400 leading-relaxed mb-5 ${isSmall ? 'text-[11px] md:text-xs line-clamp-3' : 'text-xs md:text-sm line-clamp-3'}`}>
                        {post.description}
                    </p>
                    <div className="mt-auto flex items-center gap-3">
                        <div className="relative w-6 h-6 md:w-7 md:h-7 shrink-0">
                            <Image
                                src="/whitebg-logo.png"
                                alt={post.author}
                                fill
                                className="object-contain"
                            />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 text-[10px] md:text-xs">
                            <span className="text-gray-300 font-medium whitespace-nowrap">{post.author}</span>
                            <span className="text-gray-600">·</span>
                            <span className="text-gray-500 whitespace-nowrap">{post.date}</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

// ─── Section with "See all posts" ─────────────────────────────────────────────
interface SectionProps {
    title: string;
    posts: BlogPost[];
    onSeeAll: (cat: Category) => void;
    category: Category;
}

const CategorySection: React.FC<SectionProps> = ({ title, posts, onSeeAll, category }) => {
    if (posts.length === 0) return null;

    const isCompanyUpdates = category === 'Company Updates';

    return (
        <section className="mb-20">
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-white text-2xl md:text-3xl font-medium tracking-tight">{title}</h2>
                <button
                    onClick={() => onSeeAll(category)}
                    className="flex items-center gap-2 px-5 py-2 rounded-full border border-white/15 text-white text-sm hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                >
                    See all posts
                    <svg width="11" height="11" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M11.5312 0H12.2812V9H10.7812V2.5625L1.5625 11.7812L1.03125 12.3125L0 11.25L0.53125 10.7188L9.75 1.5H3.28125V0H11.5312Z" fill="white" />
                    </svg>
                </button>
            </div>

            {isCompanyUpdates ? (
                // Company Updates: horizontal card layout (image left, text right, 2-col grid)
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {posts.slice(0, 6).map((post) => (
                        <Link key={post.id} href={`/blog/${post.id}`}>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.35 }}
                                className="flex gap-4 rounded-[16px] border border-white/10 bg-[#0e0e10] overflow-hidden group hover:border-white/20 transition-all duration-500 p-3 cursor-pointer"
                            >
                                <div className="relative w-[100px] shrink-0 rounded-[12px] overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        quality={80}
                                        sizes="100px"
                                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                                        draggable={false}
                                    />
                                </div>
                                <div className="flex flex-col flex-1 py-1 min-w-0">
                                    <h3 className="text-white text-sm md:text-base font-medium mb-1.5 leading-snug line-clamp-2">{post.title}</h3>
                                    <p className="text-gray-400 text-[11px] md:text-xs leading-relaxed line-clamp-3 mb-3">{post.description}</p>
                                    <div className="mt-auto flex items-center gap-2">
                                        <div className="relative w-5 h-5 shrink-0">
                                            <Image src="/whitebg-logo.png" alt={post.author} fill className="object-contain" />
                                        </div>
                                        <div className="flex items-center gap-x-1.5 text-[10px]">
                                            <span className="text-gray-300 font-medium whitespace-nowrap">{post.author}</span>
                                            <span className="text-gray-600">·</span>
                                            <span className="text-gray-500 whitespace-nowrap">{post.date}</span>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            ) : (
                // All other categories: 3-column card grid
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {posts.slice(0, 3).map((post) => (
                        <BlogCardComponent key={post.id} post={post} size="medium" />
                    ))}
                </div>
            )}
        </section>
    );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function BlogPage() {
    const [activeTab, setActiveTab] = useState<Category>('All');
    const [searchQuery, setSearchQuery] = useState('');

    // Filter posts by tab + search
    const filteredPosts = useMemo(() => {
        const byTab = activeTab === 'All' ? blogPosts : blogPosts.filter(p => p.category === activeTab);
        if (!searchQuery.trim()) return byTab;
        const q = searchQuery.toLowerCase();
        return byTab.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q)
        );
    }, [activeTab, searchQuery]);

    // Group posts by category for "All" view
    const postsByCategory = useMemo(() => {
        const cats = CATEGORIES.filter(c => c !== 'All');
        return cats.map(cat => ({
            category: cat,
            posts: blogPosts.filter(p => p.category === cat),
        }));
    }, []);

    const handleSeeAll = (cat: Category) => {
        setActiveTab(cat);
        setSearchQuery('');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const showingAll = activeTab === 'All' && !searchQuery.trim();

    return (
        <div className="min-h-screen bg-black text-white">
            {/* ── Navbar ── */}
            <header className="w-full sticky top-0 z-50 px-4 md:px-6 lg:px-[100px] py-4 bg-black/80 backdrop-blur-xl border-b border-white/5 max-w-[1440px] 2xl:max-w-[1920px] mx-auto">
                <GlassNavbar />
            </header>

            {/* ── Hero Header ── */}
            <section className="text-center pt-20 pb-14 px-4">
                <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-medium tracking-tight mb-5 leading-tight">
                    <span
                        style={{
                            background: 'linear-gradient(0deg, #FFFFFF 0%, #999999 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        Dyadnum{' '}
                    </span>
                    <span
                        className="italic font-instrument-serif"
                        style={{
                            background: 'linear-gradient(0deg, #FFFFFF 0%, #999999 100%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}
                    >
                        dispatches
                    </span>
                </h1>
                <p className="text-gray-400 text-sm md:text-base leading-relaxed max-w-md mx-auto">
                    Where the sharpest minds in crypto spill the trades,<br className="hidden sm:block" />
                    tools, and tactics that actually move the market.
                </p>
            </section>

            {/* ── Filter Bar ── */}
            <div className="sticky top-[73px] z-40 bg-black/90 backdrop-blur-xl border-b border-white/5 px-4 md:px-6 lg:px-[100px]">
                <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-4 py-3 overflow-x-auto hide-scrollbar">
                    {/* Tabs */}
                    <div className="flex items-center gap-1 shrink-0">
                        {CATEGORIES.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => { setActiveTab(cat); setSearchQuery(''); }}
                                className={`relative px-4 py-1.5 rounded-full text-xs md:text-sm font-medium transition-all duration-300 whitespace-nowrap ${activeTab === cat
                                    ? 'text-[#00df81]'
                                    : 'text-gray-400 hover:text-white'
                                    }`}
                            >
                                {activeTab === cat && (
                                    <motion.span
                                        layoutId="tab-pill"
                                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                                        transition={{ type: 'spring', bounce: 0.2, duration: 0.35 }}
                                    />
                                )}
                                <span className="relative z-10">{cat}</span>
                            </button>
                        ))}
                    </div>

                    {/* Search */}
                    <div className="relative shrink-0 w-48 md:w-64">
                        <svg
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                            width="14"
                            height="14"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                        >
                            <circle cx="11" cy="11" r="8" />
                            <path d="m21 21-4.35-4.35" strokeLinecap="round" />
                        </svg>
                        <input
                            type="text"
                            placeholder="Search..."
                            value={searchQuery}
                            onChange={(e) => { setSearchQuery(e.target.value); setActiveTab('All'); }}
                            className="w-full pl-9 pr-9 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/25 focus:bg-white/8 transition-all"
                        />
                        {searchQuery && (
                            <button
                                onClick={() => setSearchQuery('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
                            >
                                <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                    <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
                                </svg>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* ── Main Content ── */}
            <main className="max-w-[1240px] mx-auto px-4 md:px-6 lg:px-0 py-14">
                <AnimatePresence mode="wait">
                    {showingAll ? (
                        // ─ All view: hero grid + category sections ─
                        <motion.div
                            key="all-view"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {/* Hero grid: 2 large + 3 small */}
                            <div className="mb-20">
                                {/* Top row: 2 large cards */}
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">
                                    {blogPosts.slice(0, 2).map((post) => (
                                        <BlogCardComponent key={post.id} post={post} size="large" />
                                    ))}
                                </div>
                                {/* Bottom row: 3 small cards */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                                    {blogPosts.slice(2, 5).map((post) => (
                                        <BlogCardComponent key={post.id} post={post} size="small" />
                                    ))}
                                </div>
                            </div>

                            {/* Category sections */}
                            {postsByCategory.map(({ category, posts }) => (
                                <CategorySection
                                    key={category}
                                    title={category}
                                    posts={posts}
                                    onSeeAll={handleSeeAll}
                                    category={category}
                                />
                            ))}
                        </motion.div>
                    ) : (
                        // ─ Filtered view ─
                        <motion.div
                            key={`${activeTab}-${searchQuery}`}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            {filteredPosts.length === 0 ? (
                                <div className="text-center py-32">
                                    <p className="text-gray-500 text-lg">No posts found.</p>
                                    <button
                                        onClick={() => { setActiveTab('All'); setSearchQuery(''); }}
                                        className="mt-4 text-[#00df81] text-sm hover:underline"
                                    >
                                        Reset filters
                                    </button>
                                </div>
                            ) : activeTab === 'Company Updates' ? (
                                // Horizontal layout for Company Updates
                                <div>
                                    <h2 className="text-white text-2xl md:text-3xl font-medium tracking-tight mb-8">Company Updates</h2>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        {filteredPosts.map((post) => (
                                            <Link key={post.id} href={`/blog/${post.id}`}>
                                                <motion.div
                                                    initial={{ opacity: 0, y: 20 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0 }}
                                                    transition={{ duration: 0.35 }}
                                                    className="flex gap-4 rounded-[16px] border border-white/10 bg-[#0e0e10] overflow-hidden group hover:border-white/20 transition-all duration-500 p-3 cursor-pointer"
                                                >
                                                    <div className="relative w-[100px] shrink-0 rounded-[12px] overflow-hidden">
                                                        <Image
                                                            src={post.image}
                                                            alt={post.title}
                                                            fill
                                                            quality={80}
                                                            sizes="100px"
                                                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                            draggable={false}
                                                        />
                                                    </div>
                                                    <div className="flex flex-col flex-1 py-1 min-w-0">
                                                        <h3 className="text-white text-sm md:text-base font-medium mb-1.5 leading-snug line-clamp-2">{post.title}</h3>
                                                        <p className="text-gray-400 text-[11px] md:text-xs leading-relaxed line-clamp-3 mb-3">{post.description}</p>
                                                        <div className="mt-auto flex items-center gap-2">
                                                            <div className="relative w-5 h-5 shrink-0">
                                                                <Image src="/whitebg-logo.png" alt={post.author} fill className="object-contain" />
                                                            </div>
                                                            <div className="flex items-center gap-x-1.5 text-[10px]">
                                                                <span className="text-gray-300 font-medium whitespace-nowrap">{post.author}</span>
                                                                <span className="text-gray-600">·</span>
                                                                <span className="text-gray-500 whitespace-nowrap">{post.date}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                // Standard card grid for all other categories / search results
                                <div>
                                    {activeTab !== 'All' && <h2 className="text-white text-2xl md:text-3xl font-medium tracking-tight mb-8">{activeTab}</h2>}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                                        {filteredPosts.map((post) => (
                                            <BlogCardComponent key={post.id} post={post} size="medium" />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>
            <Footer />
        </div>
    );
}
