import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DEMO_JOBS } from "@/lib/jobshield-data";
import { Briefcase, ShieldCheck, Sparkles, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({ meta: [{ title: "Dashboard — JobShield AI" }, { name: "robots", content: "noindex" }] }),
  component: Dashboard,
});

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (user && !user.onboarded) navigate({ to: "/onboarding", replace: true });
  }, [user, navigate]);

  const top = DEMO_JOBS.slice(0, 3);
  const stats = [
    { label: "Matched jobs", value: DEMO_JOBS.length, icon: Briefcase },
    { label: "Verified this week", value: 4, icon: ShieldCheck },
    { label: "Top match", value: `${DEMO_JOBS[0].match}%`, icon: TrendingUp },
    { label: "Skills tracked", value: user?.skills.length ?? 0, icon: Sparkles },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
          Welcome back, {user?.name?.split(" ")[0] || "there"} 👋
        </h1>
        <p className="mt-1 text-muted-foreground">
          Here's a snapshot of your job search on JobShield AI.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map(({ label, value, icon: Icon }) => (
          <Card key={label}>
            <CardContent className="flex items-center gap-4 py-5">
              <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="text-2xl font-semibold">{value}</div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <section>
        <div className="mb-3 flex items-end justify-between">
          <div>
            <h2 className="text-lg font-semibold">Top recommendations</h2>
            <p className="text-sm text-muted-foreground">Based on your role and skills.</p>
          </div>
          <Button asChild variant="ghost"><Link to="/jobs">See all</Link></Button>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {top.map((j) => (
            <Card key={j.id}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary">{j.match}% match</Badge>
                  <span className="text-xs text-muted-foreground">{j.posted}</span>
                </div>
                <CardTitle className="text-base leading-snug">{j.title}</CardTitle>
                <CardDescription>{j.company} · {j.location}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-1.5">
                  {j.tags.map((t) => <Badge key={t} variant="outline">{t}</Badge>)}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-border bg-card p-6 text-card-foreground">
        <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-lg font-semibold">Got a suspicious job posting?</h2>
            <p className="text-sm text-muted-foreground">Run a trust check before you apply.</p>
          </div>
          <Button asChild><Link to="/verify">Verify a job</Link></Button>
        </div>
      </section>
    </div>
  );
}
