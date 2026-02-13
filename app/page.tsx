import  HeroSection from "@/components/Hero";
import AvailableOn from "@/components/AvailableOn";
import OnboardingSection from "@/components/Onboarding";
import FeaturesSection from "@/components/FeaturesSection";
import BenefitsSection from "@/components/BenefitsSection";
import TestimonialsSection from "@/components/Testimonials";
import BlogSection from "@/components/BlogSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import PhoneAnimation from "@/components/PhoneAnimation";
import SpeedometerTile from "@/components/ZeroDragSetup";
import ExecuteEarn from "@/components/ExecuteEarn";
import CardScanAnimation from "@/components/CardScanAnimation";
import LimitOrders from "@/components/LimitOrders";
import NotificationAlert from "@/components/NotificationAlert";
import CryptoToFiat from "@/components/CryptoToFiat";
import CryptoControl from "@/components/CryptoControl";
import ShieldCard from "@/components/ShieldCard";
import FingerprintScan from "@/components/FingerprintScan";
import AiPoweredChat from "@/components/AiPoweredChat";
import WalletCards from "@/components/WalletCards";
import GlobalAccess from "@/components/GlobalAccess";
import SocialPostCard from "@/components/SocialPostCard";
// import ZeroDragSetup from "@/components/ZeroDragSetup";

export default function Home() {
  return (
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
  );
}
