import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { NgoOverview } from "@/components/ngo/ngo-overview";
import { DonationAnalytics } from "@/components/ngo/donation-analytics";
import { DonorSegments } from "@/components/ngo/donor-segments";
import { RecentDonors } from "@/components/ngo/recent-donors";
import { CampaignManager } from "@/components/ngo/campaign-manager";
import { AIInsightsPanel } from "@/components/ngo/ai-insights-panel";
import { AIChatbot } from "@/components/ai-chatbot";

export const metadata = {
  title: "NGO Dashboard - ImpactBridge",
  description: "Manage your campaigns, track donations, and engage with your donors.",
};

export default function NgoDashboardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">
                Organization Dashboard
              </h1>
              <p className="mt-2 text-lg text-muted-foreground">
                WaterAid Global - Manage your campaigns and donors
              </p>
            </div>
          </div>

          {/* Overview Cards */}
          <NgoOverview />

          {/* Main Content Grid */}
          <div className="mt-8 grid gap-8 lg:grid-cols-3">
            {/* Left Column - 2/3 width */}
            <div className="space-y-8 lg:col-span-2">
              <DonationAnalytics />
              <CampaignManager />
            </div>

            {/* Right Column - 1/3 width */}
            <div className="space-y-8">
              <AIInsightsPanel />
              <DonorSegments />
              <RecentDonors />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
