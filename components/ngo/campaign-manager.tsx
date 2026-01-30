"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { campaigns } from "@/lib/data";
import {
  Megaphone,
  Plus,
  MoreHorizontal,
  Eye,
  Edit2,
  BarChart2,
  Sparkles,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function CampaignManager() {
  // Use first 3 campaigns as "managed" campaigns
  const managedCampaigns = campaigns.slice(0, 3);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <Megaphone className="h-5 w-5" />
          Your Campaigns
        </CardTitle>
        <Button size="sm" className="gap-1">
          <Plus className="h-4 w-4" />
          New Campaign
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {managedCampaigns.map((campaign) => {
          const progress = (campaign.raised / campaign.goal) * 100;
          return (
            <div
              key={campaign.id}
              className="rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-medium text-foreground">
                      {campaign.title}
                    </h3>
                    {campaign.urgent && (
                      <Badge variant="destructive" className="text-[10px]">
                        Urgent
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {campaign.donors.toLocaleString()} donors | {campaign.daysLeft} days left
                  </p>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem asChild>
                      <Link href={`/campaigns/${campaign.id}`}>
                        <Eye className="mr-2 h-4 w-4" />
                        View Campaign
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Edit2 className="mr-2 h-4 w-4" />
                      Edit Campaign
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <BarChart2 className="mr-2 h-4 w-4" />
                      View Analytics
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Sparkles className="mr-2 h-4 w-4" />
                      AI Optimization
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {/* Progress */}
              <div className="mt-4 space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">
                    ₹{campaign.raised.toLocaleString()}
                  </span>
                  <span className="text-muted-foreground">
                    ₹{campaign.goal.toLocaleString()} goal
                  </span>
                </div>
                <Progress value={progress} className="h-2" />
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">
                    {Math.round(progress)}% funded
                  </span>
                  <Badge variant="secondary" className="gap-1 text-[10px]">
                    <Sparkles className="h-2.5 w-2.5" />
                    On track to succeed
                  </Badge>
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
