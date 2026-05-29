"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Phone, Mic, BarChart3, MessageSquare, User, Home,
  Shield, Zap, Globe, Volume2, Play, Pause, Star, Settings,
  Bell, HelpCircle, ChevronRight, ChevronLeft, Send,
  Sparkles, Bot, Users, FileText, Brain, Layers, ArrowUpRight,
  Heart, Clock, CheckCircle2, Award, Lock, Headphones,
  Radio, Sliders, Search, Copy, Bookmark, Share2,
  ImageIcon, Camera, Paperclip, Smile, PlusCircle,
  ThumbsUp, Flag, MoreHorizontal, LogOut, CreditCard,
  Languages, MicOff, PhoneOutgoing, PhoneIncoming,
  TrendingUp, CircleDot, MessageCircle, AtSign,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import Image from "next/image";

// ==================== TYPES ====================
type Screen = "login" | "home" | "services" | "analytics" | "community" | "profile";

// ==================== MOCK DATA ====================
const userSession = {
  name: "Alex",
  plan: "Pro",
  callsRemaining: 847,
  totalCalls: 1203,
  voiceCredits: 24,
  joinDate: "Jan 2026",
};

const recentActivity = [
  { id: 1, type: "call", title: "Customer support call", duration: "4m 32s", time: "2h ago", sentiment: "positive" },
  { id: 2, type: "voice", title: "Generated marketing voiceover", duration: "1m 12s", time: "5h ago", sentiment: "neutral" },
  { id: 3, type: "clone", title: "Cloned voice: Alex-Professional", duration: "30s sample", time: "1d ago", sentiment: "positive" },
  { id: 4, type: "call", title: "Lead qualification: TechCorp", duration: "6m 18s", time: "2d ago", sentiment: "positive" },
  { id: 5, type: "voice", title: "E-learning narration (Hindi)", duration: "3m 45s", time: "3d ago", sentiment: "neutral" },
];

const suggestions = [
  { id: 1, title: "Try Bengali Voice Agent", desc: "Reach 230M+ Bengali speakers with our new vernacular model", icon: Languages, tag: "New" },
  { id: 2, title: "Upgrade Your Plan", desc: "Get 2x voice credits and priority processing on Scale plan", icon: Zap, tag: "Save" },
  { id: 3, title: "Clone More Voices", desc: "You've used 3 of 5 clone slots. Add professional narrators", icon: Mic, tag: "Popular" },
  { id: 4, title: "API Integration", desc: "Connect your CRM with n8n nodes for automated workflows", icon: Brain, tag: "Power" },
];

const services = [
  { id: 1, name: "AI Voice Agents", desc: "Deploy intelligent voice bots for calls, support & lead gen with sub-300ms response", icon: Bot, color: "from-vocal-purple to-vocal-blue", features: ["Real-time conversations", "12+ languages", "CRM integrations"] },
  { id: 2, name: "Text-to-Speech", desc: "Convert any text to natural, human-like speech in seconds", icon: Volume2, color: "from-vocal-blue to-blue-500", features: ["300+ voices", "SRT captions", "WAV/MP3 export"] },
  { id: 3, name: "Voice Cloning", desc: "Create a digital replica of any voice from a 30-second sample", icon: Mic, color: "from-violet-500 to-vocal-purple", features: ["30s sample needed", "Encrypted & private", "Commercial license"] },
  { id: 4, name: "Audio Studio", desc: "Professional audio effects — EQ, compression, noise gate & reverb", icon: Sliders, color: "from-emerald-500 to-teal-500", features: ["Browser-based", "No upload needed", "Real-time processing"] },
];

const testimonials = [
  { id: 1, name: "Rajesh Mehta", role: "CEO, QuickServe Retail", text: "VocalLabs reduced our customer call handling from 6 minutes to 2.5 minutes. The Hindi voice agent handles 400+ daily calls flawlessly.", rating: 5, avatar: "RM" },
  { id: 2, name: "Priya Nair", role: "Marketing Lead, MediaWave", text: "The voice cloning feature is incredible. I cloned my voice in 30 seconds and now generate all my video voiceovers automatically.", rating: 5, avatar: "PN" },
  { id: 3, name: "Amit Desai", role: "CTO, FinServ Solutions", text: "Sub-300ms latency is real. Our collection calls increased recovery rates by 34% since switching to VocalLabs AI agents.", rating: 5, avatar: "AD" },
  { id: 4, name: "Sneha Kapoor", role: "Content Creator", text: "Best TTS tool for Indian languages. The Tamil and Telugu voices sound incredibly natural. My YouTube channel grew 3x.", rating: 4, avatar: "SK" },
];

const communityMessages = [
  { id: 1, user: "Vikram S.", avatar: "VS", text: "Just deployed a Bengali voice agent for my Kolkata store. Works great! Anyone else tried regional languages?", time: "12m", likes: 14, replies: 3 },
  { id: 2, user: "Ananya K.", avatar: "AK", text: "The new voice cloning update is phenomenal. Cloned my voice in one take!", time: "28m", likes: 23, replies: 7 },
  { id: 3, user: "Rohan P.", avatar: "RP", text: "Tip: Use the n8n integration with HubSpot — automated our entire lead qualification pipeline.", time: "1h", likes: 31, replies: 12 },
  { id: 4, user: "Meera J.", avatar: "MJ", text: "Is there a way to adjust emotion in longer scripts? My 10-minute narration sounds flat at the end.", time: "2h", likes: 8, replies: 5 },
  { id: 5, user: "Dev Team", avatar: "DT", text: "Exciting news: We just added Kannada and Malayalam support! Try them out and share feedback.", time: "3h", likes: 56, replies: 22, isOfficial: true },
];

const discussionHistory = [
  { id: 1, title: "Sales inquiry follow-up", date: "Today, 10:30 AM", messages: 8, agent: "Sales Bot", status: "resolved" },
  { id: 2, title: "Product return request", date: "Today, 9:15 AM", messages: 12, agent: "Support Bot", status: "resolved" },
  { id: 3, title: "Payment issue discussion", date: "Yesterday, 4:45 PM", messages: 15, agent: "Support Bot", status: "pending" },
  { id: 4, title: "New feature demo walkthrough", date: "Yesterday, 11:00 AM", messages: 6, agent: "Sales Bot", status: "resolved" },
  { id: 5, title: "Contract renewal negotiation", date: "2 days ago", messages: 22, agent: "Sales Bot", status: "in-progress" },
];

// ==================== STATUS BAR ====================
function StatusBar() {
  return (
    <div className="flex items-center justify-between px-8 pt-3 pb-1 h-[54px] shrink-0 relative z-40">
      <span className="text-[13px] font-semibold text-white">9:41</span>
      <div className="flex items-center gap-1">
        <svg className="w-4 h-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
          <path d="M5 12.55a11 11 0 0 1 14.08 0" /><path d="M1.42 9a16 16 0 0 1 21.16 0" /><path d="M8.53 16.11a6 6 0 0 1 6.95 0" /><line x1="12" y1="20" x2="12.01" y2="20" />
        </svg>
        <svg className="w-[22px] h-[12px] text-white" viewBox="0 0 28 14" fill="none" stroke="currentColor" strokeWidth="1.5">
          <rect x="1" y="1" width="22" height="12" rx="3" /><rect x="24" y="4" width="3" height="6" rx="1" fill="currentColor" /><rect x="3" y="3" width="16" height="8" rx="1.5" fill="#10B981" />
        </svg>
      </div>
    </div>
  );
}

// ==================== BOTTOM NAV ====================
function BottomNav({ active, onNav }: { active: Screen; onNav: (s: Screen) => void }) {
  const tabs: { id: Screen; icon: typeof Home; label: string }[] = [
    { id: "home", icon: Home, label: "Home" },
    { id: "services", icon: Sparkles, label: "Services" },
    { id: "analytics", icon: Clock, label: "History" },
    { id: "community", icon: MessageCircle, label: "Community" },
    { id: "profile", icon: User, label: "Profile" },
  ];

  return (
    <div className="shrink-0 bg-[#020617]/95 backdrop-blur-2xl border-t border-white/[0.04] safe-bottom">
      <div className="flex items-center justify-around px-1 pt-1.5 pb-2">
        {tabs.map((t) => {
          const isActive = active === t.id;
          return (
            <button key={t.id} onClick={() => onNav(t.id)}
              className={`flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-2xl transition-all duration-200 ${isActive ? "" : "opacity-50 hover:opacity-70"}`}>
              <div className={`p-1 rounded-xl transition-all duration-200 ${isActive ? "bg-vocal-purple/15" : ""}`}>
                <t.icon className={`w-[20px] h-[20px] transition-colors duration-200 ${isActive ? "text-vocal-purple" : "text-slate-400"}`} strokeWidth={isActive ? 2.2 : 1.8} />
              </div>
              <span className={`text-[10px] font-medium leading-none ${isActive ? "text-vocal-purple" : "text-slate-500"}`}>{t.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ==================== LOGIN SCREEN ====================
function LoginScreen({ onLogin }: { onLogin: () => void }) {
  const [step, setStep] = useState<"welcome" | "phone">("welcome");

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-[-80px] left-[-60px] w-[300px] h-[300px] rounded-full bg-vocal-purple/[0.07] blur-[100px]" />
        <div className="absolute bottom-[100px] right-[-40px] w-[250px] h-[250px] rounded-full bg-vocal-blue/[0.07] blur-[90px]" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 relative z-10">
        {/* Logo */}
        <div className="animate-fade-up">
          <Image src="/vocallabs_logo_original.png" alt="VocalLabs AI" width={180} height={54} className="h-[54px] w-auto" priority />
        </div>

        <div className="mt-4 animate-fade-up delay-1">
          <h1 className="text-[22px] font-bold text-white text-center tracking-tight">Voice Intelligence<br />in Your Pocket</h1>
          <p className="text-[13px] text-slate-400 text-center mt-2 leading-relaxed">AI voice agents, text-to-speech & voice cloning — all in one platform</p>
        </div>

        {step === "welcome" ? (
          <div className="w-full mt-10 space-y-3 animate-fade-up delay-2">
            <button onClick={() => setStep("phone")} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-vocal-purple to-vocal-blue text-white text-[14px] font-semibold active:scale-[0.98] transition-transform shadow-lg shadow-vocal-purple/20">
              Get Started
            </button>
            <button className="w-full py-3.5 rounded-2xl bg-white/[0.06] border border-white/[0.08] text-white text-[14px] font-medium active:scale-[0.98] transition-transform">
              I already have an account
            </button>
          </div>
        ) : (
          <div className="w-full mt-8 space-y-4 animate-fade-up">
            <div className="relative">
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input type="tel" placeholder="+91 Enter your phone number" defaultValue="+91 98765 43210"
                className="vocal-input pl-11 text-[14px]" />
            </div>
            <button onClick={onLogin} className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-vocal-purple to-vocal-blue text-white text-[14px] font-semibold active:scale-[0.98] transition-transform shadow-lg shadow-vocal-purple/20">
              Continue with OTP
            </button>
            <p className="text-center text-[11px] text-slate-500">
              By continuing, you agree to our <span className="text-vocal-purple">Terms</span> & <span className="text-vocal-purple">Privacy Policy</span>
            </p>
          </div>
        )}

        {/* Trust badges */}
        <div className="flex items-center gap-4 mt-10 animate-fade-up delay-3">
          <TrustBadge icon={Shield} label="ISO 27001" />
          <TrustBadge icon={Lock} label="GDPR" />
          <TrustBadge icon={CheckCircle2} label="VAPT" />
        </div>
      </div>
    </div>
  );
}

function TrustBadge({ icon: Icon, label }: { icon: typeof Shield; label: string }) {
  return (
    <div className="flex items-center gap-1.5 opacity-40">
      <Icon className="w-3 h-3 text-slate-400" />
      <span className="text-[10px] text-slate-500 font-medium">{label}</span>
    </div>
  );
}

// ==================== HOME SCREEN ====================
function HomeScreen({ onNav }: { onNav: (s: Screen) => void }) {
  return (
    <div className="flex-1 overflow-y-auto scroll-x-hide pb-4">
      {/* Header */}
      <div className="px-5 pt-1 pb-4 flex items-center justify-between">
        <div>
          <p className="text-[12px] text-slate-500">Good morning,</p>
          <h2 className="text-[17px] font-bold text-white">{userSession.name} 👋</h2>
        </div>
        <div className="flex items-center gap-2.5">
          <button className="relative p-2 rounded-xl bg-vocal-card border border-vocal-border-subtle">
            <Bell className="w-[18px] h-[18px] text-slate-400" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-vocal-purple rounded-full" />
          </button>
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-vocal-purple to-vocal-blue flex items-center justify-center">
            <span className="text-[11px] font-bold text-white">{userSession.name[0]}</span>
          </div>
        </div>
      </div>

      {/* Usage Card */}
      <div className="mx-5 p-4 rounded-2xl bg-gradient-to-br from-vocal-purple/20 via-vocal-blue/10 to-transparent border border-vocal-purple/15">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge className="bg-vocal-purple/20 text-vocal-purple border-vocal-purple/25 text-[10px] font-semibold">{userSession.plan} Plan</Badge>
            <span className="text-[10px] text-slate-500">Renews in 18 days</span>
          </div>
          <Image src="/vocallabs_logo_original.png" alt="" width={60} height={18} className="h-[14px] w-auto opacity-50" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <UsageStat label="Voice Credits" value={`${userSession.voiceCredits}`} total={30} />
          <UsageStat label="Calls Left" value={`${userSession.callsRemaining}`} total={2000} />
        </div>
        <button className="w-full mt-3 py-2 rounded-xl bg-white/[0.06] border border-white/[0.06] text-[11px] text-vocal-purple font-medium hover:bg-white/[0.08] transition-colors flex items-center justify-center gap-1.5">
          <CreditCard className="w-3 h-3" /> Upgrade Plan
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-5 mt-5">
        <h3 className="text-[13px] font-semibold text-white mb-3">Quick Actions</h3>
        <div className="grid grid-cols-4 gap-2.5">
          <QuickAction icon={<Phone className="w-[18px] h-[18px]" />} label="Voice Agent" color="bg-vocal-purple/15 text-vocal-purple" />
          <QuickAction icon={<Mic className="w-[18px] h-[18px]" />} label="Clone Voice" color="bg-violet-500/15 text-violet-400" />
          <QuickAction icon={<Volume2 className="w-[18px] h-[18px]" />} label="Text→Speech" color="bg-vocal-blue/15 text-vocal-blue" />
          <QuickAction icon={<Sliders className="w-[18px] h-[18px]" />} label="Audio Studio" color="bg-emerald-500/15 text-emerald-400" />
        </div>
      </div>

      {/* Personalized Suggestions */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-white">Suggested For You</h3>
          <Sparkles className="w-3.5 h-3.5 text-vocal-purple" />
        </div>
        <div className="flex gap-2.5 overflow-x-auto scroll-x-hide -mx-5 px-5">
          {suggestions.map((s) => (
            <div key={s.id} className="shrink-0 w-[220px] p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle hover:bg-vocal-card-hover transition-colors">
              <div className="flex items-start justify-between mb-2">
                <div className="w-8 h-8 rounded-lg bg-vocal-purple/15 flex items-center justify-center">
                  <s.icon className="w-4 h-4 text-vocal-purple" />
                </div>
                <Badge className="bg-vocal-purple/15 text-vocal-purple border-vocal-purple/20 text-[8px] font-semibold px-1.5">{s.tag}</Badge>
              </div>
              <p className="text-[12px] font-semibold text-white leading-snug">{s.title}</p>
              <p className="text-[10px] text-slate-500 mt-1 leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-white">Recent Activity</h3>
          <button onClick={() => onNav("analytics")} className="text-[11px] text-vocal-purple font-medium">See All</button>
        </div>
        <div className="space-y-2">
          {recentActivity.slice(0, 3).map((a) => (
            <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                a.type === "call" ? "bg-vocal-purple/15" : a.type === "voice" ? "bg-vocal-blue/15" : "bg-violet-500/15"
              }`}>
                {a.type === "call" ? <Phone className="w-4 h-4 text-vocal-purple" /> : a.type === "voice" ? <Volume2 className="w-4 h-4 text-vocal-blue" /> : <Mic className="w-4 h-4 text-violet-400" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-medium text-white truncate">{a.title}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{a.duration} · {a.time}</p>
              </div>
              <div className={`w-2 h-2 rounded-full shrink-0 ${a.sentiment === "positive" ? "bg-vocal-success" : "bg-slate-500"}`} />
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials Preview */}
      <div className="px-5 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[13px] font-semibold text-white">What Users Say</h3>
          <ChevronRight className="w-4 h-4 text-slate-500" />
        </div>
        <div className="flex gap-2.5 overflow-x-auto scroll-x-hide -mx-5 px-5">
          {testimonials.slice(0, 3).map((t) => (
            <div key={t.id} className="shrink-0 w-[260px] p-4 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <div className="flex items-center gap-0.5 mb-2">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed mb-3">"{t.text}"</p>
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-vocal-purple/40 to-vocal-blue/40 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-white">{t.name}</p>
                  <p className="text-[9px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Trusted By Strip */}
      <div className="mx-5 mt-6 p-3 rounded-xl bg-vocal-card/60 border border-vocal-border-subtle flex items-center justify-center gap-6 opacity-50">
        <span className="text-[9px] text-slate-500 font-medium">Trusted by 500+ businesses</span>
        <span className="text-slate-700">·</span>
        <div className="flex items-center gap-1">
          <Shield className="w-3 h-3 text-slate-500" />
          <span className="text-[9px] text-slate-500">SOC 2</span>
        </div>
        <span className="text-slate-700">·</span>
        <div className="flex items-center gap-1">
          <Globe className="w-3 h-3 text-slate-500" />
          <span className="text-[9px] text-slate-500">12+ Languages</span>
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}

function UsageStat({ label, value, total }: { label: string; value: string; total: number }) {
  const pct = (parseInt(value) / total) * 100;
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] text-slate-400">{label}</span>
        <span className="text-[12px] font-bold text-white">{value}<span className="text-[10px] text-slate-500 font-normal">/{total}</span></span>
      </div>
      <div className="h-[5px] bg-white/[0.06] rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-vocal-purple to-vocal-blue rounded-full transition-all" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function QuickAction({ icon, label, color }: { icon: React.ReactNode; label: string; color: string }) {
  return (
    <button className="flex flex-col items-center gap-2 py-3 rounded-xl bg-vocal-card border border-vocal-border-subtle active:scale-95 transition-all">
      <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>{icon}</div>
      <span className="text-[10px] text-slate-400 font-medium">{label}</span>
    </button>
  );
}

// ==================== SERVICES SCREEN ====================
function ServicesScreen() {
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-y-auto scroll-x-hide pb-4">
      <div className="px-5 pt-1 pb-2">
        <h2 className="text-[17px] font-bold text-white">Our Services</h2>
        <p className="text-[12px] text-slate-500 mt-0.5">Enterprise-grade voice AI, made simple</p>
      </div>

      {/* Feature Banner */}
      <div className="mx-5 mb-4 p-4 rounded-2xl bg-gradient-to-r from-vocal-purple/15 to-vocal-blue/10 border border-vocal-purple/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-vocal-purple/20 flex items-center justify-center shrink-0">
          <Zap className="w-5 h-5 text-vocal-purple" />
        </div>
        <div className="flex-1">
          <p className="text-[12px] font-semibold text-white">Sub-300ms Response</p>
          <p className="text-[10px] text-slate-400 mt-0.5">Co-located LLM, ASR & TTS — no external API hops</p>
        </div>
        <ArrowUpRight className="w-4 h-4 text-vocal-purple" />
      </div>

      {/* Service Cards */}
      <div className="px-5 space-y-3">
        {services.map((s) => (
          <div key={s.id} className="rounded-2xl bg-vocal-card border border-vocal-border-subtle overflow-hidden">
            <button onClick={() => setExpandedId(expandedId === s.id ? null : s.id)} className="w-full text-left p-4 flex items-center gap-3.5">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center shrink-0 shadow-lg`}>
                <s.icon className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-white">{s.name}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed line-clamp-2">{s.desc}</p>
              </div>
              <ChevronRight className={`w-4 h-4 text-slate-500 transition-transform shrink-0 ${expandedId === s.id ? "rotate-90" : ""}`} />
            </button>
            {expandedId === s.id && (
              <div className="px-4 pb-4 border-t border-white/[0.04] pt-3 animate-fade-up">
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold mb-2">Key Features</p>
                <div className="space-y-1.5">
                  {s.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3 h-3 text-vocal-success shrink-0" />
                      <span className="text-[11px] text-slate-300">{f}</span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-3 py-2.5 rounded-xl bg-gradient-to-r from-vocal-purple to-vocal-blue text-white text-[12px] font-semibold active:scale-[0.98] transition-transform">
                  Try {s.name}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pricing Preview */}
      <div className="px-5 mt-5">
        <h3 className="text-[13px] font-semibold text-white mb-3">Simple Pricing</h3>
        <div className="grid grid-cols-3 gap-2">
          {[
            { plan: "Free", price: "$0", calls: "100 calls/mo" },
            { plan: "Pro", price: "$24", calls: "2K calls/mo", active: true },
            { plan: "Scale", price: "$99", calls: "10K calls/mo" },
          ].map((p) => (
            <div key={p.plan} className={`p-3 rounded-xl border text-center ${p.active ? "bg-vocal-purple/15 border-vocal-purple/25" : "bg-vocal-card border-vocal-border-subtle"}`}>
              <p className={`text-[11px] font-semibold ${p.active ? "text-vocal-purple" : "text-slate-400"}`}>{p.plan}</p>
              <p className="text-[18px] font-bold text-white mt-1">{p.price}<span className="text-[10px] text-slate-500">/mo</span></p>
              <p className="text-[9px] text-slate-500 mt-0.5">{p.calls}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="h-4" />
    </div>
  );
}

// ==================== ANALYTICS / HISTORY SCREEN ====================
function AnalyticsScreen() {
  const [tab, setTab] = useState<"history" | "suggestions">("history");

  return (
    <div className="flex-1 overflow-y-auto scroll-x-hide pb-4">
      <div className="px-5 pt-1 pb-2">
        <h2 className="text-[17px] font-bold text-white">Your Activity</h2>
        <p className="text-[12px] text-slate-500 mt-0.5">Track conversations & get personalized insights</p>
      </div>

      {/* Tab Switch */}
      <div className="mx-5 mb-4 p-1 rounded-xl bg-vocal-card border border-vocal-border-subtle flex">
        <button onClick={() => setTab("history")} className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition-all ${tab === "history" ? "bg-vocal-purple text-white shadow-sm" : "text-slate-400"}`}>
          Discussion History
        </button>
        <button onClick={() => setTab("suggestions")} className={`flex-1 py-2 rounded-lg text-[12px] font-semibold transition-all ${tab === "suggestions" ? "bg-vocal-purple text-white shadow-sm" : "text-slate-400"}`}>
          Smart Suggestions
        </button>
      </div>

      {tab === "history" ? (
        <div className="px-5 space-y-2.5">
          {/* Stats summary */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="text-center p-2.5 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <p className="text-[15px] font-bold text-white">{userSession.totalCalls}</p>
              <p className="text-[9px] text-slate-500">Total Sessions</p>
            </div>
            <div className="text-center p-2.5 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <p className="text-[15px] font-bold text-vocal-success">87%</p>
              <p className="text-[9px] text-slate-500">Resolved</p>
            </div>
            <div className="text-center p-2.5 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <p className="text-[15px] font-bold text-white">4.6</p>
              <p className="text-[9px] text-slate-500">Avg Rating</p>
            </div>
          </div>

          {discussionHistory.map((d) => (
            <div key={d.id} className="p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <div className="flex items-start justify-between mb-1.5">
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-white truncate">{d.title}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">{d.date}</p>
                </div>
                <Badge className={`text-[9px] px-1.5 py-0.5 ml-2 shrink-0 ${
                  d.status === "resolved" ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/20" :
                  d.status === "in-progress" ? "bg-vocal-purple/15 text-vocal-purple border-vocal-purple/20" :
                  "bg-yellow-500/15 text-yellow-400 border-yellow-500/20"
                }`}>{d.status}</Badge>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex items-center gap-1.5">
                  <Bot className="w-3 h-3 text-vocal-purple" />
                  <span className="text-[10px] text-slate-400">{d.agent}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MessageSquare className="w-3 h-3 text-slate-500" />
                  <span className="text-[10px] text-slate-400">{d.messages} messages</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="px-5 space-y-3">
          {/* AI Insight Banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-vocal-purple/15 via-vocal-blue/8 to-transparent border border-vocal-purple/12">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-vocal-purple" />
              <span className="text-[11px] font-semibold text-vocal-purple">AI-Powered Insights</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed">Based on your usage patterns, here are personalized recommendations to get more from VocalLabs.</p>
          </div>

          {suggestions.map((s, i) => (
            <div key={s.id} className="flex items-start gap-3 p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle animate-fade-up" style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="w-10 h-10 rounded-xl bg-vocal-purple/15 flex items-center justify-center shrink-0">
                <s.icon className="w-5 h-5 text-vocal-purple" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-[12px] font-semibold text-white">{s.title}</p>
                  <Badge className="bg-vocal-purple/15 text-vocal-purple border-vocal-purple/20 text-[8px]">{s.tag}</Badge>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">{s.desc}</p>
                <button className="mt-2 px-3 py-1 rounded-lg bg-vocal-purple/15 text-vocal-purple text-[10px] font-medium hover:bg-vocal-purple/25 transition-colors">
                  Learn More
                </button>
              </div>
            </div>
          ))}

          {/* Usage Pattern */}
          <div className="p-4 rounded-xl bg-vocal-card border border-vocal-border-subtle">
            <p className="text-[11px] font-semibold text-white mb-3">Your Usage This Week</p>
            <div className="flex items-end justify-between gap-[6px] h-20">
              {[
                { day: "M", val: 45 }, { day: "T", val: 72 }, { day: "W", val: 58 },
                { day: "T", val: 85 }, { day: "F", val: 67 }, { day: "S", val: 30 }, { day: "S", val: 22 },
              ].map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full rounded-t-md bg-gradient-to-t from-vocal-purple/60 to-vocal-blue/60" style={{ height: `${d.val}%` }} />
                  <span className="text-[8px] text-slate-500">{d.day}</span>
                </div>
              ))}
            </div>
            <p className="text-[9px] text-slate-500 mt-2 text-center">Peak usage: Thursday — consider scheduling heavy tasks mid-week</p>
          </div>
        </div>
      )}

      <div className="h-4" />
    </div>
  );
}

// ==================== COMMUNITY SCREEN ====================
function CommunityScreen() {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState(communityMessages);

  const handleSend = () => {
    if (!chatInput.trim()) return;
    const newMsg = {
      id: messages.length + 1,
      user: userSession.name,
      avatar: userSession.name[0],
      text: chatInput,
      time: "now",
      likes: 0,
      replies: 0,
    };
    setMessages([newMsg, ...messages]);
    setChatInput("");
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-5 pt-1 pb-3 flex items-center justify-between shrink-0">
        <div>
          <h2 className="text-[17px] font-bold text-white">Community</h2>
          <p className="text-[12px] text-slate-500 mt-0.5">2.4K members online</p>
        </div>
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-vocal-success/15">
          <div className="w-1.5 h-1.5 rounded-full bg-vocal-success animate-pulse" />
          <span className="text-[10px] text-vocal-success font-medium">Live</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto scroll-x-hide px-5 space-y-3 pb-3">
        {messages.map((m) => (
          <div key={m.id} className={`p-3.5 rounded-xl border ${m.isOfficial ? "bg-vocal-purple/8 border-vocal-purple/15" : "bg-vocal-card border-vocal-border-subtle"}`}>
            <div className="flex items-start gap-2.5">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[9px] font-bold text-white ${m.isOfficial ? "bg-gradient-to-br from-vocal-purple to-vocal-blue" : "bg-white/[0.08]"}`}>
                {m.avatar}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-semibold text-white">{m.user}</span>
                  {m.isOfficial && <Badge className="bg-vocal-purple/20 text-vocal-purple border-vocal-purple/25 text-[7px] px-1">Official</Badge>}
                  <span className="text-[9px] text-slate-500">· {m.time}</span>
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed mt-1">{m.text}</p>
                <div className="flex items-center gap-4 mt-2">
                  <button className="flex items-center gap-1 text-slate-500 hover:text-vocal-purple transition-colors">
                    <Heart className="w-3 h-3" /> <span className="text-[9px]">{m.likes}</span>
                  </button>
                  <button className="flex items-center gap-1 text-slate-500 hover:text-vocal-blue transition-colors">
                    <MessageCircle className="w-3 h-3" /> <span className="text-[9px]">{m.replies}</span>
                  </button>
                  <button className="text-slate-500 hover:text-white transition-colors">
                    <Share2 className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Chat Input */}
      <div className="shrink-0 px-4 py-3 border-t border-white/[0.04] bg-[#020617]/90 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center bg-vocal-card border border-vocal-border-subtle rounded-xl px-3">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Share with the community..."
              className="flex-1 py-2.5 bg-transparent text-[12px] text-white placeholder-slate-500 outline-none"
            />
            <button className="p-1 text-slate-500 hover:text-vocal-purple transition-colors">
              <Smile className="w-4 h-4" />
            </button>
          </div>
          <button onClick={handleSend} className="p-2.5 rounded-xl bg-gradient-to-r from-vocal-purple to-vocal-blue text-white active:scale-95 transition-transform shrink-0">
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ==================== PROFILE SCREEN ====================
function ProfileScreen({ onLogout }: { onLogout: () => void }) {
  return (
    <div className="flex-1 overflow-y-auto scroll-x-hide pb-4">
      <div className="px-5 pt-1 pb-2">
        <h2 className="text-[17px] font-bold text-white">Profile</h2>
      </div>

      {/* User Card */}
      <div className="mx-5 p-5 rounded-2xl bg-gradient-to-br from-vocal-purple/15 to-vocal-blue/8 border border-vocal-purple/12">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-vocal-purple to-vocal-blue flex items-center justify-center">
            <span className="text-[20px] font-bold text-white">{userSession.name}</span>
          </div>
          <div className="flex-1">
            <h3 className="text-[15px] font-bold text-white">{userSession.name}</h3>
            <p className="text-[11px] text-slate-400 mt-0.5">Joined {userSession.joinDate}</p>
            <Badge className="bg-vocal-purple/15 text-vocal-purple border-vocal-purple/20 text-[9px] mt-1.5">{userSession.plan} Plan</Badge>
          </div>
          <button className="p-2 rounded-lg bg-white/[0.06] border border-white/[0.06]">
            <Settings className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="mx-5 mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "Total Calls", value: userSession.totalCalls.toLocaleString() },
          { label: "Voices Used", value: "12" },
          { label: "Clones", value: "3" },
        ].map((s) => (
          <div key={s.label} className="text-center p-3 rounded-xl bg-vocal-card border border-vocal-border-subtle">
            <p className="text-[16px] font-bold text-white">{s.value}</p>
            <p className="text-[9px] text-slate-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Testimonials Section */}
      <div className="px-5 mt-5">
        <h3 className="text-[13px] font-semibold text-white mb-3">Testimonials</h3>
        <div className="space-y-2.5">
          {testimonials.map((t) => (
            <div key={t.id} className="p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle">
              <div className="flex items-center gap-0.5 mb-1.5">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-3 h-3 text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed">&quot;{t.text}&quot;</p>
              <div className="flex items-center gap-2 mt-2.5">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-vocal-purple/30 to-vocal-blue/30 flex items-center justify-center">
                  <span className="text-[8px] font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-[10px] font-semibold text-white">{t.name}</p>
                  <p className="text-[9px] text-slate-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Menu */}
      <div className="px-5 mt-5 space-y-1">
        <ProfileMenu icon={<CreditCard className="w-4 h-4" />} label="Billing & Plans" />
        <ProfileMenu icon={<Brain className="w-4 h-4" />} label="API Keys" />
        <ProfileMenu icon={<Shield className="w-4 h-4" />} label="Security & Privacy" />
        <ProfileMenu icon={<Headphones className="w-4 h-4" />} label="Help & Support" />
        <ProfileMenu icon={<Settings className="w-4 h-4" />} label="App Settings" />
        <button onClick={onLogout} className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle hover:bg-red-500/10 transition-colors mt-2">
          <LogOut className="w-4 h-4 text-red-400" />
          <span className="text-[12px] font-medium text-red-400">Sign Out</span>
        </button>
      </div>

      <p className="text-center text-[9px] text-slate-600 mt-4">VocalLabs AI v2.1.0 · Made in India 🇮🇳</p>
    </div>
  );
}

function ProfileMenu({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="w-full flex items-center gap-3 p-3.5 rounded-xl bg-vocal-card border border-vocal-border-subtle hover:bg-vocal-card-hover transition-colors">
      <span className="text-slate-400">{icon}</span>
      <span className="text-[12px] font-medium text-white flex-1 text-left">{label}</span>
      <ChevronRight className="w-4 h-4 text-slate-600" />
    </button>
  );
}

// ==================== MAIN APP ====================
export default function VocalLabsApp() {
  const [screen, setScreen] = useState<Screen>("login");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = useCallback(() => {
    setIsLoggedIn(true);
    setScreen("home");
  }, []);

  const handleLogout = useCallback(() => {
    setIsLoggedIn(false);
    setScreen("login");
  }, []);

  const handleNav = useCallback((s: Screen) => {
    setScreen(s);
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0E1A] flex items-center justify-center p-3 relative overflow-hidden">
      {/* Ambient background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[30%] w-[500px] h-[500px] bg-vocal-purple/[0.03] rounded-full blur-[150px]" />
        <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-vocal-blue/[0.03] rounded-full blur-[130px]" />
      </div>

      {/* Phone */}
      <div className="phone-frame relative z-10">
        <div className="phone-screen">
          <StatusBar />

          {!isLoggedIn ? (
            <LoginScreen onLogin={handleLogin} />
          ) : (
            <>
              <div className="flex-1 overflow-hidden">
                {screen === "home" && <HomeScreen onNav={handleNav} />}
                {screen === "services" && <ServicesScreen />}
                {screen === "analytics" && <AnalyticsScreen />}
                {screen === "community" && <CommunityScreen />}
                {screen === "profile" && <ProfileScreen onLogout={handleLogout} />}
              </div>
              <BottomNav active={screen} onNav={handleNav} />
            </>
          )}
        </div>
      </div>

      {/* Label */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-center z-10">
        <p className="text-[11px] text-slate-600">VocalLabs AI · Customer App Demo</p>
      </div>
    </div>
  );
}
