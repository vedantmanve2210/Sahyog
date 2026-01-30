"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Brain,
  MessageSquareText,
  BarChart3,
  Target,
  FileText,
  Users,
  Sparkles,
  TrendingUp,
  Search,
  Heart,
  Mail,
  Shield,
} from "lucide-react";

const aiFeatures = [
  {
    icon: Brain,
    title: "Smart Donor Matching",
    description:
      "AI analyzes donor preferences, giving history, and interests to recommend the most relevant campaigns.",
    status: "showcase",
    implementation: "Uses collaborative filtering and content-based recommendations to match donors with causes they care about.",
    benefits: ["40% increase in donation conversion", "Personalized campaign feeds", "Interest-based suggestions"],
  },
  {
    icon: MessageSquareText,
    title: "AI Chatbot Assistant",
    description:
      "24/7 intelligent support that answers questions, guides donations, and provides campaign information.",
    status: "showcase",
    implementation: "Natural language processing powered chatbot that understands context and provides helpful responses.",
    benefits: ["Instant donor support", "Campaign Q&A", "Donation guidance"],
  },
  {
    icon: BarChart3,
    title: "Predictive Analytics",
    description:
      "ML models predict donation trends, optimal campaign timing, and donor retention patterns.",
    status: "showcase",
    implementation: "Time-series forecasting and regression models analyze historical data to predict future outcomes.",
    benefits: ["Campaign success prediction", "Optimal launch timing", "Donor churn prevention"],
  },
  {
    icon: Target,
    title: "Campaign Optimization",
    description:
      "AI suggests improvements for campaign descriptions, images, and goals based on successful patterns.",
    status: "showcase",
    implementation: "Analyzes top-performing campaigns to provide actionable recommendations for new campaigns.",
    benefits: ["A/B testing automation", "Content suggestions", "Goal optimization"],
  },
  {
    icon: FileText,
    title: "Auto Impact Reports",
    description:
      "Automatically generate beautiful impact reports from campaign data and updates.",
    status: "showcase",
    implementation: "Natural language generation creates narrative reports from structured campaign data.",
    benefits: ["Save hours on reporting", "Consistent quality", "Donor-friendly format"],
  },
  {
    icon: Users,
    title: "Donor Segmentation",
    description:
      "ML clustering identifies donor segments for targeted communication and engagement strategies.",
    status: "showcase",
    implementation: "K-means clustering and RFM analysis segment donors by behavior and value.",
    benefits: ["Targeted messaging", "Retention strategies", "VIP identification"],
  },
  {
    icon: Search,
    title: "Semantic Search",
    description:
      "Find campaigns, NGOs, and content using natural language queries instead of keywords.",
    status: "showcase",
    implementation: "Vector embeddings enable meaning-based search across all platform content.",
    benefits: ["Natural queries", "Better discovery", "Related campaigns"],
  },
  {
    icon: Mail,
    title: "Smart Communications",
    description:
      "AI drafts personalized thank-you messages, updates, and engagement emails.",
    status: "showcase",
    implementation: "Large language models generate contextual, personalized communication templates.",
    benefits: ["Personalized at scale", "Consistent voice", "Time savings"],
  },
  {
    icon: Shield,
    title: "Fraud Detection",
    description:
      "ML models identify suspicious activities and protect the platform from fraudulent campaigns.",
    status: "showcase",
    implementation: "Anomaly detection algorithms monitor transactions and campaign activities.",
    benefits: ["Real-time monitoring", "Risk scoring", "Automated alerts"],
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 },
};

export function AIFeatureShowcase() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            AI Capabilities Overview
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Each feature is designed to enhance the donor experience and help NGOs 
            maximize their impact. Here's where AI can be integrated throughout the platform.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {aiFeatures.map((feature, index) => (
            <motion.div key={index} variants={item}>
              <Card className="h-full hover:shadow-lg transition-shadow border-border/50 bg-card">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="p-2 rounded-lg bg-primary/10 text-primary">
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="bg-accent/20 text-accent-foreground">
                      <Sparkles className="h-3 w-3 mr-1" />
                      AI Feature
                    </Badge>
                  </div>
                  <CardTitle className="text-lg mt-3">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                  <div className="p-3 bg-muted/50 rounded-lg">
                    <p className="text-xs text-muted-foreground font-medium mb-2">
                      How it works:
                    </p>
                    <p className="text-xs text-foreground/80">
                      {feature.implementation}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {feature.benefits.map((benefit, i) => (
                      <span
                        key={i}
                        className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
