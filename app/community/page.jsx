import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { CommunityFeed } from "@/components/community/community-feed";
import { CommunitySidebar } from "@/components/community/community-sidebar";
import { CreatePost } from "@/components/community/create-post";
import { AIChatbot } from "@/components/ai-chatbot";

export const metadata = {
  title: "Community - ImpactBridge",
  description: "Connect with donors, volunteers, and NGOs. Share stories and experiences.",
};

export default function CommunityPage() {
  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Community
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              Connect with changemakers, share stories, and celebrate impact together
            </p>
          </div>

          {/* Content Grid */}
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Feed */}
            <div className="space-y-6 lg:col-span-2">
              <CreatePost />
              <CommunityFeed />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <CommunitySidebar />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
