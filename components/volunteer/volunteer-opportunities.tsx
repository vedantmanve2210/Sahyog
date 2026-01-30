"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { volunteerOpportunities } from "@/lib/data";
import { MapPin, Clock, Sparkles, Building2 } from "lucide-react";
import { toast } from "sonner";

export function VolunteerOpportunities() {
  const handleApply = (title: string) => {
    toast.success("Application submitted!", {
      description: `Your application for "${title}" has been sent to the organization.`,
    });
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing <span className="font-medium text-foreground">{volunteerOpportunities.length}</span> opportunities
        </p>
        <Badge variant="secondary" className="gap-1">
          <Sparkles className="h-3 w-3" />
          AI Matched
        </Badge>
      </div>

      <div className="space-y-4">
        {volunteerOpportunities.map((opportunity) => (
          <Card key={opportunity.id} className="transition-shadow hover:shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">{opportunity.type}</Badge>
                    <Badge variant="secondary" className="gap-1 text-[10px]">
                      <Sparkles className="h-2.5 w-2.5" />
                      92% match
                    </Badge>
                  </div>
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {opportunity.title}
                  </h3>
                  <div className="mt-1 flex items-center gap-2 text-sm text-primary">
                    <Building2 className="h-4 w-4" />
                    {opportunity.organization}
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground">
                    {opportunity.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {opportunity.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {opportunity.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {opportunity.commitment}
                    </span>
                  </div>
                </div>

                <div className="flex flex-row gap-2 sm:flex-col">
                  <Button 
                    onClick={() => handleApply(opportunity.title)}
                    className="flex-1 sm:flex-none"
                  >
                    Apply Now
                  </Button>
                  <Button variant="outline" className="flex-1 sm:flex-none bg-transparent">
                    Learn More
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
