"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useMemo } from "react";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle2, ArrowRight, Heart, Building2, User, IndianRupee } from "lucide-react";
import { campaigns } from "@/lib/data";

export default function DonationSuccessPage() {
  const searchParams = useSearchParams();
  const amount = searchParams.get("amount") || "0";
  const campaignId = searchParams.get("campaignId") || "";
  const campaignTitle = searchParams.get("campaignTitle") || "Campaign";
  const donorName = searchParams.get("donorName") || "";
  const donorEmail = searchParams.get("donorEmail") || "";

  const amountNum = parseFloat(amount);
  const campaign = useMemo(
    () => campaigns.find((c) => c.id === campaignId),
    [campaignId]
  );
  const displayTitle = campaign?.title || decodeURIComponent(campaignTitle);

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8">
          <Card className="overflow-hidden border-2 border-primary/20 shadow-xl">
            <CardHeader className="bg-primary/5 pb-6 pt-8 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
              <CardTitle className="mt-4 text-2xl">Successful payment</CardTitle>
              <p className="mt-2 text-muted-foreground">
                Thank you for your donation. Your support makes a real difference.
              </p>
            </CardHeader>
            <CardContent className="space-y-6 pb-8 pt-2">
              {/* Campaign image & title (same design as checkout) */}
              <div className="rounded-lg border border-border overflow-hidden bg-muted/30">
                {campaign?.image && (
                  <div className="relative aspect-video w-full bg-muted">
                    <Image
                      src={campaign.image}
                      alt={campaign.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 672px"
                    />
                  </div>
                )}
                <div className="p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                    Campaign
                  </p>
                  <p className="mt-1 font-semibold text-foreground line-clamp-2">
                    {displayTitle}
                  </p>
                </div>
              </div>

              {/* NGO details (same as checkout) */}
              {campaign && (
                <div className="rounded-lg border border-border bg-muted/30 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    NGO / Organization
                  </p>
                  <div className="mt-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-semibold text-primary">
                      {campaign.organizationLogo || campaign.organization?.slice(0, 2) || "NGO"}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{campaign.organization}</p>
                      {campaign.location && (
                        <p className="text-xs text-muted-foreground">{campaign.location}</p>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Donor details */}
              {(donorName || donorEmail) && (
                <div className="rounded-lg border border-border bg-muted/30 p-4">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    Donor
                  </p>
                  <div className="mt-2 space-y-1">
                    {donorName && <p className="font-medium text-foreground">{donorName}</p>}
                    {donorEmail && <p className="text-sm text-muted-foreground">{donorEmail}</p>}
                  </div>
                </div>
              )}

              {/* Amount */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    Amount paid
                  </span>
                  <span className="text-2xl font-bold text-foreground">
                    ₹{amountNum.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <Separator />

              <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
                {campaignId && (
                  <Button asChild variant="outline" className="gap-2">
                    <Link href={`/campaigns/${campaignId}`}>
                      View campaign
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                )}
                <Button asChild className="gap-2">
                  <Link href="/campaigns">
                    <Heart className="h-4 w-4" />
                    Explore more campaigns
                  </Link>
                </Button>
                <Button asChild variant="secondary" className="gap-2">
                  <Link href="/donor-dashboard">Go to dashboard</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
