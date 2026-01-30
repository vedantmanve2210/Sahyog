"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Sparkles,
  Send,
  Loader2,
  CheckCircle2,
  Lightbulb,
  FileText,
  Target,
  MessageSquare,
} from "lucide-react";

export function AIDemoSection() {
  const [campaignInput, setCampaignInput] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<string | null>(null);
  const [activeDemo, setActiveDemo] = useState("optimizer");

  const handleGenerate = () => {
    if (!campaignInput.trim()) return;
    setIsGenerating(true);
    
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedContent(
        `Based on your campaign description, here are AI-powered suggestions:\n\n` +
        `**Title Optimization:**\n"${campaignInput.slice(0, 30)}..." → "Transform Lives: ${campaignInput.slice(0, 20)}..."\n\n` +
        `**Key Improvements:**\n` +
        `• Add emotional storytelling elements\n` +
        `• Include specific impact metrics\n` +
        `• Use action-oriented language\n\n` +
        `**Recommended Goal:** ₹${Math.floor(Math.random() * 50000 + 10000).toLocaleString()}\n\n` +
        `**Best Launch Time:** Tuesday at 10 AM (based on donor activity patterns)`
      );
      setIsGenerating(false);
    }, 2000);
  };

  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Hello! I'm your AI assistant. Ask me anything about campaigns, donations, or how to maximize your impact!" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatLoading, setIsChatLoading] = useState(false);

  const handleChat = () => {
    if (!chatInput.trim()) return;
    
    setChatMessages(prev => [...prev, { role: "user", content: chatInput }]);
    setIsChatLoading(true);
    setChatInput("");

    setTimeout(() => {
      const responses = [
        "Great question! Based on successful campaigns, I recommend focusing on storytelling and showing specific impact metrics. For example, '₹50 provides clean water for a family of 4 for a month' performs much better than vague statements.",
        "Looking at your giving history, you might be interested in our new education initiative in Southeast Asia. It aligns with your past donations to children's causes and has a 95% efficiency rating.",
        "To maximize your donation impact, consider setting up a monthly recurring donation. Our data shows that recurring donors contribute 42% more annually and provide NGOs with predictable funding.",
      ];
      setChatMessages(prev => [...prev, { 
        role: "assistant", 
        content: responses[Math.floor(Math.random() * responses.length)]
      }]);
      setIsChatLoading(false);
    }, 1500);
  };

  const [reportData, setReportData] = useState<string | null>(null);
  const [isReportGenerating, setIsReportGenerating] = useState(false);

  const generateReport = () => {
    setIsReportGenerating(true);
    setTimeout(() => {
      setReportData(
        `# Q4 2025 Impact Report\n\n` +
        `## Executive Summary\n` +
        `Your generous contributions have made a remarkable difference this quarter. Here's what we achieved together:\n\n` +
        `## Key Metrics\n` +
        `- **Total Raised:** ₹127,450\n` +
        `- **Donors Engaged:** 1,247\n` +
        `- **Projects Funded:** 12\n` +
        `- **Lives Impacted:** 5,430\n\n` +
        `## Highlighted Achievement\n` +
        `Thanks to your support, we completed the Clean Water Initiative in rural Kenya, providing sustainable water access to 3 villages.\n\n` +
        `## Looking Forward\n` +
        `With your continued support, we're launching 5 new projects in Q1 2026 focused on education and healthcare.`
      );
      setIsReportGenerating(false);
    }, 2500);
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Interactive Demos
          </Badge>
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Experience AI in Action
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Try our AI features with these interactive demonstrations. 
            These showcase how AI would work when fully integrated.
          </p>
        </div>

        <Tabs defaultValue="optimizer" className="max-w-4xl mx-auto" onValueChange={setActiveDemo}>
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="optimizer" className="gap-2">
              <Target className="h-4 w-4" />
              Campaign Optimizer
            </TabsTrigger>
            <TabsTrigger value="assistant" className="gap-2">
              <MessageSquare className="h-4 w-4" />
              AI Assistant
            </TabsTrigger>
            <TabsTrigger value="reports" className="gap-2">
              <FileText className="h-4 w-4" />
              Auto Reports
            </TabsTrigger>
          </TabsList>

          <TabsContent value="optimizer">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-primary" />
                  AI Campaign Optimizer
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Enter your campaign description and get AI-powered suggestions for improvement
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Describe your campaign... (e.g., 'We're raising funds to build a school in rural Nepal for underprivileged children')"
                  value={campaignInput}
                  onChange={(e) => setCampaignInput(e.target.value)}
                  className="min-h-[120px]"
                />
                <Button 
                  onClick={handleGenerate} 
                  disabled={isGenerating || !campaignInput.trim()}
                  className="w-full"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Analyzing with AI...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Optimize Campaign
                    </>
                  )}
                </Button>

                <AnimatePresence>
                  {generatedContent && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 bg-muted/50 rounded-lg border border-border mt-4">
                        <div className="flex items-center gap-2 mb-3">
                          <CheckCircle2 className="h-4 w-4 text-primary" />
                          <span className="font-medium text-sm">AI Suggestions</span>
                        </div>
                        <div className="text-sm whitespace-pre-wrap text-foreground/80">
                          {generatedContent}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assistant">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-primary" />
                  AI Donor Assistant
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Chat with our AI to get personalized recommendations and answers
                </p>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] overflow-y-auto mb-4 space-y-4 p-4 bg-muted/30 rounded-lg">
                  {chatMessages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                    >
                      <div
                        className={`max-w-[80%] p-3 rounded-lg ${
                          msg.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-card border border-border"
                        }`}
                      >
                        <p className="text-sm">{msg.content}</p>
                      </div>
                    </motion.div>
                  ))}
                  {isChatLoading && (
                    <div className="flex justify-start">
                      <div className="bg-card border border-border p-3 rounded-lg">
                        <Loader2 className="h-4 w-4 animate-spin" />
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask about campaigns, donations, or impact..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleChat()}
                  />
                  <Button onClick={handleChat} disabled={isChatLoading}>
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reports">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-primary" />
                  Automated Impact Reports
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Generate beautiful donor reports automatically from campaign data
                </p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted/30 rounded-lg border border-border">
                  <h4 className="font-medium mb-2">Sample Campaign Data</h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Total Raised</p>
                      <p className="font-semibold">₹127,450</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Donors</p>
                      <p className="font-semibold">1,247</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Projects</p>
                      <p className="font-semibold">12</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Lives Impacted</p>
                      <p className="font-semibold">5,430</p>
                    </div>
                  </div>
                </div>

                <Button 
                  onClick={generateReport} 
                  disabled={isReportGenerating}
                  className="w-full"
                >
                  {isReportGenerating ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Generating Report...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4 mr-2" />
                      Generate Impact Report
                    </>
                  )}
                </Button>

                <AnimatePresence>
                  {reportData && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="p-4 bg-card rounded-lg border border-border mt-4">
                        <div className="prose prose-sm max-w-none dark:prose-invert">
                          <div className="whitespace-pre-wrap text-sm">
                            {reportData}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
