"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Leaf, Users, Truck } from "lucide-react";

const features = [
  {
    icon: Leaf,
    iconBg: "bg-teal-700",
    title: "বাগানের আম",
    description:
      "সরাসরি গ্রামের কৃষকদের কাছ থেকে সংগ্রহ করা বিশুদ্ধ ও অর্গানিক আম। কোনো ভেজাল নেই।",
  },
  {
    icon: Users,
    iconBg: "bg-[#F07D00]",
    title: "পরিবারের জন্য নিরাপদ",
    description:
      "শিশু থেকে বৃদ্ধ — সকলের জন্য নিরাপদ ও স্বাস্থ্যকর আম প্রাকৃতিক বাগানের আম।",
  },
  {
    icon: Truck,
    iconBg: "bg-blue-700",
    title: "সারা বাংলাদেশে হোম ডেলিভারি",
    description:
      "সারাদেশে সবখানে হোম ডেলিভারি — সারাদেশে দ্রুত ও নিরাপদ হোম ডেলিভারি।",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 text-center">
          কেন আমাদের বেছে নেবেন?
        </h2>
        <p className="text-gray-500 text-sm md:text-base text-center mt-2 mb-10">
          বিশ্বস্ততা ও মানের সাথে কোনো আপোষ নেই
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          {features.map((feature, i) => (
            <Card
              key={i}
              className="border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 rounded-2xl bg-white"
            >
              <CardContent className="p-8 flex flex-col items-center text-center">
                <div
                  className={`w-14 h-14 rounded-xl ${feature.iconBg} flex items-center justify-center mb-5`}
                >
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
