"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { campaigns } from "@/lib/data";
import {
  MapPin,
  Users,
  Clock,
  AlertTriangle,
  Grid3X3,
  List,
  Sparkles,
} from "lucide-react";

export function CampaignsGrid() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("trending");

  return (
    <div>
      {/* Toolbar */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <p className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{campaigns.length}</span> campaigns
          </p>
          <Badge variant="secondary" className="gap-1">
            <Sparkles className="h-3 w-3" />
            AI Sorted
          </Badge>
        </div>
        <div className="flex items-center gap-3">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[160px]">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="trending">Trending</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="ending-soon">Ending Soon</SelectItem>
              <SelectItem value="most-funded">Most Funded</SelectItem>
              <SelectItem value="least-funded">Needs Support</SelectItem>
            </SelectContent>
          </Select>
          <div className="flex rounded-lg border border-border">
            <Button
              variant={viewMode === "grid" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-r-none"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-l-none"
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Campaigns Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {campaigns.map((campaign) => (
            <CampaignCard key={campaign.id} campaign={campaign} />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {campaigns.map((campaign) => (
            <CampaignListItem key={campaign.id} campaign={campaign} />
          ))}
        </div>
      )}
    </div>
  );
}

interface CampaignCardProps {
  campaign: (typeof campaigns)[0];
}

function CampaignCard({ campaign }: CampaignCardProps) {
  const progress = (campaign.raised / campaign.goal) * 100;

  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg">
      {/* Image */}
      <div className="relative aspect-[16/10] bg-muted">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
            {campaign.organizationLogo}
          </div>
        </div>
        <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background/90">
          {campaign.category}
        </Badge>
        {campaign.urgent && (
          <Badge variant="destructive" className="absolute right-3 top-3 gap-1">
            <AlertTriangle className="h-3 w-3" />
            Urgent
          </Badge>
        )}
      </div>

      <CardContent className="p-5">
        <p className="text-sm font-medium text-primary">{campaign.organization}</p>
        <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
          <Link href={`/campaigns/${campaign.id}`}>{campaign.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {campaign.description}
        </p>

        {/* Progress */}
        <div className="mt-4 space-y-2">
          <Progress value={progress} className="h-2" />
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-foreground">
              ₹{campaign.raised.toLocaleString()}
            </span>
            <span className="text-muted-foreground">
              of ₹{campaign.goal.toLocaleString()}
            </span>
          </div>
        </div>

        {/* Meta */}
        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {campaign.location}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-3.5 w-3.5" />
            {campaign.donors.toLocaleString()}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {campaign.daysLeft}d
          </span>
        </div>

        <Button className="mt-5 w-full" asChild>
          <Link href={`/campaigns/${campaign.id}`}>Donate Now</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

function CampaignListItem({ campaign }: CampaignCardProps) {
  const progress = (campaign.raised / campaign.goal) * 100;

  return (
    <Card className="group transition-all duration-300 hover:shadow-lg">
      <CardContent className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        {/* Image */}
        <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:h-28 sm:w-40">
          <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-lg font-bold text-primary">
              {campaign.organizationLogo}
            </div>
          </div>
          {campaign.urgent && (
            <Badge variant="destructive" className="absolute right-2 top-2 gap-1 text-[10px]">
              <AlertTriangle className="h-2.5 w-2.5" />
              Urgent
            </Badge>
          )}
        </div>

        {/* Content */}
        <div className="flex-1">
          <div className="flex items-start justify-between gap-4">
            <div>
              <Badge variant="outline" className="mb-2">
                {campaign.category}
              </Badge>
              <h3 className="font-semibold text-foreground transition-colors group-hover:text-primary">
                <Link href={`/campaigns/${campaign.id}`}>{campaign.title}</Link>
              </h3>
              <p className="text-sm text-muted-foreground">{campaign.organization}</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5" />
              {campaign.location}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {campaign.donors.toLocaleString()} donors
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {campaign.daysLeft} days left
            </span>
          </div>

          {/* Progress */}
          <div className="mt-3 flex items-center gap-4">
            <div className="flex-1">
              <Progress value={progress} className="h-2" />
            </div>
            <span className="text-sm font-medium">
              ₹{campaign.raised.toLocaleString()}{" "}
              <span className="text-muted-foreground">/ ₹{campaign.goal.toLocaleString()}</span>
            </span>
          </div>
        </div>

        {/* Action */}
        <Button asChild className="shrink-0">
          <Link href={`/campaigns/${campaign.id}`}>Donate</Link>
        </Button>
      </CardContent>
    </Card>
  );
}
