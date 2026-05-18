"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Tanjina Akhter",
    location: "ময়মনসিংহ",
    initial: "T",
    rating: 5,
    text: `"Gopalbhogh aam ta khub misti. KIk ei order ta pelam kacha ,paka duitai mix chilo ar taste o onek valo"`,
  },
  {
    name: "Nargis Jinat",
    location: "ধানমন্ডি, ঢাকা",
    initial: "N",
    rating: 5,
    text: `"অসাধারণ মিষ্টি আম। আমি তিনদিন আগে পেলাম। সতি বলছি, এত মজার আম এত সুমধুর মিষ্টি ফ্রেশ আম অনেক দিন খাই নি। আমরা অনেকগুলো ফ্ল্যাটে একান্নবর্তী পরিবার আলাদা আলাদা নিজস্ব ফ্ল্যাটে থাকি, যাকে দিচ্ছি, সেই বলছে অসাধারণ। অনেক ধন্যবাদ বাগানবাড়ি - BaganBari"`,
  },
  {
    name: "Shemul Adhikary",
    location: "বরিশাল",
    initial: "S",
    rating: 5,
    text: `"আজকে আম হাতে পেলাম, ভালো লাগল তবে এখনো পাকেনি ভালোভাবে!"`,
  },
  {
    name: "Rahim Uddin",
    location: "রংপুর",
    initial: "R",
    rating: 5,
    text: `"বাগানবাড়ি থেকে আম নিলাম, দারুণ কোয়ালিটি। পরিবারের সবাই খুশি। আবার অর্ডার করবো ইনশাআল্লাহ।"`,
  },
  {
    name: "Sabina Yeasmin",
    location: "চট্টগ্রাম",
    initial: "S",
    rating: 5,
    text: `"গোপালভোগ আম অর্ডার করেছিলাম। সময়মতো ডেলিভারি পেয়েছি। আমের কোয়ালিটি অসাধারণ, মিষ্টি আর রসালো।"`,
  },
  {
    name: "Kamal Hossain",
    location: "সিলেট",
    initial: "K",
    rating: 5,
    text: `"প্রথমবার অর্ডার করলাম বাগানবাড়ি থেকে। ফ্রেশ আম, ভালো প্যাকেজিং। সন্তুষ্ট আলহামদুলিল্লাহ।"`,
  },
];

function ReviewCard({ review }: { review: (typeof reviews)[0] }) {
  return (
    <Card className="w-[340px] md:w-[380px] flex-shrink-0 border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-xl bg-white">
      <CardContent className="p-6 flex flex-col justify-between h-full">
        {/* Stars */}
        <div>
          <div className="flex items-center gap-0.5 mb-4">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-[#FBBF24] text-[#FBBF24]" />
            ))}
          </div>
          {/* Review Text */}
          <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
            {review.text}
          </p>
        </div>
        {/* Reviewer */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-gray-50">
          <Avatar className="w-10 h-10 bg-[#F07D00]/15 text-[#F07D00]">
            <AvatarFallback className="bg-[#F07D00]/15 text-[#F07D00] font-bold text-sm">
              {review.initial}
            </AvatarFallback>
          </Avatar>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{review.name}</p>
            <p className="text-gray-400 text-xs">{review.location}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default function ReviewSection() {
  return (
    <section className="py-12 md:py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          গ্রাহকরা যা বলছেন
        </h2>
        <p className="text-gray-500 text-sm md:text-base text-center mt-2">
          আমাদের পণ্য সম্পর্কে সম্মানিত গ্রাহকদের সত্য মতামত
        </p>
      </div>

      {/* Marquee Container */}
      <div className="group relative">
        {/* Left fade */}
        <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        {/* Right fade */}
        <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div className="flex gap-5 animate-marquee group-hover:[animation-play-state:paused]">
          {/* Original set */}
          {reviews.map((review, i) => (
            <ReviewCard key={`a-${i}`} review={review} />
          ))}
          {/* Duplicate for seamless loop */}
          {reviews.map((review, i) => (
            <ReviewCard key={`b-${i}`} review={review} />
          ))}
        </div>
      </div>

      {/* Tailwind keyframe via inline style tag */}
      <style jsx global>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
          width: max-content;
        }
      `}</style>
    </section>
  );
}
