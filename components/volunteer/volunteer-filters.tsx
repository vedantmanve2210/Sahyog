"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";

const types = ["Full-time", "Part-time", "Flexible", "One-time"];
const locations = ["Remote", "On-site", "Hybrid"];
const causes = ["Education", "Healthcare", "Environment", "Humanitarian", "Community"];
const skills = ["Communication", "Teaching", "Technical", "Medical", "Logistics", "Leadership"];

export function VolunteerFilters() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-6">
      {/* AI Match Card */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">AI Skill Matching</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Let AI find opportunities that match your unique skills and interests
            </p>
            <Button size="sm" variant="link" className="h-auto p-0 mt-1 text-primary">
              Complete your profile
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search opportunities..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Type */}
          <div>
            <Label className="text-sm font-medium">Commitment Type</Label>
            <div className="mt-3 space-y-2">
              {types.map((type) => (
                <div key={type} className="flex items-center space-x-2">
                  <Checkbox id={`type-${type}`} />
                  <Label htmlFor={`type-${type}`} className="text-sm font-normal cursor-pointer">
                    {type}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Location */}
          <div>
            <Label className="text-sm font-medium">Location</Label>
            <div className="mt-3 space-y-2">
              {locations.map((location) => (
                <div key={location} className="flex items-center space-x-2">
                  <Checkbox id={`loc-${location}`} />
                  <Label htmlFor={`loc-${location}`} className="text-sm font-normal cursor-pointer">
                    {location}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Cause */}
          <div>
            <Label className="text-sm font-medium">Cause Area</Label>
            <div className="mt-3 space-y-2">
              {causes.map((cause) => (
                <div key={cause} className="flex items-center space-x-2">
                  <Checkbox id={`cause-${cause}`} />
                  <Label htmlFor={`cause-${cause}`} className="text-sm font-normal cursor-pointer">
                    {cause}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Skills */}
          <div>
            <Label className="text-sm font-medium">Skills</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <button
                  key={skill}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs transition-colors hover:border-primary/50 hover:bg-primary/5"
                >
                  {skill}
                </button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
