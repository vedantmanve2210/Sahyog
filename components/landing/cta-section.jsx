"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Building2, Heart } from "lucide-react";

export function CTASection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* For Donors */}
          <div
            className={`relative overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground transition-all duration-700 md:p-12 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-foreground/10" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-primary-foreground/5" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-foreground/20">
                <Heart className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold md:text-3xl">
                Ready to make a difference?
              </h3>
              <p className="mt-4 max-w-md text-primary-foreground/80">
                Join thousands of donors who are transforming lives around the
                world. Every contribution counts, no matter the size.
              </p>
              <Button
                size="lg"
                variant="secondary"
                className="mt-8 group"
                asChild
              >
                <Link href="/campaigns">
                  Start Donating Today
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>

          {/* For NGOs */}
          <div
            className={`relative overflow-hidden rounded-3xl border border-border bg-card p-8 transition-all duration-700 delay-150 md:p-12 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Background decoration */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary/5" />
            <div className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-accent/5" />

            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="h-6 w-6" />
              </div>
              <h3 className="mt-6 text-2xl font-bold text-foreground md:text-3xl">
                Are you an NGO?
              </h3>
              <p className="mt-4 max-w-md text-muted-foreground">
                Reach more donors, showcase your impact, and streamline your
                fundraising with our powerful platform built for organizations.
              </p>
              <Button size="lg" className="mt-8 group" asChild>
                <Link href="/ngo-dashboard">
                  Partner With Us
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
