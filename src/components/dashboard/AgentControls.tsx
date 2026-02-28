
'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Play, Loader2, Sparkles } from "lucide-react";
import { runAgentAction } from "@/actions/agent-actions";
import { useToast } from "@/hooks/use-toast";

interface AgentControlsProps {
  onRefresh: () => void;
}

export function AgentControls({ onRefresh }: AgentControlsProps) {
  const [isRunning, setIsRunning] = useState(false);
  const { toast } = useToast();

  const handleRunAgent = async () => {
    setIsRunning(true);
    const result = await runAgentAction();
    setIsRunning(false);

    if (result.success) {
      toast({
        title: "Agent Execution Complete",
        description: "Successfully scraped 5 job listings into Firestore.",
      });
      onRefresh();
    } else {
      toast({
        variant: "destructive",
        title: "Agent Error",
        description: result.error || "Something went wrong.",
      });
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-primary/5 border border-primary/20 rounded-xl">
      <div className="space-y-1">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-primary" />
          Autonomous Agent Control
        </h3>
        <p className="text-sm text-muted-foreground max-w-md">
          Trigger the RSTI-based browsing agent to simulate deep-web crawling and data extraction.
        </p>
      </div>
      <Button 
        onClick={handleRunAgent} 
        disabled={isRunning}
        size="lg"
        className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold px-8 shadow-lg shadow-accent/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
      >
        {isRunning ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Browsing...
          </>
        ) : (
          <>
            <Play className="w-4 h-4 mr-2" />
            Run Agent
          </>
        )}
      </Button>
    </div>
  );
}
