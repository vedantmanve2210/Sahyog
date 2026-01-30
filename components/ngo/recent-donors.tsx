"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ngoDashboardData } from "@/lib/data";
import { Users, RefreshCw } from "lucide-react";

export function RecentDonors() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="h-5 w-5" />
          Recent Donors
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {ngoDashboardData.recentDonors.map((donor, index) => (
          <div
            key={index}
            className="flex items-center justify-between rounded-lg border border-border p-3"
          >
            <div className="flex items-center gap-3">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-primary/10 text-primary">
                  {donor.name === "Anonymous"
                    ? "?"
                    : donor.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium text-foreground">{donor.name}</p>
                <p className="text-xs text-muted-foreground">{donor.date}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold text-foreground">₹{donor.amount}</p>
              {donor.recurring && (
                <Badge variant="secondary" className="mt-1 gap-1 text-[10px]">
                  <RefreshCw className="h-2.5 w-2.5" />
                  Monthly
                </Badge>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
