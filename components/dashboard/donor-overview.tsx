"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { donorDashboardData } from "@/lib/data";
import { IndianRupee, Heart, Star, TrendingUp } from "lucide-react";

const stats = [
  {
    label: "Total Donated",
    value: `₹${donorDashboardData.totalDonated.toLocaleString()}`,
    icon: IndianRupee,
    change: "+₹275 this month",
    changeType: "positive" as const,
  },
  {
    label: "Campaigns Supported",
    value: donorDashboardData.campaignsSupported.toString(),
    icon: Heart,
    change: "+2 this month",
    changeType: "positive" as const,
  },
  {
    label: "Impact Score",
    value: donorDashboardData.impactScore.toString(),
    icon: Star,
    change: "Top 15% of donors",
    changeType: "neutral" as const,
  },
  {
    label: "Giving Streak",
    value: "6 months",
    icon: TrendingUp,
    change: "Personal best!",
    changeType: "positive" as const,
  },
];

export function DonorOverview() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <Card
          key={stat.label}
          className={`transition-all duration-500 ${
            mounted ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: `${index * 100}ms` }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <stat.icon className="h-5 w-5 text-primary" />
              </div>
            </div>
            <div className="mt-4">
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
            <p
              className={`mt-2 text-xs ${
                stat.changeType === "positive"
                  ? "text-primary"
                  : stat.changeType === "negative"
                    ? "text-destructive"
                    : "text-muted-foreground"
              }`}
            >
              {stat.change}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
