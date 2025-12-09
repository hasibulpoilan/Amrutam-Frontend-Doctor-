import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "What is Amrutam?",
    answer:
      "Amrutam is a digital platform that connects Ayurvedic doctors with patients seeking traditional healthcare services. It enables doctors to expand their practice and connect with more patients easily.",
  },
  {
    question: "How does Amrutam help me grow as a practitioner?",
    answer:
      "Amrutam provides tools to manage consultations, build your professional reputation, track earnings, and connect with a broader patient base, helping you grow your practice sustainably.",
  },
  {
    question: "How do I become a part of Amrutam Doctor?",
    answer:
      "Simply register through our app, verify your credentials with KYC, and start accepting consultation requests from patients. The entire process is seamless and takes minimal time.",
  },
  {
    question: "What is Amrutam Global as a platform?",
    answer:
      "Amrutam Global is our extended platform offering services beyond India, helping Ayurvedic practitioners reach international patients and expand their practice globally.",
  },
  {
    question: "What documents do I need to provide?",
    answer:
      "You'll need to provide your medical qualifications, identity proof, and practice credentials for verification. Our support team will guide you through the exact documents required.",
  },
  {
    question: "Is there a fee to join Amrutam?",
    answer:
      "There is no upfront fee to join. You only pay a commission on successful consultations, keeping more of your earnings.",
  },
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="py-12 sm:py-16 md:py-20 bg-yellow-50"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-3 sm:mb-4">
          Frequently Asked Questions
        </h2>
        <p className="text-center text-gray-600 mb-8 sm:mb-12 text-sm sm:text-base">
          Find quick answers to common questions to help you get started
        </p>

        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="border-b border-gray-300"
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-semibold text-gray-900 hover:text-green-700">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-600 pt-2 text-sm sm:text-base">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
