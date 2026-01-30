"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  TrendingUp,
  Users,
  Calendar,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const trendingTopics = [
  { tag: "CleanWater", posts: 234 },
  { tag: "EducationForAll", posts: 189 },
  { tag: "ClimateAction", posts: 156 },
  { tag: "HungerRelief", posts: 142 },
  { tag: "VolunteerStories", posts: 98 },
];

const suggestedOrganizations = [
  { name: "WaterAid Global", followers: "12.5K", logo: "WA" },
  { name: "Bright Futures", followers: "8.2K", logo: "BF" },
  { name: "Green Earth Alliance", followers: "6.8K", logo: "GE" },
];

const upcomingEvents = [
  { title: "Virtual Volunteer Meetup", date: "Feb 5, 2026", type: "Online" },
  { title: "Annual Fundraising Gala", date: "Feb 14, 2026", type: "In-Person" },
  { title: "Impact Report Webinar", date: "Feb 20, 2026", type: "Online" },
];

export function CommunitySidebar() {
  return (
    <div className="sticky top-24 space-y-6">
      {/* AI-Powered Connections */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="p-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <p className="font-medium text-foreground">AI Connections</p>
          </div>
          <p className="mt-2 text-sm text-muted-foreground">
            Connect with donors and volunteers who share your interests and giving patterns.
          </p>
          <Button size="sm" className="mt-3 w-full">
            Find Connections
          </Button>
        </CardContent>
      </Card>

      {/* Trending Topics */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <TrendingUp className="h-4 w-4" />
            Trending Topics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {trendingTopics.map((topic) => (
            <button
              key={topic.tag}
              className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm transition-colors hover:bg-muted"
            >
              <span className="font-medium text-primary">#{topic.tag}</span>
              <span className="text-xs text-muted-foreground">{topic.posts} posts</span>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Suggested Organizations */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Users className="h-4 w-4" />
            Suggested to Follow
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {suggestedOrganizations.map((org) => (
            <div key={org.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="h-10 w-10">
                  <AvatarFallback className="bg-primary/10 text-primary text-xs">
                    {org.logo}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-1">
                    <p className="text-sm font-medium text-foreground">{org.name}</p>
                    <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
                  </div>
                  <p className="text-xs text-muted-foreground">{org.followers} followers</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="h-7 text-xs bg-transparent">
                Follow
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center gap-2 text-base">
            <Calendar className="h-4 w-4" />
            Upcoming Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.title}
              className="rounded-lg border border-border p-3"
            >
              <p className="text-sm font-medium text-foreground">{event.title}</p>
              <div className="mt-1 flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{event.date}</span>
                <Badge variant="secondary" className="text-[10px]">
                  {event.type}
                </Badge>
              </div>
            </div>
          ))}
          <Button variant="link" className="h-auto p-0 text-sm text-primary" asChild>
            <Link href="#">
              View all events
              <ArrowRight className="ml-1 h-3 w-3" />
            </Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
