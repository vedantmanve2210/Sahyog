import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { VolunteerHero } from "@/components/volunteer/volunteer-hero";
import { VolunteerOpportunities } from "@/components/volunteer/volunteer-opportunities";
import { VolunteerFilters } from "@/components/volunteer/volunteer-filters";
import { AIChatbot } from "@/components/ai-chatbot";

export const metadata = {
  title: "Volunteer Opportunities - ImpactBridge",
  description: "Find volunteer opportunities that match your skills and interests. Make a hands-on difference.",
};

export default function VolunteerPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <VolunteerHero />
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row">
            <aside className="w-full shrink-0 lg:w-72">
              <VolunteerFilters />
            </aside>
            <div className="flex-1">
              <VolunteerOpportunities />
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
