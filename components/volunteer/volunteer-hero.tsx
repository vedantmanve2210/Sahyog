"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Sparkles, Users, Globe, Calendar } from "lucide-react";

const stats = [
  { label: "Active Volunteers", value: "5,200+", icon: Users },
  { label: "Countries", value: "65+", icon: Globe },
  { label: "Hours Contributed", value: "125K+", icon: Calendar },
];

export function VolunteerHero() {
  return (
    <section className="relative overflow-hidden bg-primary/5 py-16 md:py-20">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-[10%] -top-[20%] h-[400px] w-[400px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-[10%] -left-[10%] h-[300px] w-[300px] rounded-full bg-accent/10 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="secondary" className="mb-4 gap-1">
            <Sparkles className="h-3 w-3" />
            AI-Matched Opportunities
          </Badge>
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            Turn Your Passion Into{" "}
            <span className="text-primary">Action</span>
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Find volunteer opportunities that match your skills, interests, and availability. 
            Make a hands-on difference in causes you care about.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg">Browse Opportunities</Button>
            <Button size="lg" variant="outline">
              How It Works
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-4 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <stat.icon className="h-6 w-6 text-primary" />
              </div>
              <p className="text-2xl font-bold text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
