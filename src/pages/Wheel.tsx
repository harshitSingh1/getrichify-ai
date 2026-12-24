import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Snowfall } from "@/components/Snowfall";
import { Gift, Star, Sparkles } from "lucide-react";

const fates = [
  "You'll sell gifts to elves 🎁🧝",
  "Your tears become snowflakes ❄️😢",
  "HolidayPay: Pay rent with cookies 🍪💰",
  "SleighShare.ai - IPO instantly 🛷📈",
  "Your joy generates electricity ⚡🎄",
  "Santa's emotional support human 🤗🎅",
  "Startup selling carrots to reindeer 🥕🦌",
  "Monetize your gift wrapping ⏰💸",
  "Dating app for snowmen ⛄❤️",
  "Sell bottled holiday cheer 🍾✨",
  "Uber for present delivery 🎁🚗",
  "LinkedIn for North Pole workers 🧝💼",
  "Therapy sessions for ornaments 🎄💭",
  "Gym membership for gingerbread men 🏃💪",
  "You sell bottled fog. Investors love the cloud strategy. 🌫️",
  "Your Maggi delivery startup promises two minutes. It’s been six months. 🍜",
  "Santa buys your cookie app. You accept all cookies. 🍪",
  "Your AI replaces you and immediately asks for a raise. 🤖",
  "You launch a gym for founders. Everyone skips leg day to pitch. 🏋️",
  "Your first paying customer is Mum. She wants 51%. 👑",
];

export default function Wheel() {
  const [winner, setWinner] = useState<number | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const resultRef = useRef<HTMLDivElement>(null);
  const sector = 360 / fates.length;
  const result = !spinning && winner !== null ? fates[winner] : null;

  useEffect(() => {
    if (result) {
      resultRef.current?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        block: "nearest",
      });
    }
  }, [result]);

  const spin = () => {
    if (spinning) return;
    const index = Math.floor(Math.random() * fates.length);
    setWinner(index);
    setSpinning(true);
    // Sector zero starts centered under the stationary pointer.
    setRotation(previous => previous + 6 * 360 + (360 - index * sector - previous % 360 + 360) % 360);
  };

  return (
    <div className="min-h-screen relative pt-20">
      <Snowfall />

      <div className="relative z-10 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-12 animate-slide-in">
            <h1 className="page-heading gradient-text christmas-glow mb-4">
              Destiny Wheel
            </h1>
            <p className="text-lg text-muted-foreground">
              Spin the wheel to discover your entrepreneurial fate
            </p>
          </div>

          {/* Wheel */}
          <div className="mb-12 flex justify-center relative">
            {/* Pointer - Christmas tree style */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
              <div className="relative">
                <div className="w-0 h-0 border-l-[20px] border-l-transparent border-r-[20px] border-r-transparent border-t-[40px] border-t-christmas-gold drop-shadow-lg" />
                <Star className="absolute -top-2 left-1/2 -translate-x-1/2 w-6 h-6 text-christmas-gold animate-twinkle" />
              </div>
            </div>
            
            <div className="relative">
              {/* Outer glow ring */}
              <div className="absolute -inset-4 rounded-full bg-gradient-to-r from-christmas-red via-christmas-gold to-christmas-green opacity-30 blur-xl animate-glow-pulse" />
              
              <div
                aria-hidden="true"
                onTransitionEnd={event => {
                  if (event.target === event.currentTarget && event.propertyName === "transform") {
                    setSpinning(false);
                  }
                }}
                className="relative w-[min(80vw,24rem)] aspect-square rounded-full border-8 border-christmas-gold overflow-hidden transition-transform duration-[4600ms] ease-[cubic-bezier(.15,.65,.12,1)] motion-reduce:duration-[1ms]"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  background: `repeating-conic-gradient(from ${-sector / 2}deg, #b32040 0 ${sector - .5}deg, #ffe0a0 0 ${sector}deg, #076354 0 ${2 * sector - .5}deg, #ffe0a0 0 ${2 * sector}deg)`,
                  boxShadow: "0 0 40px hsl(var(--christmas-gold) / 0.3), inset 0 0 60px hsl(var(--christmas-midnight) / 0.5)",
                }}
              >
                {fates.map((fate, i) => (
                  <span
                    key={fate}
                    className="absolute inset-0 pt-[10%] text-white font-extrabold text-lg sm:text-xl drop-shadow-md"
                    style={{ transform: `rotate(${i * sector}deg)` }}
                  >
                    {i + 1}
                  </span>
                ))}
                
                {/* Center circle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 rounded-full bg-gradient-gold border-4 border-christmas-snow flex items-center justify-center shadow-gold">
                  <Gift className="w-8 h-8 text-christmas-midnight" />
                </div>
              </div>
            </div>
          </div>

          {/* Spin Button */}
          <Button
            onClick={spin}
            disabled={spinning}
            size="lg"
            className="text-xl px-12 py-7 rounded-xl bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-glow font-bold mb-12 group"
          >
            <Sparkles className="w-6 h-6 mr-2 group-hover:animate-twinkle" />
            {spinning ? "Spinning..." : "Spin the Wheel"}
          </Button>

          {/* Result */}
          {result && (
            <Card ref={resultRef} role="status" className="scroll-mb-16 festive-card border-christmas-gold/50 shadow-gold p-8 motion-safe:animate-pop-in">
              <h2 className="text-2xl font-bold mb-4 text-christmas-gold flex items-center justify-center gap-2">
                <Star className="w-6 h-6 animate-twinkle" />
                Your Destiny
                <Star className="w-6 h-6 animate-twinkle" style={{ animationDelay: "0.5s" }} />
              </h2>
              <p className="text-3xl font-bold gradient-text mb-4">#{Number(winner) + 1} · {result}</p>
              <p className="text-muted-foreground">
                Time to make it a reality
              </p>
            </Card>
          )}

          {/* All Possible Fates */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6 text-christmas-snow flex items-center justify-center gap-2">
              <Gift className="w-6 h-6 text-christmas-gold" />
              All Possible Gifts of Fate
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {fates.map((fate, i) => (
                <Card
                  key={i}
                  className="festive-card p-4 hover:border-christmas-gold/40 transition-all duration-300"
                >
                  <p className="font-medium text-christmas-snow"><strong className="text-christmas-gold mr-2">{i + 1}.</strong>{fate}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
