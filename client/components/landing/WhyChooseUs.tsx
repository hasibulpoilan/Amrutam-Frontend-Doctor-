import { Card, CardContent } from "@/components/ui/card";
import {
  PhoneCall,
  Users,
  MessagesSquare,
  Wallet2,
  Clock3,
} from "lucide-react";

import drpreena from "../../assets/dr prena narang.jpg";
import marium from "../../assets/dr marium.jpg";
import priya from "../../assets/priya.png";
import prerna from "../../assets/dr prerna.png";

export function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 md:py-24 bg-[#FFF6E3]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-[#3A643C] mb-2 sm:mb-3">
            Why Doctors Choose Us?
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#4C4C4C]">
            Unlock the Benefits of Smarter Healthcare Management and Patient Care
          </p>
        </div>

        <div className="space-y-16 sm:space-y-20 md:space-y-28">
          {/* ===================== ROW 1 – Instant FREE 5-Mins Call ===================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* LEFT VISUAL */}
            <div className="relative flex flex-col items-center pt-10">
              {/* yellow blob */}
              <div className="absolute inset-x-0 top-6 mx-auto w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#FBE4B5] -z-10" />

              {/* green phone chip */}
              <div className="absolute -top-1 sm:-top-2 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#6FB26A] flex items-center justify-center shadow-lg shadow-[#6FB26A]/45">
                <PhoneCall className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              {/* stacked card (top doctor + bottom connecting) */}
              <Card className="mt-8 w-[240px] sm:w-[260px] rounded-3xl border-none shadow-md bg-white overflow-hidden">
                {/* top part */}
                <div className="px-4 py-3 flex items-center gap-3 border-b border-[#F3F4F6]">
                  <div className="h-10 w-10 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={drpreena}
                      alt="Dr. Prerna Narang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xs sm:text-sm font-semibold text-[#111827]">
                      Dr. Prerna Narang
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">
                      Gynecology + 2 others · 7 years of Experience
                    </p>
                  </div>
                </div>

                {/* bottom part */}
                <div className="px-4 py-3 sm:py-4 flex flex-col items-center text-center space-y-2">
                  <p className="text-xs font-medium text-[#111827]">
                    Connecting…
                  </p>
                  <div className="h-10 w-10 rounded-xl overflow-hidden bg-gray-100">
                    <img
                      src={drpreena}
                      alt="Dr. Prerna Narang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <p className="text-[10px] sm:text-[11px] text-[#6B7280] leading-snug">
                    You&apos;ll receive a call shortly from +917314855977. This
                    call will be recorded for you to review later.
                  </p>
                </div>
              </Card>
            </div>

            {/* RIGHT TEXT */}
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#3A643C] mb-2 sm:mb-3 md:mb-4">
                Instant FREE 5-Mins Call
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#4B5563] leading-relaxed max-w-md">
                We understand the importance of building trust with your
                patients. That’s why Amrutam offers a free 5-minute call,
                helping you connect instantly and foster lasting patient
                relationships with ease.
              </p>
            </div>
          </div>

          {/* ===================== ROW 2 – Forum for Meaningful Connections ===================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* LEFT TEXT */}
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#3A643C] mb-2 sm:mb-3 md:mb-4">
                Forum for Meaningful Connections
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#4B5563] leading-relaxed max-w-md">
                We value your journey in Ayurveda. The Amrutam Forum helps you
                engage with patients and answer their questions, while the
                “Thoughts” section allows you to share deeper Ayurvedic wisdom.
              </p>
            </div>

            {/* RIGHT – STACKED FORUM VISUAL */}
            <div className="relative w-full max-w-md sm:max-w-lg mx-auto pt-10">
              {/* yellow background blob */}
              <div className="absolute inset-x-4 sm:inset-x-8 top-6 h-60 sm:h-72 bg-[#FBE4B5] rounded-[40px] -z-10 opacity-70" />

              {/* green icon bubble */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#6FB26A] flex items-center justify-center shadow-md shadow-[#6FB26A]/40">
                <Users className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              {/* STACKED CARDS */}
              <div className="mt-8 space-y-4">
                {/* TOP – QUESTIONS CARD */}
                <Card className="w-full rounded-2xl bg-white shadow-[0_12px_30px_rgba(0,0,0,0.12)]">
                  <CardContent className="p-3 sm:p-4">
                    {/* tabs */}
                    <div className="flex border-b border-gray-200 mb-3">
                      <span className="text-xs sm:text-sm pb-2 border-b-2 border-[#3A643C] text-[#3A643C] mr-4 sm:mr-6">
                        Questions
                      </span>
                      <span className="text-xs sm:text-sm text-gray-500 pb-2">
                        Thoughts
                      </span>
                    </div>

                    {/* ask question row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={priya}
                          className="h-7 w-7 sm:h-8 sm:w-8 rounded-full object-cover"
                        />
                        <p className="text-xs sm:text-sm font-medium text-[#1C2B1F]">
                          Priya Singh
                        </p>
                      </div>

                      <button className="text-[10px] sm:text-xs bg-[#3A643C] text-white px-3 sm:px-4 py-1.5 rounded-full">
                        Ask Question
                      </button>
                    </div>

                    {/* question item */}
                    <div className="flex gap-3">
                      <img
                        src={prerna}
                        className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover opacity-80"
                      />
                      <div className="text-[10px] sm:text-[11px] text-[#4B5563] leading-snug">
                        <p className="font-medium text-[#1C2B1F]">Anonymous</p>
                        <p className="text-[9px] sm:text-[10px] text-[#9CA3AF] mb-1">
                          5 days ago
                        </p>

                        <p className="font-semibold mb-1">
                          Question: Can Ayurveda help with stress and mental
                          health issues?
                        </p>

                        <p>
                          Explores the potential benefits of traditional
                          Ayurvedic practices in managing stress and improving
                          mental well-being, using herbal remedies, meditation
                          and lifestyle adjustments.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* BOTTOM – FORUM CARD */}
                <Card className="w-full rounded-2xl overflow-hidden shadow-[0_10px_24px_rgba(0,0,0,0.12)] bg-white">
                  {/* gradient header */}
                  <div className="bg-gradient-to-br from-[#E7F3E7] to-[#CDE7D6] px-3 sm:px-4 py-3">
                    <p className="font-semibold text-[#1C2B1F] text-xs sm:text-sm">
                      Forum
                    </p>
                    <div className="flex mt-2 sm:mt-3 text-[11px] font-medium text-[#7D7D7D]">
                      <span className="border-b-2 border-[#3A643C] text-[#3A643C] pb-1 mr-4">
                        Questions
                      </span>
                      <span className="pb-1">Thoughts</span>
                    </div>
                  </div>

                  {/* content */}
                  <CardContent className="p-3 sm:p-4 text-[10px] sm:text-[11px] text-[#4B5563] leading-snug">
                    <div className="flex items-center gap-2 mb-2">
                      <img
                        src={marium}
                        className="h-6 w-6 sm:h-7 sm:w-7 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-[#1C2B1F]">
                          Dr. Marium Roy
                        </p>
                        <p className="text-[9px] sm:text-[10px] text-[#9CA3AF]">
                          5 days ago
                        </p>
                      </div>
                    </div>

                    <p className="font-semibold mb-1">
                      Thought: Can Ayurveda help with stress and mental health
                      issues?
                    </p>

                    <p>
                      Ayurveda, one of the world&apos;s oldest holistic healing
                      systems, originated in India over 3,000 years ago and is
                      still widely practiced today. It is based on the belief
                      that health and wellness depend on a delicate balance
                      between the mind, body and spirit.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>

          {/* ===================== ROW 3 – Choose Your Session Mode ===================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* LEFT VISUAL */}
            <div className="relative flex flex-col items-center pt-10">
              {/* yellow blob */}
              <div className="absolute inset-x-0 top-6 mx-auto w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#FBE4B5] -z-10" />

              {/* green mode chip */}
              <div className="absolute -top-1 sm:-top-2 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#6FB26A] flex items-center justify-center shadow-lg shadow-[#6FB26A]/45">
                <MessagesSquare className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              {/* stacked session card */}
              <Card className="mt-8 w-[240px] sm:w-[260px] rounded-3xl border-none shadow-md bg-white overflow-hidden">
                {/* top selector */}
                <div className="px-4 py-3 text-[10px] sm:text-[11px] space-y-2 border-b border-[#F3F4F6]">
                  <p className="font-medium text-[#111827] text-xs">
                    Select your mode of session
                  </p>
                  <div className="flex gap-2">
                    <div className="flex-1 rounded-xl border border-[#E5E7EB] py-1.5 text-center">
                      <p className="font-medium text-[11px] text-[#111827]">
                        Free Call
                      </p>
                      <p className="text-[#6B7280]">₹15 / Min</p>
                    </div>
                    <div className="flex-1 rounded-xl border border-[#256C3A] bg-[#E6F4EA] py-1.5 text-center">
                      <p className="font-medium text-[11px] text-[#111827]">
                        Video
                      </p>
                      <p className="text-[#256C3A]">₹15 / Min</p>
                    </div>
                    <div className="flex-1 rounded-xl border border-[#E5E7EB] py-1.5 text-center">
                      <p className="font-medium text-[11px] text-[#111827]">
                        Chat
                      </p>
                      <p className="text-[#6B7280]">₹15 / Text</p>
                    </div>
                  </div>
                </div>

                {/* bottom patient details */}
                <div className="px-4 py-3 text-[10px] sm:text-[11px] text-[#4B5563] space-y-1">
                  <p className="font-medium text-[#111827] mb-1">
                    Hi, Dr. Prerna, here are my details:
                  </p>
                  <p>Name: Geetanjali Shah</p>
                  <p>Age: 34 · Gender: Female</p>
                  <p>Height: 134 cm · Weight: 64 kg</p>
                  <p>Concern: Immunity</p>
                </div>
              </Card>
            </div>

            {/* RIGHT TEXT */}
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#1C2B1F] mb-2 sm:mb-3 md:mb-4">
                Choose Your Session Mode
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#4B5563] leading-relaxed max-w-md">
                Amrutam offers you the flexibility to connect with patients via
                Instant Chat, Instant Call or Scheduled Video Call. Each option
                offers flexibility and personalised care tailored to individual
                needs.
              </p>
            </div>
          </div>

          {/* ===================== ROW 4 – Smart Wallet ===================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* LEFT TEXT */}
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#1C2B1F] mb-2 sm:mb-3 md:mb-4">
                Smart Wallet
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#4B5563] leading-relaxed max-w-md">
                We understand the need for seamless transactions. With Amrutam
                Wallet, you can easily withdraw payments, and for your security,
                a one-time password is sent to your registered mobile number
                during withdrawals.
              </p>
            </div>

            {/* RIGHT VISUAL */}
            <div className="relative h-[260px] sm:h-[280px] md:h-[300px]">
              {/* yellow blob */}
              <div className="absolute right-4 sm:right-10 top-8 sm:top-10 w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#FBE4B5] -z-10" />

              {/* green wallet chip */}
              <div className="absolute right-10 sm:right-24 top-2 sm:top-4 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#6FB26A] flex items-center justify-center shadow-lg shadow-[#6FB26A]/45">
                <Wallet2 className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              {/* recent withdrawals card */}
              <Card className="absolute right-2 sm:right-4 top-14 sm:top-16 w-[230px] sm:w-[260px] rounded-2xl border-none shadow-md bg-white">
                <CardContent className="p-3 text-[10px] sm:text-[11px] text-[#4B5563]">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-[#111827]">
                      Recent Withdrawals
                    </p>
                    <span className="text-xs text-[#111827]">₹4,000.00</span>
                  </div>
                  <p>28th July 2024 · Money Withdrawal</p>
                </CardContent>
              </Card>

              {/* wallet balance card */}
              <Card className="absolute left-1/2 -translate-x-1/2 sm:left-14 sm:translate-x-0 bottom-2 sm:bottom-4 w-[210px] sm:w-[230px] rounded-2xl border-none shadow-[0_18px_40px_rgba(15,23,42,0.16)] bg-white">
                <CardContent className="p-3 text-[10px] sm:text-[11px] text-[#4B5563] space-y-2">
                  <p className="text-xs font-medium text-[#6B7280]">
                    Amrutam Account
                  </p>
                  <p className="text-lg font-semibold text-[#3A643B]">
                    ₹12,000.00
                  </p>
                  <button className="inline-flex items-center justify-center rounded-full bg-[#3A643B] px-3 py-1.5 text-[11px] font-medium text-white">
                    Request Withdrawal
                  </button>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* ===================== ROW 5 – Flexible Work Timing ===================== */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-12 md:gap-16 items-center">
            {/* LEFT VISUAL */}
            <div className="relative h-[280px] sm:h-[300px] md:h-[320px]">
              {/* yellow blob */}
              <div className="absolute left-4 sm:left-10 top-8 sm:top-10 w-52 h-52 sm:w-64 sm:h-64 rounded-full bg-[#FBE4B5] -z-10" />

              {/* green timing chip */}
              <div className="absolute left-1/2 -translate-x-1/2 sm:left-24 sm:translate-x-0 top-2 sm:top-4 h-12 w-12 sm:h-14 sm:w-14 rounded-full bg-[#6FB26A] flex items-center justify-center shadow-lg shadow-[#6FB26A]/45">
                <Clock3 className="h-6 w-6 sm:h-7 sm:w-7 text-white" />
              </div>

              {/* appointments summary */}
              <Card className="absolute left-2 sm:left-6 top-14 sm:top-16 w-[200px] sm:w-[230px] rounded-2xl border-none shadow-md bg-white">
                <CardContent className="p-3 text-[10px] sm:text-[11px] text-[#4B5563] space-y-1">
                  <div className="flex justify-between items-center mb-1">
                    <p className="text-xs font-medium text-[#111827]">
                      Appointments
                    </p>
                    <span className="text-xs text-[#9CA3AF]">Today</span>
                  </div>
                  <p>Average Rating: ★ 4.8 (230 reviews)</p>
                  <p>Next consultation: 4:30 PM</p>
                </CardContent>
              </Card>

              {/* profile card */}
              <Card className="absolute left-1/2 -translate-x-1/2 sm:left-28 sm:translate-x-0 bottom-2 sm:bottom-4 w-[230px] sm:w-[260px] rounded-2xl border-none shadow-[0_18px_40px_rgba(15,23,42,0.16)] bg-white">
                <CardContent className="p-3 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
                    <img
                      src={prerna}
                      alt="Dr. Prerna Narang"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-0">
                    <h3 className="text-sm font-semibold text-[#111827]">
                      Dr. Prerna Narang
                    </h3>
                    <p className="text-[11px] text-[#6B7280]">
                      Male-Female Infertility
                    </p>
                    <p className="text-[11px] text-[#6B7280]">
                      7 years of Experience
                    </p>
                    <p className="text-[11px] text-[#6B7280]">
                      Speaks: English, Hindi, Marathi
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <p className="text-[10px] text-[#111827]">
                        Chat Consultation
                      </p>
                      <p className="text-[10px] text-[#111827]">
                        Video Consultation
                      </p>
                      <p className="text-[10px] text-[#111827]">Instant Call</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* RIGHT TEXT */}
            <div>
              <h3 className="text-lg sm:text-xl md:text-2xl font-semibold text-[#1C2B1F] mb-2 sm:mb-3 md:mb-4">
                Flexible Work Timing
              </h3>
              <p className="text-xs sm:text-sm md:text-base text-[#4B5563] leading-relaxed max-w-md">
                We recognise the importance of managing your time. With the
                availability toggle in the doctor’s app, you control when
                patients can book consultations, ensuring a balanced and
                stress-free practice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
