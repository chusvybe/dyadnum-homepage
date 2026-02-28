"use client";
import HeroSection from "@/components/Hero";
import AvailableOn from "@/components/AvailableOn";
import OnboardingSection from "@/components/Onboarding";
import FeaturesSection from "@/components/FeaturesSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import { LazyMotion, domAnimation } from "framer-motion";

export default function Home() {
  return (
    <LazyMotion features={domAnimation}>
      <main className=" bg-black min-h-screen overflow-x-hidden">
        <HeroSection />
        <AvailableOn />
        <OnboardingSection />
        <FeaturesSection />
        <BenefitsSection />
        <TestimonialsSection />

        <BlogSection />
        <FAQSection />
        <Footer />
      </main>
    </LazyMotion>
  );
}
