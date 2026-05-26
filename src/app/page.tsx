import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProblemSection from "@/components/ProblemSection";
import ServiceSection from "@/components/ServiceSection";
import StrengthSection from "@/components/StrengthSection";
import SoftwareSection from "@/components/SoftwareSection";
import ModelingSection from "@/components/ModelingSection";
import ProfileSection from "@/components/ProfileSection";
import FAQSection from "@/components/FAQSection";
import ContactFooter from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navigation />
      <Hero />
      <ProblemSection />
      <ServiceSection />
      <StrengthSection />
      <SoftwareSection />
      <ModelingSection />
      <ProfileSection />
      <FAQSection />
      <ContactFooter />
    </main>
  );
}
