"use client";

import React from "react"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { categories } from "@/lib/data";
import { 
  Search, 
  SlidersHorizontal, 
  Sparkles,
  GraduationCap,
  HeartPulse,
  Leaf,
  Droplet,
  Utensils,
  TrendingUp,
  AlertCircle,
  Globe
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  "globe": Globe,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  "leaf": Leaf,
  "droplet": Droplet,
  "utensils": Utensils,
  "trending-up": TrendingUp,
  "alert-circle": AlertCircle,
};

const locations = [
  "All Regions",
  "Africa",
  "Asia",
  "Europe",
  "Middle East",
  "North America",
  "South America",
  "Global",
];

export function CampaignsFilters() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<string[]>([]);
  const [fundingRange, setFundingRange] = useState([0, 100]);
  const [showUrgentOnly, setShowUrgentOnly] = useState(false);

  const toggleCategory = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const toggleLocation = (location: string) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategories([]);
    setSelectedLocations([]);
    setFundingRange([0, 100]);
    setShowUrgentOnly(false);
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedLocations.length +
    (showUrgentOnly ? 1 : 0) +
    (fundingRange[0] > 0 || fundingRange[1] < 100 ? 1 : 0);

  return (
    <div className="space-y-6">
      {/* AI Recommendation Banner */}
      <Card className="border-primary/20 bg-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
          </div>
          <div>
            <p className="font-medium text-foreground">AI Recommendations</p>
            <p className="mt-0.5 text-sm text-muted-foreground">
              Get personalized campaign suggestions based on your interests
            </p>
            <Button size="sm" variant="link" className="h-auto p-0 mt-1 text-primary">
              Enable AI matching
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search campaigns..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filters Card */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-4">
          <CardTitle className="flex items-center gap-2 text-base">
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <Badge variant="secondary" className="ml-1">
                {activeFilterCount}
              </Badge>
            )}
          </CardTitle>
          {activeFilterCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="h-auto p-0 text-sm text-muted-foreground hover:text-foreground"
            >
              Clear all
            </Button>
          )}
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Categories */}
          <div>
            <Label className="text-sm font-medium">Categories</Label>
            <div className="mt-3 space-y-2">
              {categories.slice(1).map((category) => {
                const Icon = iconMap[category.icon] || Globe;
                return (
                  <button
                    key={category.name}
                    onClick={() => toggleCategory(category.name)}
                    className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-sm transition-colors ${
                      selectedCategories.includes(category.name)
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-transparent bg-muted/50 text-muted-foreground hover:bg-muted"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="h-4 w-4" />
                      {category.name}
                    </span>
                    <span className="text-xs">{category.count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Locations */}
          <div>
            <Label className="text-sm font-medium">Location</Label>
            <div className="mt-3 flex flex-wrap gap-2">
              {locations.map((location) => (
                <button
                  key={location}
                  onClick={() => toggleLocation(location)}
                  className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                    selectedLocations.includes(location)
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  {location}
                </button>
              ))}
            </div>
          </div>

          <Separator />

          {/* Funding Progress */}
          <div>
            <Label className="text-sm font-medium">Funding Progress</Label>
            <div className="mt-4 px-1">
              <Slider
                value={fundingRange}
                onValueChange={setFundingRange}
                max={100}
                step={10}
                className="w-full"
              />
              <div className="mt-2 flex justify-between text-xs text-muted-foreground">
                <span>{fundingRange[0]}% funded</span>
                <span>{fundingRange[1]}% funded</span>
              </div>
            </div>
          </div>

          <Separator />

          {/* Urgent Filter */}
          <div className="flex items-center space-x-2">
            <Checkbox
              id="urgent"
              checked={showUrgentOnly}
              onCheckedChange={(checked) => setShowUrgentOnly(checked as boolean)}
            />
            <Label htmlFor="urgent" className="flex items-center gap-2 text-sm font-normal">
              <AlertCircle className="h-4 w-4 text-destructive" />
              Show urgent campaigns only
            </Label>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
