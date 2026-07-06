import type { Client, Task } from "@/lib/types";

export const initialClients: Client[] = [
  {
    id: "client-aurora",
    name: "Maya Chen",
    company: "Aurora Studio",
    email: "maya@aurorastudio.dev",
    project: "Portfolio redesign",
    status: "In Progress",
    value: 4200,
    notes: "Prefers concise weekly updates and polished visual references.",
    updatedAt: "2026-06-28",
  },
  {
    id: "client-summit",
    name: "Noah Patel",
    company: "Summit Labs",
    email: "noah@summitlabs.co",
    project: "SaaS landing page",
    status: "Proposal Sent",
    value: 6800,
    notes: "Decision expected after stakeholder review.",
    updatedAt: "2026-07-02",
  },
  {
    id: "client-nova",
    name: "Elena Garcia",
    company: "Nova Retail",
    email: "elena@novaretail.com",
    project: "Shopify optimization",
    status: "Waiting",
    value: 3100,
    notes: "Needs analytics audit before the next sprint.",
    updatedAt: "2026-06-24",
  },
];

export const initialTasks: Task[] = [
  {
    id: "task-brief",
    title: "Send discovery recap",
    description: "Summarize scope, risks, and next steps for Aurora Studio.",
    status: "todo",
    priority: "High",
    dueDate: "2026-07-08",
  },
  {
    id: "task-wireframes",
    title: "Wireframe pricing page",
    description: "Create mobile-first layout and conversion notes.",
    status: "progress",
    priority: "Medium",
    dueDate: "2026-07-10",
  },
  {
    id: "task-invoice",
    title: "Invoice Shopify audit",
    description: "Prepare invoice and attach deliverables checklist.",
    status: "done",
    priority: "Low",
    dueDate: "2026-07-03",
  },
];
