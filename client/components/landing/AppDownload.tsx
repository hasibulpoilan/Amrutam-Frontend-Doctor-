import { Button } from "@/components/ui/button";
import {
  Leaf,
  MessageCircle,
  PhoneCall,
  Wallet2,
  IndianRupee,
} from "lucide-react";

import mobile from "../../assets/mobile app.png";
import drr1 from "../../assets/drr1.png";
import drr2 from "../../assets/drr2.png";
import drr3 from "../../assets/drr3.png";
import drr4 from "../../assets/drr4.png";

const features = [
  {
    title: "Build Trust and Community with Forum",
    icon: Leaf,
  },
  {
    title: "Earn More with Pay Per Conversation",
    icon: IndianRupee,
  },
  {
    title: "Attract Patients with 5-Minute Free Call",
    icon: PhoneCall,
  },
  {
    title: "Instant Access to Your Earnings with Wallet",
    icon: Wallet2,
  },
];

export function AppDownload() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-[#FFF6E3] border-t-[3px] border-[#1DADEA]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#14532D] leading-tight">
              Get Started Today – <br className="hidden md:block" />
              Download the App Now!
            </h2>

            <p className="text-sm md:text-base text-[#4B5563] max-w-none md:max-w-md">
              Simplify consultations, manage patients, and grow your
              practice—all in one place.
            </p>

            {/* Feature cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
              {features.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#FFFDF7] px-3 sm:px-4 py-3 shadow-[0_1px_0_rgba(15,23,42,0.04)]"
                  >
                    <div className="h-8 w-8 sm:h-9 sm:w-9 rounded-full bg-[#D5ECD1] flex items-center justify-center">
                      <Icon className="h-4 w-4 text-[#166534]" />
                    </div>
                    <p className="text-xs sm:text-sm font-medium text-[#111827] leading-snug">
                      {feature.title}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Store buttons */}
            <div className="pt-4 flex flex-wrap gap-4 justify-center sm:justify-start">
              <Button className="h-11 sm:h-12 rounded-xl bg-black hover:bg-black/90 text-white px-4 sm:px-5 md:px-6 flex items-center gap-3 w-full xs:w-auto sm:w-auto justify-center sm:justify-start">
                <div className="flex flex-col items-start leading-tight text-[9px] sm:text-[10px] md:text-[11px]">
                  <span className="uppercase tracking-[0.18em]">Get it on</span>
                  <span className="text-sm md:text-base font-semibold">
                    Google Play
                  </span>
                </div>
              </Button>

              <Button className="h-11 sm:h-12 rounded-xl bg-black hover:bg-black/90 text-white px-4 sm:px-5 md:px-6 flex items-center gap-3 w-full xs:w-auto sm:w-auto justify-center sm:justify-start">
                <div className="flex flex-col items-start leading-tight text-[9px] sm:text-[10px] md:text-[11px]">
                  <span className="uppercase tracking-[0.18em]">
                    Download on the
                  </span>
                  <span className="text-sm md:text-base font-semibold">
                    App Store
                  </span>
                </div>
              </Button>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center md:justify-end mt-8 md:mt-0">
            {/* yellow blob */}
            <div className="pointer-events-none absolute -top-4 -right-2 sm:-top-6 sm:-right-4 md:-right-10 w-64 h-52 sm:w-80 sm:h-64 md:w-96 md:h-72 bg-[#FAD78B]/80 rounded-[45%] -z-20" />

            {/* phone card */}
            <div className="relative max-w-xs sm:max-w-sm">
              <div className="rounded-[2.5rem] bg-black/80 p-2 shadow-2xl shadow-black/30">
                <div className="rounded-[2rem] overflow-hidden bg-black">
                  <img
                    src={mobile}
                    alt="Amrutam mobile app"
                    className="w-[220px] sm:w-[260px] md:w-[280px] h-auto object-cover"
                  />
                </div>
              </div>

              {/* floating doctor avatars */}
              <div className="absolute -top-6 -right-4 sm:-right-10 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
                <img
                  src={drr1}
                  alt="Doctor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute top-20 sm:top-24 -left-6 sm:-left-10 h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
                <img
                  src={drr2}
                  alt="Doctor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-4 sm:bottom-6 -right-4 sm:-right-6 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
                <img
                  src={drr3}
                  alt="Doctor"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-6 sm:left-10 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-white shadow-lg flex items-center justify-center overflow-hidden">
                <img
                  src={drr4}
                  alt="Doctor"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
