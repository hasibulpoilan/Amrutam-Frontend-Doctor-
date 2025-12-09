import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Featured } from "@/components/landing/Featured";
import { WhyChooseUs } from "@/components/landing/WhyChooseUs";
import { OnboardingSteps } from "@/components/landing/OnboardingSteps";
import { Testimonials } from "@/components/landing/Testimonials";
import { FAQ } from "@/components/landing/FAQ";
import { AppDownload } from "@/components/landing/AppDownload";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Featured />
      <WhyChooseUs />
      <OnboardingSteps />
      <Testimonials />
      <FAQ />
      <AppDownload />
      <Contact />
      <Footer />
    </div>
  );
}
