"use client";

import { useState, useEffect } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { DonorOverview } from "@/components/dashboard/donor-overview";
import { DonationHistory } from "@/components/dashboard/donation-history";
import { ImpactSummary } from "@/components/dashboard/impact-summary";
import { RecommendedCampaigns } from "@/components/dashboard/recommended-campaigns";
import { DonorBadges } from "@/components/dashboard/donor-badges";
import { AIChatbot } from "@/components/ai-chatbot";

export default function DonorDashboardPage() {
  const [donorName, setDonorName] = useState("");

  useEffect(() => {
    setDonorName(typeof window !== "undefined" ? localStorage.getItem("name") || "" : "");
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Welcome back{donorName ? `, ${donorName}` : ""}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Track your giving journey and see the impact you are making
            </p>
          </div>

          {/* Overview Cards */}
          <DonorOverview />

          {/* Main Content Grid */}
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Left Column - 2/3 width */}
            <div className="space-y-8 lg:col-span-2">
              <ImpactSummary />
              <DonationHistory />
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-8">
              <DonorBadges />
              <RecommendedCampaigns />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
