"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  CheckCircle2,
  Phone,
  MapPin,
  Package,
  Home,
  ShoppingBag,
} from "lucide-react";

const CONFETTI_COLORS = [
  "#F07D00",
  "#10B981",
  "#3B82F6",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

export default function ThankYouPage() {
  const [showConfetti, setShowConfetti] = useState(true);

  // generate a stable order id lazily to avoid calling setState inside an effect
  const [orderId] = useState<number>(() =>
    Math.floor(100000 + Math.random() * 900000),
  );

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        left: `${(i * 2.5 + ((i * 7) % 10)) % 100}%`,
        delay: `${(i * 0.05) % 2}s`,
        duration: `${2 + (i % 4)}s`,
        color: CONFETTI_COLORS[i % 6],
        rotation: `rotate(${(i * 47) % 360}deg)`,
      })),
    [],
  );

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white relative overflow-hidden">
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50">
          {confettiPieces.map((piece, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
              }}
            >
              <div
                className="w-2.5 h-2.5 rounded-sm"
                style={{
                  backgroundColor: piece.color,
                  transform: piece.rotation,
                }}
              />
            </div>
          ))}
        </div>
      )}

      <div className="max-w-lg mx-auto px-4 py-10 md:py-16">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-5 animate-bounce-once">
            <CheckCircle2 className="w-12 h-12 text-green-500" />
          </div>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            অর্ডার সফল হয়েছে! 🎉
          </h1>
          <p className="text-gray-500 text-sm md:text-base leading-relaxed">
            আপনার অর্ডারটি সফলভাবে গ্রহণ করা হয়েছে।
            <br />
            শীঘ্রই আমাদের টিম আপনার সাথে যোগাযোগ করবে।
          </p>
        </div>

        <Card className="border-0 shadow-md rounded-2xl mb-5 overflow-hidden">
          <div className="bg-[#F07D00] px-5 py-3">
            <p className="text-white font-semibold text-sm flex items-center gap-2">
              <Package className="w-4 h-4" />
              অর্ডার আইডি: #BG{orderId}
            </p>
          </div>
          <CardContent className="p-5 space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Package className="w-4 h-4 text-[#F07D00]" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">
                  অর্ডারের স্ট্যাটাস
                </p>
                <p className="font-semibold text-gray-900 text-sm">
                  অর্ডার কনফার্মেশন পেন্ডিং
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <Phone className="w-4 h-4 text-[#F07D00]" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">যোগাযোগ</p>
                <p className="font-semibold text-gray-900 text-sm">
                  আমরা শীঘ্রই ফোন করে কনফার্ম করবো
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                <MapPin className="w-4 h-4 text-[#F07D00]" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">ডেলিভারি</p>
                <p className="font-semibold text-gray-900 text-sm">
                  ২-৩ কর্মদিবসের মধ্যে পৌঁছে যাবে
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-sm rounded-2xl mb-8 bg-teal-50">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-teal-600 flex items-center justify-center flex-shrink-0">
              <Phone className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-teal-900 font-bold text-sm">
                কোনো সমস্যা হলে কল করুন
              </p>
              <a
                href="tel:01341299666"
                className="text-teal-700 font-extrabold text-lg hover:underline"
              >
                01341299666
              </a>
            </div>
          </CardContent>
        </Card>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            asChild
            className="flex-1 h-12 bg-[#F07D00] hover:bg-[#d96e00] text-white font-bold rounded-xl gap-2"
          >
            <Link href="/shop">
              <ShoppingBag className="w-4 h-4" />
              আরও শপিং করুন
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="flex-1 h-12 border-gray-200 text-gray-700 font-bold rounded-xl gap-2 hover:bg-gray-50"
          >
            <Link href="/">
              <Home className="w-4 h-4" />
              হোমে ফিরুন
            </Link>
          </Button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-10vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(105vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti-fall 3s ease-in forwards;
        }
        @keyframes bounce-once {
          0% {
            transform: scale(0);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
          }
          70% {
            transform: scale(0.9);
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-bounce-once {
          animation: bounce-once 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
