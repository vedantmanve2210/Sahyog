"use client";

import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { donorDashboardData } from "@/lib/data";
import { History, ExternalLink, Download, CheckCircle2 } from "lucide-react";

export function DonationHistory() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0">
        <CardTitle className="flex items-center gap-2">
          <History className="h-5 w-5" />
          Recent Donations
        </CardTitle>
        <Button variant="outline" size="sm" className="gap-1 bg-transparent">
          <Download className="h-4 w-4" />
          Export
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Campaign</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Receipt</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {donorDashboardData.recentDonations.map((donation) => (
              <TableRow key={donation.id}>
                <TableCell>
                  <Link
                    href={`/campaigns/${donation.id}`}
                    className="font-medium text-foreground hover:text-primary hover:underline"
                  >
                    {donation.campaign}
                  </Link>
                </TableCell>
                <TableCell className="font-semibold">₹{donation.amount}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(donation.date).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                  })}
                </TableCell>
                <TableCell>
                  <Badge
                    variant="secondary"
                    className="gap-1 bg-primary/10 text-primary hover:bg-primary/10"
                  >
                    <CheckCircle2 className="h-3 w-3" />
                    {donation.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ExternalLink className="h-4 w-4" />
                    <span className="sr-only">View receipt</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>

        <div className="mt-4 flex justify-center">
          <Button variant="outline" size="sm">
            View All Donations
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
