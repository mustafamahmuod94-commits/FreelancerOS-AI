"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, MessageSquareQuote, Send, Sparkles } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { generateProposal } from "@/lib/generators";
import type { ProposalResult } from "@/lib/types";

export function ProposalGenerator() {
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [deadline, setDeadline] = useState("");
  const [result, setResult] = useState<ProposalResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleGenerate() {
    if (description.trim().length < 24) {
      setError("Add a richer project description so the proposal can be specific.");
      return;
    }

    setError("");
    setLoading(true);
    window.setTimeout(() => {
      setResult(generateProposal({ description, budget, deadline }));
      setLoading(false);
    }, 650);
  }

  return (
    <section>
      <SectionHeading
        icon={Sparkles}
        eyebrow="Proposal lab"
        title="Create a client-ready proposal"
        description="Turn a rough brief into a polished response with timeline, questions, and pricing guidance."
      />

      <div className="grid gap-4 xl:grid-cols-[0.92fr_1.08fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>Project inputs</CardTitle>
            <CardDescription>
              Add the brief details you already know. The generator will fill the gaps with a professional structure.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="project-description">Project description</Label>
              <Textarea
                id="project-description"
                onChange={(event) => setDescription(event.target.value)}
                placeholder="Example: Build a responsive SaaS landing page with pricing, testimonials, CMS-ready sections, analytics, and SEO basics."
                value={description}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="budget">Budget</Label>
                <Input
                  id="budget"
                  inputMode="numeric"
                  onChange={(event) => setBudget(event.target.value)}
                  placeholder="$4,000"
                  value={budget}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="deadline">Deadline</Label>
                <Input
                  id="deadline"
                  onChange={(event) => setDeadline(event.target.value)}
                  placeholder="August 15"
                  value={deadline}
                />
              </div>
            </div>
            {error ? (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
            <Button className="w-full sm:w-auto" onClick={handleGenerate} type="button">
              {loading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="size-4" aria-hidden="true" />
              )}
              Generate proposal
            </Button>
          </CardContent>
        </Card>

        <Card className="glass-panel min-h-[460px]">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Generated output</CardTitle>
              <CardDescription>
                Built for fast copy editing before sending to the client.
              </CardDescription>
            </div>
            <Badge variant="secondary">AI-style</Badge>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="space-y-4">
                <Skeleton className="h-28 rounded-lg" />
                <Skeleton className="h-24 rounded-lg" />
                <Skeleton className="h-24 rounded-lg" />
              </div>
            ) : result ? (
              <motion.div
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
                initial={{ opacity: 0, y: 10 }}
              >
                <div className="rounded-lg border bg-background/45 p-4">
                  <div className="mb-3 flex items-center gap-2 font-semibold">
                    <MessageSquareQuote className="size-4 text-primary" aria-hidden="true" />
                    Proposal
                  </div>
                  <p className="text-sm leading-6 text-muted-foreground">{result.proposal}</p>
                </div>
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="rounded-lg border bg-background/45 p-4">
                    <h4 className="mb-3 text-sm font-semibold">Suggested timeline</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {result.timeline.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-lg border bg-background/45 p-4">
                    <h4 className="mb-3 text-sm font-semibold">Client questions</h4>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      {result.questions.map((item) => (
                        <li key={item}>- {item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="rounded-lg border border-primary/20 bg-primary/10 p-4">
                  <p className="text-sm text-muted-foreground">Suggested pricing range</p>
                  <strong className="mt-1 block text-2xl font-semibold">
                    {result.pricingRange}
                  </strong>
                </div>
              </motion.div>
            ) : (
              <div className="glass-subtle flex min-h-80 items-center justify-center rounded-lg p-8 text-center">
                <div>
                  <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <Sparkles className="size-6" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold">Your proposal will appear here</h3>
                  <p className="mt-2 max-w-md text-sm text-muted-foreground">
                    Add a client brief, budget, and deadline to generate a structured response.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
