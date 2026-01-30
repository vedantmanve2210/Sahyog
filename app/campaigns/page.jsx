import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CampaignsGrid } from "@/components/campaigns/campaigns-grid";
import { CampaignsFilters } from "@/components/campaigns/campaigns-filters";
import { AIChatbot } from "@/components/ai-chatbot";

export const metadata = {
  title: "Discover Campaigns - ImpactBridge",
  description: "Browse and support verified campaigns from NGOs worldwide. Find causes that match your values.",
};

export default function CampaignsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Discover Campaigns
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Find and support causes that matter to you
            </p>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-8 lg:flex-row">
            {/* Filters Sidebar */}
            <aside className="w-full shrink-0 lg:w-72">
              <CampaignsFilters />
            </aside>

            {/* Campaigns Grid */}
            <div className="flex-1">
              <CampaignsGrid />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
