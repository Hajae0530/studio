
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ShieldCheck, Target, Zap, Info } from "lucide-react";

const RSTI_DATA = [
  {
    key: "Rules",
    icon: ShieldCheck,
    description: "Governing constraints for agent behavior, including request limits, domain white-lists, and compliance protocols.",
    color: "text-primary"
  },
  {
    key: "Strategy",
    icon: Target,
    description: "High-level search methodology (BFS/DFS), site prioritization, and recursive depth parameters for discovering relevant pages.",
    color: "text-accent"
  },
  {
    key: "Tools",
    icon: Zap,
    description: "Specialized modules for headless browsing, DOM parsing, and LLM-based data extraction from unstructured HTML.",
    color: "text-primary"
  },
  {
    key: "Information",
    icon: Info,
    description: "The targeted data schema: Job Title, Office Location, and direct Application Link captured in real-time.",
    color: "text-accent"
  }
];

export function RSTIPanel() {
  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="text-xl font-headline tracking-tight flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-primary" />
          RSTI Framework Logic
        </CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 md:grid-cols-2">
        {RSTI_DATA.map((item) => (
          <div key={item.key} className="flex gap-4 p-4 rounded-lg bg-secondary/30 border border-border/20 transition-all hover:border-primary/30">
            <div className={`shrink-0 p-2 rounded-md bg-background ${item.color}`}>
              <item.icon className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-semibold text-sm mb-1">{item.key}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
