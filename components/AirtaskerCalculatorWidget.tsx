'use client';

import React, { useState, useMemo } from 'react';

type TierKey = 'bronze' | 'silver' | 'gold' | 'platinum';

const TIERS: Record<TierKey, { label: string; feePct: number; desc: string }> = {
  bronze: { label: 'Bronze (20.0%)', feePct: 0.2, desc: 'Standard starting tier' },
  silver: { label: 'Silver (16.4%)', feePct: 0.164, desc: 'Mid rolling 30-day volume' },
  gold: { label: 'Gold (13.8%)', feePct: 0.138, desc: 'Midpoint of 12.7%–14.9% Gold range' },
  platinum: { label: 'Platinum (12.5%)', feePct: 0.125, desc: 'Lowest Tasker fee floor' },
};

export default function AirtaskerCalculatorWidget() {
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [tier, setTier] = useState<TierKey>('bronze');
  const [taskOffer, setTaskOffer] = useState<number>(250);
  const [targetTakeHome, setTargetTakeHome] = useState<number>(200);
  const [includeGstOnFee, setIncludeGstOnFee] = useState<boolean>(true);
  const [expenses, setExpenses] = useState<number>(20);

  const calc = useMemo(() => {
    const baseRate = TIERS[tier].feePct;
    const effectiveFeeRate = includeGstOnFee ? baseRate * 1.1 : baseRate;

    if (mode === 'forward') {
      const offer = Math.max(0, taskOffer);
      const serviceFeeExGst = offer * baseRate;
      const gstOnServiceFee = includeGstOnFee ? serviceFeeExGst * 0.1 : 0;
      const totalAirtaskerFee = serviceFeeExGst + gstOnServiceFee;
      const payoutBeforeExpenses = Math.max(0, offer - totalAirtaskerFee);
      const netProfit = payoutBeforeExpenses - Math.max(0, expenses);
      return {
        offer,
        serviceFeeExGst,
        gstOnServiceFee,
        totalAirtaskerFee,
        payoutBeforeExpenses,
        netProfit,
        effectivePct: offer > 0 ? (totalAirtaskerFee / offer) * 100 : 0,
      };
    } else {
      const desiredWithCosts = Math.max(0, targetTakeHome) + Math.max(0, expenses);
      const denom = 1 - effectiveFeeRate;
      const requiredOffer = denom > 0 ? desiredWithCosts / denom : 0;
      const serviceFeeExGst = requiredOffer * baseRate;
      const gstOnServiceFee = includeGstOnFee ? serviceFeeExGst * 0.1 : 0;
      const totalAirtaskerFee = serviceFeeExGst + gstOnServiceFee;
      return {
        offer: requiredOffer,
        serviceFeeExGst,
        gstOnServiceFee,
        totalAirtaskerFee,
        payoutBeforeExpenses: Math.max(0, requiredOffer - totalAirtaskerFee),
        netProfit: Math.max(0, targetTakeHome),
        effectivePct: requiredOffer > 0 ? (totalAirtaskerFee / requiredOffer) * 100 : 0,
      };
    }
  }, [mode, tier, taskOffer, targetTakeHome, includeGstOnFee, expenses]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1">
          <button
            type="button"
            onClick={() => setMode('forward')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'forward'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Offer &rarr; Net Payout
          </button>
          <button
            type="button"
            onClick={() => setMode('reverse')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              mode === 'reverse'
                ? 'bg-emerald-600 text-white shadow'
                : 'text-slate-600 dark:text-slate-300'
            }`}
          >
            Target Net &rarr; Bid Quote
          </button>
        </div>

        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={includeGstOnFee}
            onChange={(e) => setIncludeGstOnFee(e.target.checked)}
            className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
          />
          Include 10% AU GST on Service Fee
        </label>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {(Object.keys(TIERS) as TierKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => setTier(key)}
            className={`p-3 rounded-xl border text-left transition-all ${
              tier === key
                ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40'
                : 'border-slate-200 dark:border-slate-700 hover:border-slate-400'
            }`}
          >
            <div className="text-xs font-extrabold text-slate-900 dark:text-white">
              {TIERS[key].label}
            </div>
            <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              {TIERS[key].desc}
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            {mode === 'forward' ? 'Task Offer Price (AUD $)' : 'Desired Net Take-Home (AUD $)'}
          </label>
          <input
            type="number"
            min="0"
            value={mode === 'forward' ? taskOffer : targetTakeHome}
            onChange={(e) =>
              mode === 'forward'
                ? setTaskOffer(Number(e.target.value) || 0)
                : setTargetTakeHome(Number(e.target.value) || 0)
            }
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Materials / Fuel Cost (AUD $)
          </label>
          <input
            type="number"
            min="0"
            value={expenses}
            onChange={(e) => setExpenses(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
          <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
            {mode === 'forward' ? 'Net Tasker Profit' : 'Bid Quote Required'}
          </div>
          <div className="text-2xl font-black text-emerald-800 dark:text-emerald-300 font-mono mt-1">
            A${(mode === 'forward' ? calc.netProfit : calc.offer).toFixed(2)}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            Bank Payout (Before Costs)
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-1">
            A${calc.payoutBeforeExpenses.toFixed(2)}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50">
          <div className="text-[11px] font-bold uppercase text-rose-700 dark:text-rose-400 font-mono">
            Airtasker Fee ({calc.effectivePct.toFixed(2)}%)
          </div>
          <div className="text-2xl font-black text-rose-700 dark:text-rose-300 font-mono mt-1">
            -A${calc.totalAirtaskerFee.toFixed(2)}
          </div>
          <div className="text-[11px] text-rose-600/80 dark:text-rose-400/80 mt-0.5 font-mono">
            Base A${calc.serviceFeeExGst.toFixed(2)} + GST A${calc.gstOnServiceFee.toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}
