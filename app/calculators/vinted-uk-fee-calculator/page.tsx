import { Metadata } from 'next';
import Link from 'next/link';
import VintedUkCalculatorWidget from '../../../components/VintedUkCalculatorWidget';
import ThemeToggle from '../../../components/ThemeToggle';
import { SiteLegalFooter } from '../../../components/SiteLegalFooter';

const PAGE_URL = 'https://www.smartratecalcs.com/calculators/vinted-uk-fee-calculator';

export const metadata: Metadata = {
  title: 'Vinted UK vs eBay UK Seller Fee Calculator (2026 GBP)',
  description:
    'Calculate exact Vinted UK (£0 seller fee) and eBay UK private seller payouts in 2026. Model Vinted £0.70 + 5% buyer protection fees, net margins, and promoted ad costs.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Vinted UK vs eBay UK Private Seller Profit Calculator (2026)',
    description:
      'Compare £0 seller commission on Vinted UK against buyer protection checkout totals and eBay UK private seller payouts.',
    url: PAGE_URL,
    type: 'website',
  },
};

const FAQS = [
  {
    q: 'Does Vinted UK charge sellers any selling fee in 2026?',
    a: 'No. Vinted UK charges £0 (0% commission) to private sellers, meaning you receive 100% of your agreed item listing price.',
  },
  {
    q: 'How is the Vinted UK Buyer Protection fee calculated?',
    a: 'Buyers pay a mandatory Buyer Protection fee at checkout equal to £0.70 fixed plus 5% of the item price, capped at £75 on high-value listings.',
  },
  {
    q: 'Does eBay UK still charge private sellers a final value fee?',
    a: 'No. UK-based private sellers pay £0 final value fees across standard categories (excluding Motors) up to 300 free listings per month, unless opting into paid Promoted Listings.',
  },
  {
    q: 'Why calculate Buyer Protection fee as a Vinted seller?',
    a: 'Knowing the buyer sees £0.70 + 5% added at checkout helps you price items slightly cleaner—like £28 instead of £30—to trigger faster offers without cutting your net take-home.',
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
    name: 'Vinted UK vs eBay UK Seller Fee Calculator (2026)',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    url: PAGE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.smartratecalcs.com' },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://www.smartratecalcs.com/#calculators' },
      { '@type': 'ListItem', position: 3, name: 'Vinted UK Fee Calculator', item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="min-h-screen bg-[#f8fafc] dark:bg-[#070d17] text-slate-800 dark:text-slate-100">
        <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 sticky top-0 z-40">
          <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
              <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-sm">
                <i className="fa-solid fa-calculator"></i>
              </span>
              SmartRate<span className="text-emerald-600 dark:text-emerald-400">Calcs</span>
            </Link>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <Link href="/" className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                &larr; All Calculators
              </Link>
            </div>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 pt-10 pb-16 space-y-10">
          <div>
            <nav className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-4 font-mono">
              <Link href="/" className="hover:text-emerald-600">Home</Link>
              <span>/</span>
              <span>UK Reseller Tools</span>
              <span>/</span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">Vinted UK Fee Calculator</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              Vinted UK vs eBay UK Seller Profit Calculator (2026)
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Verify exact GBP seller take-home on Vinted UK (£0 commission, £0.70 + 5% buyer checkout fee) alongside eBay UK private seller payouts and packaging margins.
            </p>
          </div>

          <VintedUkCalculatorWidget />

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

          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Link href="/depop-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Depop UK Fee Calculator (2.9% + £0.30) &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Compare against Depop UK payment processing.</div>
            </Link>
            <Link href="/calculators/ebay-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">eBay Business Seller Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Model category fees for UK business accounts.</div>
            </Link>
          </section>
        </main>

        <SiteLegalFooter />
      </div>
    </>
  );
}
