import yourstory from "../../assets/yourstory.png";
import vogue from "../../assets/vogue.png";
import traveller from "../../assets/traveller.png";
import timesoft from "../../assets/timesofindia.png";
import thevoice from "../../assets/thevoiceoffashion.png";
import living from "../../assets/livingetc.png";
import lifestyle from "../../assets/lifestyleasia.png";
import gq from "../../assets/gq.png";
import forbes from "../../assets/forbes.png";

export function Featured() {
  const logos = [
    { src: yourstory },
    { src: vogue },
    { src: traveller },
    { src: timesoft },
    { src: thevoice },
    { src: living },
    { src: lifestyle },
    { src: gq },
    { src: forbes },
  ];

  return (
    <section className="py-10 sm:py-12 md:py-16 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h4 className="text-center font-dmSans text-[#33643F] font-bold text-2xl sm:text-3xl md:text-4xl leading-tight mb-2 sm:mb-3">
          Featured
        </h4>

        <p className="font-dmSans text-center text-gray-600 text-xs sm:text-sm md:text-base mb-6 sm:mb-8">
          Recognized and celebrated by leading publications – Amrutam in the spotlight!
        </p>

        <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-10">
          {logos.map((item, index) => (
            <img
              key={index}
              src={item.src}
              alt={`logo-${index}`}
              className="h-6 sm:h-8 md:h-10 object-contain grayscale hover:grayscale-0 transition-all duration-300"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
