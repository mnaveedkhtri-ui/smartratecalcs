'use client';

import React, { useState, useMemo } from 'react';

export default function VintedUkCalculatorWidget() {
  const [itemPrice, setItemPrice] = useState<number>(35);
  const [itemCost, setItemCost] = useState<number>(10);
  const [packagingCost, setPackagingCost] = useState<number>(1.2);
  const [ebayPromotedPct, setEbayPromotedPct] = useState<number>(0);

  const calc = useMemo(() => {
    const price = Math.max(0, itemPrice);
    const costs = Math.max(0, itemCost) + Math.max(0, packagingCost);

    // Vinted UK (2026): £0 seller fee; Buyer pays £0.70 fixed + 5% (capped at £75)
    const rawBuyerFee = price > 0 ? 0.7 + price * 0.05 : 0;
    const vintedBuyerProtectionFee = Math.min(75, rawBuyerFee);
    const vintedBuyerTotal = price + vintedBuyerProtectionFee;
    const vintedSellerPayout = price;
    const vintedNetProfit = vintedSellerPayout - costs;

    // eBay UK Private Seller (2026): £0 Final Value Fee (first 300 listings/mo), optional Promoted Ad %
    const ebayPromotedFee = price * (Math.max(0, ebayPromotedPct) / 100);
    const ebaySellerPayout = Math.max(0, price - ebayPromotedFee);
    const ebayNetProfit = ebaySellerPayout - costs;

    return {
      vintedBuyerProtectionFee,
      vintedBuyerTotal,
      vintedSellerPayout,
      vintedNetProfit,
      ebayPromotedFee,
      ebaySellerPayout,
      ebayNetProfit,
      vintedMarginPct: price > 0 ? (vintedNetProfit / price) * 100 : 0,
    };
  }, [itemPrice, itemCost, packagingCost, ebayPromotedPct]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Listing Price (GBP £)
          </label>
          <input
            type="number"
            min="0"
            value={itemPrice}
            onChange={(e) => setItemPrice(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Item Cost (£ COGS)
          </label>
          <input
            type="number"
            min="0"
            value={itemCost}
            onChange={(e) => setItemCost(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            Mailer / Tape (£)
          </label>
          <input
            type="number"
            min="0"
            step="0.1"
            value={packagingCost}
            onChange={(e) => setPackagingCost(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
            eBay Promoted Ad (%)
          </label>
          <input
            type="number"
            min="0"
            max="50"
            value={ebayPromotedPct}
            onChange={(e) => setEbayPromotedPct(Number(e.target.value) || 0)}
            className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
          <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
            Vinted UK Seller Take-Home (£0 Fee)
          </div>
          <div className="text-2xl font-black text-emerald-800 dark:text-emerald-300 font-mono mt-1">
            £{calc.vintedSellerPayout.toFixed(2)}
          </div>
          <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 font-mono mt-0.5">
            Net Profit: £{calc.vintedNetProfit.toFixed(2)} ({calc.vintedMarginPct.toFixed(1)}%)
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            Buyer Protection Fee (Buyer Pays)
          </div>
          <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono mt-1">
            £{calc.vintedBuyerProtectionFee.toFixed(2)}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Buyer Checkout (Ex-Postage): £{calc.vintedBuyerTotal.toFixed(2)}
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
          <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
            eBay UK Private Payout (£0 FVF)
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-1">
            £{calc.ebaySellerPayout.toFixed(2)}
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-0.5">
            Net Profit: £{calc.ebayNetProfit.toFixed(2)} (Ad Fee £{calc.ebayPromotedFee.toFixed(2)})
          </div>
        </div>
      </div>
    </div>
  );
}
