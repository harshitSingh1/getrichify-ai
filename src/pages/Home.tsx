import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Snowfall } from "@/components/Snowfall";
import { Sparkles, Gift, TreePine, Star, ArrowRight } from "lucide-react";
import capitalistCat from "@/assets/capitalist-cat.png";

function SantaBanner() {
  return (
    <div className="relative max-w-4xl mx-auto mb-8 isolate">
      <div className="absolute inset-0 -z-10 rounded-full bg-emerald-500/15 blur-3xl" />
      <svg aria-hidden="true" viewBox="0 0 360 180" className="relative z-10 mx-auto w-[min(82%,360px)] -mb-5 drop-shadow-lg">
        <g fill="#ffd478">
          <path d="M46 57l5 17 16 5-16 5-5 17-5-17-16-5 16-5zM301 89l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/>
          <circle cx="80" cy="110" r="4"/><circle cx="276" cy="52" r="4"/>
        </g>
        <path fill="#bc1837" d="M43 164Q68 114 180 117T317 164Z"/>
        <path fill="#fff6e5" d="M116 83Q83 113 113 133Q110 156 145 157Q180 194 215 157Q250 156 247 133Q277 113 244 83Z"/>
        <rect x="123" y="66" width="114" height="74" rx="36" fill="#ffbc90"/>
        <g fill="#f88476"><ellipse cx="144" cy="114" rx="11" ry="6"/><ellipse cx="216" cy="114" rx="11" ry="6"/></g>
        <circle cx="157" cy="101" r="5" fill="#371d28"/>
        <path d="M195 103q7-9 15-2" stroke="#371d28" strokeWidth="5" fill="none" strokeLinecap="round"/>
        <ellipse cx="180" cy="133" rx="14" ry="12" fill="#802333"/>
        <path fill="white" d="M180 116C150 101 152 131 127 124Q149 151 180 129Q211 151 233 124C208 131 210 101 180 116"/>
        <ellipse cx="180" cy="116" rx="13" ry="9" fill="#f06b5d"/>
        <path fill="#ef3348" d="M113 73Q123 -8 217 9Q261 13 266 65L224 39L242 78Z"/>
        <path fill="#be1939" d="M225 39L205 77L241 77Z"/>
        <g fill="white">
          <rect x="107" y="62" width="145" height="25" rx="13"/>
          <circle cx="265" cy="68" r="17"/>
        </g>
        {[0, 1].map(side => (
          <g key={side} transform={side ? "translate(360 0) scale(-1 1)" : undefined}>
            <rect x="53" y="133" width="39" height="27" rx="12" fill="#fff5df"/>
            <path d="M47 168C38 135 80 133 84 149C99 136 108 161 85 166Q80 181 59 178Z" fill="#e62c45" stroke="#991b36" strokeWidth="3"/>
          </g>
        ))}
      </svg>
      <h1 className="relative rounded-[1.5rem] border-4 border-amber-300 bg-[#fff3d8] py-7 px-2 text-[clamp(1.45rem,6.6vw,4.8rem)] leading-[1.04] tracking-tight font-black text-[#093e36] shadow-[0_7px_0_#ba7129,0_22px_48px_#0005]">
        Turn Your Ideas Into{" "}
        <span className="block text-[#bd1c39]">Billion Dollar Startups</span>
      </h1>
    </div>
  );
}

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen relative overflow-hidden">
      <Snowfall />

      <div className="relative z-10 container mx-auto px-4 pt-24 pb-20">
        <div className="max-w-6xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20 animate-slide-in">
            <SantaBanner />
            <p className="text-lg md:text-xl text-muted-foreground mb-7 max-w-xl mx-auto leading-relaxed">
              Give Santa your wildest idea. Get a startup pitch so convincing, even the elves might invest.
            </p>
            <Button
              onClick={() => navigate("/chat")}
              size="lg"
              className="text-lg px-10 py-7 rounded-xl bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-glow font-bold group"
            >
              <Gift className="w-5 h-5 mr-2 group-hover:animate-bounce" />
              Unwrap Your Fortune
              <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Features Section */}
          <div className="grid md:grid-cols-3 gap-6 mb-20">
            <div className="festive-card group hover:border-christmas-red/40 hover:shadow-glow">
              <div className="w-14 h-14 rounded-xl bg-christmas-red/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="w-7 h-7 text-christmas-gold" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-christmas-snow">AI-Powered Ideas</h3>
              <p className="text-muted-foreground">
                Get instant, hilarious startup pitches with valuations that'll make you laugh
              </p>
            </div>
            <div className="festive-card group hover:border-christmas-green/40 hover:shadow-green">
              <div className="w-14 h-14 rounded-xl bg-christmas-green/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <TreePine className="w-7 h-7 text-christmas-green-light" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-christmas-snow">Track Your Progress</h3>
              <p className="text-muted-foreground">
                View your personal "patch notes" as you level up in the startup game
              </p>
            </div>
            <div className="festive-card group hover:border-christmas-gold/40 hover:shadow-gold">
              <div className="w-14 h-14 rounded-xl bg-christmas-gold/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Gift className="w-7 h-7 text-christmas-gold" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-christmas-snow">Destiny Wheel</h3>
              <p className="text-muted-foreground">
                Spin to discover your billion-dollar fate with our fortune wheel
              </p>
            </div>
          </div>

          {/* Mission Statement with Mascot */}
          <div className="festive-card flex flex-col md:flex-row items-center gap-8 p-8 md:p-12">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-primary rounded-full opacity-20 blur-xl animate-glow-pulse" />
              <img
                src={capitalistCat}
                alt="Capitalist Cat - Your Financial Advisor"
                className="w-40 h-40 object-contain animate-float relative z-10"
              />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl md:text-3xl font-bold mb-4 gradient-text">Meet Your Success Partner</h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                GetRichify transforms ordinary ideas into extraordinary opportunities. Whether you're brainstorming your next venture or just exploring possibilities, our AI turns your thoughts into compelling business concepts with a twist of humor. Because the best ideas often start with a laugh.
              </p>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-20 pt-10 border-t border-christmas-snow/10">
            <div className="text-center space-y-4">
              <div className="flex items-center justify-center gap-2 text-christmas-gold">
                <Star className="w-4 h-4 animate-twinkle" />
                <span className="font-medium">Made with holiday spirit</span>
                <Star className="w-4 h-4 animate-twinkle" style={{ animationDelay: "0.5s" }} />
              </div>
              <p className="text-sm text-muted-foreground">
                Disclaimer: GetRichify is for entertainment and brainstorming purposes. Actual results may vary wildly.
              </p>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
