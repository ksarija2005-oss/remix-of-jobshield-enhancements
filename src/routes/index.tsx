import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { Shield, ShieldCheck, Sparkles, Briefcase, Sun, Moon } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JobShield AI — Verify jobs, match your skills" },
      { name: "description", content: "Search matched jobs, verify postings for scams, and manage your career profile with JobShield AI." },
    ],
  }),
  component: Landing,
});

function Landing() {
  const { isAuthenticated, user } = useAuth();
  const { theme, toggle } = useTheme();
  const cta = isAuthenticated ? (user?.onboarded ? "/dashboard" : "/onboarding") : "/auth";

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2 font-semibold">
          <span className="grid h-8 w-8 place-items-center rounded-md bg-primary text-primary-foreground">
            <Shield className="h-4 w-4" />
          </span>
          JobShield <span className="text-primary">AI</span>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={toggle} aria-label="Toggle theme">
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button asChild variant="ghost"><Link to="/auth">Sign in</Link></Button>
          <Button asChild><Link to={cta}>Get started</Link></Button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 pt-10 pb-16 md:pt-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
              <Sparkles className="h-3 w-3" /> AI-assisted job search
            </span>
            <h1 className="mt-4 text-4xl font-bold tracking-tight md:text-5xl">
              Smarter matches. <span className="text-primary">Safer</span> applications.
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              JobShield AI surfaces roles that fit your skills and lets you verify job postings
              before you apply — all in a clean workspace built for candidates.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link to={cta}>Start free</Link></Button>
              <Button asChild variant="outline" size="lg"><Link to="/auth">I already have an account</Link></Button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              { icon: Briefcase, title: "Matched roles", body: "Personalised recommendations from your preferred role and skills." },
              { icon: ShieldCheck, title: "Verify postings", body: "Run a quick trust check on any job URL before applying." },
              { icon: Sparkles, title: "Skill autocomplete", body: "Search from 300+ curated skills, or add your own." },
              { icon: Shield, title: "Private by default", body: "Your profile stays on your device in this demo build." },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-4 text-card-foreground shadow-sm">
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="mt-3 font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
