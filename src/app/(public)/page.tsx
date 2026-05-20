import BestProducts from "@/components/home/best-products";
import HeroSection from "@/components/home/HeroSection";
import ProductSection from "@/components/home/Productsection";
import ReviewSection from "@/components/home/Reviewsection";
import StatsSection from "@/components/home/Statssection";
import WhyChooseUs from "@/components/home/Whychooseus";
import React from "react";
import CheckoutPage from "./checkout/page";

export default function Homepage() {
  return (
    <div>
      <HeroSection />
      <BestProducts />
      <ProductSection />
      <WhyChooseUs />
      <StatsSection />
      <ReviewSection />
      <CheckoutPage />
    </div>
  );
}
