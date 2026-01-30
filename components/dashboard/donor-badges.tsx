"use client";

import React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { donorDashboardData } from "@/lib/data";
import { Award, Calendar, Star, Users, Lock } from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  award: Award,
  calendar: Calendar,
  star: Star,
  users: Users,
};

export function DonorBadges() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Award className="h-5 w-5" />
          Your Badges
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {donorDashboardData.badges.map((badge) => {
            const Icon = iconMap[badge.icon] || Award;
            return (
              <div
                key={badge.name}
                className={`relative flex flex-col items-center rounded-lg border p-4 text-center transition-all ${
                  badge.earned
                    ? "border-primary/20 bg-primary/5"
                    : "border-border bg-muted/30 opacity-60"
                }`}
              >
                {!badge.earned && (
                  <div className="absolute right-2 top-2">
                    <Lock className="h-3 w-3 text-muted-foreground" />
                  </div>
                )}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${
                    badge.earned ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p
                  className={`mt-2 text-xs font-medium ${
                    badge.earned ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {badge.name}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg bg-muted/50 p-3 text-center">
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">1 badge</span> until next level
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
