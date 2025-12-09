import { Card } from "@/components/ui/card";
import {
  TrendingUp,
  Lock,
  Zap,
  BarChart3,
  Bell,
  Target,
} from "lucide-react";

const features = [
  {
    icon: TrendingUp,
    title: "Smart Analytics",
    description:
      "Get detailed insights into your spending habits and financial trends with AI-powered analytics.",
  },
  {
    icon: Lock,
    title: "Bank-Level Security",
    description:
      "Your data is encrypted with military-grade security. We never store your passwords.",
  },
  {
    icon: Zap,
    title: "Instant Sync",
    description:
      "All your accounts sync in real-time across all devices. Stay updated on the go.",
  },
  {
    icon: BarChart3,
    title: "Budget Planning",
    description:
      "Create and track budgets with ease. Get alerts when you're about to exceed limits.",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Receive notifications for unusual activities and bill reminders automatically.",
  },
  {
    icon: Target,
    title: "Goal Tracking",
    description:
      "Set financial goals and track your progress towards achieving them.",
  },
];

export function Features() {
  return (
    <section
      id="features"
      className="py-12 sm:py-16 md:py-20 bg-gray-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-10 sm:mb-14 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 leading-snug">
            Powerful Features Built for You
          </h2>
          <p className="text-sm sm:text-base md:text-xl text-gray-600 max-w-2xl mx-auto px-2">
            Everything you need to take control of your finances in one intuitive platform.
          </p>
        </div>

        {/* Grid */}
        <div className="
          grid 
          grid-cols-1 
          sm:grid-cols-2 
          lg:grid-cols-3 
          gap-6 
          sm:gap-8
        ">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="p-6 sm:p-7 md:p-8 hover:shadow-lg transition-shadow rounded-xl"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 sm:mb-4">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-green-600" />
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
                  {feature.title}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
