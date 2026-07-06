export type ClientStatus =
  | "Lead"
  | "Proposal Sent"
  | "In Progress"
  | "Waiting"
  | "Completed";

export type TaskStatus = "todo" | "progress" | "done";

export type TaskPriority = "Low" | "Medium" | "High";

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  project: string;
  status: ClientStatus;
  value: number;
  notes: string;
  updatedAt: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

export interface InvoiceItem {
  id: string;
  service: string;
  quantity: number;
  rate: number;
}

export interface ProposalResult {
  proposal: string;
  timeline: string[];
  questions: string[];
  pricingRange: string;
}

export interface PriceEstimate {
  min: number;
  max: number;
  weeks: string;
  complexity: number;
  summary: string;
}
