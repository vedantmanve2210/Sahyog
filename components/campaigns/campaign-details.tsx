"use client";

import React from "react"

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { campaigns } from "@/lib/data";
import {
  MapPin,
  Users,
  Clock,
  AlertTriangle,
  Share2,
  Heart,
  CheckCircle2,
  Calendar,
  Building2,
  ExternalLink,
  Sparkles,
  Home,
  Droplet,
  Award,
  Activity,
  Package,
  Briefcase,
  Leaf,
  Map,
  Utensils,
  Building,
} from "lucide-react";

interface CampaignDetailsProps {
  campaign: (typeof campaigns)[0];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  users: Users,
  droplet: Droplet,
  school: Building2,
  award: Award,
  heart: Heart,
  activity: Activity,
  package: Package,
  briefcase: Briefcase,
  tree: Leaf,
  map: Map,
  leaf: Leaf,
  utensils: Utensils,
  building: Building,
};

export function CampaignDetails({ campaign }: CampaignDetailsProps) {
  const [isFollowing, setIsFollowing] = useState(false);
  const progress = (campaign.raised / campaign.goal) * 100;

  return (
    <div className="space-y-8">
      {/* Header Image */}
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-muted">
        <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary/10 text-4xl font-bold text-primary">
            {campaign.organizationLogo}
          </div>
        </div>
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge className="bg-background/90 text-foreground hover:bg-background/90">
            {campaign.category}
          </Badge>
          {campaign.urgent && (
            <Badge variant="destructive" className="gap-1">
              <AlertTriangle className="h-3 w-3" />
              Urgent
            </Badge>
          )}
        </div>
        <div className="absolute right-4 top-4 flex gap-2">
          <Button size="icon" variant="secondary" className="h-9 w-9 rounded-full">
            <Share2 className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant={isFollowing ? "default" : "secondary"}
            className="h-9 w-9 rounded-full"
            onClick={() => setIsFollowing(!isFollowing)}
          >
            <Heart className={`h-4 w-4 ${isFollowing ? "fill-current" : ""}`} />
          </Button>
        </div>
      </div>

      {/* Title & Organization */}
      <div>
        <div className="flex items-center gap-2 text-primary">
          <Building2 className="h-4 w-4" />
          <span className="font-medium">{campaign.organization}</span>
          <CheckCircle2 className="h-4 w-4" />
        </div>
        <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
          {campaign.title}
        </h1>
        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4" />
            {campaign.location}
          </span>
          <span className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            {campaign.donors.toLocaleString()} donors
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            {campaign.daysLeft} days remaining
          </span>
        </div>
      </div>

      {/* Progress (Mobile) */}
      <Card className="lg:hidden">
        <CardContent className="p-4">
          <div className="space-y-3">
            <Progress value={progress} className="h-3" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-2xl font-bold text-foreground">
                  ₹{campaign.raised.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  raised of ₹{campaign.goal.toLocaleString()} goal
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {Math.round(progress)}%
                </p>
                <p className="text-sm text-muted-foreground">funded</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="w-full justify-start">
          <TabsTrigger value="about">About</TabsTrigger>
          <TabsTrigger value="impact">Impact</TabsTrigger>
          <TabsTrigger value="updates">Updates</TabsTrigger>
          <TabsTrigger value="donors">Donors</TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="mt-6 space-y-6">
          {/* Description */}
          <div>
            <h2 className="text-lg font-semibold text-foreground">About this campaign</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              {campaign.longDescription}
            </p>
          </div>

          {/* AI Insights Card */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="flex items-start gap-4 p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <Sparkles className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">AI Campaign Insights</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Based on analysis of similar campaigns, this project has an 87% probability 
                  of reaching its funding goal. The organization has a strong track record 
                  with 95% fund utilization efficiency.
                </p>
                <Button variant="link" className="h-auto p-0 mt-2 text-primary">
                  View detailed AI analysis
                  <ExternalLink className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Organization Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">About the Organization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {campaign.organizationLogo}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium text-foreground">{campaign.organization}</p>
                  <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                    Verified Organization
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                A trusted nonprofit organization with a proven track record of 
                creating positive change in communities worldwide.
              </p>
              <div className="grid grid-cols-3 gap-4 rounded-lg bg-muted/50 p-3">
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Campaigns</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">₹2.4M</p>
                  <p className="text-xs text-muted-foreground">Total Raised</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-semibold text-foreground">98%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="impact" className="mt-6 space-y-6">
          <h2 className="text-lg font-semibold text-foreground">Impact Metrics</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {campaign.impact.map((item) => {
              const Icon = iconMap[item.icon] || CheckCircle2;
              return (
                <Card key={item.metric}>
                  <CardContent className="flex flex-col items-center p-6 text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <p className="mt-4 text-2xl font-bold text-foreground">{item.value}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.metric}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* AI Impact Prediction */}
          <Card className="border-primary/20 bg-primary/5">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                <p className="font-medium text-foreground">AI Impact Prediction</p>
              </div>
              <p className="mt-2 text-sm text-muted-foreground">
                If fully funded, this campaign is projected to impact an additional 
                8,000+ beneficiaries based on the organization historical performance 
                and current operational efficiency.
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="updates" className="mt-6 space-y-6">
          <h2 className="text-lg font-semibold text-foreground">Campaign Updates</h2>
          {campaign.updates.length > 0 ? (
            <div className="space-y-4">
              {campaign.updates.map((update, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4" />
                      {new Date(update.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </div>
                    <h3 className="mt-2 font-medium text-foreground">{update.title}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{update.content}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="flex flex-col items-center py-12 text-center">
                <Calendar className="h-12 w-12 text-muted-foreground/50" />
                <p className="mt-4 font-medium text-foreground">No updates yet</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Check back soon for campaign progress updates
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="donors" className="mt-6 space-y-6">
          <h2 className="text-lg font-semibold text-foreground">Recent Donors</h2>
          <div className="space-y-3">
            {[
              { name: "Anonymous", amount: 500, time: "2 hours ago" },
              { name: "Sarah M.", amount: 100, time: "5 hours ago" },
              { name: "Michael T.", amount: 250, time: "1 day ago" },
              { name: "Anonymous", amount: 50, time: "1 day ago" },
              { name: "Jennifer L.", amount: 150, time: "2 days ago" },
            ].map((donor, index) => (
              <div
                key={index}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {donor.name === "Anonymous" ? "?" : donor.name.slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-foreground">{donor.name}</p>
                    <p className="text-xs text-muted-foreground">{donor.time}</p>
                  </div>
                </div>
                <p className="font-semibold text-foreground">₹{donor.amount}</p>
              </div>
            ))}
          </div>
          <Button variant="outline" className="w-full bg-transparent">
            View All Donors
          </Button>
        </TabsContent>
      </Tabs>
    </div>
  );
}
