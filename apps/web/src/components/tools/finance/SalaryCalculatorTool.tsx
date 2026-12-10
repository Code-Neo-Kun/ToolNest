"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { getToolBySlug } from "@/lib/tools-registry";

const tool = getToolBySlug("salary-calculator")!;

export function SalaryCalculatorTool() {
  const [ctc, setCtc] = useState<number>(1200000);
  const [pfContribution, setPfContribution] = useState<number>(21600);
  const [professionalTax, setProfessionalTax] = useState<number>(2400);

  const safeCtc = Math.max(0, ctc || 0);
  const safePf = Math.max(0, pfContribution || 0);
  const safePt = Math.max(0, professionalTax || 0);

  const grossMonthly = safeCtc / 12;
  const monthlyPf = safePf / 12;
  const monthlyPt = safePt / 12;

  const taxableAnnual = Math.max(0, safeCtc - 75000);
  let annualTax = 0;
  if (taxableAnnual > 700000) {
    if (taxableAnnual > 300000) annualTax += Math.min(taxableAnnual - 300000, 400000) * 0.05;
    if (taxableAnnual > 700000) annualTax += Math.min(taxableAnnual - 700000, 300000) * 0.1;
    if (taxableAnnual > 1000000) annualTax += Math.min(taxableAnnual - 1000000, 200000) * 0.15;
    if (taxableAnnual > 1200000) annualTax += Math.min(taxableAnnual - 1200000, 300000) * 0.2;
    if (taxableAnnual > 1500000) annualTax += (taxableAnnual - 1500000) * 0.3;
    annualTax = Math.round(annualTax * 1.04);
  }

  const monthlyTax = annualTax / 12;
  const inHandMonthly = Math.max(0, Math.round(grossMonthly - monthlyPf - monthlyPt - monthlyTax));

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sal-ctc" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Annual CTC (₹)
            </label>
            <input
              id="sal-ctc"
              type="number"
              min={0}
              value={ctc}
              onChange={(e) => setCtc(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="sal-pf" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Annual Employee PF (₹)
            </label>
            <input
              id="sal-pf"
              type="number"
              min={0}
              value={pfContribution}
              onChange={(e) => setPfContribution(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="sal-pt" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Annual Professional Tax (₹)
            </label>
            <input
              id="sal-pt"
              type="number"
              min={0}
              value={professionalTax}
              onChange={(e) => setProfessionalTax(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
        </div>

        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-6 dark:border-indigo-900/40 dark:bg-indigo-950/20 text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-300">
            Estimated Monthly Take-Home Salary
          </span>
          <div className="text-4xl font-extrabold text-indigo-700 dark:text-indigo-300 my-2 tabular-nums">
            ₹{inHandMonthly.toLocaleString("en-IN")}{" "}
            <span className="text-sm font-normal text-slate-600 dark:text-slate-400">/ month</span>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">Gross Monthly Salary</span>
            <span className="font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              ₹{Math.round(grossMonthly).toLocaleString("en-IN")}
            </span>
          </div>
          <div className="flex justify-between text-rose-700 dark:text-rose-400">
            <span>Monthly Provident Fund (PF)</span>
            <span className="tabular-nums">- ₹{Math.round(monthlyPf).toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-rose-700 dark:text-rose-400">
            <span>Professional Tax (PT)</span>
            <span className="tabular-nums">- ₹{Math.round(monthlyPt).toLocaleString("en-IN")}</span>
          </div>
          <div className="flex justify-between text-rose-700 dark:text-rose-400">
            <span>Income Tax TDS (New Regime est.)</span>
            <span className="tabular-nums">- ₹{Math.round(monthlyTax).toLocaleString("en-IN")}</span>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
