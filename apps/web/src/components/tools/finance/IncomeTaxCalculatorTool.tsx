"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { getToolBySlug } from "@/lib/tools-registry";
import { Calculator } from "lucide-react";

const tool = getToolBySlug("income-tax-calculator")!;

function calculateNewRegimeTax(income: number) {
  const taxable = Math.max(0, income - 75000);
  if (taxable <= 700000) return 0;

  let tax = 0;
  if (taxable > 300000) tax += Math.min(taxable - 300000, 400000) * 0.05;
  if (taxable > 700000) tax += Math.min(taxable - 700000, 300000) * 0.1;
  if (taxable > 1000000) tax += Math.min(taxable - 1000000, 200000) * 0.15;
  if (taxable > 1200000) tax += Math.min(taxable - 1200000, 300000) * 0.2;
  if (taxable > 1500000) tax += (taxable - 1500000) * 0.3;

  return Math.round(tax * 1.04);
}

function calculateOldRegimeTax(income: number, deductions: number) {
  const taxable = Math.max(0, income - 50000 - deductions);
  if (taxable <= 500000) return 0;

  let tax = 0;
  if (taxable > 250000) tax += Math.min(taxable - 250000, 250000) * 0.05;
  if (taxable > 500000) tax += Math.min(taxable - 500000, 500000) * 0.2;
  if (taxable > 1000000) tax += (taxable - 1000000) * 0.3;

  return Math.round(tax * 1.04);
}

export function IncomeTaxCalculatorTool() {
  const [annualIncome, setAnnualIncome] = useState<number>(1200000);
  const [deductions, setDeductions] = useState<number>(150000);

  const safeIncome = Math.max(0, annualIncome || 0);
  const safeDeductions = Math.max(0, deductions || 0);
  const newTax = calculateNewRegimeTax(safeIncome);
  const oldTax = calculateOldRegimeTax(safeIncome, safeDeductions);
  const savings = Math.abs(oldTax - newTax);

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="tax-income" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Gross Annual Income (₹)
            </label>
            <input
              id="tax-income"
              type="number"
              min={0}
              value={annualIncome}
              onChange={(e) => setAnnualIncome(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="tax-deductions" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Old Regime Deductions — 80C, 80D, HRA (₹)
            </label>
            <input
              id="tax-deductions"
              type="number"
              min={0}
              value={deductions}
              onChange={(e) => setDeductions(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-5 dark:border-emerald-800/40 dark:bg-emerald-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-sm text-emerald-900 dark:text-emerald-300">New Tax Regime</span>
              <span className="rounded-full bg-emerald-200 text-emerald-950 px-2 py-0.5 text-xs font-bold dark:bg-emerald-900 dark:text-emerald-200">
                Default
              </span>
            </div>
            <div className="text-3xl font-extrabold text-emerald-800 dark:text-emerald-300 my-2 tabular-nums">
              ₹{newTax.toLocaleString("en-IN")}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Includes ₹75,000 standard deduction &amp; 4% health &amp; education cess.
            </p>
          </div>

          <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 dark:border-blue-800/40 dark:bg-blue-950/20">
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-sm text-blue-900 dark:text-blue-300">Old Tax Regime</span>
            </div>
            <div className="text-3xl font-extrabold text-blue-800 dark:text-blue-300 my-2 tabular-nums">
              ₹{oldTax.toLocaleString("en-IN")}
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Includes ₹50,000 standard deduction + ₹{safeDeductions.toLocaleString("en-IN")} deductions.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900 text-sm text-slate-800 dark:text-slate-200 flex items-center gap-3">
          <Calculator className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0" aria-hidden="true" />
          <span>
            <strong>Comparison:</strong>{" "}
            {newTax === oldTax
              ? "Both regimes result in identical tax liability."
              : newTax < oldTax
                ? `New Tax Regime saves you ₹${savings.toLocaleString("en-IN")} per year.`
                : `Old Tax Regime saves you ₹${savings.toLocaleString("en-IN")} per year.`}
          </span>
        </div>
      </div>
    </ToolLayout>
  );
}
