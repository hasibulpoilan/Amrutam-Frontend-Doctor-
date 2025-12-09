import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  YoutubeIcon,
} from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 sm:py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10 md:gap-12 mb-8">
          
          {/* Column 1 */}
          <div>
            <h3 className="text-[#33643F] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">
              AMRUTAM
            </h3>
            <p className="text-xs sm:text-sm mb-2 sm:mb-3">Get in touch</p>
            <p className="text-xs sm:text-sm mb-2 sm:mb-3">support@amrutam.online</p>
            <p className="text-xs sm:text-sm mb-2 sm:mb-3 leading-relaxed">
              Amrutam Pharmaceuticals Pvt Ltd., chitragupt ganj, Nai Sadak, Lashkar, Gwalior - 474001
            </p>
            <p className="text-xs sm:text-sm">+91 9713171999</p>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-[#33643F] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">
              Information
            </h3>
            <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm">
              <li><a href="#" className="hover:text-white">About Us</a></li>
              <li><a href="#" className="hover:text-white">Terms and Conditions</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Privacy Policy for Mobile App</a></li>
              <li><a href="#" className="hover:text-white">Shipping and Return</a></li>
              <li><a href="#" className="hover:text-white">International Delivery</a></li>
              <li><a href="#" className="hover:text-white">For Business, Hotels and Resorts</a></li>
            </ul>
          </div>

          {/* Spacer on small screens (auto handles stacking) */}
          <div className="hidden md:block" />

          {/* Column 4 */}
          <div>
            <h3 className="text-[#33643F] font-semibold mb-3 sm:mb-4 text-lg sm:text-xl">
              Follow Us
            </h3>
            <div className="flex gap-3 sm:gap-4">
              <a href="#" className="text-gray-400 hover:text-white">
                <Facebook className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <YoutubeIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white">
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </footer>
  );
}
