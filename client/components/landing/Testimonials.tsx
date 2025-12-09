import rajesh from "../../assets/dr rajesh.jpg";

import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Dr. Pooja Deshmukh",
    suffix: "BAMS",
    title: "BAMS",
    content:
      "“Amrutam’s formulations stay true to the ancient wisdom of Ayurveda. Their authentic, chemical-free products help restore balance and promote holistic well-being. I often recommend them to my patients seeking natural healing.”",
    image: rajesh,
  },
  {
    name: "Dr. Rajesh Iyer",
    suffix: "Ayurvedic Practitioner",
    title: "Ayurvedic Practitioner",
    content:
      "“Amrutam beautifully bridges the gap between traditional Ayurveda and modern wellness. Their high-quality ingredients and ethical practices make them a trustworthy choice for those looking to embrace a healthier lifestyle.”",
    image: rajesh,
    featured: true, // center big card
  },
  {
    name: "Dr. Ananya Sharma",
    suffix: "BAMS",
    title: "BAMS",
    content:
      "“As an Ayurvedic doctor, I appreciate Amrutam’s commitment to purity and efficacy. Their herbal blends are thoughtfully crafted, ensuring maximum benefits for mind and body. I’ve personally seen positive results in my patients using their products.”",
    image: rajesh,
  },
];

export function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-12 sm:py-16 md:py-24 bg-[#FFF6E3]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <div className="inline-block relative mb-2 sm:mb-3">
            <span className="absolute inset-x-0 -bottom-2 h-5 sm:h-6 bg-[#F5F1D6] rounded-full blur-[5px] sm:blur-[6px]" />
            <h2 className="relative text-2xl sm:text-3xl md:text-4xl font-semibold text-[#166534]">
              What other Ayurvedic Doctors are Saying
            </h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base text-[#4B5563]">
            Trusted by experts — Hear what Ayurvedic doctors say about Amrutam!
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-7 md:gap-8">
          {testimonials.map((t) => {
            const isFeatured = t.featured;

            return (
              <Card
                key={t.name}
                className={`border-none bg-[#FEEEC3] rounded-3xl shadow-[0_10px_30px_rgba(148,120,74,0.15)]
                            transition-transform duration-200
                            ${isFeatured ? "md:scale-[1.03] md:py-2" : ""}`}
              >
                <CardContent className="p-5 sm:p-6 md:p-8">
                  {/* Top row: avatar + name + stars */}
                  <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                    <div className="h-12 w-12 sm:h-14 sm:w-14 md:h-16 md:w-16 rounded-full overflow-hidden bg-gray-200 flex-shrink-0">
                      <img
                        src={t.image}
                        alt={t.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm md:text-base font-semibold text-[#111827]">
                        {t.name}
                        {t.suffix && (
                          <span className="font-normal text-[#4B5563]">
                            , {t.suffix}
                          </span>
                        )}
                      </p>
                      {/* rating */}
                      <div className="mt-1.5 sm:mt-2 flex items-center gap-1">
                        {[1, 2, 3, 4].map((i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#F59E0B] fill-[#F59E0B]"
                          />
                        ))}
                        <Star className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#E5E7EB]" />
                      </div>
                    </div>
                  </div>

                  {/* Text */}
                  <p className="text-[11px] sm:text-xs md:text-sm leading-relaxed text-[#4B5563]">
                    {t.content}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
