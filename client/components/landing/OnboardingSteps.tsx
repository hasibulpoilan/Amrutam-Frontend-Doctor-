import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

import frame from "../../assets/frame.png";
import iphone1 from "../../assets/iphone1.png";
import iphone2 from "../../assets/iphone2.png";
import iphone3 from "../../assets/iphone3.png";

const steps = [
  {
    number: 1,
    title: "Step 1: Get your referral code",
    description: "Contact us to receive your unique referral code.",
  },
  {
    number: 2,
    title: "Step 2: Register on Amrutam",
    description:
      "Sign up on the Amrutam Doctors app or website to join our specialist network.",
  },
  {
    number: 3,
    title: "Step 3: Complete KYC",
    description:
      "Fill in your details and upload the required documents for verification.",
  },
  {
    number: 4,
    title: "Step 4: Start consulting",
    description:
      "Once verified, begin offering consultations and helping patients.",
  },
];

export function OnboardingSteps() {
  return (
    <section className="py-12 sm:py-16 md:py-24 bg-[#FFF6E3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#1C2B1F] mb-2 sm:mb-3">
            Join Our Circle of Care
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#6B7280]">
            Becoming a part of Amrutam is simple
          </p>
        </div>

        {/* Top: Steps + Frame */}
        <div className="grid grid-cols-1 md:grid-cols-[1.05fr,1fr] gap-8 sm:gap-10 md:gap-16 items-center mb-10 sm:mb-12 md:mb-14">
          {/* LEFT – STEPS PANEL */}
          <div className="flex justify-center md:justify-start">
            <Card className="w-full max-w-md border-[2px] border-[#9E7CF7] rounded-xl bg-white/95 shadow-sm p-0">
              {steps.map((step, index) => (
                <div
                  key={step.number}
                  className={`px-4 sm:px-5 md:px-6 py-3 sm:py-4 md:py-5 ${
                    index !== steps.length - 1
                      ? "border-b border-dashed border-[#D1C4FF]"
                      : ""
                  }`}
                >
                  <h3 className="text-xs sm:text-sm md:text-base font-semibold text-[#111827] mb-1">
                    {step.title}
                  </h3>
                  <p className="text-[11px] sm:text-xs md:text-sm text-[#6B7280]">
                    {step.description}
                  </p>
                </div>
              ))}
            </Card>
          </div>

          {/* RIGHT – FRAME WITH BLOB BACKGROUND */}
          <div className="relative flex justify-center md:justify-end mt-4 md:mt-0">
            {/* yellow blob */}
            <div className="absolute -top-6 right-0 sm:-top-10 sm:-right-4 md:-right-10 w-60 h-52 sm:w-72 sm:h-64 md:w-96 md:h-72 bg-[#FAD78B]/70 rounded-[40%] -z-20" />
            {/* second blob */}
            <div className="absolute bottom-0 left-2 sm:left-0 w-44 h-32 sm:w-56 sm:h-40 bg-[#FBE9BC]/80 rounded-[45%] -z-10" />

            {/* frame image with subtle shadow */}
            <div className="relative max-w-sm sm:max-w-md w-full">
              <div className="absolute -bottom-3 sm:-bottom-4 -left-3 sm:-left-4 w-full h-full rounded-3xl bg-black/5 -z-10" />
              <Card className="overflow-hidden rounded-3xl border border-[#E5E7EB] shadow-xl shadow-black/15 bg-white">
                <img
                  src={frame}
                  alt="Become an Amrutam Doctor"
                  className="w-full h-full object-cover"
                />
              </Card>
            </div>
          </div>
        </div>

        {/* Middle: Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10 md:mb-12">
          <Button className="rounded-full bg-[#256C3A] hover:bg-[#1F5A30] text-xs md:text-sm px-4 sm:px-5 md:px-6 py-1.5 sm:py-2">
            Consultations
          </Button>
          <button className="rounded-full border border-[#D1D5DB] bg-transparent text-[#374151] text-xs md:text-sm px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 hover:border-[#256C3A] hover:text-[#256C3A] transition">
            Payment withdrawal
          </button>
          <button className="rounded-full border border-[#D1D5DB] bg-transparent text-[#374151] text-xs md:text-sm px-4 sm:px-5 md:px-6 py-1.5 sm:py-2 hover:border-[#256C3A] hover:text-[#256C3A] transition">
            Schedule
          </button>
        </div>

        {/* Phones row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 md:gap-16 items-start mb-10 sm:mb-12 md:mb-14">
          {/* Left phone */}
          <div className="text-center flex flex-col items-center gap-3 sm:gap-4">
            <h3 className="text-sm md:text-base font-semibold text-[#1C2B1F]">
              Value Your Practice
            </h3>
            <div className="w-32 sm:w-40 md:w-48">
              <img
                src={iphone1}
                alt="Value Your Practice"
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>

          {/* Middle phone */}
          <div className="text-center flex flex-col items-center gap-3 sm:gap-4">
            <div className="w-32 sm:w-40 md:w-48">
              <img
                src={iphone2}
                alt="Today's Healing Journey"
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
            <h3 className="text-sm md:text-base font-semibold text-[#1C2B1F]">
              Today&apos;s Healing Journey
            </h3>
          </div>

          {/* Right phone */}
          <div className="text-center flex flex-col items-center gap-3 sm:gap-4">
            <h3 className="text-sm md:text-base font-semibold text-[#1C2B1F]">
              Consultation Details
            </h3>
            <div className="w-32 sm:w-40 md:w-48">
              <img
                src={iphone3}
                alt="Consultation Details"
                className="w-full h-auto object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="flex justify-center">
          <Button className="bg-[#256C3A] hover:bg-[#1F5A30] text-white rounded-full px-8 sm:px-10 py-2.5 sm:py-3 text-sm md:text-base font-medium">
            Join Now
          </Button>
        </div>
      </div>
    </section>
  );
}
