'use client';

import React, { useState, useMemo } from 'react';

function calcUkIncomeTax(taxableAnnual: number): number {
  const gross = Math.max(0, taxableAnnual);
  // UK Personal Allowance £12,570 (tapered £1 per £2 above £100,000)
  const reduction = gross > 100000 ? Math.min(12570, (gross - 100000) / 2) : 0;
  const allowance = Math.max(0, 12570 - reduction);
  const taxable = Math.max(0, gross - allowance);

  const basicSlice = Math.min(taxable, 37700); // up to £50,270 standard band
  const higherSlice = Math.max(0, Math.min(taxable - 37700, 125140 - allowance - 37700));
  const addSlice = Math.max(0, gross - 125140);

  return basicSlice * 0.2 + higherSlice * 0.4 + addSlice * 0.45;
}

export default function Ir35UmbrellaCalculatorWidget() {
  const [dayRate, setDayRate] = useState<number>(500);
  const [daysPerWeek, setDaysPerWeek] = useState<number>(5);
  const [workingWeeks, setWorkingWeeks] = useState<number>(46);
  const [umbrellaWeeklyMargin, setUmbrellaWeeklyMargin] = useState<number>(25);
  const [includePension3, setIncludePension3] = useState<boolean>(true);

  const calc = useMemo(() => {
    const weeklyAssignment = Math.max(0, dayRate) * Math.max(1, daysPerWeek);
    const annualAssignment = weeklyAssignment * Math.max(1, workingWeeks);
    const annualMargin = Math.max(0, umbrellaWeeklyMargin) * Math.max(1, workingWeeks);

    // After umbrella margin, employer deductions cover:
    // Employer NI = 15% above £5,000 secondary threshold (post Autumn Budget 2024 / 2025-26 onward)
    // Optional minimum 3% employer auto-enrolment pension on gross taxable pay
    const pool = Math.max(0, annualAssignment - annualMargin);
    const employerNiRate = 0.15;
    const secondaryThreshold = 5000;
    const pensionRate = includePension3 ? 0.03 : 0;

    // Solve: G + max(0, G - 5000)*0.15 + G*pensionRate = pool
    const gIfAbove5k = (pool + secondaryThreshold * employerNiRate) / (1 + employerNiRate + pensionRate);
    const employeeGross = gIfAbove5k > secondaryThreshold
      ? gIfAbove5k
      : pool / (1 + pensionRate);

    const employerNi = Math.max(0, employeeGross - secondaryThreshold) * employerNiRate;
    const employerPension = employeeGross * pensionRate;

    // Employee NI: 8% between £12,570 and £50,270; 2% above £50,270
    const eeNiBand1 = Math.max(0, Math.min(employeeGross, 50270) - 12570) * 0.08;
    const eeNiBand2 = Math.max(0, employeeGross - 50270) * 0.02;
    const employeeNi = eeNiBand1 + eeNiBand2;

    const incomeTax = calcUkIncomeTax(employeeGross);
    const annualTakeHome = Math.max(0, employeeGross - employeeNi - incomeTax);
    const totalWorkingDays = Math.max(1, daysPerWeek * workingWeeks);

    return {
      annualAssignment,
      annualMargin,
      employerNi,
      employerPension,
      employeeGross,
      employeeNi,
      incomeTax,
      annualTakeHome,
      weeklyTakeHome: annualTakeHome / Math.max(1, workingWeeks),
      dailyTakeHome: annualTakeHome / totalWorkingDays,
      retentionPct: annualAssignment > 0 ? (annualTakeHome / annualAssignment) * 100 : 0,
    };
  }, [dayRate, daysPerWeek, workingWeeks, umbrellaWeeklyMargin, includePension3]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-mono font-bold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
          2026–27 UK Rules: 15% Employer NI (&gt;£5,000) &bull; 8%/2% Employee NI
        </span>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={includePension3}
            onChange={(e) => setIncludePension3(e.target.checked)}
            className="rounded text-emerald-600"
          />
          Include 3% Employer Pension Contribution
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Umbrella Day Rate (£)
          </label>
          <input
            type="number"
            min="0"
            value={dayRate}
            onChange={(e) => setDayRate(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Days / Week
          </label>
          <input
            type="number"
            min="1"
            max="7"
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(Number(e.target.value) || 1)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Working Weeks / Year
          </label>
          <input
            type="number"
            min="1"
            max="52"
            value={workingWeeks}
            onChange={(e) => setWorkingWeeks(Number(e.target.value) || 1)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Umbrella Fee (£/wk)
          </label>
          <input
            type="number"
            min="0"
            value={umbrellaWeeklyMargin}
            onChange={(e) => setUmbrellaWeeklyMargin(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
          <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
            Net Take-Home ({calc.retentionPct.toFixed(1)}%)
          </div>
          <div className="text-xl font-black text-emerald-800 dark:text-emerald-300 font-mono mt-1">
            £{Math.round(calc.annualTakeHome).toLocaleString()}/yr
          </div>
          <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 font-mono mt-0.5">
            £{calc.dailyTakeHome.toFixed(0)}/day &bull; £{calc.weeklyTakeHome.toFixed(0)}/wk
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            Employer NI (15% &gt; £5k)
          </div>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono mt-1">
            -£{Math.round(calc.employerNi).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Margin: -£{Math.round(calc.annualMargin).toLocaleString()} &bull; Pen: £{Math.round(calc.employerPension).toLocaleString()}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            PAYE Income Tax
          </div>
          <div className="text-xl font-black text-rose-600 dark:text-rose-400 font-mono mt-1">
            -£{Math.round(calc.incomeTax).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Employee Gross: £{Math.round(calc.employeeGross).toLocaleString()}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            Employee NI (8% / 2%)
          </div>
          <div className="text-xl font-black text-slate-900 dark:text-white font-mono mt-1">
            -£{Math.round(calc.employeeNi).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Gross Assignment: £{Math.round(calc.annualAssignment).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}
