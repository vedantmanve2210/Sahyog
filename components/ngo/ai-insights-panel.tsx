"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  TrendingUp,
  Users,
  Lightbulb,
  ArrowRight,
  Bell,
} from "lucide-react";

const insights = [
  {
    type: "opportunity",
    icon: TrendingUp,
    title: "Peak Giving Time",
    description: "Your donors are most active between 6-9 PM. Schedule updates during this window for 40% higher engagement.",
    action: "Schedule Update",
  },
  {
    type: "suggestion",
    icon: Users,
    title: "Donor Retention Alert",
    description: "12 recurring donors haven not engaged in 30+ days. Personalized outreach could prevent churn.",
    action: "View Donors",
  },
  {
    type: "insight",
    icon: Lightbulb,
    title: "Content Recommendation",
    description: "Campaigns with video updates see 65% more donations. Consider adding a video to your Clean Water campaign.",
    action: "Add Video",
  },
];

export function AIInsightsPanel() {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Insights
          <Badge className="ml-auto bg-primary/20 text-primary hover:bg-primary/20">
            3 new
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {insights.map((insight, index) => (
          <div
            key={index}
            className="rounded-lg border border-border bg-card p-3"
          >
            <div className="flex items-start gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <insight.icon className="h-4 w-4 text-primary" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">
                  {insight.title}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {insight.description}
                </p>
                <Button
                  variant="link"
                  size="sm"
                  className="h-auto p-0 mt-2 text-xs text-primary"
                >
                  {insight.action}
                  <ArrowRight className="ml-1 h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full gap-2 bg-transparent">
          <Bell className="h-4 w-4" />
          Configure AI Alerts
        </Button>
      </CardContent>
    </Card>
  );
}
