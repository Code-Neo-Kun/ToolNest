"use client";
import { useState } from "react";
import { ToolLayout } from "@/components/layout/ToolLayout";
import { getToolBySlug } from "@/lib/tools-registry";

const tool = getToolBySlug("sip-calculator")!;

export function SipCalculatorTool() {
  const [monthlyInvestment, setMonthlyInvestment] = useState<number>(10000);
  const [returnRate, setReturnRate] = useState<number>(12);
  const [years, setYears] = useState<number>(10);

  const safeMonthly = Math.max(0, monthlyInvestment || 0);
  const safeRate = Math.max(0, returnRate || 0);
  const safeYears = Math.max(1, years || 1);

  const months = safeYears * 12;
  const i = safeRate / 12 / 100;
  const investedAmount = Math.round(safeMonthly * months);

  const futureValue =
    i > 0
      ? Math.round(safeMonthly * ((Math.pow(1 + i, months) - 1) / i) * (1 + i))
      : investedAmount;

  const estimatedReturns = Math.max(0, futureValue - investedAmount);

  return (
    <ToolLayout tool={tool}>
      <div className="space-y-6">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label htmlFor="sip-monthly" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Monthly Investment (₹)
            </label>
            <input
              id="sip-monthly"
              type="number"
              min={0}
              value={monthlyInvestment}
              onChange={(e) => setMonthlyInvestment(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="sip-rate" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Expected Return (% p.a.)
            </label>
            <input
              id="sip-rate"
              type="number"
              step="0.1"
              min={0}
              value={returnRate}
              onChange={(e) => setReturnRate(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="sip-years" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
              Time Period (Years)
            </label>
            <input
              id="sip-years"
              type="number"
              min={1}
              max={60}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 outline-none focus:ring-2 focus:ring-indigo-500 tabular-nums"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900">
            <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">Invested Amount</span>
            <div className="text-2xl font-bold text-slate-900 dark:text-white my-1 tabular-nums">
              ₹{investedAmount.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4 dark:border-emerald-800/40 dark:bg-emerald-950/20">
            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">Est. Wealth Gain</span>
            <div className="text-2xl font-bold text-emerald-700 dark:text-emerald-400 my-1 tabular-nums">
              ₹{estimatedReturns.toLocaleString("en-IN")}
            </div>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-4 dark:border-indigo-800/40 dark:bg-indigo-950/20">
            <span className="text-xs font-semibold text-indigo-800 dark:text-indigo-300">Total Future Value</span>
            <div className="text-2xl font-bold text-indigo-700 dark:text-indigo-400 my-1 tabular-nums">
              ₹{futureValue.toLocaleString("en-IN")}
            </div>
          </div>
        </div>
      </div>
    </ToolLayout>
  );
}
