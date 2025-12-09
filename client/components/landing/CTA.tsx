import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTA() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-green-600 to-green-700">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-snug sm:leading-tight">
          Ready to Take Control of Your Finances?
        </h2>

        <p className="text-sm sm:text-base md:text-xl text-green-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
          Join thousands of users who have already taken the first step towards
          financial freedom. Start your free trial today.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-stretch sm:items-center">
          <Button
            size="lg"
            className="w-full sm:w-auto bg-white text-green-600 hover:bg-gray-100 gap-2 text-sm sm:text-base"
          >
            Start Free Trial <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="w-full sm:w-auto border-white text-white hover:bg-green-600 text-sm sm:text-base"
          >
            Schedule a Demo
          </Button>
        </div>

        <p className="mt-6 sm:mt-8 text-green-100 text-xs sm:text-sm">
          No credit card required • Cancel anytime • Full access for 14 days
        </p>
      </div>
    </section>
  );
}
