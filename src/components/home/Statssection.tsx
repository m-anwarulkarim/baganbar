"use client";

import { Card, CardContent } from "@/components/ui/card";

const stats = [
  { value: "৫০০০+", label: "সন্তুষ্ট গ্রাহক" },
  { value: "৬৪টি", label: "জেলায় ডেলিভারি" },
  { value: "৪.৯/৫", label: "গড় রেটিং" },
  { value: "৯৮%", label: "পুনরায় অর্ডার" },
];

export default function StatsSection() {
  return (
    <section className="bg-[#f5f3ee] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          আমাদের সম্মানিত গ্রাহকরা
        </h2>
        <p className="text-gray-500 text-sm md:text-base text-center mt-2 mb-10">
          হাজারো পরিবারের বিশ্বস্ত পছন্দ
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, i) => (
            <Card
              key={i}
              className="border-0 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-2xl bg-white"
            >
              <CardContent className="py-8 md:py-10 px-4 flex flex-col items-center justify-center text-center">
                <span className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-[#F07D00] mb-2">
                  {stat.value}
                </span>
                <span className="text-gray-500 text-sm md:text-base">
                  {stat.label}
                </span>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
