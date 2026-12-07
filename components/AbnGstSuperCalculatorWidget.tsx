'use client';

import React, { useState, useMemo } from 'react';

type TaxYear = '2025-26' | '2026-27';

function calcAtoIncomeTax(taxableIncome: number, fy: TaxYear): number {
  const inc = Math.max(0, taxableIncome);
  const bracket2Rate = fy === '2025-26' ? 0.16 : 0.15;

  if (inc <= 18200) return 0;
  if (inc <= 45000) return (inc - 18200) * bracket2Rate;

  const baseAt45k = (45000 - 18200) * bracket2Rate; // $4,288 for FY25-26 | $4,020 for FY26-27
  if (inc <= 135000) return baseAt45k + (inc - 45000) * 0.3;

  const baseAt135k = baseAt45k + (135000 - 45000) * 0.3; // $31,288 | $31,020
  if (inc <= 190000) return baseAt135k + (inc - 135000) * 0.37;

  const baseAt190k = baseAt135k + (190000 - 135000) * 0.37; // $51,638 | $51,370
  return baseAt190k + (inc - 190000) * 0.45;
}

export default function AbnGstSuperCalculatorWidget() {
  const [fy, setFy] = useState<TaxYear>('2026-27');
  const [annualGrossBilling, setAnnualGrossBilling] = useState<number>(110000);
  const [gstRegistered, setGstRegistered] = useState<boolean>(true);
  const [billingIncludesGst, setBillingIncludesGst] = useState<boolean>(true);
  const [businessDeductions, setBusinessDeductions] = useState<number>(8000);
  const [includeSuper12, setIncludeSuper12] = useState<boolean>(true);
  const [includeMedicare2, setIncludeMedicare2] = useState<boolean>(true);

  const calc = useMemo(() => {
    const gross = Math.max(0, annualGrossBilling);
    let revenueExGst = gross;
    let gstCollected = 0;

    if (gstRegistered) {
      if (billingIncludesGst) {
        gstCollected = gross / 11;
        revenueExGst = gross - gstCollected;
      } else {
        gstCollected = gross * 0.1;
        revenueExGst = gross;
      }
    }

    const netBusinessIncome = Math.max(0, revenueExGst - Math.max(0, businessDeductions));
    const superContribution = includeSuper12 ? netBusinessIncome * 0.12 : 0;
    const taxableIncome = Math.max(0, netBusinessIncome - superContribution);
    const incomeTax = calcAtoIncomeTax(taxableIncome, fy);
    const medicareLevy = includeMedicare2 ? taxableIncome * 0.02 : 0;
    const totalTaxAndMedicare = incomeTax + medicareLevy;
    const annualTakeHomeCash = Math.max(0, taxableIncome - totalTaxAndMedicare);

    return {
      revenueExGst,
      gstCollected,
      netBusinessIncome,
      superContribution,
      taxableIncome,
      incomeTax,
      medicareLevy,
      totalTaxAndMedicare,
      annualTakeHomeCash,
      quarterlyBasSetAside: gstCollected / 4,
      quarterlyPaygSetAside: totalTaxAndMedicare / 4,
      effectiveTaxPct: taxableIncome > 0 ? (totalTaxAndMedicare / taxableIncome) * 100 : 0,
    };
  }, [annualGrossBilling, gstRegistered, billingIncludesGst, businessDeductions, includeSuper12, includeMedicare2, fy]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setFy('2025-26')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              fy === '2025-26'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            FY 2025–26 (16% Band)
          </button>
          <button
            type="button"
            onClick={() => setFy('2026-27')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              fy === '2026-27'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            FY 2026–27 (15% Cut)
          </button>
        </div>

        <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={gstRegistered}
              onChange={(e) => setGstRegistered(e.target.checked)}
              className="rounded text-emerald-600"
            />
            10% GST Registered
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSuper12}
              onChange={(e) => setIncludeSuper12(e.target.checked)}
              className="rounded text-emerald-600"
            />
            12% Super Set-Aside
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMedicare2}
              onChange={(e) => setIncludeMedicare2(e.target.checked)}
              className="rounded text-emerald-600"
            />
            2% Medicare Levy
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Annual ABN Billing (AUD $)
          </label>
          <input
            type="number"
            min="0"
            value={annualGrossBilling}
            onChange={(e) => setAnnualGrossBilling(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Business Expenses Ex-GST ($)
          </label>
          <input
            type="number"
            min="0"
            value={businessDeductions}
            onChange={(e) => setBusinessDeductions(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Invoice Mode
          </label>
          <select
            value={billingIncludesGst ? 'incl' : 'excl'}
            onChange={(e) => setBillingIncludesGst(e.target.value === 'incl')}
            disabled={!gstRegistered}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-sm font-bold text-slate-900 dark:text-white disabled:opacity-50"
          >
            <option value="incl">Billing Includes 10% GST</option>
            <option value="excl">Billing Excludes GST (+10%)</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 pt-2">
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
          <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
            Annual Take-Home Cash
          </div>
          <div className="text-xl font-black text-emerald-800 dark:text-emerald-300 font-mono mt-1">
            A${Math.round(calc.annualTakeHomeCash).toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 font-mono mt-0.5">
            A${Math.round(calc.annualTakeHomeCash / 12).toLocaleString()}/mo
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            ATO Tax + 2% Medicare
          </div>
          <div className="text-xl font-black text-rose-600 dark:text-rose-400 font-mono mt-1">
            A${Math.round(calc.totalTaxAndMedicare).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            {calc.effectiveTaxPct.toFixed(1)}% eff. | Qtr PAYG: A${Math.round(calc.quarterlyPaygSetAside).toLocaleString()}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            10% GST Pool (ATO BAS)
          </div>
          <div className="text-xl font-black text-amber-600 dark:text-amber-400 font-mono mt-1">
            A${Math.round(calc.gstCollected).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Qtr BAS: A${Math.round(calc.quarterlyBasSetAside).toLocaleString()}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            12% Super Contribution
          </div>
          <div className="text-xl font-black text-blue-600 dark:text-blue-400 font-mono mt-1">
            A${Math.round(calc.superContribution).toLocaleString()}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Taxable Income: A${Math.round(calc.taxableIncome).toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
}
