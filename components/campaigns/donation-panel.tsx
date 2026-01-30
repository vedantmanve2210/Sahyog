"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { campaigns } from "@/lib/data";
import { toast } from "sonner";
import {
  Heart,
  CreditCard,
  Shield,
  Sparkles,
  Gift,
  Calendar,
  CheckCircle2,
} from "lucide-react";

interface DonationPanelProps {
  campaign: (typeof campaigns)[0];
}

const suggestedAmounts = [25, 50, 100, 250, 500, 1000];

export function DonationPanel({ campaign }: DonationPanelProps) {
  const router = useRouter();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState("");
  const [isRecurring, setIsRecurring] = useState(false);
  const [coverFees, setCoverFees] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);

  const progress = (campaign.raised / campaign.goal) * 100;
  const donationAmount = selectedAmount || Number(customAmount) || 0;
  const platformFee = coverFees ? donationAmount * 0.029 + 0.3 : 0;
  const totalAmount = donationAmount + platformFee;

  const handleDonate = () => {
    if (donationAmount <= 0) return;
    const params = new URLSearchParams({
      campaignId: campaign.id,
      amount: totalAmount.toFixed(2),
      campaignTitle: campaign.title,
    });
    router.push(`/donate/checkout?${params.toString()}`);
  };

  return (
    <div className="sticky top-24 space-y-6">
      {/* Progress Card */}
      <Card>
        <CardContent className="p-6">
          <div className="space-y-4">
            <Progress value={progress} className="h-3" />
            <div className="flex items-center justify-between">
              <div>
                <p className="text-3xl font-bold text-foreground">
                  ₹{campaign.raised.toLocaleString()}
                </p>
                <p className="text-sm text-muted-foreground">
                  raised of ₹{campaign.goal.toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-primary">
                  {Math.round(progress)}%
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="flex items-center gap-1 text-muted-foreground">
                <Heart className="h-4 w-4" />
                {campaign.donors.toLocaleString()} donors
              </span>
              <span className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                {campaign.daysLeft} days left
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Donation Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Gift className="h-5 w-5" />
            Make a Donation
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* AI Suggested Amount */}
          <div className="rounded-lg border border-primary/20 bg-primary/5 p-3">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">AI Suggestion</span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              Based on your giving history and this campaign needs, we suggest a 
              donation of <span className="font-semibold text-primary">₹100</span>
            </p>
          </div>

          {/* Amount Selection */}
          <div>
            <Label className="text-sm font-medium">Select Amount</Label>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {suggestedAmounts.map((amount) => (
                <Button
                  key={amount}
                  variant={selectedAmount === amount ? "default" : "outline"}
                  onClick={() => {
                    setSelectedAmount(amount);
                    setCustomAmount("");
                  }}
                  className="h-12"
                >
                  ₹{amount}
                </Button>
              ))}
            </div>
            <div className="mt-3">
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                  ₹
                </span>
                <Input
                  type="number"
                  placeholder="Custom amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setSelectedAmount(null);
                  }}
                  className="pl-7"
                />
              </div>
            </div>
          </div>

          {/* Recurring Toggle */}
          <div className="flex items-center justify-between rounded-lg border border-border p-3">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <div>
                <p className="text-sm font-medium">Monthly Donation</p>
                <p className="text-xs text-muted-foreground">
                  Become a sustaining supporter
                </p>
              </div>
            </div>
            <Switch checked={isRecurring} onCheckedChange={setIsRecurring} />
          </div>

          {/* Options */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="cover-fees" className="text-sm font-normal cursor-pointer">
                Cover transaction fees
                <span className="ml-1 text-xs text-muted-foreground">
                  (+₹{platformFee.toFixed(2)})
                </span>
              </Label>
              <Switch id="cover-fees" checked={coverFees} onCheckedChange={setCoverFees} />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="anonymous" className="text-sm font-normal cursor-pointer">
                Donate anonymously
              </Label>
              <Switch id="anonymous" checked={isAnonymous} onCheckedChange={setIsAnonymous} />
            </div>
          </div>

          <Separator />

          {/* Total */}
          <div className="flex items-center justify-between">
            <span className="font-medium text-foreground">Total</span>
            <span className="text-2xl font-bold text-foreground">
              ₹{totalAmount.toFixed(2)}
              {isRecurring && <span className="text-sm font-normal text-muted-foreground">/mo</span>}
            </span>
          </div>

          {/* Donate Button */}
          <Button
            size="lg"
            className="w-full gap-2"
            onClick={handleDonate}
            disabled={donationAmount <= 0}
          >
            <CreditCard className="h-5 w-5" />
            {isRecurring ? "Start Monthly Donation" : "Donate Now"}
          </Button>

          {/* Trust Indicators */}
          <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Shield className="h-3.5 w-3.5" />
              Secure
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Tax Deductible
            </span>
          </div>
        </CardContent>
      </Card>

      {/* Matching Funds */}
      <Card className="border-accent/30 bg-accent/5">
        <CardContent className="flex items-start gap-3 p-4">
          <Badge className="bg-accent text-accent-foreground">2X</Badge>
          <div>
            <p className="font-medium text-foreground">Matching Funds Active</p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Your donation will be doubled by our corporate sponsors until Feb 28!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
