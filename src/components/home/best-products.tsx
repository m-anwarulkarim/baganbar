"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "../CartProvider";

const bestProducts = [
  {
    id: 101,
    name: "হিমসাগর আম (১ কেজি ফ্রী)",
    description:
      "আগে আম দেখবেন, খাবেন তারপর টাকা দিবেন।১০ কেজি অর্ডার করলে পাচ্ছেন ০১...",
    price: 1399,
    originalPrice: 1600,
    badge: "onsale",
    image:
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=500&h=500&fit=crop",
  },
  {
    id: 102,
    name: "ল্যাংড়া আম (প্রিমিয়াম)",
    description:
      "রাজশাহীর বিখ্যাত ল্যাংড়া আম। অতুলনীয় স্বাদ ও গন্ধ, ১০ কেজি প্যাক...",
    price: 1550,
    originalPrice: 1800,
    badge: "onsale",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&h=500&fit=crop",
  },
  {
    id: 103,
    name: "ফজলি আম (ফ্যামিলি প্যাক)",
    description:
      "বড় সাইজের রসালো ফজলি আম। পরিবারের সবার জন্য পারফেক্ট চয়েস...",
    price: 1299,
    originalPrice: 1500,
    badge: "onsale",
    image:
      "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=500&h=500&fit=crop",
  },
  {
    id: 104,
    name: "আম্রপালি আম (সুপার সুইট)",
    description:
      "হাইব্রিড জাতের মিষ্টি আম। ছোট সাইজ কিন্তু অসাধারণ মিষ্টি স্বাদ...",
    price: 1450,
    originalPrice: 1700,
    badge: "onsale",
    image:
      "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=500&h=500&fit=crop",
  },
];

export default function BestProducts() {
  const { addItem } = useCart();

  return (
    <section className="py-12 md:py-16 bg-[#f0f1f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              Best Products
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-1">
              আমাদের সবচেয়ে বেশি বিক্রিত আইটেমগুলো
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:flex items-center gap-1 text-[#F07D00] hover:text-[#d96e00] font-semibold text-sm transition-colors whitespace-nowrap"
          >
            সব দেখুন
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {bestProducts.map((product) => (
            <Card
              key={product.id}
              className="border-0 shadow-sm hover:shadow-lg transition-shadow duration-200 rounded-2xl bg-white overflow-hidden group"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <Badge className="absolute top-3 left-3 bg-green-500 hover:bg-green-500 text-white text-xs font-medium px-2.5 py-1 rounded-md border-0">
                  {product.badge}
                </Badge>
              </div>

              <CardContent className="p-4">
                <h3 className="font-bold text-gray-900 text-sm md:text-base leading-snug mb-1 line-clamp-1">
                  {product.name}
                </h3>
                <p className="text-gray-400 text-xs md:text-sm line-clamp-2 mb-4 leading-relaxed">
                  {product.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#F07D00] font-extrabold text-lg md:text-xl">
                      ৳{product.price}
                    </span>
                    <span className="text-gray-400 text-xs md:text-sm line-through">
                      ৳{product.originalPrice}
                    </span>
                  </div>
                  <Button
                    size="icon"
                    onClick={() =>
                      addItem({
                        id: product.id,
                        name: product.name,
                        image: product.image,
                        price: product.price,
                        originalPrice: product.originalPrice,
                      })
                    }
                    className="bg-[#F07D00] hover:bg-[#d96e00] text-white rounded-xl w-10 h-10 flex-shrink-0"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="sm:hidden mt-6 text-center">
          <Link
            href="/shop"
            className="inline-flex items-center gap-1 text-[#F07D00] hover:text-[#d96e00] font-semibold text-sm transition-colors"
          >
            সব দেখুন
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
