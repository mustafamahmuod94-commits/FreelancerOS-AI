"use client";

import { useState, type Dispatch, type SetStateAction } from "react";
import {
  CheckCircle2,
  ClipboardList,
  Edit3,
  GripVertical,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";

import { EmptyState } from "@/components/empty-state";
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
import { Textarea } from "@/components/ui/textarea";
import type { Task, TaskPriority, TaskStatus } from "@/lib/types";
import { cn, uid } from "@/lib/utils";

const columns: { id: TaskStatus; label: string; helper: string }[] = [
  { id: "todo", label: "To Do", helper: "Ready to schedule" },
  { id: "progress", label: "In Progress", helper: "Currently moving" },
  { id: "done", label: "Done", helper: "Completed work" },
];

const blankTask: Omit<Task, "id"> = {
  title: "",
  description: "",
  status: "todo",
  priority: "Medium",
  dueDate: "",
};

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background/70 px-3 py-2 text-sm shadow-sm focus-ring";

interface TaskBoardProps {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
  storageError?: string | null;
}

export function TaskBoard({ tasks, setTasks, storageError }: TaskBoardProps) {
  const [draft, setDraft] = useState(blankTask);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  function updateDraft<K extends keyof typeof draft>(
    field: K,
    value: (typeof draft)[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setDraft(blankTask);
    setEditingId(null);
    setError("");
  }

  function handleSubmit() {
    if (!draft.title.trim()) {
      setError("Task title is required.");
      return;
    }

    if (editingId) {
      setTasks((current) =>
        current.map((task) => (task.id === editingId ? { ...draft, id: editingId } : task)),
      );
    } else {
      setTasks((current) => [{ ...draft, id: uid("task") }, ...current]);
    }

    resetForm();
  }

  function handleEdit(task: Task) {
    setDraft({
      title: task.title,
      description: task.description,
      status: task.status,
      priority: task.priority,
      dueDate: task.dueDate,
    });
    setEditingId(task.id);
    setError("");
  }

  function moveTask(id: string, status: TaskStatus) {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, status } : task)),
    );
  }

  function deleteTask(id: string) {
    setTasks((current) => current.filter((task) => task.id !== id));
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section>
      <SectionHeading
        icon={ClipboardList}
        eyebrow="Task board"
        title="Move work from idea to done"
        description="A compact kanban board for delivery work, follow-ups, admin tasks, and launch checklists."
      />

      <div className="grid gap-4 xl:grid-cols-[360px_1fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>{editingId ? "Edit task" : "Create task"}</CardTitle>
            <CardDescription>
              Add enough context that future-you can act without rereading a thread.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="task-title">Title</Label>
              <Input
                id="task-title"
                onChange={(event) => updateDraft("title", event.target.value)}
                placeholder="Draft onboarding email"
                value={draft.title}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="task-description">Description</Label>
              <Textarea
                id="task-description"
                onChange={(event) => updateDraft("description", event.target.value)}
                placeholder="What needs to happen, links, blockers, or acceptance notes."
                value={draft.description}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="task-status">Status</Label>
                <select
                  className={selectClass}
                  id="task-status"
                  onChange={(event) =>
                    updateDraft("status", event.target.value as TaskStatus)
                  }
                  value={draft.status}
                >
                  {columns.map((column) => (
                    <option key={column.id} value={column.id}>
                      {column.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="task-priority">Priority</Label>
                <select
                  className={selectClass}
                  id="task-priority"
                  onChange={(event) =>
                    updateDraft("priority", event.target.value as TaskPriority)
                  }
                  value={draft.priority}
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="due-date">Due date</Label>
              <Input
                id="due-date"
                onChange={(event) => updateDraft("dueDate", event.target.value)}
                type="date"
                value={draft.dueDate}
              />
            </div>
            {error || storageError ? (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error || storageError}
              </p>
            ) : null}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button onClick={handleSubmit} type="button">
                {editingId ? (
                  <Save className="size-4" aria-hidden="true" />
                ) : (
                  <Plus className="size-4" aria-hidden="true" />
                )}
                {editingId ? "Save task" : "Create task"}
              </Button>
              {editingId ? (
                <Button onClick={resetForm} type="button" variant="ghost">
                  <X className="size-4" aria-hidden="true" />
                  Cancel
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 lg:grid-cols-3">
          {columns.map((column) => {
            const columnTasks = tasks.filter((task) => task.status === column.id);
            return (
              <div
                className={cn(
                  "glass-panel min-h-[420px] rounded-lg p-3 transition",
                  draggingId ? "ring-1 ring-primary/30" : "",
                )}
                key={column.id}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  if (draggingId) {
                    moveTask(draggingId, column.id);
                  }
                  setDraggingId(null);
                }}
              >
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <div>
                    <h3 className="font-semibold">{column.label}</h3>
                    <p className="text-xs text-muted-foreground">{column.helper}</p>
                  </div>
                  <Badge variant="outline">{columnTasks.length}</Badge>
                </div>

                <div className="space-y-3">
                  {columnTasks.length ? (
                    columnTasks.map((task) => (
                      <article
                        className="cursor-grab rounded-lg border bg-background/70 p-3 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:cursor-grabbing"
                        draggable
                        key={task.id}
                        onDragEnd={() => setDraggingId(null)}
                        onDragStart={() => setDraggingId(task.id)}
                      >
                        <div className="flex items-start gap-2">
                          <GripVertical
                            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
                            aria-hidden="true"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2">
                              <h4 className="text-sm font-semibold">{task.title}</h4>
                              <Badge
                                variant={
                                  task.priority === "High"
                                    ? "warning"
                                    : task.priority === "Low"
                                      ? "outline"
                                      : "secondary"
                                }
                              >
                                {task.priority}
                              </Badge>
                            </div>
                            {task.description ? (
                              <p className="mt-2 text-xs leading-5 text-muted-foreground">
                                {task.description}
                              </p>
                            ) : null}
                            <div className="mt-3 flex items-center justify-between gap-2">
                              <span className="text-xs text-muted-foreground">
                                {task.dueDate || "No due date"}
                              </span>
                              <div className="flex gap-1">
                                {task.status !== "done" ? (
                                  <Button
                                    aria-label={`Mark ${task.title} done`}
                                    onClick={() => moveTask(task.id, "done")}
                                    size="icon"
                                    type="button"
                                    variant="ghost"
                                  >
                                    <CheckCircle2 className="size-4" aria-hidden="true" />
                                  </Button>
                                ) : null}
                                <Button
                                  aria-label={`Edit ${task.title}`}
                                  onClick={() => handleEdit(task)}
                                  size="icon"
                                  type="button"
                                  variant="ghost"
                                >
                                  <Edit3 className="size-4" aria-hidden="true" />
                                </Button>
                                <Button
                                  aria-label={`Delete ${task.title}`}
                                  onClick={() => deleteTask(task.id)}
                                  size="icon"
                                  type="button"
                                  variant="ghost"
                                >
                                  <Trash2 className="size-4" aria-hidden="true" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    ))
                  ) : (
                    <EmptyState
                      className="min-h-48 p-5"
                      icon={ClipboardList}
                      title="No tasks"
                      description="Drop a card here or create a new task for this lane."
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
