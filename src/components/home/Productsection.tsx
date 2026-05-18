"use client";

import Image from "next/image";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, ArrowRight } from "lucide-react";
import { useCart } from "../CartProvider";
const products = [
  {
    id: 1,
    name: "হিমসাগর আম (১ কেজি ফ্রী)",
    description:
      "আগে আম দেখবেন, খাবেন তারপর টাকা দিবেন।১০ কেজি অর্ডার করলে পাচ্ছেন ০১...",
    price: 1399,
    originalPrice: 1600,
    badge: "onsale",
    badgeColor: "bg-green-500",
    image:
      "https://images.unsplash.com/photo-1601493700631-2b16ec4b4716?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "গোপালভোগ + গোবিন্দভোগ মিক্স",
    description: "অর্ডার করলে ০১ কেজি আম ফ্রি",
    price: 1490,
    originalPrice: 1650,
    badge: "Mango",
    badgeColor: "bg-[#F07D00]",
    image:
      "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "গোবিন্দভোগ আম",
    description: "অর্ডার করলে ০১ কেজি আম ফ্রি",
    price: 1499,
    originalPrice: 1600,
    badge: "Mango",
    badgeColor: "bg-[#F07D00]",
    image:
      "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=400&h=400&fit=crop",
  },
  {
    id: 4,
    name: "গোপালভোগ আম",
    description: "মিষ্টি আম তবে সাইজ একটু ছোট",
    price: 1399,
    originalPrice: 1650,
    badge: "Mango",
    badgeColor: "bg-[#F07D00]",
    image:
      "https://images.unsplash.com/photo-1605027990121-cbae9e0642df?w=400&h=400&fit=crop",
  },
];

export default function ProductSection() {
  const { addItem } = useCart();

  return (
    <section className="py-12 md:py-16 bg-[#f0f1f3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
              সাতক্ষীরার সুমিষ্ট আম
            </h2>
            <p className="text-gray-500 text-sm md:text-base mt-1">
              সাতক্ষীরা জেলায় সবার আগে আম পরিপক্ব হওয়া শুরু হয়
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
          {products.map((product) => (
            <Card
              key={product.id}
              className="border-0 shadow-sm hover:shadow-lg transition-shadow duration-200 rounded-2xl bg-white overflow-hidden group"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
                <Badge
                  className={`absolute top-3 left-3 ${product.badgeColor} text-white text-xs font-medium px-2.5 py-1 rounded-md border-0 hover:${product.badgeColor}`}
                >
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
