"use client";

import { useMemo, useState, type Dispatch, type SetStateAction } from "react";
import { Building2, Edit3, Plus, Save, Trash2, UsersRound, X } from "lucide-react";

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
import type { Client, ClientStatus } from "@/lib/types";
import { formatCurrency, uid } from "@/lib/utils";

const statuses: ClientStatus[] = [
  "Lead",
  "Proposal Sent",
  "In Progress",
  "Waiting",
  "Completed",
];

const blankClient: Omit<Client, "id" | "updatedAt"> = {
  name: "",
  company: "",
  email: "",
  project: "",
  status: "Lead",
  value: 0,
  notes: "",
};

const selectClass =
  "h-10 w-full rounded-md border border-input bg-background/70 px-3 py-2 text-sm shadow-sm focus-ring";

interface ClientCrmProps {
  clients: Client[];
  setClients: Dispatch<SetStateAction<Client[]>>;
  storageError?: string | null;
}

export function ClientCrm({ clients, setClients, storageError }: ClientCrmProps) {
  const [draft, setDraft] = useState(blankClient);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const editingClient = useMemo(
    () => clients.find((client) => client.id === editingId),
    [clients, editingId],
  );

  function updateDraft<K extends keyof typeof draft>(
    field: K,
    value: (typeof draft)[K],
  ) {
    setDraft((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setDraft(blankClient);
    setEditingId(null);
    setError("");
  }

  function handleSubmit() {
    if (!draft.name.trim() || !draft.project.trim()) {
      setError("Client name and project are required.");
      return;
    }

    const payload = {
      ...draft,
      value: Number(draft.value) || 0,
      updatedAt: new Date().toISOString().slice(0, 10),
    };

    if (editingId) {
      setClients((current) =>
        current.map((client) =>
          client.id === editingId ? { ...payload, id: editingId } : client,
        ),
      );
    } else {
      setClients((current) => [{ ...payload, id: uid("client") }, ...current]);
    }

    resetForm();
  }

  function handleEdit(client: Client) {
    setDraft({
      name: client.name,
      company: client.company,
      email: client.email,
      project: client.project,
      status: client.status,
      value: client.value,
      notes: client.notes,
    });
    setEditingId(client.id);
    setError("");
  }

  function handleDelete(id: string) {
    setClients((current) => current.filter((client) => client.id !== id));
    if (editingId === id) {
      resetForm();
    }
  }

  return (
    <section>
      <SectionHeading
        icon={UsersRound}
        eyebrow="Client CRM"
        title="Manage client relationships"
        description="Store the context that makes follow-ups sharper: project status, value, notes, and contact details."
      />

      <div className="grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
        <Card className="glass-panel">
          <CardHeader>
            <CardTitle>{editingClient ? "Edit client" : "Add client"}</CardTitle>
            <CardDescription>
              Keep relationship details lightweight enough to update every week.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="client-name">Client name</Label>
                <Input
                  id="client-name"
                  onChange={(event) => updateDraft("name", event.target.value)}
                  placeholder="Avery Johnson"
                  value={draft.name}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="company">Company</Label>
                <Input
                  id="company"
                  onChange={(event) => updateDraft("company", event.target.value)}
                  placeholder="Northstar Co."
                  value={draft.company}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="client-email">Email</Label>
                <Input
                  id="client-email"
                  onChange={(event) => updateDraft("email", event.target.value)}
                  placeholder="avery@example.com"
                  type="email"
                  value={draft.email}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="value">Project value</Label>
                <Input
                  id="value"
                  min={0}
                  onChange={(event) => updateDraft("value", Number(event.target.value))}
                  type="number"
                  value={draft.value}
                />
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="project">Project</Label>
                <Input
                  id="project"
                  onChange={(event) => updateDraft("project", event.target.value)}
                  placeholder="Website refresh"
                  value={draft.project}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <select
                  className={selectClass}
                  id="status"
                  onChange={(event) =>
                    updateDraft("status", event.target.value as ClientStatus)
                  }
                  value={draft.status}
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                onChange={(event) => updateDraft("notes", event.target.value)}
                placeholder="Decision makers, preferences, constraints, and next steps."
                value={draft.notes}
              />
            </div>
            {error || storageError ? (
              <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error || storageError}
              </p>
            ) : null}
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button onClick={handleSubmit} type="button">
                {editingClient ? (
                  <Save className="size-4" aria-hidden="true" />
                ) : (
                  <Plus className="size-4" aria-hidden="true" />
                )}
                {editingClient ? "Save client" : "Add client"}
              </Button>
              {editingClient ? (
                <Button onClick={resetForm} type="button" variant="ghost">
                  <X className="size-4" aria-hidden="true" />
                  Cancel
                </Button>
              ) : null}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-3">
          {clients.length ? (
            clients.map((client) => (
              <article
                className="glass-panel rounded-lg p-4"
                key={client.id}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold">{client.name}</h3>
                      <Badge
                        variant={
                          client.status === "Completed"
                            ? "success"
                            : client.status === "Waiting"
                              ? "warning"
                              : "secondary"
                        }
                      >
                        {client.status}
                      </Badge>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {client.company || "Independent client"} - {client.project}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      aria-label={`Edit ${client.name}`}
                      onClick={() => handleEdit(client)}
                      size="icon"
                      type="button"
                      variant="glass"
                    >
                      <Edit3 className="size-4" aria-hidden="true" />
                    </Button>
                    <Button
                      aria-label={`Delete ${client.name}`}
                      onClick={() => handleDelete(client.id)}
                      size="icon"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                  <div className="rounded-lg border bg-background/45 p-3">
                    <span className="text-xs text-muted-foreground">Value</span>
                    <strong className="block">{formatCurrency(client.value)}</strong>
                  </div>
                  <div className="rounded-lg border bg-background/45 p-3">
                    <span className="text-xs text-muted-foreground">Email</span>
                    <p className="truncate">{client.email || "Not added"}</p>
                  </div>
                  <div className="rounded-lg border bg-background/45 p-3">
                    <span className="text-xs text-muted-foreground">Updated</span>
                    <p>{client.updatedAt}</p>
                  </div>
                </div>
                {client.notes ? (
                  <p className="mt-3 rounded-lg bg-muted/50 p-3 text-sm text-muted-foreground">
                    {client.notes}
                  </p>
                ) : null}
              </article>
            ))
          ) : (
            <EmptyState
              icon={Building2}
              title="No clients yet"
              description="Add your first client to start tracking pipeline value, project status, and follow-up notes."
            />
          )}
        </div>
      </div>
    </section>
  );
}
