"use client";

import { useMemo, useState } from "react";
import { Calculator, Gauge, Layers3, Timer } from "lucide-react";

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
import { estimatePrice } from "@/lib/generators";
import { cn, formatCurrency } from "@/lib/utils";

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background/70 px-3 py-2 text-sm shadow-sm focus-ring";

export function PriceEstimator() {
  const [websiteType, setWebsiteType] = useState("business");
  const [pages, setPages] = useState(6);
  const [ecommerce, setEcommerce] = useState(false);
  const [seo, setSeo] = useState("basic");
  const [custom, setCustom] = useState("light");

  const estimate = useMemo(
    () => estimatePrice({ websiteType, pages, ecommerce, seo, custom }),
    [websiteType, pages, ecommerce, seo, custom],
  );

  return (
    <section>
      <SectionHeading
        icon={Calculator}
        eyebrow="Pricing desk"
        title="Estimate a smart project range"
        description="Model the value of scope before sending a quote, with complexity and delivery timing built in."
      />

      <div className="grid gap-4 xl:grid-cols-[0.95fr_1.05fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>Scope details</CardTitle>
            <CardDescription>
              Adjust the inputs to understand how scope changes budget and delivery time.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="website-type">Website type</Label>
              <select
                className={selectClass}
                id="website-type"
                onChange={(event) => setWebsiteType(event.target.value)}
                value={websiteType}
              >
                <option value="landing">Landing page</option>
                <option value="portfolio">Portfolio</option>
                <option value="business">Business website</option>
                <option value="saas">SaaS website</option>
                <option value="marketplace">Marketplace</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="pages">Number of pages</Label>
              <Input
                id="pages"
                min={1}
                max={40}
                onChange={(event) => setPages(Number(event.target.value))}
                type="number"
                value={pages}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="seo">SEO requirements</Label>
              <select
                className={selectClass}
                id="seo"
                onChange={(event) => setSeo(event.target.value)}
                value={seo}
              >
                <option value="none">None</option>
                <option value="basic">Basic technical SEO</option>
                <option value="advanced">Advanced SEO setup</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="custom">Custom functionality</Label>
              <select
                className={selectClass}
                id="custom"
                onChange={(event) => setCustom(event.target.value)}
                value={custom}
              >
                <option value="none">None</option>
                <option value="light">Light integrations</option>
                <option value="advanced">Advanced workflows</option>
              </select>
            </div>
            <label className="flex min-h-14 items-center gap-3 rounded-lg border bg-background/45 p-3 text-sm sm:col-span-2">
              <input
                checked={ecommerce}
                className="size-4 accent-primary"
                onChange={(event) => setEcommerce(event.target.checked)}
                type="checkbox"
              />
              <span>
                Include e-commerce features
                <span className="block text-xs text-muted-foreground">
                  Product catalog, checkout setup, order flows, or platform configuration.
                </span>
              </span>
            </label>
          </CardContent>
        </Card>

        <Card className="glass-panel overflow-hidden">
          <CardHeader className="flex-row items-start justify-between gap-4">
            <div>
              <CardTitle>Estimate</CardTitle>
              <CardDescription>{estimate.summary}</CardDescription>
            </div>
            <Badge variant="secondary">Live</Badge>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-primary/20 bg-primary/10 p-5">
              <p className="text-sm text-muted-foreground">Estimated price range</p>
              <strong className="mt-2 block text-3xl font-semibold tracking-normal">
                {formatCurrency(estimate.min)} - {formatCurrency(estimate.max)}
              </strong>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-background/45 p-4">
                <Timer className="mb-3 size-5 text-primary" aria-hidden="true" />
                <p className="text-sm text-muted-foreground">Development time</p>
                <strong className="mt-1 block text-xl">{estimate.weeks}</strong>
              </div>
              <div className="rounded-lg border bg-background/45 p-4">
                <Gauge className="mb-3 size-5 text-amber-500" aria-hidden="true" />
                <p className="text-sm text-muted-foreground">Complexity score</p>
                <strong className="mt-1 block text-xl">{estimate.complexity}/100</strong>
              </div>
            </div>
            <div className="rounded-lg border bg-background/45 p-4">
              <div className="mb-3 flex items-center gap-2">
                <Layers3 className="size-4 text-emerald-500" aria-hidden="true" />
                <h4 className="text-sm font-semibold">Scope confidence</h4>
              </div>
              <div className="h-3 overflow-hidden rounded-md bg-muted">
                <div
                  className={cn(
                    "h-full rounded-md bg-gradient-to-r",
                    estimate.complexity > 70
                      ? "from-amber-400 to-rose-500"
                      : estimate.complexity > 42
                        ? "from-sky-400 to-amber-400"
                        : "from-emerald-400 to-sky-400",
                  )}
                  style={{ width: `${estimate.complexity}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Use this score to decide whether to split the project into milestones.
              </p>
            </div>
            <Button className="w-full" type="button" variant="glass">
              Prepare quote using this range
            </Button>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
