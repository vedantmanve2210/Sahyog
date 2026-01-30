"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { campaigns } from "@/lib/data";
import { ArrowRight, MapPin, Users, Clock, AlertTriangle } from "lucide-react";

export function CampaignsPreview() {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);

  const featuredCampaigns = campaigns.filter((c) => c.featured).slice(0, 3);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index"));
            setVisibleItems((prev) =>
              prev.includes(index) ? prev : [...prev, index]
            );
          }
        });
      },
      { threshold: 0.2 }
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Featured Campaigns
            </h2>
            <p className="mt-2 text-lg text-muted-foreground">
              Make an immediate impact with these urgent causes
            </p>
          </div>
          <Button variant="outline" asChild className="group bg-transparent">
            <Link href="/campaigns">
              View All Campaigns
              <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
        </div>

        {/* Campaigns Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featuredCampaigns.map((campaign, index) => {
            const progress = (campaign.raised / campaign.goal) * 100;

            return (
              <Card
                key={campaign.id}
                data-index={index}
                className={`group overflow-hidden transition-all duration-500 hover:shadow-xl ${
                  visibleItems.includes(index)
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Image placeholder */}
                <div className="relative aspect-[16/10] bg-muted">
                  <div className="absolute inset-0 flex items-center justify-center bg-primary/5">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                      {campaign.organizationLogo}
                    </div>
                  </div>
                  {/* Category badge */}
                  <Badge className="absolute left-3 top-3 bg-background/90 text-foreground hover:bg-background/90">
                    {campaign.category}
                  </Badge>
                  {/* Urgent badge */}
                  {campaign.urgent && (
                    <Badge variant="destructive" className="absolute right-3 top-3 gap-1">
                      <AlertTriangle className="h-3 w-3" />
                      Urgent
                    </Badge>
                  )}
                </div>

                <CardContent className="p-5">
                  {/* Organization */}
                  <p className="text-sm font-medium text-primary">
                    {campaign.organization}
                  </p>

                  {/* Title */}
                  <h3 className="mt-1 line-clamp-2 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {campaign.title}
                  </h3>

                  {/* Description */}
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
                      {campaign.donors.toLocaleString()} donors
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {campaign.daysLeft} days left
                    </span>
                  </div>

                  {/* Action */}
                  <Button className="mt-5 w-full" asChild>
                    <Link href={`/campaigns/${campaign.id}`}>
                      Donate Now
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
