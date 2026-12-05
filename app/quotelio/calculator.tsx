"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";

export function QuickEstimateCalculator() {
  const [labor, setLabor] = useState("650");
  const [materials, setMaterials] = useState("280");
  const [taxPct, setTaxPct] = useState("8.25");
  const [depositPct, setDepositPct] = useState("30");

  const n = (v: string) => {
    const x = parseFloat(v.replace(",", "."));
    return Number.isFinite(x) && x > 0 ? x : 0;
  };

  const laborAmt = n(labor);
  const matAmt = n(materials);
  const subtotal = laborAmt + matAmt;
  const tax = (matAmt * Math.min(n(taxPct), 50)) / 100;
  const total = subtotal + tax;
  const deposit = (total * Math.min(n(depositPct), 100)) / 100;
  const balance = Math.max(0, total - deposit);

  const fmt = (v: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(v);

  return (
    <Card className="rounded-2xl p-6 sm:p-8">
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-crimson">
          Free Tool · Herramienta gratuita
        </p>
        <h2 className="mt-2 font-display text-2xl uppercase text-ivory sm:text-3xl">
          Quick Contractor Estimate Calculator
        </h2>
        <p className="mt-2 text-sm text-ivory-dim">
          Calculate labor, materials, sales tax, deposit, and balance due in
          seconds. Want a branded PDF with your logo, photos, and client
          signature? Get Quotelio on your phone.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">
            Labor / Mano de obra ($)
          </span>
          <input
            type="number"
            min="0"
            step="10"
            value={labor}
            onChange={(e) => setLabor(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/15 bg-black/5 px-4 py-3 text-base font-semibold text-ivory outline-none focus:border-crimson"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">
            Materials / Materiales ($)
          </span>
          <input
            type="number"
            min="0"
            step="10"
            value={materials}
            onChange={(e) => setMaterials(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/15 bg-black/5 px-4 py-3 text-base font-semibold text-ivory outline-none focus:border-crimson"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">
            Tax on Materials (%)
          </span>
          <input
            type="number"
            min="0"
            max="50"
            step="0.25"
            value={taxPct}
            onChange={(e) => setTaxPct(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/15 bg-black/5 px-4 py-3 text-base font-semibold text-ivory outline-none focus:border-crimson"
          />
        </label>
        <label className="block">
          <span className="text-xs font-semibold uppercase tracking-wider text-ivory-muted">
            Deposit / Anticipo (%)
          </span>
          <input
            type="number"
            min="0"
            max="100"
            step="5"
            value={depositPct}
            onChange={(e) => setDepositPct(e.target.value)}
            className="mt-1.5 w-full rounded-xl border border-black/15 bg-black/5 px-4 py-3 text-base font-semibold text-ivory outline-none focus:border-crimson"
          />
        </label>
      </div>

      <div className="mt-6 rounded-xl border border-black/10 bg-black/5 p-5">
        <div className="flex justify-between text-sm text-ivory-dim">
          <span>Subtotal</span>
          <span className="font-semibold tabular-nums">{fmt(subtotal)}</span>
        </div>
        <div className="mt-2 flex justify-between text-sm text-ivory-dim">
          <span>Tax ({taxPct || 0}%)</span>
          <span className="font-semibold tabular-nums">{fmt(tax)}</span>
        </div>
        <div className="mt-3 flex justify-between border-t border-black/10 pt-3 text-lg font-bold text-ivory">
          <span>Total Estimate</span>
          <span className="tabular-nums text-crimson">{fmt(total)}</span>
        </div>
        <div className="mt-3 flex justify-between text-sm text-ivory-dim">
          <span>Deposit due to schedule ({depositPct || 0}%)</span>
          <span className="font-semibold tabular-nums">{fmt(deposit)}</span>
        </div>
        <div className="mt-1 flex justify-between text-sm text-ivory-dim">
          <span>Balance due upon completion</span>
          <span className="font-semibold tabular-nums">{fmt(balance)}</span>
        </div>
      </div>
    </Card>
  );
}
