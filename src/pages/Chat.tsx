import { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Snowfall } from "@/components/Snowfall";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { getBackendClient } from "@/lib/backendClient";
import { toast } from "sonner";
import { Send, Volume2, VolumeX, Sparkles, Gift } from "lucide-react";
import { useMusic } from "@/context/MusicContext";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const updates = [
  "🍳 Something’s cooking…",
  "🍜 Adding Maggi masala…",
  "📞 Contacting Elon Musk…",
  "📵 Straight to voicemail. Calling Santa…",
  "📈 Stretching the revenue graph…",
  "🦄 Teaching a horse to pitch as a unicorn…",
];

function PitchLoader() {
  const [step, setStep] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(() => setStep(i => (i + 1) % updates.length), 2200);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div role="status" className="flex items-center gap-3 w-fit rounded-2xl border border-christmas-green/30 bg-christmas-green/20 p-4">
      <Sparkles className="shrink-0 text-christmas-gold motion-safe:animate-pulse" />
      <span key={step} className="motion-safe:animate-pop-in">{updates[step]}</span>
    </div>
  );
}

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { isMuted, toggleMute } = useMusic();
  const [shake, setShake] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Load chat history from localStorage
    const saved = localStorage.getItem("getrichify-chat");
    if (saved) {
      setMessages(JSON.parse(saved));
    }

    // Initialize notification chime audio
    audioRef.current = new Audio("/jingle_bell1.mp3");
  }, []);


  useEffect(() => {
    // Save chat history
    if (messages.length > 0) {
      localStorage.setItem("getrichify-chat", JSON.stringify(messages));
    }
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const generatePatchNotes = (userMessage: string) => {
    const actions = JSON.parse(localStorage.getItem("getrichify-actions") || "0");
    localStorage.setItem("getrichify-actions", JSON.stringify(actions + 1));

    const patches = {
      buffs: [
        `Entrepreneurial Delusion +${Math.floor(Math.random() * 50)}%`,
        `Coffee Absorption +${Math.floor(Math.random() * 30)}%`,
        `Hustle Mode Duration +${Math.floor(Math.random() * 20)} minutes`,
      ],
      nerfs: [
        `Bank Balance -₹${Math.floor(Math.random() * 500)}`,
        `Sleep Quality -${Math.floor(Math.random() * 40)}%`,
        `Social Life -${Math.floor(Math.random() * 60)}%`,
      ],
      bugFixes: [
        "Stopped stalking ex's Instagram at 2 AM",
        "Fixed bug where you think you can change the world",
        "Removed tendency to check startup news 50 times a day",
      ],
      newFeatures: [
        "Unlocked: Founder Mode",
        "Added: Resistance to Bad Financial Decisions",
        "New Skill: Monetizing Everything",
      ],
    };

    const currentPatches = JSON.parse(localStorage.getItem("getrichify-patches") || "[]");
    currentPatches.unshift({
      timestamp: Date.now(),
      ...patches,
    });
    localStorage.setItem("getrichify-patches", JSON.stringify(currentPatches.slice(0, 10)));
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Easter eggs
    const lowerInput = input.toLowerCase();
    if (lowerInput.includes("sad")) {
      toast.success("💡 Monetize that sadness! Tears.io - The social network for crying!");
    } else if (lowerInput.includes("broke")) {
      toast.success("💪 Perfect! You're ready to hustle harder!");
    }

    try {
      const supabase = getBackendClient();
      const { data, error } = await supabase.functions.invoke("chat", {
        body: { messages: [...messages, userMessage] },
      });

      if (error) throw error;

      const aiMessage: Message = { role: "assistant", content: data.message };
      setMessages((prev) => [...prev, aiMessage]);

      // Effects
      if (!isMuted && audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play().catch(console.error);
      }
      setShake(true);
      setTimeout(() => setShake(false), 500);

      generatePatchNotes(input);

      // Flash effect with festive color
      const flash = document.createElement("div");
      flash.className = "fixed inset-0 bg-christmas-gold opacity-20 pointer-events-none z-50";
      document.body.appendChild(flash);
      setTimeout(() => flash.remove(), 100);
    } catch (error: unknown) {
      console.error("Chat error:", error);
      const msg = error instanceof Error ? error.message : "Failed to generate response";
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative pt-20">
      <Snowfall />

      <div className={`relative z-10 container mx-auto px-4 py-8 ${shake ? "animate-shake" : ""}`}>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="page-heading gradient-text christmas-glow mb-4">
              AI Startup Generator
            </h1>
            <div className="inline-flex items-center gap-2 bg-christmas-green/20 px-5 py-2 rounded-full border border-christmas-green/30">
              <Sparkles className="w-4 h-4 text-christmas-gold animate-twinkle" />
              <span className="font-semibold text-sm text-christmas-snow">Santa's Workshop Online</span>
            </div>
          </div>

          {/* Sound Toggle */}
          <div className="flex items-center justify-center gap-3 mb-6">
            <Switch
              checked={!isMuted}
              onCheckedChange={toggleMute}
              id="sound"
            />
            <Label htmlFor="sound" className="text-lg font-bold cursor-pointer flex items-center gap-2">
              {!isMuted ? <Volume2 className="w-5 h-5 text-christmas-gold animate-pulse" /> : <VolumeX className="w-5 h-5 text-muted-foreground" />}
              <span className="text-christmas-snow">Jingle Bells Music {!isMuted ? "(On)" : "(Muted)"}</span>
            </Label>
          </div>


          {/* Messages */}
          <Card className="chat-scroll frosted-glass p-6 mb-6 min-h-[500px] max-h-[600px] overflow-y-auto">
            {messages.length === 0 ? (
              <div className="text-center text-muted-foreground py-20">
                <Gift className="w-16 h-16 mx-auto mb-4 text-christmas-gold animate-float" />
                <p className="text-lg mb-2 text-christmas-snow">Share any idea, concept, or random thought</p>
                <p className="text-sm">Our AI elf will transform it into a hilarious startup pitch</p>
              </div>
            ) : (
              <div className="space-y-4">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-pop-in`}
                  >
                    <div
                      className={`max-w-[80%] p-4 rounded-2xl ${
                        msg.role === "user"
                          ? "bg-christmas-red/20 border border-christmas-red/30 text-christmas-snow"
                          : "bg-gradient-to-br from-christmas-green/30 to-christmas-pine/30 border border-christmas-green/30 text-christmas-snow shadow-green"
                      }`}
                    >
                      <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                    </div>
                  </div>
                ))}
                {isLoading && <PitchLoader />}
                <div ref={messagesEndRef} />
              </div>
            )}
          </Card>

          {/* Input */}
          <div className="flex gap-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Share any idea or thought..."
              className="flex-1 py-6 bg-card/50 backdrop-blur border-christmas-snow/20 focus:border-christmas-gold rounded-xl text-christmas-snow placeholder:text-muted-foreground"
              disabled={isLoading}
            />
            <Button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              size="lg"
              className="px-8 bg-gradient-primary hover:scale-105 transition-all duration-300 shadow-glow rounded-xl"
            >
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
