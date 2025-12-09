import { Button } from "@/components/ui/button";
import { Mail, Phone } from "lucide-react";
import img from "../../assets/lets connect.jpg";

export function Contact() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12 items-center">
          <div className="bg-gradient-to-br from-amber-100 to-amber-50 rounded-2xl h-64 sm:h-80 md:h-96 overflow-hidden">
            <img
              src={img}
              alt="Contact"
              className="w-full h-full object-cover rounded-2xl"
            />
          </div>

          <div className="w-full max-w-xl mx-auto md:mx-0">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4 sm:mb-6">
              Let's Connect
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
              We’re here to help you on your wellness journey. Reach out to us
              for any questions, product inquiries, or personalized advice.
            </p>

            <form className="space-y-4 sm:space-y-6">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Your Contact Number"
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700"
                />
              </div>
              <div>
                <textarea
                  placeholder="Message (Optional)"
                  rows={4}
                  className="w-full px-3 sm:px-4 py-2.5 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-700 resize-none"
                ></textarea>
              </div>
              <Button className="w-full bg-green-700 hover:bg-green-800 text-white py-2.5 sm:py-3 text-sm sm:text-base">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
