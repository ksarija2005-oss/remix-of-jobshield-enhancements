import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { DEMO_JOBS } from "@/lib/jobshield-data";
import { toast } from "sonner";
import { Search, MapPin, Wallet } from "lucide-react";

export const Route = createFileRoute("/_authenticated/jobs")({
  head: () => ({ meta: [{ title: "Jobs — JobShield AI" }, { name: "robots", content: "noindex" }] }),
  component: JobsPage,
});

function JobsPage() {
  const [q, setQ] = useState("");
  const filtered = DEMO_JOBS.filter((j) => {
    if (!q.trim()) return true;
    const s = q.toLowerCase();
    return (
      j.title.toLowerCase().includes(s) ||
      j.company.toLowerCase().includes(s) ||
      j.tags.some((t) => t.toLowerCase().includes(s))
    );
  });

  function handleApply() {
    toast("Application functionality will be integrated in a future version.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Recommended jobs</h1>
        <p className="mt-1 text-muted-foreground">
          Demo listings tailored to your profile. Apply is disabled in this prototype.
        </p>
      </div>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={q} onChange={(e) => setQ(e.target.value)}
          placeholder="Search title, company, or skill…" className="pl-9"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((j) => (
          <Card key={j.id}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Badge variant="secondary">{j.match}% match</Badge>
                <span className="text-xs text-muted-foreground">{j.posted}</span>
              </div>
              <CardTitle className="text-lg leading-snug">{j.title}</CardTitle>
              <CardDescription>{j.company}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-muted-foreground">{j.description}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><MapPin className="h-3 w-3" /> {j.location}</span>
                <span className="inline-flex items-center gap-1"><Wallet className="h-3 w-3" /> {j.salary}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {j.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
              </div>
              <div className="pt-2">
                <Button onClick={handleApply}>Apply</Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground">No jobs match your search.</p>
        )}
      </div>
    </div>
  );
}
