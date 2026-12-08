'use client';

import React, { useState, useMemo } from 'react';

type CalcMode = 'checkout' | 'reverse' | 'bundle';

const COURIER_PRESETS = [
  { id: 'none', label: 'No Postage (£0.00)', cost: 0 },
  { id: 'inpost', label: 'InPost Locker (£2.29)', cost: 2.29 },
  { id: 'evri', label: 'Evri ParcelShop (£2.69)', cost: 2.69 },
  { id: 'yodel', label: 'Yodel Store (£2.99)', cost: 2.99 },
  { id: 'royalmail', label: 'Royal Mail 48 (£3.39)', cost: 3.39 },
];

export default function VintedUkCalculatorWidget() {
  const [mode, setMode] = useState<CalcMode>('checkout');
  const [itemPrice, setItemPrice] = useState<number>(35);
  const [itemCost, setItemCost] = useState<number>(10);
  const [packagingCost, setPackagingCost] = useState<number>(1.2);
  const [ebayPromotedPct, setEbayPromotedPct] = useState<number>(0);
  const [courierId, setCourierId] = useState<string>('none');

  // Reverse Target Mode
  const [targetBuyerMax, setTargetBuyerMax] = useState<number>(20);

  // Bundle Mode
  const [bundleItemCount, setBundleItemCount] = useState<number>(3);
  const [bundleAvgPrice, setBundleAvgPrice] = useState<number>(15);
  const [bundleDiscountPct, setBundleDiscountPct] = useState<number>(10);

  const selectedCourier = COURIER_PRESETS.find((c) => c.id === courierId) || COURIER_PRESETS[0];

  const calc = useMemo(() => {
    const price = Math.max(0, itemPrice);
    const costs = Math.max(0, itemCost) + Math.max(0, packagingCost);
    const postage = selectedCourier.cost;

    // Classic baseline: £0.70 fixed + 5% (capped at £75 reference)
    const rawClassicFee = price > 0 ? 0.7 + price * 0.05 : 0;
    const vintedClassicFee = Math.min(75, rawClassicFee);
    const vintedMinRangeFee = price > 0 ? Math.min(75, 0.3 + price * 0.03) : 0;
    const vintedMaxRangeFee = price > 0 ? Math.min(75, 0.8 + price * 0.08) : 0;

    const vintedBuyerExPostage = price + vintedClassicFee;
    const vintedBuyerWithPostage = vintedBuyerExPostage + postage;
    const vintedSellerPayout = price;
    const vintedNetProfit = vintedSellerPayout - costs;
    const effectiveBuyerFeePct = price > 0 ? (vintedClassicFee / price) * 100 : 0;

    // Depop UK Seller (0% selling fee, 2.9% + £0.30 payment processing)
    const depopProcessingFee = price > 0 ? price * 0.029 + 0.3 : 0;
    const depopSellerPayout = Math.max(0, price - depopProcessingFee);
    const depopNetProfit = depopSellerPayout - costs;

    // eBay UK Private Seller (£0 FVF up to 300 listings/mo, optional Promoted Ad %)
    const ebayPromotedFee = price * (Math.max(0, ebayPromotedPct) / 100);
    const ebaySellerPayout = Math.max(0, price - ebayPromotedFee);
    const ebayNetProfit = ebaySellerPayout - costs;

    // Reverse Target Mode: Target Checkout Total -> Max Seller List Price
    const target = Math.max(0.7, targetBuyerMax);
    const reverseListPrice = Math.max(0, (target - 0.7) / 1.05);
    const reverseBuyerFee = Math.max(0, target - reverseListPrice);

    // Bundle Mode math
    const safeCount = Math.max(1, Math.min(20, bundleItemCount));
    const singleItemFee = bundleAvgPrice > 0 ? 0.7 + bundleAvgPrice * 0.05 : 0;
    const separateBuyerFeesTotal = singleItemFee * safeCount;
    const bundleGross = bundleAvgPrice * safeCount;
    const bundleAfterDiscount = bundleGross * (1 - Math.max(0, Math.min(50, bundleDiscountPct)) / 100);
    const bundleSingleFee = bundleAfterDiscount > 0 ? Math.min(75, 0.7 + bundleAfterDiscount * 0.05) : 0;
    const bundleTotalSaved = Math.max(0, separateBuyerFeesTotal + (bundleGross - bundleAfterDiscount) - bundleSingleFee);

    return {
      vintedClassicFee,
      vintedMinRangeFee,
      vintedMaxRangeFee,
      vintedBuyerExPostage,
      vintedBuyerWithPostage,
      vintedSellerPayout,
      vintedNetProfit,
      effectiveBuyerFeePct,
      vintedMarginPct: price > 0 ? (vintedNetProfit / price) * 100 : 0,
      depopProcessingFee,
      depopSellerPayout,
      depopNetProfit,
      ebayPromotedFee,
      ebaySellerPayout,
      ebayNetProfit,
      postage,
      reverseListPrice,
      reverseBuyerFee,
      separateBuyerFeesTotal,
      bundleAfterDiscount,
      bundleSingleFee,
      bundleTotalSaved,
    };
  }, [
    itemPrice,
    itemCost,
    packagingCost,
    ebayPromotedPct,
    selectedCourier.cost,
    targetBuyerMax,
    bundleItemCount,
    bundleAvgPrice,
    bundleDiscountPct,
  ]);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 sm:p-8 space-y-6">
      {/* Mode Switcher Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-100 dark:border-slate-800 pb-4">
        <button
          type="button"
          onClick={() => setMode('checkout')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'checkout'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          1. Buyer Fee &amp; Seller Payout
        </button>
        <button
          type="button"
          onClick={() => setMode('reverse')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'reverse'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          2. Reverse Target Checkout Price
        </button>
        <button
          type="button"
          onClick={() => setMode('bundle')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            mode === 'bundle'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
          }`}
        >
          3. Multi-Item Bundle Fee Saver
        </button>
      </div>

      {mode === 'checkout' && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-mono uppercase font-bold text-slate-400">Quick Item Presets:</span>
            {[10, 20, 35, 75, 150].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setItemPrice(preset)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold transition ${
                  itemPrice === preset
                    ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                £{preset}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Item Price (GBP £)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={itemPrice}
                onChange={(e) => setItemPrice(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                UK Postage Tier
              </label>
              <select
                value={courierId}
                onChange={(e) => setCourierId(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-xs font-bold text-slate-900 dark:text-white h-[46px]"
              >
                {COURIER_PRESETS.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Cost of Goods (£)
              </label>
              <input
                type="number"
                min="0"
                step="0.5"
                value={itemCost}
                onChange={(e) => setItemCost(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Mailer / Tape (£)
              </label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={packagingCost}
                onChange={(e) => setPackagingCost(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                eBay Promoted Ad (%)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={ebayPromotedPct}
                onChange={(e) => setEbayPromotedPct(Number(e.target.value) || 0)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Primary KPI Output Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
              <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400 font-mono">
                Buyer Protection Fee
              </div>
              <div className="text-2xl font-black text-amber-700 dark:text-amber-300 font-mono mt-1">
                £{calc.vintedClassicFee.toFixed(2)}
              </div>
              <div className="text-[11px] text-amber-800/80 dark:text-amber-400/80 font-mono mt-0.5">
                {calc.effectiveBuyerFeePct.toFixed(1)}% eff. (UK band £{calc.vintedMinRangeFee.toFixed(2)}–£{calc.vintedMaxRangeFee.toFixed(2)})
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
                Total Buyer Checkout
              </div>
              <div className="text-2xl font-black text-slate-900 dark:text-white font-mono mt-1">
                £{calc.vintedBuyerWithPostage.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-0.5">
                Ex-Postage: £{calc.vintedBuyerExPostage.toFixed(2)} (+£{calc.postage.toFixed(2)} ship)
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
                Vinted Seller Payout (£0 Fee)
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
                Depop / eBay Private Net
              </div>
              <div className="text-xl font-black text-slate-900 dark:text-white font-mono mt-1">
                Depop £{calc.depopSellerPayout.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500 font-mono mt-1">
                eBay £{calc.ebaySellerPayout.toFixed(2)} (Depop fee: -£{calc.depopProcessingFee.toFixed(2)})
              </div>
            </div>
          </div>
        </>
      )}

      {mode === 'reverse' && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
            <strong>Buyer Psychology Strategy:</strong> Buyers filter searches under exact price ceilings like <strong>£15, £20, £30, or £50</strong>. Enter the maximum total you want your buyer to see at checkout (before shipping) to find your exact £0-fee listing price.
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Target Buyer Checkout Ceiling (£)
              </label>
              <input
                type="number"
                min="2"
                step="0.5"
                value={targetBuyerMax}
                onChange={(e) => setTargetBuyerMax(Number(e.target.value) || 0)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-lg font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">
                Exact Listing Price To Set
              </div>
              <div className="text-2xl font-black text-emerald-700 dark:text-emerald-300 font-mono mt-1">
                £{calc.reverseListPrice.toFixed(2)}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 font-mono">
                Included Buyer Fee (£0.70 + 5%)
              </div>
              <div className="text-2xl font-black text-amber-600 dark:text-amber-400 font-mono mt-1">
                £{calc.reverseBuyerFee.toFixed(2)}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {[10, 15, 20, 30, 50, 100].map((cap) => (
              <button
                key={cap}
                type="button"
                onClick={() => setTargetBuyerMax(cap)}
                className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-100 dark:hover:bg-emerald-900"
              >
                Stay Under £{cap}
              </button>
            ))}
          </div>
        </div>
      )}

      {mode === 'bundle' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Items in Bundle
              </label>
              <input
                type="number"
                min="2"
                max="20"
                value={bundleItemCount}
                onChange={(e) => setBundleItemCount(Number(e.target.value) || 2)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Average Item Price (£)
              </label>
              <input
                type="number"
                min="1"
                value={bundleAvgPrice}
                onChange={(e) => setBundleAvgPrice(Number(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-slate-500 dark:text-slate-400 mb-1.5 font-mono">
                Wardrobe Bundle Discount (%)
              </label>
              <input
                type="number"
                min="0"
                max="50"
                value={bundleDiscountPct}
                onChange={(e) => setBundleDiscountPct(Number(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-mono text-base font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
              <div className="text-[11px] font-bold uppercase text-slate-500 font-mono">Separate Checkouts Fees</div>
              <div className="text-xl font-black text-red-600 dark:text-red-400 font-mono mt-1">
                £{calc.separateBuyerFeesTotal.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500 font-mono">Pays £0.70 fixed x {bundleItemCount} times</div>
            </div>

            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60">
              <div className="text-[11px] font-bold uppercase text-amber-700 dark:text-amber-400 font-mono">Single Bundle Fee</div>
              <div className="text-xl font-black text-amber-700 dark:text-amber-300 font-mono mt-1">
                £{calc.bundleSingleFee.toFixed(2)}
              </div>
              <div className="text-[11px] text-amber-800/80 dark:text-amber-400/80 font-mono">Seller nets £{calc.bundleAfterDiscount.toFixed(2)}</div>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/60">
              <div className="text-[11px] font-bold uppercase text-emerald-700 dark:text-emerald-400 font-mono">Total Buyer Savings</div>
              <div className="text-xl font-black text-emerald-700 dark:text-emerald-300 font-mono mt-1">
                £{calc.bundleTotalSaved.toFixed(2)} Saved
              </div>
              <div className="text-[11px] text-emerald-700/80 dark:text-emerald-400/80 font-mono">Plus combined single postage!</div>
            </div>
          </div>
        </div>
      )}

      {/* HMRC Side-Hustle Compliance Strip */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <span>
          <strong className="text-slate-700 dark:text-slate-200">HMRC UK 2026 Rule:</strong> Personal decluttering is tax-free; trading/reselling for profit gets a <strong>£1,000 Trading Allowance</strong> (30 sales or €2,000 triggers reporting, not automatic tax).
        </span>
      </div>
    </div>
  );
}
