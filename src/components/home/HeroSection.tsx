"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";

const sliderImages = [
  { src: "/slider-02_68c0bbef3bce.jpg", alt: "বাগানবাড়ি স্লাইডার ১" },
  { src: "/himslider_bdb0050bbec9.jpg", alt: "বাগানবাড়ি স্লাইডার ২" },
  { src: "/slider-03_cb3e4cbfdc07.jpg", alt: "বাগানবাড়ি স্লাইডার ৩" },
];

const promoBanner = {
  src: "/slider-03_cb3e4cbfdc07.jpg",
  alt: "আজকের অফার - গোপালভোগ বা গোবিন্দভোগ আম",
};

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % sliderImages.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent(
      (prev) => (prev - 1 + sliderImages.length) % sliderImages.length,
    );
  }, []);

  // Auto-slide every 4 seconds
  useEffect(() => {
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="bg-[#e8ecf0] py-4 md:py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-4 lg:gap-5">
          {/* Left: Image Slider */}
          <div className="w-full lg:w-[65%] relative group">
            <div className="relative h-[220px] sm:h-[300px] lg:h-[420px] w-full rounded-xl overflow-hidden">
              {sliderImages.map((img, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 65vw"
                    priority={index === 0}
                  />
                </div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-black/30 hover:bg-black/50 backdrop-blur-sm flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                aria-label="Next slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Dots */}
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
                {sliderImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === current
                        ? "w-7 h-2.5 bg-[#F07D00]"
                        : "w-2.5 h-2.5 bg-white/60 hover:bg-white/80"
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Right: Promo Banner */}
          <div className="hidden lg:block lg:w-[35%]">
            <div className="relative h-[220px] sm:h-[300px] lg:h-[420px] w-full rounded-xl overflow-hidden">
              <Image
                src={promoBanner.src}
                alt={promoBanner.alt}
                fill
                className="object-cover"
                sizes="35vw"
              />

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10">
                <Button className="bg-white/90 hover:bg-white text-gray-900 font-semibold text-sm px-5 py-2 rounded-lg border border-gray-200 shadow-md backdrop-blur-sm">
                  অর্ডার করুন এখনই
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
