"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { campaigns } from "@/lib/data";
import { Sparkles, ArrowRight } from "lucide-react";

export function RecommendedCampaigns() {
  // Get first 3 campaigns as "AI recommended"
  const recommended = campaigns.slice(0, 3);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Based on your giving history and interests
        </p>

        {recommended.map((campaign) => {
          const progress = (campaign.raised / campaign.goal) * 100;
          return (
            <Link
              key={campaign.id}
              href={`/campaigns/${campaign.id}`}
              className="block rounded-lg border border-border p-3 transition-colors hover:border-primary/50 hover:bg-muted/50"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-sm font-bold text-primary">
                  {campaign.organizationLogo}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {campaign.title}
                  </p>
                  <p className="text-xs text-muted-foreground">{campaign.organization}</p>
                  <div className="mt-2">
                    <Progress value={progress} className="h-1.5" />
                    <p className="mt-1 text-xs text-muted-foreground">
                      {Math.round(progress)}% funded
                    </p>
                  </div>
                </div>
              </div>
              <Badge variant="secondary" className="mt-2 text-[10px]">
                {Math.round(75 + Math.random() * 20)}% match
              </Badge>
            </Link>
          );
        })}

        <Button variant="outline" className="w-full group bg-transparent" asChild>
          <Link href="/campaigns">
            View All Campaigns
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
