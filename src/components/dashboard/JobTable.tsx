
'use client';

import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, MapPin, Briefcase } from "lucide-react";
import type { JobListing } from "@/services/job-listing-service";

interface JobTableProps {
  listings: JobListing[];
  loading: boolean;
}

export function JobTable({ listings, loading }: JobTableProps) {
  if (loading && listings.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 opacity-50">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-medium">Connecting to Firestore...</p>
      </div>
    );
  }

  if (listings.length === 0) {
    return (
      <div className="text-center py-20 border-2 border-dashed rounded-xl border-border/50 bg-secondary/10">
        <Briefcase className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
        <p className="text-muted-foreground">No data collected yet. Trigger the agent to begin.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/50 bg-card overflow-hidden">
      <Table>
        <TableHeader className="bg-secondary/30">
          <TableRow>
            <TableHead className="w-[40%] font-semibold">Role Title</TableHead>
            <TableHead className="font-semibold">Location</TableHead>
            <TableHead className="text-right font-semibold">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {listings.map((job) => (
            <TableRow key={job.id} className="group hover:bg-secondary/20 transition-colors">
              <TableCell className="font-medium">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                  {job.title}
                </div>
              </TableCell>
              <TableCell>
                <div className="flex items-center gap-2 text-muted-foreground group-hover:text-foreground transition-colors">
                  <MapPin className="w-3 h-3" />
                  <span className="text-xs">{job.location}</span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <a 
                  href={job.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline decoration-accent/30 underline-offset-4"
                >
                  Apply
                  <ExternalLink className="w-3 h-3" />
                </a>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
