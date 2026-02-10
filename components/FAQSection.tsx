"use client";
import React, { useState } from 'react';

interface FAQItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onClick: () => void;
}

const FAQItem: React.FC<FAQItemProps> = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className={`mb-4 overflow-hidden rounded-[32px] border border-white/10 bg-[#141416] transition-all duration-300 space-grotesk ${isOpen ? 'bg-[#1a1a1c] border-white/20' : 'hover:border-white/20'}`}>
      <button
        onClick={onClick}
        className="flex w-full items-center justify-between p-6 text-left outline-none"
      >
        <span className="text-xl font-medium text-white">{question}</span>
        <span className="ml-4 flex h-8 w-8 items-center justify-center rounded-full bg-white/5 text-2xl text-white transition-transform duration-300">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <div
        className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
      >
        <div className="overflow-hidden">
          <div className="px-8 pb-8 pt-0">
            <p className="max-w-3xl text-lg leading-relaxed text-gray-400 space-grotesk">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const FAQSection = () => {
  const [openId, setOpenId] = useState<number | null>(0); // First item open by default

  const faqs = [
    {
      question: "Who is Dyadnum built for?",
      answer: "Dyadnum is built for the billions who were never reached, not because they weren't ready, but because no product ever met them where they already were. It's for first-time traders and seasoned veterans alike. For the curious, the committed, and the ones who don't even know they're next."
    },
    {
      question: "Which assets can I trade?",
      answer: "You can trade a wide variety of on-chain assets including major cryptocurrencies, emerging tokens, and liquidity pool positions, all directly within the interface you already use every day."
    },
    {
      question: "Do I need another app?",
      answer: "No. Dyadnum integrates directly into your existing messaging workflows, eliminating the need to jump between multiple complex trading terminals and wallet apps."
    },
    {
      question: "Can I automate trades?",
      answer: "Yes, Dyadnum offers advanced automation features allowing you to set limit orders, stop losses, and custom execution strategies that run 24/7 without requiring you to be online."
    },
    {
      question: "Is my data private?",
      answer: "Absolutely. Security and privacy are our core pillars. Your keys remain yours, and all interactions are encrypted. We prioritize decentralization to ensure your data stays under your control at all times."
    }
  ];

  return (
    <section id="faq" className="bg-black py-24 px-6 md:px-12 space-grotesk">
      <div className="mx-auto max-w-4xl">
        {/* Header Section */}
        <div className="mb-20 text-center">
          <button className="px-4 py-1 rounded-full h-[32px] bg-[#FFFFFF1A] text-white text-sm mb-6 hover:bg-white/10 transition-colors space-grotesk"
            style={{
              background: "#FFFFFF1A",
              backdropFilter: "blur(10px)",
            }}
          >
            FAQ
          </button>
          <h2 className="text-white text-[32px] sm:text-4xl md:text-[64px] leading-tight tracking-tight font-owners"

            style={{
              background: "linear-gradient(0deg, #FFFFFF 0%, #999999 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Frequently asked <br />
            <span className="italic font-instrument-serif">questions</span>
          </h2>
          <p className="mt-8 text-gray-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed space-grotesk">
            Ask us anything before you make WhatsApp your new Bloomberg Terminal
          </p>
        </div>

        {/* FAQs list */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItem
              key={index}
              question={faq.question}
              answer={faq.answer}
              isOpen={openId === index}
              onClick={() => setOpenId(openId === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
