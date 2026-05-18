"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Minus, Plus, Trash2, Truck, X } from "lucide-react";
import { useCart } from "@/components/CartProvider";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, updateQuantity, removeItem, totalPrice, clearCart } =
    useCart();
  const [deliveryArea, setDeliveryArea] = useState<"inside" | "outside">(
    "inside",
  );
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const deliveryCharge = deliveryArea === "inside" ? 60 : 80;
  const grandTotal = totalPrice + deliveryCharge;

  const handleSubmit = () => {
    // Handle order submission
    alert("অর্ডার সফলভাবে সম্পন্ন হয়েছে!");
    clearCart();
    router.push("/");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <p className="text-gray-500 text-lg font-medium mb-4">
          আপনার কার্ট খালি
        </p>
        <Button
          onClick={() => router.push("/")}
          className="bg-[#F07D00] hover:bg-[#d96e00] text-white"
        >
          শপিং করুন
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-xl font-bold text-gray-900">চেকআউট</h1>
          <button
            onClick={() => router.back()}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Order Details */}
        <div>
          <h2 className="font-bold text-gray-900 text-base mb-3">
            অর্ডারের বিবরণ
          </h2>
          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl border border-gray-100 p-4 flex gap-3"
              >
                <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-semibold text-gray-900 text-sm leading-snug">
                      {item.name}
                    </h4>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 h-8 flex items-center justify-center text-sm font-semibold border-x border-gray-200">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="w-8 h-8 flex items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-[#F07D00] font-bold">
                      ৳{item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Area */}
        <div>
          <Label className="font-bold text-gray-900 text-base">
            ডেলিভারি এরিয়া *
          </Label>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <button
              onClick={() => setDeliveryArea("inside")}
              className={`py-3 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${
                deliveryArea === "inside"
                  ? "border-[#F07D00] text-[#F07D00] bg-orange-50"
                  : "border-gray-200 text-gray-600 bg-white hover:border-gray-300"
              }`}
            >
              ঢাকার ভেতরে (৳{60})
            </button>
            <button
              onClick={() => setDeliveryArea("outside")}
              className={`py-3 px-4 rounded-xl border-2 font-semibold text-sm transition-all ${
                deliveryArea === "outside"
                  ? "border-[#F07D00] text-[#F07D00] bg-orange-50"
                  : "border-gray-200 text-gray-600 bg-white hover:border-gray-300"
              }`}
            >
              ঢাকার বাইরে (৳{80})
            </button>
          </div>
        </div>

        {/* Price Summary */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl border border-gray-100 p-3 text-center">
            <p className="text-gray-400 text-xs mb-1">সাবটোটাল:</p>
            <p className="font-bold text-gray-900 text-sm">৳{totalPrice}</p>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 p-3 text-center flex flex-col items-center justify-center">
            <div className="flex items-center gap-1 text-gray-400 text-xs mb-1">
              <Truck className="w-3 h-3" />
              ডেলিভারি:
            </div>
            <p className="font-bold text-gray-900 text-sm">৳{deliveryCharge}</p>
          </div>
          <div className="bg-teal-50 rounded-xl border border-teal-100 p-3 text-center">
            <p className="text-teal-600 text-xs mb-1">মোট:</p>
            <p className="font-bold text-teal-700 text-sm">৳{grandTotal}</p>
          </div>
        </div>

        {/* Customer Info Form */}
        <div className="space-y-4">
          <div>
            <Label
              htmlFor="name"
              className="font-bold text-gray-900 text-sm mb-2 block"
            >
              আপনার নাম *
            </Label>
            <Input
              id="name"
              placeholder="যেমন: আব্দুর রহিম"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="h-12 rounded-xl border-gray-200 text-sm placeholder:text-gray-400"
            />
          </div>

          <div>
            <Label
              htmlFor="phone"
              className="font-bold text-gray-900 text-sm mb-2 block"
            >
              মোবাইল নম্বর *
            </Label>
            <Input
              id="phone"
              placeholder="01XXX-XXXXXX"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              className="h-12 rounded-xl border-gray-200 text-sm placeholder:text-gray-400"
            />
          </div>

          <div>
            <Label
              htmlFor="address"
              className="font-bold text-gray-900 text-sm mb-2 block"
            >
              সম্পূর্ণ ঠিকানা *
            </Label>
            <Textarea
              id="address"
              placeholder="বাড়ি নং, রাস্তা, এলাকা, জেলা"
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              className="rounded-xl border-gray-200 text-sm placeholder:text-gray-400 min-h-[90px]"
            />
          </div>

          <div>
            <Label
              htmlFor="note"
              className="font-bold text-gray-900 text-sm mb-2 block"
            >
              অতিরিক্ত নোট (ঐচ্ছিক)
            </Label>
            <Textarea
              id="note"
              placeholder="অতিরিক্ত কোনো নির্দেশনা থাকলে লিখুন..."
              value={formData.note}
              onChange={(e) =>
                setFormData({ ...formData, note: e.target.value })
              }
              className="rounded-xl border-gray-200 text-sm placeholder:text-gray-400 min-h-[70px]"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="sticky bottom-0 bg-gray-50 pt-2 pb-6">
          <Button
            onClick={handleSubmit}
            disabled={!formData.name || !formData.phone || !formData.address}
            className="w-full h-14 bg-teal-600 hover:bg-teal-700 disabled:bg-gray-300 text-white font-bold text-lg rounded-2xl flex items-center justify-between px-6"
          >
            <span>অর্ডার কনফার্ম করুন</span>
            <span className="bg-teal-700 px-4 py-1.5 rounded-xl text-base">
              ৳{grandTotal}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
