import { Button } from "@/components/ui/button";
import { CalendarDays, Soup, Wallet2 } from "lucide-react";

import dr1 from "../../assets/dr1.png";
import dr2 from "../../assets/dr2.png";
import dr3 from "../../assets/dr3.png";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#background: radial-gradient(50% 50% at 50% 50%, #FFE6A5 0%, #FFE6A5 100%);] py-12 sm:py-16 md:py-20">
      {/* soft background gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#FFF1C7] via-[#FFF6E3] to-[#FFEFC3] -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
          {/* LEFT CONTENT */}
          <div className="space-y-4 sm:space-y-6">
            <p className="text-xs sm:text-sm md:text-sm text-[#7C828A]">
              Namaste, Welcome to Amrutam
            </p>

            <h1 className="text-[2rem] sm:text-[2.4rem] md:text-[3.1rem] leading-tight font-semibold text-[#1F2933]">
              Join Amrutam –{" "}
              <span className="text-[#266937]">Grow Your Practice</span>
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-[#4B5563] max-w-xl">
              Connect with more patients, set your own schedule, and grow your
              Ayurvedic practice effortlessly.
            </p>

            <Button className="mt-2 inline-flex items-center justify-center rounded-[2rem] bg-[#256C3A] hover:bg-[#1F5A30] text-white px-6 sm:px-8 md:px-10 py-3 sm:py-3.5 md:py-4 text-xs sm:text-sm md:text-base font-medium shadow-md shadow-[#256C3A]/30">
              Join Now
            </Button>

            <div className="pt-6 sm:pt-8 flex items-center gap-8 md:gap-14">
              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#111827] leading-none">
                  500+
                </p>
                <p className="mt-1 sm:mt-2 text-[11px] sm:text-xs md:text-sm text-[#6B7280]">
                  Average Active <br className="hidden md:block" />
                  Users
                </p>
              </div>

              <div className="h-8 sm:h-10 w-px bg-[#D1D5DB]" />

              <div>
                <p className="text-2xl sm:text-3xl font-semibold text-[#111827] leading-none">
                  40+
                </p>
                <p className="mt-1 sm:mt-2 text-[11px] sm:text-xs md:text-sm text-[#6B7280]">
                  Average daily <br className="hidden md:block" />
                  free calls
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT VISUAL */}
          <div className="relative flex justify-center md:justify-end mt-8 md:mt-0">
            <div className="relative w-full max-w-xs sm:max-w-md md:max-w-xl">
              {/* green organic blob */}
              <div className="absolute right-0 top-2 w-[220px] h-[220px] sm:w-[260px] sm:h-[260px] md:w-[320px] md:h-[260px] bg-[#D8E8CE] rounded-[55%] -z-20" />

              {/* doctors group */}
              <div className="relative h-[220px] sm:h-[260px] md:h-[280px] flex items-end justify-center gap-2 sm:gap-4">
                {/* Doctor 1 */}
                <div className="w-[110px] h-[180px] sm:w-[140px] sm:h-[220px] md:w-[180px] md:h-[260px] rounded-3xl overflow-hidden drop-shadow-xl relative">
                  <img
                    src={dr1}
                    alt="Doctor 1"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Doctor 2 (center) */}
                <div className="w-[110px] h-[180px] sm:w-[140px] sm:h-[220px] md:w-[180px] md:h-[260px] rounded-3xl overflow-hidden drop-shadow-2xl relative z-20">
                  <img
                    src={dr2}
                    alt="Doctor 2"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Doctor 3 */}
                <div className="w-[110px] h-[180px] sm:w-[140px] sm:h-[220px] md:w-[180px] md:h-[260px] rounded-3xl overflow-hidden drop-shadow-xl relative">
                  <img
                    src={dr3}
                    alt="Doctor 3"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* bottom wave mask (approximate shape under doctors) */}
              <div className="absolute bottom-[-18px] left-0 right-0 sm:left-[-24px] sm:right-[-24px] h-12 sm:h-14 md:h-16 bg-[#FFF6E3] rounded-[45%] -z-10" />

              {/* top-right wellness icon */}
              <div className="absolute -top-5 sm:-top-6 md:-top-7 right-4 sm:right-6 md:right-10 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#FAD78B] flex items-center justify-center shadow-lg shadow-[#F0C86A]/55">
                <Wallet2 className="h-6 w-6 sm:h-7 sm:w-7 text-[#14532D]" />
              </div>

              {/* bottom-left ayurveda bowl icon */}
              <div className="absolute bottom-0 left-4 sm:left-6 md:left-10 translate-y-1/2 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#FAD78B] flex items-center justify-center shadow-lg shadow-[#F0C86A]/55">
                <Soup className="h-6 w-6 sm:h-7 sm:w-7 text-[#14532D]" />
              </div>

              {/* bottom-right calendar icon */}
              <div className="absolute bottom-1 right-4 sm:right-6 md:right-10 translate-y-1/2 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#FAD78B] flex items-center justify-center shadow-lg shadow-[#F0C86A]/55">
                <CalendarDays className="h-6 w-6 sm:h-7 sm:w-7 text-[#14532D]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
