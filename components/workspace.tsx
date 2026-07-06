"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Calculator,
  ClipboardList,
  LayoutDashboard,
  ReceiptText,
  Search,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Dashboard } from "@/components/modules/dashboard";
import { ClientCrm } from "@/components/modules/client-crm";
import { InvoiceGenerator } from "@/components/modules/invoice-generator";
import { PriceEstimator } from "@/components/modules/price-estimator";
import { ProposalGenerator } from "@/components/modules/proposal-generator";
import { TaskBoard } from "@/components/modules/task-board";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { initialClients, initialTasks } from "@/lib/sample-data";
import { useLocalStorage } from "@/lib/use-local-storage";
import type { Client, Task } from "@/lib/types";
import { cn } from "@/lib/utils";

type ViewId =
  | "dashboard"
  | "proposal"
  | "estimator"
  | "crm"
  | "tasks"
  | "invoice";

const views = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    description: "Analytics and momentum",
  },
  {
    id: "proposal",
    label: "Proposal AI",
    icon: Sparkles,
    description: "Client-ready proposals",
  },
  {
    id: "estimator",
    label: "Estimator",
    icon: Calculator,
    description: "Scope and pricing",
  },
  {
    id: "crm",
    label: "Client CRM",
    icon: UsersRound,
    description: "Relationships and notes",
  },
  {
    id: "tasks",
    label: "Task Board",
    icon: ClipboardList,
    description: "Kanban delivery",
  },
  {
    id: "invoice",
    label: "Invoices",
    icon: ReceiptText,
    description: "Printable billing",
  },
] satisfies {
  id: ViewId;
  label: string;
  icon: typeof LayoutDashboard;
  description: string;
}[];

export function Workspace() {
  const [activeView, setActiveView] = useState<ViewId>("dashboard");
  const [clients, setClients, clientsMeta] = useLocalStorage<Client[]>(
    "freelanceros-clients",
    initialClients,
  );
  const [tasks, setTasks, tasksMeta] = useLocalStorage<Task[]>(
    "freelanceros-tasks",
    initialTasks,
  );

  const active = useMemo(
    () => views.find((view) => view.id === activeView) ?? views[0],
    [activeView],
  );
  const hydrated = clientsMeta.hydrated && tasksMeta.hydrated;

  return (
    <main className="surface-grid min-h-screen overflow-hidden bg-background">
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(14,165,233,0.18),transparent_32%),linear-gradient(135deg,rgba(16,185,129,0.10),transparent_42%),linear-gradient(315deg,rgba(245,158,11,0.13),transparent_45%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid min-h-screen max-w-7xl gap-4 p-3 sm:p-4 lg:grid-cols-[280px_1fr]">
        <aside className="glass-panel no-print flex flex-col rounded-lg p-4 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
          <div className="flex items-center justify-between gap-3">
            <button
              className="flex items-center gap-3 text-left"
              onClick={() => setActiveView("dashboard")}
              type="button"
            >
              <span className="flex size-11 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-glow">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-base font-semibold">FreelancerOS AI</span>
                <span className="text-xs text-muted-foreground">Freelance command suite</span>
              </span>
            </button>
            <ThemeToggle />
          </div>

          <div className="mt-5 rounded-lg border bg-background/45 p-3">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Search className="size-4" aria-hidden="true" />
              <Input
                aria-label="Search placeholder"
                className="h-8 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0 focus-visible:ring-offset-0"
                placeholder="Search workspace"
                readOnly
              />
            </div>
          </div>

          <nav className="mt-5 grid gap-2">
            {views.map((view) => {
              const Icon = view.icon;
              const selected = activeView === view.id;
              return (
                <button
                  aria-current={selected ? "page" : undefined}
                  className={cn(
                    "group flex items-center gap-3 rounded-lg border px-3 py-3 text-left transition",
                    selected
                      ? "border-primary/30 bg-primary/10 text-primary shadow-sm"
                      : "border-transparent hover:border-border hover:bg-background/60",
                  )}
                  key={view.id}
                  onClick={() => setActiveView(view.id)}
                  type="button"
                >
                  <span
                    className={cn(
                      "flex size-9 items-center justify-center rounded-md transition",
                      selected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-medium">{view.label}</span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {view.description}
                    </span>
                  </span>
                </button>
              );
            })}
          </nav>

          <div className="mt-auto hidden rounded-lg border bg-background/45 p-4 lg:block">
            <Badge variant="secondary">Vercel ready</Badge>
            <p className="mt-3 text-sm font-medium">No backend required</p>
            <p className="mt-1 text-xs leading-5 text-muted-foreground">
              CRM, tasks, theme, and workflow state are stored locally in the browser.
            </p>
          </div>
        </aside>

        <section className="min-w-0 pb-8">
          <header className="glass-panel no-print mb-4 rounded-lg p-4 sm:p-5">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <Badge variant="outline">Premium freelancer workspace</Badge>
                <h1 className="mt-3 text-3xl font-semibold tracking-normal sm:text-4xl">
                  {active.label}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
                  Win better projects, price with confidence, manage delivery, and invoice clients from one refined local-first system.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-2 rounded-lg border bg-background/45 p-2 text-center">
                <div className="min-w-20 rounded-md p-2">
                  <span className="block text-lg font-semibold">{clients.length}</span>
                  <span className="text-xs text-muted-foreground">Clients</span>
                </div>
                <div className="min-w-20 rounded-md p-2">
                  <span className="block text-lg font-semibold">{tasks.length}</span>
                  <span className="text-xs text-muted-foreground">Tasks</span>
                </div>
                <div className="min-w-20 rounded-md p-2">
                  <span className="block text-lg font-semibold">6</span>
                  <span className="text-xs text-muted-foreground">Modules</span>
                </div>
              </div>
            </div>
          </header>

          <AnimatePresence mode="wait">
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="min-w-0"
              exit={{ opacity: 0, y: -8 }}
              initial={{ opacity: 0, y: 12 }}
              key={activeView}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              {activeView === "dashboard" ? (
                <Dashboard clients={clients} hydrated={hydrated} tasks={tasks} />
              ) : null}
              {activeView === "proposal" ? <ProposalGenerator /> : null}
              {activeView === "estimator" ? <PriceEstimator /> : null}
              {activeView === "crm" ? (
                <ClientCrm
                  clients={clients}
                  setClients={setClients}
                  storageError={clientsMeta.error}
                />
              ) : null}
              {activeView === "tasks" ? (
                <TaskBoard
                  setTasks={setTasks}
                  storageError={tasksMeta.error}
                  tasks={tasks}
                />
              ) : null}
              {activeView === "invoice" ? <InvoiceGenerator /> : null}
            </motion.div>
          </AnimatePresence>
        </section>
      </div>
    </main>
  );
}
