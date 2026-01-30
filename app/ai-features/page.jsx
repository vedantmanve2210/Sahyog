"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AIChatbot } from "@/components/ai-chatbot";
import { AIFeatureShowcase } from "@/components/ai/ai-feature-showcase";
import { AIDemoSection } from "@/components/ai/ai-demo-section";
import { AIUseCases } from "@/components/ai/ai-use-cases";

export default function AIFeaturesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5" />
          <div className="container mx-auto px-4 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center max-w-3xl mx-auto"
            >
              <span className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-4">
                AI-Powered Features
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
                Intelligent Tools for
                <span className="text-primary"> Maximum Impact</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover how AI enhances every aspect of our platform, from personalized 
                donor matching to intelligent campaign optimization and automated impact reporting.
              </p>
            </motion.div>
          </div>
        </section>

        <AIFeatureShowcase />
        <AIDemoSection />
        <AIUseCases />
      </main>
      <Footer />
      <AIChatbot />
    </div>
  );
}
