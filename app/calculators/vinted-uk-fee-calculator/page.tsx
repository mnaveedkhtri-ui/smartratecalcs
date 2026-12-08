import { Metadata } from 'next';
import Link from 'next/link';
import VintedUkCalculatorWidget from '../../../components/VintedUkCalculatorWidget';
import ThemeToggle from '../../../components/ThemeToggle';
import { SiteLegalFooter } from '../../../components/SiteLegalFooter';

const PAGE_URL = 'https://www.smartratecalcs.com/calculators/vinted-uk-fee-calculator';

export const metadata: Metadata = {
  title: 'Vinted Buyer Protection Fee Calculator (2026 UK) | Free Tool',
  description:
    'Calculate exact Vinted UK Buyer Protection fees (£0.70 + 5% & 3%–8% tiers), bundle savings, and £0 seller net profit vs Depop & eBay UK in seconds.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Vinted Buyer Protection Fee Calculator (2026 UK)',
    description:
      'Model Vinted UK Buyer Protection fees (£0.70 + 5%), bundle fee savings, reverse psychological listing prices, and £0 seller net take-home.',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: 'https://www.smartratecalcs.com/blog/vinted-buyer-protection-fee-calculator-uk-fees-hmrc-tax-guide.png',
        width: 1200,
        height: 675,
        alt: 'Vinted Buyer Protection Fee Calculator 2026 UK Chart',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vinted Buyer Protection Fee Calculator (2026 UK)',
    description:
      'Instant Vinted Buyer Protection fee math (£0.70 + 5%), UK courier postage totals, bundle savings, and reverse target pricing.',
    images: ['https://www.smartratecalcs.com/blog/vinted-buyer-protection-fee-calculator-uk-fees-hmrc-tax-guide.png'],
  },
};

const FEE_TIERS = [
  { price: 5, fee: 0.95, effPct: '19.0%', band: '£0.45 – £1.20', checkout: 5.95, sellerNet: 5.0, depopNet: 4.56 },
  { price: 10, fee: 1.2, effPct: '12.0%', band: '£0.60 – £1.60', checkout: 11.2, sellerNet: 10.0, depopNet: 9.41 },
  { price: 20, fee: 1.7, effPct: '8.5%', band: '£0.90 – £2.40', checkout: 21.7, sellerNet: 20.0, depopNet: 19.12 },
  { price: 35, fee: 2.45, effPct: '7.0%', band: '£1.35 – £3.60', checkout: 37.45, sellerNet: 35.0, depopNet: 33.69 },
  { price: 50, fee: 3.2, effPct: '6.4%', band: '£1.80 – £4.80', checkout: 53.2, sellerNet: 50.0, depopNet: 48.25 },
  { price: 100, fee: 5.7, effPct: '5.7%', band: '£3.30 – £8.80', checkout: 105.7, sellerNet: 100.0, depopNet: 96.8 },
  { price: 250, fee: 13.2, effPct: '5.3%', band: '£7.80 – £20.80', checkout: 263.2, sellerNet: 250.0, depopNet: 242.45 },
  { price: 500, fee: 25.7, effPct: '5.1%', band: '£15.80 – £40.80', checkout: 525.7, sellerNet: 500.0, depopNet: 485.2 },
];

const FAQS = [
  {
    q: 'How is the Vinted Buyer Protection fee calculated in the UK?',
    a: 'Under the standard baseline, Vinted calculates the Buyer Protection fee as £0.70 fixed plus 5% of the item price excluding shipping. For dynamic UK listings, tiers span roughly 3% to 8% plus £0.30 to £0.80 depending on item value.',
  },
  {
    q: 'Does Vinted charge sellers any selling fees in 2026?',
    a: 'No. Both standard Vinted UK sellers and Vinted Pro business sellers pay £0 listing fees and 0% commission. You keep 100% of your agreed item price while the buyer covers the Buyer Protection fee at checkout.',
  },
  {
    q: 'Do you pay the Vinted Buyer Protection fee on shipping?',
    a: 'No. The Vinted Buyer Protection fee is calculated strictly on the agreed item or bundle price. Shipping charges from InPost, Evri, Yodel, or Royal Mail are added separately after the percentage fee.',
  },
  {
    q: 'How do Vinted bundles affect the Buyer Protection fee?',
    a: 'Buying multiple items from one seller in a single Vinted bundle charges only one fixed fee and one combined postage label rather than repeating £0.70 on every individual garment, lowering overall checkout cost.',
  },
  {
    q: 'How do I price a Vinted item so the buyer pays under £20?',
    a: 'Use our Reverse Target Checkout formula: Listing Price = (Target Total - £0.70) / 1.05. To keep a buyer checkout below £20.00 before shipping, list the item at £18.38 (£18.38 + £1.62 fee = £20.00).',
  },
  {
    q: 'Do I have to pay HMRC tax on Vinted sales after 30 items?',
    a: 'No automatic tax triggers at 30 sales. Vinted reports accounts crossing 30 sales or €2,000 (~£1,700) to HMRC, but personal decluttering remains 100% tax-free. Only reselling for profit above the £1,000 Trading Allowance is taxable.',
  },
];

export default function VintedUkCalculatorPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Vinted Buyer Protection Fee Calculator (2026 UK)',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    datePublished: '2026-12-07',
    dateModified: '2026-12-08',
    url: PAGE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
    author: {
      '@type': 'Person',
      name: 'Muhammad Naveed',
      url: 'https://www.smartratecalcs.com/about',
    },
  };

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'How to Calculate Vinted Buyer Protection Fee in the UK',
    description: 'Step-by-step calculation of Vinted UK buyer protection checkout fees and reverse seller pricing.',
    step: [
      {
        '@type': 'HowToStep',
        position: 1,
        name: 'Multiply item price by the UK fee rate',
        text: 'Multiply your agreed item or bundle price in GBP by 5% (0.05) baseline or 3% to 8% across dynamic UK tiers.',
      },
      {
        '@type': 'HowToStep',
        position: 2,
        name: 'Add the fixed £0.70 fee component',
        text: 'Add the fixed £0.70 charge (£0.30 to £0.80 dynamic band) to compute the exact Buyer Protection fee added at checkout.',
      },
      {
        '@type': 'HowToStep',
        position: 3,
        name: 'Add UK courier postage separately',
        text: 'Add your chosen courier cost such as InPost £2.29 or Evri £2.69 to the checkout subtotal; shipping never incurs Vinted fee percentage.',
      },
    ],
  };

  const webPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Vinted Buyer Protection Fee Calculator (2026 UK)',
    url: PAGE_URL,
    dateModified: '2026-12-08',
    about: [
      { '@type': 'Thing', name: 'Vinted', sameAs: 'https://www.wikidata.org/wiki/Q63344332' },
      { '@type': 'Thing', name: 'Pound sterling', sameAs: 'https://www.wikidata.org/wiki/Q25224' },
      { '@type': 'Thing', name: 'HM Revenue and Customs', sameAs: 'https://www.wikidata.org/wiki/Q1032425' },
    ],
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.smartratecalcs.com' },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://www.smartratecalcs.com/#calculators' },
      { '@type': 'ListItem', position: 3, name: 'Vinted Buyer Protection Fee Calculator', item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#070d17] text-slate-800 dark:text-slate-100">
        <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between gap-2 sm:gap-4">
            <Link href="/" className="flex items-center gap-2 font-bold text-base sm:text-lg text-slate-900 dark:text-white shrink-0 whitespace-nowrap">
              <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm shrink-0">
                <i className="fa-solid fa-calculator"></i>
              </span>
              <span>SmartRate<span className="text-emerald-600 dark:text-emerald-400">Calcs</span></span>
            </Link>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <ThemeToggle />
              <Link href="/" className="text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 whitespace-nowrap shrink-0">
                &larr; <span className="hidden sm:inline">All </span>Calculators
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 pt-8 sm:pt-10 pb-16 space-y-10">
          <div>
            <nav className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400 mb-4 font-mono">
              <Link href="/" className="hover:text-emerald-600 whitespace-nowrap">Home</Link>
              <span>/</span>
              <span className="whitespace-nowrap">UK Reseller Tools</span>
              <span>/</span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">Vinted Buyer Protection Fee Calculator</span>
            </nav>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
              Vinted Buyer Protection Fee Calculator (2026 UK)
            </h1>

            {/* AEO Quick Answer Box */}
            <div className="p-5 rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/35 border border-emerald-200 dark:border-emerald-800/60 shadow-sm">
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-mono mb-1.5">
                Quick Answer &amp; 2026 UK Formula
              </div>
              <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed">
                <strong>Vinted Buyer Protection Fee = £0.70 + (Item Price &times; 5%)</strong> under the standard UK baseline (ranging <strong>3%–8% + £0.30–£0.80</strong> across dynamic tiers), paid entirely by the buyer. Sellers pay <strong>£0 (0% commission)</strong> and receive 100% of the listing price. Shipping costs never incur Vinted fees.
              </p>
            </div>
          </div>

          <VintedUkCalculatorWidget />

          {/* Reverse Formula & Psychological Pricing Callout */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="text-xs font-bold uppercase text-emerald-600 dark:text-emerald-400 font-mono">
                Exact Checkout Formula
              </div>
              <div className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/80 p-3 rounded-xl">
                Buyer Total = Price + (£0.70 + 0.05 &times; Price) + Postage
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Example: On a <strong>£20.00</strong> jacket, the buyer pays <strong>£1.70</strong> Buyer Protection (£0.70 + £1.00) plus postage, while you pocket the full <strong>£20.00</strong>.
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-2">
              <div className="text-xs font-bold uppercase text-amber-600 dark:text-amber-400 font-mono">
                Reverse Target Ceiling Formula
              </div>
              <div className="font-mono text-sm sm:text-base font-bold text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-800/80 p-3 rounded-xl">
                List Price = (Target Checkout &minus; £0.70) &divide; 1.05
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Want buyers filtering &ldquo;Under £20&rdquo; to convert faster? List at <strong>£18.38</strong> so checkout sits cleanly at <strong>£20.00</strong> ex-postage.
              </p>
            </div>
          </section>

          {/* Complete Empirical Lookup Table */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                2026 Vinted UK Buyer Protection Fee Chart (£5 to £500)
              </h2>
              <span className="sm:hidden text-[10px] font-mono text-slate-500 dark:text-slate-400">
                &larr; Swipe table &rarr;
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Use this benchmark matrix to compare the standard <strong>£0.70 + 5%</strong> Buyer Protection charge, dynamic UK pricing bounds, and how much more you keep versus Depop UK (2.9% + £0.30 processing).
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
              <table className="w-full text-left text-[11px] sm:text-sm">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 font-mono text-slate-700 dark:text-slate-300">
                  <tr>
                    <th className="p-2.5 sm:p-3">Item Price</th>
                    <th className="p-2.5 sm:p-3">Buyer Fee (£0.70+5%)</th>
                    <th className="p-2.5 sm:p-3">Eff. %</th>
                    <th className="p-2.5 sm:p-3">Dynamic UK Range</th>
                    <th className="p-2.5 sm:p-3">Buyer Pays (Ex-Ship)</th>
                    <th className="p-2.5 sm:p-3">Vinted Seller</th>
                    <th className="p-2.5 sm:p-3">Depop UK Net</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium text-slate-600 dark:text-slate-300">
                  {FEE_TIERS.map((row) => (
                    <tr key={row.price} className={row.price === 35 || row.price === 100 ? 'bg-emerald-50/40 dark:bg-emerald-950/20' : ''}>
                      <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">£{row.price.toFixed(2)}</td>
                      <td className="p-3 font-mono font-bold text-amber-600 dark:text-amber-400">£{row.fee.toFixed(2)}</td>
                      <td className="p-3 font-mono">{row.effPct}</td>
                      <td className="p-3 font-mono text-xs">{row.band}</td>
                      <td className="p-3 font-mono font-bold text-slate-900 dark:text-white">£{row.checkout.toFixed(2)}</td>
                      <td className="p-3 font-mono font-extrabold text-emerald-700 dark:text-emerald-400">£{row.sellerNet.toFixed(2)}</td>
                      <td className="p-3 font-mono">£{row.depopNet.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Deep Guide CTA Banner */}
          <section className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                Deep 2026 UK Reseller &amp; Tax Guide
              </div>
              <h2 className="text-lg font-extrabold text-white">
                Confused About HMRC 30-Item Reporting or Vinted Pro?
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
                Read our complete UK breakdown covering Vinted dynamic fee bands, bundle discounts, Vinted Pro 14-day return rules, and the HMRC £1,000 Trading Allowance.
              </p>
            </div>
            <Link
              href="/blog/vinted-buyer-protection-fee-calculator-uk-fees-hmrc-tax-guide"
              className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm"
            >
              Read Complete UK Guide &rarr;
            </Link>
          </section>

          {/* FAQs */}
          <section className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Frequently Asked Questions</h2>
            <div className="grid grid-cols-1 gap-3">
              {FAQS.map((f, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <h3 className="font-bold text-sm text-slate-900 dark:text-white mb-1">{f.q}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Author E-E-A-T Card + Cross-Links */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link href="/depop-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Depop UK Fee Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Compare against Depop 2.9% + £0.30 processing.</div>
            </Link>
            <Link href="/calculators/ebay-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">eBay Seller Fee Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Model category fees &amp; Promoted Listings margins.</div>
            </Link>
            <Link href="/calculators/ir35-umbrella-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Inside IR35 Calculator UK &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Check UK contractor take-home &amp; 15% Employer NI.</div>
            </Link>
          </section>
        </main>

        <SiteLegalFooter />
      </div>
    </>
  );
}
