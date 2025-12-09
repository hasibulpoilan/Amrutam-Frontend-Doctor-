import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

export function Header() {
  return (
    <>
      {/* ONLY DARK BAR – FIXED/STICKY */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#353535] text-white">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-14">
            
            {/* left spacer */}
            <div className="w-20 sm:w-28 md:w-32 hidden md:block" />

            {/* centered text */}
            <p className="text-[10px] sm:text-xs md:text-sm font-medium text-center flex-1 px-1">
              Register Yourself As An Amrutam Doctor
            </p>

            {/* right join button */}
            <div className="flex justify-end w-20 sm:w-24 md:w-32">
              <Button className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#2F6B33] hover:bg-[#255429] px-5 py-2 text-xs md:text-sm font-semibold">
                <Users className="h-3 w-3 md:h-4 md:w-4" />
                Join Now
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN NAV BAR – NORMAL SCROLLING */}
      <header className="pt-12 sm:pt-14">
        <div className="bg-[#FFF6E3] border-b border-[#F3E4BF]">
          <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-3 sm:py-4">
            
            <div className="flex flex-col items-center gap-2 sm:gap-3">
              
              {/* Logo text */}
              <div className="text-[1.3rem] sm:text-[1.5rem] md:text-[1.6rem] tracking-[0.25em] sm:tracking-[0.35em] md:tracking-[0.4em] font-semibold text-[#166534]">
                AMRUTAM
              </div>

              {/* Nav links */}
              <nav className="flex flex-wrap justify-center gap-3 sm:gap-6 md:gap-10 text-xs sm:text-sm md:text-base">
                <a href="#about" className="text-[#374151] hover:text-[#111827] transition-colors">
                  About Us
                </a>
                <a href="#onboarding" className="text-[#374151] hover:text-[#111827] transition-colors">
                  Onboarding
                </a>
                <a href="#faq" className="text-[#374151] hover:text-[#111827] transition-colors">
                  FAQ
                </a>
                <a href="#testimonials" className="text-[#374151] hover:text-[#111827] transition-colors">
                  Testimonials
                </a>
              </nav>

            </div>
          </div>
        </div>
      </header>
    </>
  );
}
