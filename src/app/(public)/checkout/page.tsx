"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Minus, Plus, Trash2, Truck, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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

  const handleSubmit = async () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("অনুগ্রহ করে সব তথ্য পূরণ করুন");
      return;
    }

    try {
      clearCart();
      router.push("/thank-you");
    } catch (error) {
      console.error(error);
      alert("অর্ডার সম্পন্ন করা যায়নি!");
    }
  };

  if (items.length === 0) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <p className="mb-4 text-lg font-medium text-gray-500">
          আপনার কার্ট খালি
        </p>

        <Button
          onClick={() => router.push("/")}
          className="bg-[#F07D00] text-white hover:bg-[#d96e00]"
        >
          শপিং করুন
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="sticky top-0 z-40 border-b border-gray-100 bg-white">
        <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">চেকআউট</h1>

          <button
            onClick={() => router.back()}
            className="text-gray-400 transition-colors hover:text-gray-600"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-2xl space-y-6 px-4 py-6">
        <div>
          <h2 className="mb-3 text-base font-bold text-gray-900">
            অর্ডারের বিবরণ
          </h2>

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-3 rounded-xl border border-gray-100 bg-white p-4"
              >
                <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-semibold leading-snug text-gray-900">
                      {item.name}
                    </h4>

                    <button
                      onClick={() => removeItem(item.id)}
                      className="flex-shrink-0 text-gray-300 transition-colors hover:text-red-500"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center overflow-hidden rounded-lg border border-gray-200">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="flex h-8 w-8 items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>

                      <span className="flex h-8 w-8 items-center justify-center border-x border-gray-200 text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="flex h-8 w-8 items-center justify-center text-gray-500 hover:bg-gray-50"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <span className="font-bold text-[#F07D00]">
                      ৳{item.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <Label className="text-base font-bold text-gray-900">
            ডেলিভারি এরিয়া *
          </Label>

          <div className="mt-3 grid grid-cols-2 gap-3">
            <button
              onClick={() => setDeliveryArea("inside")}
              className={`rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all ${
                deliveryArea === "inside"
                  ? "border-[#F07D00] bg-orange-50 text-[#F07D00]"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
              }`}
            >
              ঢাকার ভেতরে (৳60)
            </button>

            <button
              onClick={() => setDeliveryArea("outside")}
              className={`rounded-xl border-2 px-4 py-3 text-sm font-semibold transition-all ${
                deliveryArea === "outside"
                  ? "border-[#F07D00] bg-orange-50 text-[#F07D00]"
                  : "border-gray-200 bg-white text-gray-600 hover:border-gray-300"
              }`}
            >
              ঢাকার বাইরে (৳80)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-xl border border-gray-100 bg-white p-3 text-center">
            <p className="mb-1 text-xs text-gray-400">সাবটোটাল:</p>
            <p className="text-sm font-bold text-gray-900">৳{totalPrice}</p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-xl border border-gray-100 bg-white p-3 text-center">
            <div className="mb-1 flex items-center gap-1 text-xs text-gray-400">
              <Truck className="h-3 w-3" />
              ডেলিভারি:
            </div>
            <p className="text-sm font-bold text-gray-900">৳{deliveryCharge}</p>
          </div>

          <div className="rounded-xl border border-teal-100 bg-teal-50 p-3 text-center">
            <p className="mb-1 text-xs text-teal-600">মোট:</p>
            <p className="text-sm font-bold text-teal-700">৳{grandTotal}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label
              htmlFor="name"
              className="mb-2 block text-sm font-bold text-gray-900"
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
              className="mb-2 block text-sm font-bold text-gray-900"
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
              className="mb-2 block text-sm font-bold text-gray-900"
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
              className="min-h-[90px] rounded-xl border-gray-200 text-sm placeholder:text-gray-400"
            />
          </div>

          <div>
            <Label
              htmlFor="note"
              className="mb-2 block text-sm font-bold text-gray-900"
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
              className="min-h-[70px] rounded-xl border-gray-200 text-sm placeholder:text-gray-400"
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-50 pb-6 pt-2">
          <Button
            onClick={handleSubmit}
            disabled={!formData.name || !formData.phone || !formData.address}
            className="flex h-14 w-full items-center justify-between rounded-2xl bg-teal-600 px-6 text-lg font-bold text-white hover:bg-teal-700 disabled:bg-gray-300"
          >
            <span>অর্ডার কনফার্ম করুন</span>

            <span className="rounded-xl bg-teal-700 px-4 py-1.5 text-base">
              ৳{grandTotal}
            </span>
          </Button>
        </div>
      </div>
    </div>
  );
}
