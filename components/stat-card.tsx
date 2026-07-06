"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  tone?: "sky" | "emerald" | "amber" | "rose";
}

const toneMap = {
  sky: "from-sky-500/18 to-cyan-500/8 text-sky-600 dark:text-sky-300",
  emerald:
    "from-emerald-500/18 to-teal-500/8 text-emerald-700 dark:text-emerald-300",
  amber: "from-amber-500/20 to-orange-500/8 text-amber-700 dark:text-amber-300",
  rose: "from-rose-500/18 to-pink-500/8 text-rose-700 dark:text-rose-300",
};

export function StatCard({
  icon: Icon,
  label,
  value,
  detail,
  tone = "sky",
}: StatCardProps) {
  return (
    <motion.article
      className="glass-panel relative overflow-hidden rounded-lg p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      <div
        className={cn(
          "absolute inset-x-0 top-0 h-24 bg-gradient-to-br",
          toneMap[tone],
        )}
        aria-hidden="true"
      />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-muted-foreground">{label}</p>
          <strong className="mt-3 block text-3xl font-semibold tracking-normal">
            {value}
          </strong>
          <span className="mt-2 block text-xs text-muted-foreground">{detail}</span>
        </div>
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-background/70 shadow-sm">
          <Icon className="size-5" aria-hidden="true" />
        </div>
      </div>
    </motion.article>
  );
}
