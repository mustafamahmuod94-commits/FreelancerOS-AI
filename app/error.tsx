"use client";

import { AlertTriangle, RotateCcw } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background p-6">
      <section className="glass-panel max-w-lg rounded-lg p-8 text-center">
        <div className="mx-auto mb-5 flex size-12 items-center justify-center rounded-lg bg-destructive/10 text-destructive">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-semibold">Something needs a quick reset.</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          FreelancerOS AI hit an unexpected state. Your browser data is stored
          locally, so refreshing this view is safe.
        </p>
        <p className="mt-2 text-xs text-muted-foreground">{error.message}</p>
        <Button className="mt-6" onClick={reset}>
          <RotateCcw className="size-4" aria-hidden="true" />
          Try again
        </Button>
      </section>
    </main>
  );
}
