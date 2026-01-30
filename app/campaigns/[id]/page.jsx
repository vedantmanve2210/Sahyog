import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CampaignDetails } from "@/components/campaigns/campaign-details";
import { DonationPanel } from "@/components/campaigns/donation-panel";
import { AIChatbot } from "@/components/ai-chatbot";
import { campaigns } from "@/lib/data";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { id } = await params;
  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    return { title: "Campaign Not Found" };
  }

  return {
    title: `${campaign.title} - ImpactBridge`,
    description: campaign.description,
  };
}

export default async function CampaignPage({ params }) {
  const { id } = await params;
  const campaign = campaigns.find((c) => c.id === id);

  if (!campaign) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <CampaignDetails campaign={campaign} />
            </div>

            {/* Donation Sidebar */}
            <div className="lg:col-span-1">
              <DonationPanel campaign={campaign} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
