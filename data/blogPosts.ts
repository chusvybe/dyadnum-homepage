export type Category =
  | "All"
  | "Product Updates"
  | "Virtual Card"
  | "Company Updates"
  | "Support";

export interface BlogPost {
  id: number;
  title: string;
  description: string;
  image: string;
  author: string;
  date: string;
  category: Category;
  authorImage?: string;
}

export const blogPosts: BlogPost[] = [
  // Product Updates (blog-3 image — mountain/landscape)
  {
    id: 1,
    title: "The New Way Of Trading",
    description:
      "Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.",
    image: "/blog-3.webp",
    author: "Dyadnum",
    date: "Dec 31, 2025",
    category: "Product Updates",
  },
  {
    id: 2,
    title: "Smarter Execution, Every Time",
    description:
      "How Dyadnum's execution engine eliminates slippage and keeps intent intact from order to settlement.",
    image: "/blog-3.webp",
    author: "Dyadnum",
    date: "Dec 28, 2025",
    category: "Product Updates",
  },
  {
    id: 3,
    title: "Order Intelligence Released",
    description:
      "Announcing the latest update to order routing — smarter, faster and fully on-chain.",
    image: "/blog-3.webp",
    author: "Dyadnum",
    date: "Dec 20, 2025",
    category: "Product Updates",
  },
  // Virtual Card (blog-2 image — orbs/sphere)
  {
    id: 4,
    title: "The New Way Of Trading",
    description:
      "Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.",
    image: "/blog-2.webp",
    author: "Dyadnum",
    date: "Dec 31, 2025",
    category: "Virtual Card",
  },
  {
    id: 5,
    title: "Spend Crypto Anywhere",
    description:
      "Your Dyadnum Virtual Card unlocks seamless crypto-to-fiat spending across every major platform.",
    image: "/blog-2.webp",
    author: "Dyadnum",
    date: "Dec 25, 2025",
    category: "Virtual Card",
  },
  {
    id: 6,
    title: "Card Limits & Controls",
    description:
      "Fine-grained controls for your virtual card — set limits, freeze, and manage in real-time.",
    image: "/blog-2.webp",
    author: "Dyadnum",
    date: "Dec 18, 2025",
    category: "Virtual Card",
  },
  // Company Updates (blog-1 image — hourglass)
  {
    id: 7,
    title: "The New Way Of Trading",
    description:
      "Why most profitable decisions quietly lose edge between intent, interface, and on-chain execution.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 31, 2025",
    category: "Company Updates",
  },
  {
    id: 8,
    title: "Dyadnum Closes Seed Round",
    description:
      "We raised funding to accelerate our mission of making crypto trading intuitive and powerful for everyone.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 22, 2025",
    category: "Company Updates",
  },
  {
    id: 9,
    title: "Team Spotlight: Q4 2025",
    description:
      "A look at how our growing team is pushing the boundaries of on-chain trading infrastructure.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 15, 2025",
    category: "Company Updates",
  },
  {
    id: 10,
    title: "Roadmap: What's Coming in 2026",
    description:
      "From cross-chain routing to AI-assisted order management — here is everything planned for 2026.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 10, 2025",
    category: "Company Updates",
  },
  {
    id: 11,
    title: "Community Milestones",
    description:
      "Celebrating 50,000 users and counting — thank you for being part of the Dyadnum journey.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 5, 2025",
    category: "Company Updates",
  },
  {
    id: 12,
    title: "Year In Review 2025",
    description:
      "Looking back at a year full of launches, learnings and the community that made it all possible.",
    image: "/blog-1.webp",
    author: "Dyadnum",
    date: "Dec 1, 2025",
    category: "Company Updates",
  },
  // Support
  {
    id: 13,
    title: "Getting Started with Dyadnum",
    description:
      "A step-by-step guide to setting up your account, funding your wallet, and executing your first trade.",
    image: "/blog-2.webp",
    author: "Dyadnum",
    date: "Dec 29, 2025",
    category: "Support",
  },
  {
    id: 14,
    title: "Understanding Gas Fees",
    description:
      "Everything you need to know about network fees and how Dyadnum helps you minimise them.",
    image: "/blog-3.webp",
    author: "Dyadnum",
    date: "Dec 16, 2025",
    category: "Support",
  },
];

export const CATEGORIES: Category[] = [
  "All",
  "Product Updates",
  "Virtual Card",
  "Company Updates",
  "Support",
];
