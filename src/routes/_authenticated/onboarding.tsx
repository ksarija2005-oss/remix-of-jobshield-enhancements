import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Autocomplete } from "@/components/jobshield/Autocomplete";
import { SkillsInput } from "@/components/jobshield/SkillsInput";
import { JOB_ROLES, SKILLS } from "@/lib/jobshield-data";
import { toast } from "sonner";

export const Route = createFileRoute("/_authenticated/onboarding")({
  head: () => ({ meta: [{ title: "Onboarding — JobShield AI" }, { name: "robots", content: "noindex" }] }),
  component: Onboarding,
});

const QUICK_ADD = ["JavaScript", "TypeScript", "React", "Node.js", "Python", "SQL", "AWS", "Docker"];

function Onboarding() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState(user?.role ?? "");
  const [skills, setSkills] = useState<string[]>(user?.skills ?? []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!role.trim()) { toast.error("Please enter your preferred job role."); return; }
    if (skills.length === 0) { toast.error("Add at least one skill."); return; }
    updateProfile({ role: role.trim(), skills, onboarded: true });
    toast.success("Profile saved.");
    navigate({ to: "/dashboard", replace: true });
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Set up your profile</CardTitle>
          <CardDescription>
            Tell us what you do and what you know — we'll match you to relevant roles.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="role">Preferred job role</Label>
              <Autocomplete
                id="role"
                value={role}
                onChange={setRole}
                options={JOB_ROLES}
                placeholder="e.g. Full Stack Developer"
              />
              <p className="text-xs text-muted-foreground">Search suggestions or type a custom role.</p>
            </div>

            <div className="space-y-2">
              <Label>Skills</Label>
              <SkillsInput
                value={skills}
                onChange={setSkills}
                options={SKILLS}
                quickAdd={QUICK_ADD}
                placeholder="Search from 300+ skills or add your own…"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Button type="submit">Save & continue</Button>
              {user?.onboarded && (
                <Button type="button" variant="ghost" onClick={() => navigate({ to: "/dashboard" })}>
                  Cancel
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
