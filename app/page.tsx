import HeroSection from "@/components/Hero";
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
// import ZeroDragSetup from "@/components/ZeroDragSetup";

export default function Home() {
  return (
    <main className=" bg-black min-h-screen overflow-x-hidden">
      <HeroSection />
      <AvailableOn />
      <OnboardingSection />
      <PhoneAnimation />
      <SpeedometerTile />
      <ExecuteEarn />
      <CardScanAnimation />
      <LimitOrders />
      <NotificationAlert />
      <CryptoToFiat />
      <CryptoControl />
      <ShieldCard />
      <FingerprintScan />
      <FeaturesSection />
      <BenefitsSection />
      <TestimonialsSection />
      <BlogSection />
      <FAQSection />
      <Footer />
    </main>
  );
}
