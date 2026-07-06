import type { PriceEstimate, ProposalResult } from "@/lib/types";
import { clamp, formatCurrency } from "@/lib/utils";

export function generateProposal({
  description,
  budget,
  deadline,
}: {
  description: string;
  budget: string;
  deadline: string;
}): ProposalResult {
  const cleanDescription = description.trim();
  const numericBudget = Number(budget.replace(/[^0-9.]/g, ""));
  const hasBudget = Number.isFinite(numericBudget) && numericBudget > 0;
  const lower = cleanDescription.toLowerCase();
  const complexity =
    1 +
    (lower.includes("ecommerce") || lower.includes("e-commerce") ? 2 : 0) +
    (lower.includes("dashboard") || lower.includes("automation") ? 2 : 0) +
    (lower.includes("seo") ? 1 : 0) +
    (cleanDescription.length > 260 ? 1 : 0);
  const min = hasBudget ? numericBudget * 0.9 : 1800 + complexity * 650;
  const max = hasBudget ? numericBudget * 1.2 : min + 1800 + complexity * 550;

  return {
    proposal: `Hi there, thanks for sharing the project details. I can help turn this into a polished, reliable delivery by first clarifying the core goals, then designing a practical execution plan around scope, timeline, and measurable outcomes. Based on your brief, my focus would be to deliver ${cleanDescription.toLowerCase()} with clean communication, responsive implementation, and a final handoff that is easy for your team to maintain.`,
    timeline: [
      "Discovery and scope alignment: 1-2 business days",
      "Structure, UX, and technical planning: 2-4 business days",
      "Build sprint with review checkpoints: 1-3 weeks",
      `Launch prep, QA, and handoff: ${deadline ? `before ${deadline}` : "2-3 business days"}`,
    ],
    questions: [
      "What business outcome should this project improve first?",
      "Who approves scope, design, and final launch decisions?",
      "Are there brand assets, examples, analytics, or technical constraints I should review?",
      "What would make this project feel clearly successful 30 days after launch?",
    ],
    pricingRange: `${formatCurrency(min)} - ${formatCurrency(max)}`,
  };
}

export function estimatePrice({
  websiteType,
  pages,
  ecommerce,
  seo,
  custom,
}: {
  websiteType: string;
  pages: number;
  ecommerce: boolean;
  seo: string;
  custom: string;
}): PriceEstimate {
  const baseByType: Record<string, number> = {
    landing: 1200,
    portfolio: 1800,
    business: 3200,
    saas: 5800,
    marketplace: 8200,
  };
  const seoMultiplier: Record<string, number> = {
    none: 0,
    basic: 450,
    advanced: 1200,
  };
  const customMultiplier: Record<string, number> = {
    none: 0,
    light: 900,
    advanced: 2400,
  };

  const pageCount = clamp(pages, 1, 40);
  const base = baseByType[websiteType] ?? baseByType.business;
  const pageCost = Math.max(0, pageCount - 1) * 280;
  const ecommerceCost = ecommerce ? 2200 : 0;
  const min = base + pageCost + ecommerceCost + seoMultiplier[seo] + customMultiplier[custom];
  const complexity = clamp(
    Math.round(
      22 +
        pageCount * 2.2 +
        (ecommerce ? 18 : 0) +
        (seo === "advanced" ? 16 : seo === "basic" ? 7 : 0) +
        (custom === "advanced" ? 22 : custom === "light" ? 10 : 0),
    ),
    15,
    100,
  );
  const max = Math.round(min * (1.22 + complexity / 260));
  const weekMin = Math.max(1, Math.round(complexity / 22));
  const weekMax = weekMin + (complexity > 65 ? 3 : complexity > 40 ? 2 : 1);

  return {
    min,
    max,
    weeks: `${weekMin}-${weekMax} weeks`,
    complexity,
    summary:
      complexity > 70
        ? "High-touch build with multiple delivery risks to clarify before kickoff."
        : complexity > 42
          ? "Moderate build with enough scope to benefit from phased milestones."
          : "Lean build that can move quickly with focused content and approvals.",
  };
}
