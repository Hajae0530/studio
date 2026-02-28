
'use client';

import { useState, useEffect, useCallback } from "react";
import { RSTIPanel } from "@/components/dashboard/RSTIPanel";
import { AgentControls } from "@/components/dashboard/AgentControls";
import { JobTable } from "@/components/dashboard/JobTable";
import { jobListingService, type JobListing } from "@/services/job-listing-service";
import { Toaster } from "@/components/ui/toaster";
import { Activity, LayoutDashboard, Database, Terminal } from "lucide-react";

export default function Dashboard() {
  const [listings, setListings] = useState<JobListing[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchListings = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await jobListingService.getAllJobListings();
      setListings(data);
    } catch (error) {
      console.error("Fetch error:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
      {/* Header */}
      <header className="border-b border-border/50 bg-background/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <Activity className="w-5 h-5 text-primary-foreground" />
            </div>
            <h1 className="text-xl font-bold font-headline tracking-tight">
              AgentFlow <span className="text-primary">AI</span>
            </h1>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium hover:text-primary transition-colors flex items-center gap-1.5">
              <LayoutDashboard className="w-4 h-4" /> Dashboard
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
              <Database className="w-4 h-4" /> Firestore Logs
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5">
              <Terminal className="w-4 h-4" /> RSTI Framework
            </a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        <section className="grid gap-8 lg:grid-cols-12">
          {/* Left Column: Definitions and Controls */}
          <div className="lg:col-span-12 space-y-8">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold font-headline">Agent Workspace</h2>
              <p className="text-muted-foreground">Manage your RSTI agent logic and monitor real-time data ingestion.</p>
            </div>
            
            <RSTIPanel />
            
            <AgentControls onRefresh={fetchListings} />
          </div>

          {/* Table Area */}
          <div className="lg:col-span-12 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Database className="w-5 h-5 text-accent" />
                Scraped Job Data
              </h3>
              <div className="text-xs text-muted-foreground bg-secondary/30 px-3 py-1 rounded-full border border-border">
                Collection: <span className="text-accent font-mono">jobListings</span>
              </div>
            </div>
            <JobTable listings={listings} loading={isLoading} />
          </div>
        </section>
      </main>

      {/* Deployment Note (Static Overlay/Footer for Prototype) */}
      <footer className="border-t border-border/50 py-12 bg-secondary/10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-xl mx-auto bg-card p-6 rounded-2xl border border-border shadow-xl">
            <h4 className="font-bold mb-2">Firebase Deployment Steps</h4>
            <div className="text-left text-xs space-y-2 font-mono text-muted-foreground">
              <p>1. Ensure Firebase CLI is installed: <span className="text-primary">npm install -g firebase-tools</span></p>
              <p>2. Initialize project: <span className="text-primary">firebase init hosting</span></p>
              <p>3. Build the app: <span className="text-primary">npm run build</span></p>
              <p>4. Deploy: <span className="text-primary">firebase deploy</span></p>
            </div>
          </div>
          <p className="mt-8 text-xs text-muted-foreground">AgentFlow AI © 2024. Prototype Framework V1.0</p>
        </div>
      </footer>

      <Toaster />
    </div>
  );
}
