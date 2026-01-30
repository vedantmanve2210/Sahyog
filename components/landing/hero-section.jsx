"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Play, Heart, Users, Globe, Sparkles } from "lucide-react";
import { impactStats } from "@/lib/data";

const floatingCards = [
  { icon: Heart, label: "₹500 donated", color: "bg-primary/10 text-primary" },
  { icon: Users, label: "1.2K donors today", color: "bg-accent/20 text-accent-foreground" },
  { icon: Globe, label: "85+ countries", color: "bg-chart-2/20 text-chart-2" },
];

export function HeroSection() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative overflow-hidden bg-background pb-16 pt-8 md:pb-24 md:pt-12">
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -right-[20%] -top-[30%] h-[600px] w-[600px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-[20%] -left-[20%] h-[500px] w-[500px] rounded-full bg-accent/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Content */}
          <div className="flex flex-col items-start">
            <Badge 
              variant="secondary" 
              className={`mb-6 gap-1.5 transition-all duration-700 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Fundraising Platform
            </Badge>
            
            <h1 
              className={`text-balance text-4xl font-bold tracking-tight text-foreground transition-all duration-700 delay-100 sm:text-5xl lg:text-6xl ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              Connect Hearts,{" "}
              <span className="text-primary">Transform Lives</span>
            </h1>
            
            <p 
              className={`mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground transition-all duration-700 delay-200 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              ImpactBridge connects donors with verified NGOs worldwide. 
              Track your impact in real-time, engage with communities, and 
              make every donation count with AI-powered transparency.
            </p>

            <div 
              className={`mt-8 flex flex-wrap gap-4 transition-all duration-700 delay-300 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <Button size="lg" asChild className="group">
                <Link href="/campaigns">
                  Start Giving
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </div>

            {/* Trust badges */}
            <div 
              className={`mt-10 flex flex-wrap items-center gap-6 text-sm text-muted-foreground transition-all duration-700 delay-[400ms] ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
            >
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Verified NGOs</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>100% Transparent</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="h-5 w-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Tax Deductible</span>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative hidden lg:block">
            {/* Main card */}
            <div 
              className={`relative rounded-2xl border border-border bg-card p-6 shadow-xl transition-all duration-1000 delay-300 ${mounted ? "translate-y-0 scale-100 opacity-100" : "translate-y-8 scale-95 opacity-0"}`}
            >
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {impactStats.map((stat, index) => (
                  <div 
                    key={stat.label}
                    className={`rounded-xl bg-muted/50 p-4 transition-all duration-500 ${mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"}`}
                    style={{ transitionDelay: `${500 + index * 100}ms` }}
                  >
                    <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              {/* Recent activity */}
              <div className="mt-6 space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Live Activity
                </p>
                <div className="space-y-2">
                  {[
                    { name: "Sarah M.", amount: "₹100", time: "2 min ago", campaign: "Clean Water" },
                    { name: "Anonymous", amount: "₹50", time: "5 min ago", campaign: "Education" },
                    { name: "John D.", amount: "₹250", time: "8 min ago", campaign: "Medical Aid" },
                  ].map((activity, i) => (
                    <div 
                      key={i}
                      className={`flex items-center justify-between rounded-lg bg-background/50 px-3 py-2 text-sm transition-all duration-500 ${mounted ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0"}`}
                      style={{ transitionDelay: `${800 + i * 100}ms` }}
                    >
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10">
                          <Heart className="h-4 w-4 text-primary" />
                        </div>
                        <div>
                          <p className="font-medium">{activity.name} donated {activity.amount}</p>
                          <p className="text-xs text-muted-foreground">{activity.campaign}</p>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating cards */}
            {floatingCards.map((card, index) => (
              <div
                key={card.label}
                className={`absolute flex items-center gap-2 rounded-xl border border-border bg-card px-4 py-3 shadow-lg transition-all duration-1000 ${mounted ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
                style={{
                  top: index === 0 ? "-20px" : index === 1 ? "30%" : "auto",
                  bottom: index === 2 ? "20px" : "auto",
                  left: index === 0 ? "-40px" : index === 2 ? "-60px" : "auto",
                  right: index === 1 ? "-50px" : "auto",
                  transitionDelay: `${1000 + index * 150}ms`,
                  animation: mounted ? `float ${3 + index * 0.5}s ease-in-out infinite` : "none",
                  animationDelay: `${index * 0.5}s`,
                }}
              >
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${card.color}`}>
                  <card.icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium">{card.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
}
