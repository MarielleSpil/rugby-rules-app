import { useAuth } from "@workspace/replit-auth-web";
import { motion } from "framer-motion";
import { useState } from "react";
import {
  User, Crown, Zap, Heart, BookOpen, Star,
  ShieldCheck, LogOut, LogIn, ChevronRight,
  RefreshCw, FileText, Lock, Settings, Check, X
} from "lucide-react";
import { cn } from "@/lib/utils";

const PREMIUM_FEATURES: Array<{
  icon: React.ElementType;
  label: string;
  free: boolean;
}> = [
  { icon: Zap,      label: "Onbeperkte AI-vragen",         free: false },
  { icon: Heart,    label: "Favorieten bewaren",            free: true  },
  { icon: BookOpen, label: "Diepere uitleg + voorbeelden",  free: false },
  { icon: Star,     label: "Populaire regels per positie",  free: false },
];

const PLANS = [
  { id: "monthly", label: "Maandelijks", price: "€3,99", period: "/mnd", badge: null },
  { id: "yearly",  label: "Jaarlijks",   price: "€2,49", period: "/mnd", badge: "Bespaar 38%" },
] as const;

type PlanId = typeof PLANS[number]["id"];

export default function Account() {
  const { user, isLoading, isAuthenticated, login, logout } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState<PlanId>("yearly");
  const isPremium = false;

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="w-8 h-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="w-full max-w-lg mx-auto px-4 py-6 pb-24 space-y-4"
    >

      {/* ── Profile card ──────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="bg-gradient-to-br from-primary to-primary/80 px-5 py-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center text-white shrink-0 overflow-hidden">
              {user?.profileImage
                ? <img src={user.profileImage} alt="" className="w-full h-full object-cover" />
                : <User className="w-7 h-7" />}
            </div>
            <div>
              {isAuthenticated && user ? (
                <>
                  <p className="text-white font-bold text-lg leading-tight">
                    {user.firstName ?? user.username}
                  </p>
                  <p className="text-white/70 text-sm">@{user.username}</p>
                </>
              ) : (
                <>
                  <p className="text-white font-bold text-lg">Niet ingelogd</p>
                  <p className="text-white/70 text-sm">Log in om je voortgang op te slaan</p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 py-4 border-t border-border flex items-center justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-0.5">Huidig plan</p>
            <div className="flex items-center gap-2">
              {isPremium ? (
                <>
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span className="font-bold text-foreground">Premium</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4 text-muted-foreground" />
                  <span className="font-bold text-foreground">Gratis</span>
                  <span className="text-xs text-muted-foreground">· 5 vragen/dag</span>
                </>
              )}
            </div>
          </div>
          {!isPremium && (
            <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 bg-amber-100 text-amber-700 rounded-lg border border-amber-200">
              Upgrade
            </span>
          )}
        </div>
      </div>

      {/* ── Login / Logout ─────────────────────────── */}
      {!isAuthenticated ? (
        <button
          onClick={login}
          className="w-full flex items-center justify-between px-5 py-4 bg-primary text-primary-foreground rounded-2xl font-bold shadow-md hover:opacity-90 active:scale-[0.99] transition-all"
        >
          <div className="flex items-center gap-3">
            <LogIn className="w-5 h-5" />
            <div className="text-left">
              <p className="text-sm font-bold">Inloggen / Account aanmaken</p>
              <p className="text-xs text-primary-foreground/70 font-normal">Synchroniseer je favorieten en vragen</p>
            </div>
          </div>
          <ChevronRight className="w-4 h-4 shrink-0" />
        </button>
      ) : (
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-5 py-4 bg-card border border-border rounded-2xl text-sm font-semibold text-muted-foreground hover:text-red-500 hover:border-red-200 hover:bg-red-50 transition-all"
        >
          <LogOut className="w-4 h-4" />
          Uitloggen
        </button>
      )}

      {/* ── Upgrade card ──────────────────────────── */}
      {!isPremium && (
        <div className="bg-gradient-to-b from-amber-50 to-orange-50/60 border-2 border-amber-300 rounded-2xl overflow-hidden shadow-sm">

          {/* Header */}
          <div className="relative px-5 pt-5 pb-4">
            <div className="absolute top-4 right-4 bg-amber-400 text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full">
              Meest gekozen
            </div>
            <div className="flex items-center gap-2 mb-1 pr-24">
              <Crown className="w-5 h-5 text-amber-600 shrink-0" />
              <h2 className="font-extrabold text-amber-900 text-base">Rugby Rules Premium</h2>
            </div>
            <p className="text-sm text-amber-700 leading-snug">
              Onbeperkte toegang tot alle regels, vragen en diepere uitleg.
            </p>
          </div>

          {/* Feature comparison grid */}
          <div className="mx-4 mb-4 rounded-xl overflow-hidden border border-amber-200/80 bg-white/60">
            <div className="grid grid-cols-[1fr_auto_auto] text-[11px] font-bold uppercase tracking-wider text-muted-foreground px-3 py-2 border-b border-amber-100 bg-white/80">
              <span>Functie</span>
              <span className="w-14 text-center">Gratis</span>
              <span className="w-14 text-center text-amber-700">Premium</span>
            </div>
            {PREMIUM_FEATURES.map(({ icon: Icon, label, free }) => (
              <div
                key={label}
                className="grid grid-cols-[1fr_auto_auto] items-center px-3 py-2.5 border-b border-amber-100/60 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span className="text-xs font-semibold text-foreground">{label}</span>
                </div>
                <div className="w-14 flex justify-center">
                  {free
                    ? <Check className="w-4 h-4 text-green-500" />
                    : <X className="w-4 h-4 text-red-300" />}
                </div>
                <div className="w-14 flex justify-center">
                  <Check className="w-4 h-4 text-amber-600" />
                </div>
              </div>
            ))}
          </div>

          {/* Plan toggle */}
          <div className="mx-4 mb-4 grid grid-cols-2 gap-2">
            {PLANS.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id)}
                className={cn(
                  "relative flex flex-col items-center py-3 rounded-xl border-2 transition-all",
                  selectedPlan === plan.id
                    ? "border-amber-500 bg-amber-500/10"
                    : "border-amber-200 bg-white/60 hover:border-amber-300"
                )}
              >
                {plan.badge && (
                  <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-green-500 text-white text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full whitespace-nowrap">
                    {plan.badge}
                  </span>
                )}
                <span className="text-[11px] font-bold text-muted-foreground">{plan.label}</span>
                <span className="text-lg font-extrabold text-foreground leading-tight">{plan.price}</span>
                <span className="text-[10px] text-muted-foreground">{plan.period}</span>
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="px-4 pb-5">
            <button className="w-full py-4 bg-amber-500 hover:bg-amber-600 active:scale-[0.99] text-white font-extrabold rounded-xl shadow-md transition-all flex items-center justify-center gap-2 text-[15px]">
              <Crown className="w-4 h-4" />
              {selectedPlan === "yearly"
                ? "Start Premium — €29,99/jaar"
                : "Start Premium — €3,99/mnd"}
            </button>
            <p className="text-center text-[11px] text-amber-700/70 mt-1.5 font-medium">
              Geen verborgen kosten · Opzegbaar per maand
            </p>
            <button className="w-full mt-3 py-2 text-xs font-semibold text-amber-700 hover:text-amber-900 transition-colors flex items-center justify-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5" />
              Aankoop herstellen
            </button>
          </div>
        </div>
      )}

      {/* ── Premium active ─────────────────────────── */}
      {isPremium && (
        <div className="bg-gradient-to-br from-primary/5 to-primary/10 border border-primary/20 rounded-2xl px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-foreground">Premium actief</p>
              <p className="text-xs text-muted-foreground">Onbeperkte toegang tot alle functies</p>
            </div>
          </div>
        </div>
      )}

      {/* ── Settings ───────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Instellingen</p>
        </div>
        <div className="divide-y divide-border">
          <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-colors text-sm">
            <div className="flex items-center gap-3">
              <Settings className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">Meldingen</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-colors text-sm">
            <div className="flex items-center gap-3">
              <BookOpen className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">Taal van de regels</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Nederlands</span>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </button>
        </div>
      </div>

      {/* ── Legal ──────────────────────────────────── */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="px-5 py-3 border-b border-border">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Juridisch</p>
        </div>
        <div className="divide-y divide-border">
          <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-colors text-sm">
            <div className="flex items-center gap-3">
              <Lock className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">Privacybeleid</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-colors text-sm">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">Gebruiksvoorwaarden</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
          <button className="w-full flex items-center justify-between px-5 py-3.5 hover:bg-muted/40 transition-colors text-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-4 h-4 text-muted-foreground" />
              <span className="font-semibold text-foreground">Disclaimer</span>
            </div>
            <ChevronRight className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-muted-foreground pb-2">
        Rugby Rules · Versie 1.0.0<br />
        <span className="opacity-60">Gebaseerd op World Rugby Laws of the Game 2024</span>
      </p>
    </motion.div>
  );
}
