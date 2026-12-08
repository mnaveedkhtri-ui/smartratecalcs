import { Metadata } from 'next';
import Link from 'next/link';
import AirtaskerCalculatorWidget from '../../../components/AirtaskerCalculatorWidget';
import ThemeToggle from '../../../components/ThemeToggle';
import { SiteLegalFooter } from '../../../components/SiteLegalFooter';

const PAGE_URL = 'https://www.smartratecalcs.com/calculators/airtasker-fee-calculator';

export const metadata: Metadata = {
  title: 'Airtasker Fee Calculator Australia 2026 (20% to 12.5%)',
  description:
    'Calculate exact Airtasker Australia service fees across Bronze (20%), Silver (16.4%), Gold (12.7%-14.9%), and Platinum (12.5%) tiers plus 10% GST and net profit.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Airtasker Fee & Take-Home Calculator Australia (2026)',
    description:
      'Model Airtasker Tasker fees by tier (12.5% to 20%) and reverse-price bids to hit your exact net profit in AUD.',
    url: PAGE_URL,
    type: 'website',
  },
};

const FAQS = [
  {
    q: 'How much fee does Airtasker Australia take in 2026?',
    a: 'Airtasker Tasker service fees range from 20% (Bronze tier) down to 16.4% (Silver), 12.7% to 14.9% (Gold), and 12.5% (Platinum), excluding GST, based on your rolling 30-day earnings and completion rate.',
  },
  {
    q: 'Does Airtasker add 10% GST on top of the service fee?',
    a: 'Service fees are quoted excluding GST; where applicable on Australian transactions, 10% GST applies to the service fee component. Toggle the 10% GST checkbox in the calculator above to verify exact AUD payouts.',
  },
  {
    q: 'How do I bid on Airtasker so I do not lose money to fees?',
    a: 'Switch to Target Net -> Bid Quote mode, enter your desired take-home plus fuel or material expenses, and divide by 1 minus your tier fee rate to pass the platform fee safely into your quote.',
  },
  {
    q: 'How do Taskers move from Bronze 20% down to Platinum 12.5%?',
    a: 'Airtasker calculates tier discounts dynamically using two rolling 30-day metrics: total completed earnings volume and your task completion reliability rate.',
  },
];

export default function AirtaskerFeeCalculatorPage() {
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
    name: 'Airtasker Fee Calculator Australia (2026)',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    datePublished: '2026-12-07',
    dateModified: '2026-12-07',
    url: PAGE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'AUD' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.smartratecalcs.com' },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://www.smartratecalcs.com/#calculators' },
      { '@type': 'ListItem', position: 3, name: 'Airtasker Fee Calculator', item: PAGE_URL },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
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
              <span className="whitespace-nowrap">Australia Tools</span>
              <span>/</span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">Airtasker Fee Calculator</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              Airtasker Fee &amp; Take-Home Calculator Australia (2026)
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Model exact Tasker deductions across Bronze (20%), Silver (16.4%), Gold (12.7%–14.9%), and Platinum (12.5%) tiers in AUD—plus reverse-quote bids to hit your clean hourly or job profit target.
            </p>
          </div>

          <AirtaskerCalculatorWidget />

          <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              2026 Airtasker Worker Tier Fee Schedule (A$250 Benchmark Task)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                    <th className="p-3">Tasker Tier</th>
                    <th className="p-3">Fee (Ex-GST)</th>
                    <th className="p-3">Fee on A$250</th>
                    <th className="p-3">Net Payout (Ex-GST Fee)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr><td className="p-3 font-bold">Bronze</td><td className="p-3">20.0%</td><td className="p-3 text-rose-500">-A$50.00</td><td className="p-3 font-bold text-emerald-600">A$200.00</td></tr>
                  <tr><td className="p-3 font-bold">Silver</td><td className="p-3">16.4%</td><td className="p-3 text-rose-500">-A$41.00</td><td className="p-3 font-bold text-emerald-600">A$209.00</td></tr>
                  <tr><td className="p-3 font-bold">Gold (Range Mid)</td><td className="p-3">12.7%–14.9% (~13.8%)</td><td className="p-3 text-rose-500">-A$34.50</td><td className="p-3 font-bold text-emerald-600">A$215.50</td></tr>
                  <tr><td className="p-3 font-bold">Platinum</td><td className="p-3">12.5%</td><td className="p-3 text-rose-500">-A$31.25</td><td className="p-3 font-bold text-emerald-600">A$218.75</td></tr>
                </tbody>
              </table>
            </div>
          </section>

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
            <Link href="/calculators/abn-gst-super-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Australia ABN GST &amp; Super Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Plan 10% GST BAS, 12% Super &amp; ATO tax set-aside.</div>
            </Link>
            <Link href="/freelance-hourly-rate-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Freelance Hourly Rate Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Verify profitable base hourly rate before bidding.</div>
            </Link>
          </section>
        </main>

        <SiteLegalFooter />
      </div>
    </>
  );
}
