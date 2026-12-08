import { Metadata } from 'next';
import Link from 'next/link';
import AbnGstSuperCalculatorWidget from '../../../components/AbnGstSuperCalculatorWidget';
import ThemeToggle from '../../../components/ThemeToggle';
import { SiteLegalFooter } from '../../../components/SiteLegalFooter';

const PAGE_URL = 'https://www.smartratecalcs.com/calculators/abn-gst-super-calculator';

export const metadata: Metadata = {
  title: 'ABN Tax, 10% GST & 12% Super Calculator AU (2026–27)',
  description:
    'Free Australian ABN sole trader calculator for FY 2025-26 and FY 2026-27. Estimate ATO income tax brackets, 2% Medicare levy, 10% GST BAS, and 12% Super.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Australia ABN Tax, 10% GST & 12% Super Calculator (2026–27)',
    description:
      'Calculate quarterly BAS GST, ATO income tax set-asides, and 12% Superannuation for Australian ABN contractors.',
    url: PAGE_URL,
    type: 'website',
  },
};

const FAQS = [
  {
    q: 'What is the Superannuation Guarantee rate in Australia for 2026?',
    a: 'The legislated Superannuation Guarantee rate is 12% for both FY 2025–26 and FY 2026–27, with Payday Super rules taking effect from 1 July 2026.',
  },
  {
    q: 'Did ATO income tax brackets change for FY 2026–27?',
    a: 'Yes. The marginal rate between A$18,201 and A$45,000 drops from 16% in FY 2025–26 down to 15% in FY 2026–27, while the 30%, 37%, and 45% upper bands remain aligned.',
  },
  {
    q: 'How is 10% GST separated from an ABN GST-inclusive invoice?',
    a: 'Divide a GST-inclusive payment by 11 to isolate the 10% GST portion owed to the ATO on your Business Activity Statement (BAS), keeping 10/11ths as ex-GST business income.',
  },
  {
    q: 'Does this ABN calculator include the 2% Medicare levy?',
    a: 'Yes, the standard 2% Australian resident Medicare levy is automatically added on taxable income (with a toggle if you hold an exemption).',
  },
];

export default function AbnGstSuperCalculatorPage() {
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
    name: 'Australia ABN Tax, GST & 12% Super Calculator (2026–27)',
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
      { '@type': 'ListItem', position: 3, name: 'ABN GST & Super Calculator AU', item: PAGE_URL },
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
              <span className="text-slate-800 dark:text-slate-200 font-bold">ABN GST &amp; Super AU</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              Australia ABN Tax, 10% GST &amp; 12% Super Calculator
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Model exact FY 2025–26 and FY 2026–27 ATO resident tax brackets, 2% Medicare levy, quarterly 10% GST BAS set-asides, and voluntary 12% Super contributions on ABN sole trader invoices.
            </p>
          </div>

          <AbnGstSuperCalculatorWidget />

          <section className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              ATO Individual Tax Brackets: FY 2025–26 vs FY 2026–27 (Ex-Medicare)
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm font-mono border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-700 text-slate-500">
                    <th className="p-3">Taxable Income (AUD)</th>
                    <th className="p-3">FY 2025–26 Rate</th>
                    <th className="p-3">FY 2026–27 Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <tr><td className="p-3 font-bold">$0 – $18,200</td><td className="p-3">0% (Tax-free)</td><td className="p-3 text-emerald-600 font-bold">0% (Tax-free)</td></tr>
                  <tr><td className="p-3 font-bold">$18,201 – $45,000</td><td className="p-3">16%</td><td className="p-3 text-emerald-600 font-bold">15%</td></tr>
                  <tr><td className="p-3 font-bold">$45,001 – $135,000</td><td className="p-3">30%</td><td className="p-3">30%</td></tr>
                  <tr><td className="p-3 font-bold">$135,001 – $190,000</td><td className="p-3">37%</td><td className="p-3">37%</td></tr>
                  <tr><td className="p-3 font-bold">$190,001+</td><td className="p-3">45%</td><td className="p-3">45%</td></tr>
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
            <Link href="/calculators/airtasker-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Airtasker Fee Calculator AU &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Bronze 20% to Platinum 12.5% bid planner.</div>
            </Link>
            <Link href="/1099-tax-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">US 1099 Tax Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Compare against US Schedule C &amp; 15.3% SE tax.</div>
            </Link>
          </section>
        </main>

        <SiteLegalFooter />
      </div>
    </>
  );
}
