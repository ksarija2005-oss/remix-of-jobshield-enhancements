import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/_authenticated/verify")({
  head: () => ({ meta: [{ title: "Verify a job — JobShield AI" }, { name: "robots", content: "noindex" }] }),
  component: VerifyPage,
});

const CHECKS = [
  "Secure Connection (HTTPS)",
  "Valid Domain Format",
  "No Suspicious Keywords",
  "Trusted Job Platform",
];

function VerifyPage() {
  const [url, setUrl] = useState("");
  const [verified, setVerified] = useState(false);
  const [busy, setBusy] = useState(false);

  function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setBusy(true);
    // Static demo — no network requests, always the same result.
    setTimeout(() => { setBusy(false); setVerified(true); }, 400);
  }

  function reset() {
    setVerified(false);
    setUrl("");
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight md:text-3xl">Verify a job posting</h1>
        <p className="mt-1 text-muted-foreground">
          Paste any job URL and we'll show a trust snapshot. This is a static prototype —
          real domain verification will land in a future version.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Job URL</CardTitle>
          <CardDescription>Any URL is accepted for demonstration.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerify} className="flex flex-col gap-3 sm:flex-row">
            <div className="flex-1 space-y-1.5">
              <Label htmlFor="url" className="sr-only">Job URL</Label>
              <Input
                id="url" type="text" value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="https://example.com/careers/frontend-engineer"
              />
            </div>
            <Button type="submit" disabled={busy || !url.trim()}>
              {busy ? "Checking…" : "Verify Now"}
            </Button>
          </form>
        </CardContent>
      </Card>

      {verified && (
        <Card>
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-primary" />
                  Trust score
                </CardTitle>
                <CardDescription className="mt-1 break-all">{url}</CardDescription>
              </div>
              <Badge className="bg-green-600 text-white hover:bg-green-600">Likely legitimate</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <span className="text-sm text-muted-foreground">Score</span>
                <span className="text-2xl font-semibold">92<span className="text-base text-muted-foreground">/100</span></span>
              </div>
              <Progress value={92} />
            </div>

            <div>
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Verification checks
              </h3>
              <ul className="space-y-2">
                {CHECKS.map((c) => (
                  <li key={c} className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-md border border-dashed border-border bg-muted/40 p-4 text-sm text-muted-foreground">
              This is a prototype result. Live domain and content verification will be integrated in a future version of JobShield AI.
            </div>

            <div>
              <Button variant="outline" onClick={reset}>Check another URL</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
