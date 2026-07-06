"use client";

import {
  BarChart3,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  DollarSign,
  Users,
} from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
import { StatCard } from "@/components/stat-card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import type { Client, Task } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

interface DashboardProps {
  clients: Client[];
  tasks: Task[];
  hydrated: boolean;
}

export function Dashboard({ clients, tasks, hydrated }: DashboardProps) {
  const activeClients = clients.filter((client) =>
    ["In Progress", "Proposal Sent", "Waiting"].includes(client.status),
  );
  const ongoingProjects = clients.filter((client) => client.status === "In Progress");
  const pendingTasks = tasks.filter((task) => task.status !== "done");
  const monthlyIncome = activeClients.reduce((sum, client) => sum + client.value, 0);
  const completedTasks = tasks.filter((task) => task.status === "done").length;
  const completion = tasks.length ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const pipeline = [
    { label: "Lead", count: clients.filter((client) => client.status === "Lead").length },
    {
      label: "Proposal",
      count: clients.filter((client) => client.status === "Proposal Sent").length,
    },
    {
      label: "Active",
      count: clients.filter((client) => client.status === "In Progress").length,
    },
    {
      label: "Waiting",
      count: clients.filter((client) => client.status === "Waiting").length,
    },
  ];
  const maxPipeline = Math.max(...pipeline.map((item) => item.count), 1);

  if (!hydrated) {
    return (
      <div className="space-y-5">
        <Skeleton className="h-28 rounded-lg" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Skeleton className="h-36 rounded-lg" />
          <Skeleton className="h-36 rounded-lg" />
          <Skeleton className="h-36 rounded-lg" />
          <Skeleton className="h-36 rounded-lg" />
        </div>
        <Skeleton className="h-80 rounded-lg" />
      </div>
    );
  }

  return (
    <section>
      <SectionHeading
        icon={BarChart3}
        eyebrow="Command center"
        title="Today at a glance"
        description="Track client momentum, open delivery work, and projected revenue from one focused freelancer cockpit."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          icon={Users}
          label="Active clients"
          value={String(activeClients.length)}
          detail={`${clients.length} total relationships`}
          tone="sky"
        />
        <StatCard
          icon={BriefcaseBusiness}
          label="Ongoing projects"
          value={String(ongoingProjects.length)}
          detail="Currently in delivery"
          tone="emerald"
        />
        <StatCard
          icon={Clock3}
          label="Pending tasks"
          value={String(pendingTasks.length)}
          detail={`${completion}% task completion`}
          tone="amber"
        />
        <StatCard
          icon={DollarSign}
          label="Monthly estimate"
          value={formatCurrency(monthlyIncome)}
          detail="From active pipeline value"
          tone="rose"
        />
      </div>

      <div className="mt-5 grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <article className="glass-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Pipeline health</h3>
              <p className="text-sm text-muted-foreground">
                Where your client work is concentrated right now.
              </p>
            </div>
            <Badge variant="secondary">Local data</Badge>
          </div>
          <div className="mt-6 space-y-4">
            {pipeline.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span>{item.label}</span>
                  <span className="text-muted-foreground">{item.count}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-md bg-muted">
                  <div
                    className="h-full rounded-md bg-gradient-to-r from-sky-500 via-teal-400 to-amber-300"
                    style={{ width: `${Math.max((item.count / maxPipeline) * 100, 8)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className="glass-panel rounded-lg p-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-semibold">Delivery pulse</h3>
              <p className="text-sm text-muted-foreground">
                Keep the next action obvious.
              </p>
            </div>
            <CheckCircle2 className="size-5 text-emerald-500" aria-hidden="true" />
          </div>
          <div className="mt-6 space-y-3">
            {tasks.slice(0, 4).map((task) => (
              <div
                className="flex items-center justify-between gap-3 rounded-lg border bg-background/45 p-3"
                key={task.id}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{task.title}</p>
                  <p className="text-xs text-muted-foreground">{task.dueDate}</p>
                </div>
                <Badge
                  variant={
                    task.status === "done"
                      ? "success"
                      : task.priority === "High"
                        ? "warning"
                        : "outline"
                  }
                >
                  {task.priority}
                </Badge>
              </div>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}
