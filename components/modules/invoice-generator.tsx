"use client";

import { useMemo, useState } from "react";
import { Download, FileText, Plus, ReceiptText, Trash2 } from "lucide-react";

import { SectionHeading } from "@/components/section-heading";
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
import type { InvoiceItem } from "@/lib/types";
import { formatCurrency, uid } from "@/lib/utils";

const startingItems: InvoiceItem[] = [
  { id: "invoice-strategy", service: "Strategy and discovery", quantity: 1, rate: 450 },
  { id: "invoice-build", service: "Design and development", quantity: 1, rate: 2200 },
];

export function InvoiceGenerator() {
  const [clientName, setClientName] = useState("Aurora Studio");
  const [clientEmail, setClientEmail] = useState("maya@aurorastudio.dev");
  const [invoiceNumber, setInvoiceNumber] = useState("FOS-2026-001");
  const [items, setItems] = useState<InvoiceItem[]>(startingItems);

  const total = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity * item.rate, 0),
    [items],
  );

  function updateItem(
    id: string,
    field: "service" | "quantity" | "rate",
    value: string,
  ) {
    setItems((current) =>
      current.map((item) => {
        if (item.id !== id) {
          return item;
        }

        if (field === "service") {
          return { ...item, service: value };
        }

        if (field === "quantity") {
          return { ...item, quantity: Number(value) || 0 };
        }

        return { ...item, rate: Number(value) || 0 };
      }),
    );
  }

  function addItem() {
    setItems((current) => [
      ...current,
      { id: uid("invoice"), service: "New service", quantity: 1, rate: 500 },
    ]);
  }

  function removeItem(id: string) {
    setItems((current) => current.filter((item) => item.id !== id));
  }

  function printInvoice() {
    window.print();
  }

  return (
    <section>
      <SectionHeading
        icon={ReceiptText}
        eyebrow="Invoice studio"
        title="Generate a professional invoice"
        description="Create a clear client invoice with editable service lines and a print-ready export."
      />

      <div className="grid gap-4 xl:grid-cols-[0.88fr_1.12fr]">
        <Card className="glass-panel no-print">
          <CardHeader>
            <CardTitle>Invoice details</CardTitle>
            <CardDescription>
              Update client information and services before exporting.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="invoice-client">Client</Label>
                <Input
                  id="invoice-client"
                  onChange={(event) => setClientName(event.target.value)}
                  value={clientName}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="invoice-email">Email</Label>
                <Input
                  id="invoice-email"
                  onChange={(event) => setClientEmail(event.target.value)}
                  type="email"
                  value={clientEmail}
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="invoice-number">Invoice number</Label>
              <Input
                id="invoice-number"
                onChange={(event) => setInvoiceNumber(event.target.value)}
                value={invoiceNumber}
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <Label>Services</Label>
                <Button onClick={addItem} size="sm" type="button" variant="secondary">
                  <Plus className="size-4" aria-hidden="true" />
                  Add line
                </Button>
              </div>
              {items.map((item) => (
                <div className="rounded-lg border bg-background/45 p-3" key={item.id}>
                  <div className="grid gap-3 sm:grid-cols-[1fr_90px_120px_40px]">
                    <Input
                      aria-label="Service"
                      onChange={(event) =>
                        updateItem(item.id, "service", event.target.value)
                      }
                      value={item.service}
                    />
                    <Input
                      aria-label="Quantity"
                      min={0}
                      onChange={(event) =>
                        updateItem(item.id, "quantity", event.target.value)
                      }
                      type="number"
                      value={item.quantity}
                    />
                    <Input
                      aria-label="Rate"
                      min={0}
                      onChange={(event) =>
                        updateItem(item.id, "rate", event.target.value)
                      }
                      type="number"
                      value={item.rate}
                    />
                    <Button
                      aria-label={`Remove ${item.service}`}
                      onClick={() => removeItem(item.id)}
                      size="icon"
                      type="button"
                      variant="ghost"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
            <Button className="w-full" onClick={printInvoice} type="button">
              <Download className="size-4" aria-hidden="true" />
              Export printable invoice
            </Button>
          </CardContent>
        </Card>

        <Card className="print-area overflow-hidden border bg-white text-slate-950 shadow-soft">
          <CardHeader className="border-b bg-slate-950 text-white">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="mb-3 inline-flex items-center gap-2 rounded-md bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em]">
                  <FileText className="size-3.5" aria-hidden="true" />
                  Invoice
                </div>
                <CardTitle className="text-2xl text-white">FreelancerOS AI</CardTitle>
                <CardDescription className="text-slate-300">
                  Freelance services invoice
                </CardDescription>
              </div>
              <div className="text-sm text-slate-300 sm:text-right">
                <p>{invoiceNumber}</p>
                <p>{new Date().toISOString().slice(0, 10)}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Bill to
                </p>
                <h3 className="mt-2 text-lg font-semibold">{clientName || "Client name"}</h3>
                <p className="text-sm text-slate-500">{clientEmail || "client@example.com"}</p>
              </div>
              <div className="sm:text-right">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Total due
                </p>
                <strong className="mt-2 block text-3xl">{formatCurrency(total)}</strong>
              </div>
            </div>

            <div className="mt-8 overflow-hidden rounded-lg border border-slate-200">
              <div className="grid grid-cols-[1fr_80px_110px_120px] bg-slate-100 px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                <span>Service</span>
                <span>Qty</span>
                <span>Rate</span>
                <span className="text-right">Amount</span>
              </div>
              {items.map((item) => (
                <div
                  className="grid grid-cols-[1fr_80px_110px_120px] border-t border-slate-200 px-4 py-4 text-sm"
                  key={item.id}
                >
                  <span>{item.service}</span>
                  <span>{item.quantity}</span>
                  <span>{formatCurrency(item.rate)}</span>
                  <span className="text-right">
                    {formatCurrency(item.quantity * item.rate)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex justify-end">
              <div className="w-full max-w-xs space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Tax</span>
                  <span>{formatCurrency(0)}</span>
                </div>
                <div className="flex justify-between border-t border-slate-200 pt-3 text-lg font-semibold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
