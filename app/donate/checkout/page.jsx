"use client";

import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useMemo } from "react";
import Image from "next/image";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, CreditCard, Building2, User, IndianRupee } from "lucide-react";
import { campaigns } from "@/lib/data";

export default function CheckoutPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const campaignId = searchParams.get("campaignId") || "";
  const campaignTitle = searchParams.get("campaignTitle") || "Campaign Donation";
  const amountParam = searchParams.get("amount");
  const amount = amountParam ? parseFloat(amountParam) : 0;

  const [donorName, setDonorName] = useState("");
  const [donorEmail, setDonorEmail] = useState("");

  const campaign = useMemo(
    () => campaigns.find((c) => c.id === campaignId),
    [campaignId]
  );

  const isValid = amount >= 1;

  const handlePayNow = () => {
    if (!isValid) return;
    const params = new URLSearchParams({
      amount: amount.toFixed(2),
      campaignId,
      campaignTitle: campaignTitle || (campaign?.title ?? ""),
    });
    if (donorName.trim()) params.set("donorName", donorName.trim());
    if (donorEmail.trim()) params.set("donorEmail", donorEmail.trim());
    router.push(`/donate/checkout/success?${params.toString()}`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 lg:px-8">
          <Link
            href={campaignId ? `/campaigns/${campaignId}` : "/campaigns"}
            className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to campaign
          </Link>

          <Card className="overflow-hidden border-2 border-primary/20 shadow-lg">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="flex items-center gap-2 text-xl">
                <CreditCard className="h-6 w-6 text-primary" />
                Donation summary
              </CardTitle>
              <p className="text-sm text-muted-foreground">
                Review your donation and complete below.
              </p>
            </CardHeader>
            <CardContent className="space-y-6 pt-6">
              {/* Campaign image & title */}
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
                    {campaign?.title || campaignTitle || "Campaign"}
                  </p>
                </div>
              </div>

              {/* NGO details */}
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
              <div className="rounded-lg border border-border bg-muted/30 p-4 space-y-3">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground flex items-center gap-1">
                  <User className="h-3.5 w-3.5" />
                  Your details
                </p>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="donorName">Name</Label>
                    <Input
                      id="donorName"
                      placeholder="Your name"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="donorEmail">Email</Label>
                    <Input
                      id="donorEmail"
                      type="email"
                      placeholder="your@email.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Total amount */}
              <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground flex items-center gap-1">
                    <IndianRupee className="h-4 w-4" />
                    Total amount
                  </span>
                  <span className="text-2xl font-bold text-foreground">
                    ₹{amount.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <Separator />

              <Button
                size="lg"
                className="w-full gap-2"
                onClick={handlePayNow}
                disabled={!isValid}
              >
                <CreditCard className="h-5 w-5" />
                Pay Now
              </Button>

              {!isValid && amountParam && (
                <p className="text-center text-sm text-destructive">
                  Minimum amount is ₹1. Please go back and choose a valid amount.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
