"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Building2,
  Heart,
  Sparkles,
  CheckCircle,
} from "lucide-react";

const useCases = [
  {
    title: "For Donors",
    icon: Heart,
    color: "text-rose-500",
    bgColor: "bg-rose-500/10",
    features: [
      {
        name: "Personalized Campaign Recommendations",
        description: "AI analyzes your interests and past donations to suggest causes you'll care about.",
        aiLocation: "Donor Dashboard > Recommended For You section",
      },
      {
        name: "Smart Search",
        description: "Find campaigns using natural language like 'education projects in Africa'",
        aiLocation: "Campaign Discovery > Search bar",
      },
      {
        name: "Impact Predictions",
        description: "See AI estimates of how your donation will create real-world impact",
        aiLocation: "Campaign Details > Impact Calculator",
      },
      {
        name: "24/7 AI Assistant",
        description: "Get instant answers about campaigns, NGOs, and donation processes",
        aiLocation: "Floating chat widget on all pages",
      },
    ],
  },
  {
    title: "For NGOs",
    icon: Building2,
    color: "text-primary",
    bgColor: "bg-primary/10",
    features: [
      {
        name: "Campaign Optimization Suite",
        description: "AI suggests title improvements, optimal goals, and best launch timing",
        aiLocation: "NGO Dashboard > Create Campaign",
      },
      {
        name: "Donor Segmentation & Insights",
        description: "ML clusters donors by behavior for targeted engagement strategies",
        aiLocation: "NGO Dashboard > Donor Analytics",
      },
      {
        name: "Automated Impact Reports",
        description: "Generate professional donor reports from campaign data automatically",
        aiLocation: "NGO Dashboard > Reports section",
      },
      {
        name: "Predictive Fundraising",
        description: "Forecast donation trends and identify at-risk donors before they lapse",
        aiLocation: "NGO Dashboard > AI Insights panel",
      },
    ],
  },
  {
    title: "For Volunteers",
    icon: Users,
    color: "text-amber-500",
    bgColor: "bg-amber-500/10",
    features: [
      {
        name: "Smart Opportunity Matching",
        description: "AI matches your skills and availability with volunteer opportunities",
        aiLocation: "Volunteer Page > Opportunities section",
      },
      {
        name: "Skill-Based Recommendations",
        description: "Get suggestions based on your professional background and interests",
        aiLocation: "Volunteer Profile > Recommended roles",
      },
      {
        name: "Schedule Optimization",
        description: "AI helps find opportunities that fit your calendar",
        aiLocation: "Volunteer Dashboard > Calendar view",
      },
      {
        name: "Impact Tracking",
        description: "Automated logging and visualization of your volunteer contributions",
        aiLocation: "Volunteer Dashboard > My Impact",
      },
    ],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function AIUseCases() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Implementation Guide
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Where AI Lives in the Platform
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive guide to all AI touchpoints across the platform, 
            organized by user type. Each feature shows exactly where it would be integrated.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="space-y-8"
        >
          {useCases.map((useCase, index) => (
            <motion.div key={index} variants={item}>
              <Card className="overflow-hidden">
                <div className={`p-4 ${useCase.bgColor} border-b border-border`}>
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg bg-background/80 ${useCase.color}`}>
                      <useCase.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground">
                      {useCase.title}
                    </h3>
                    <Badge variant="outline" className="ml-auto">
                      <Sparkles className="h-3 w-3 mr-1" />
                      {useCase.features.length} AI Features
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <div className="grid gap-4 md:grid-cols-2">
                    {useCase.features.map((feature, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-lg border border-border bg-muted/20 hover:bg-muted/40 transition-colors"
                      >
                        <div className="flex items-start gap-3">
                          <CheckCircle className={`h-5 w-5 mt-0.5 ${useCase.color}`} />
                          <div className="flex-1">
                            <h4 className="font-medium text-foreground mb-1">
                              {feature.name}
                            </h4>
                            <p className="text-sm text-muted-foreground mb-2">
                              {feature.description}
                            </p>
                            <div className="flex items-center gap-1 text-xs text-primary">
                              <span className="font-medium">Location:</span>
                              <span>{feature.aiLocation}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 text-center">
          <Card className="inline-block p-8 bg-gradient-to-br from-primary/5 to-accent/5">
            <h3 className="text-xl font-bold text-foreground mb-2">
              Ready to Experience AI-Powered Philanthropy?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Explore the platform to see these AI features in context throughout the user journey.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button asChild>
                <Link href="/campaigns">
                  Explore Campaigns
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/donor-dashboard">
                  View Donor Dashboard
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/ngo-dashboard">
                  View NGO Dashboard
                </Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
