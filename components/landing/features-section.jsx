"use client";

import { useEffect, useRef, useState } from "react";
import { 
  Shield, 
  LineChart, 
  Users, 
  Sparkles, 
  Globe, 
  CreditCard,
  CheckCircle2
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Verified NGOs",
    description: "Every organization is thoroughly vetted and verified. We ensure your donations reach legitimate causes.",
    benefits: ["Background checks", "Financial audits", "Impact verification"],
  },
  {
    icon: LineChart,
    title: "Real-Time Impact",
    description: "Track exactly how your donations are used with live updates, photos, and detailed impact reports.",
    benefits: ["Live progress tracking", "Photo updates", "Detailed reports"],
  },
  {
    icon: Users,
    title: "Community Engagement",
    description: "Connect with fellow donors, volunteers, and the communities you help. Share stories and experiences.",
    benefits: ["Discussion forums", "Volunteer matching", "Success stories"],
  },
  {
    icon: Sparkles,
    title: "AI-Powered Matching",
    description: "Our intelligent system recommends campaigns aligned with your interests and giving history.",
    benefits: ["Personalized recommendations", "Smart notifications", "Trend analysis"],
  },
  {
    icon: Globe,
    title: "Global Reach",
    description: "Support causes in 85+ countries. From local community projects to international relief efforts.",
    benefits: ["Worldwide campaigns", "Multi-currency support", "Local partnerships"],
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Industry-leading security with multiple payment options. One-time or recurring donations.",
    benefits: ["Bank-level encryption", "Multiple payment methods", "Auto-receipts"],
  },
];

export function FeaturesSection() {
  const [visibleItems, setVisibleItems] = useState([]);
  const sectionRef = useRef(null);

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
      { threshold: 0.2, rootMargin: "0px 0px -50px 0px" }
    );

    const items = sectionRef.current?.querySelectorAll("[data-index]");
    items?.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="how-it-works" 
      ref={sectionRef}
      className="bg-muted/30 py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Everything you need to make an impact
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Our platform provides all the tools for transparent, effective charitable giving
          </p>
        </div>

        {/* Features Grid */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              data-index={index}
              className={`group relative rounded-2xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/50 hover:shadow-lg ${
                visibleItems.includes(index)
                  ? "translate-y-0 opacity-100"
                  : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <feature.icon className="h-6 w-6" />
              </div>

              {/* Content */}
              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>

              {/* Benefits */}
              <ul className="mt-4 space-y-2">
                {feature.benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
