import { Metadata } from 'next';
import Link from 'next/link';
import Ir35UmbrellaCalculatorWidget from '../../../components/Ir35UmbrellaCalculatorWidget';
import ThemeToggle from '../../../components/ThemeToggle';
import { SiteLegalFooter } from '../../../components/SiteLegalFooter';

const PAGE_URL = 'https://www.smartratecalcs.com/calculators/ir35-umbrella-calculator';

export const metadata: Metadata = {
  title: 'Inside vs Outside IR35 Calculator UK (2026–27 15% Emp NI)',
  description:
    'Calculate exact UK Inside vs Outside IR35 take-home pay for 2026-27. Models 15% Employer NI above £5,000, 3% pension, 8%/2% Employee NI, and UK PAYE bands.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'Inside vs Outside IR35 & Umbrella Calculator UK (2026–27)',
    description:
      'See real take-home pay per day and per year after the 15% Employer NI rate and £5,000 secondary threshold.',
    url: PAGE_URL,
    type: 'website',
    images: [
      {
        url: 'https://www.smartratecalcs.com/blog/inside-vs-outside-ir35-calculator-uk-take-home-pay-guide.png',
        width: 1200,
        height: 675,
        alt: 'Inside vs Outside IR35 2026/27 UK Calculator Chart',
      },
    ],
  },
};

const FAQS = [
  {
    q: 'Why did Inside IR35 umbrella take-home pay drop in 2025–26 and 2026–27?',
    a: 'From April 2025 onward, UK Employer National Insurance rose from 13.8% to 15% and the Secondary Threshold dropped from £9,100 to £5,000, increasing the employment deduction taken from umbrella assignment rates.',
  },
  {
    q: 'What is the difference between Assignment Rate and Employee Gross?',
    a: 'Your assignment rate is what the agency pays the umbrella company. The umbrella deducts its weekly margin, 15% Employer NI above £5,000, and employer pension contributions before reaching taxable employee gross pay.',
  },
  {
    q: 'What Employee NI rate applies to UK contractors in 2026–27?',
    a: 'Main Class 1 Employee National Insurance is 8% on taxable salary between £12,570 and £50,270, and 2% on earnings above £50,270.',
  },
  {
    q: 'Does this IR35 calculator factor in the £100,000 Personal Allowance taper?',
    a: 'Yes. For taxable gross income over £100,000, the £12,570 tax-free Personal Allowance reduces by £1 for every £2 earned above £100,000.',
  },
];

export default function Ir35UmbrellaCalculatorPage() {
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
    name: 'UK Inside IR35 & Umbrella Daily Rate Calculator (2026–27)',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'All',
    datePublished: '2026-12-07',
    dateModified: '2026-12-08',
    url: PAGE_URL,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'GBP' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.smartratecalcs.com' },
      { '@type': 'ListItem', position: 2, name: 'Calculators', item: 'https://www.smartratecalcs.com/#calculators' },
      { '@type': 'ListItem', position: 3, name: 'Inside IR35 Umbrella Calculator', item: PAGE_URL },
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
              <span className="whitespace-nowrap">UK Contractor Tools</span>
              <span>/</span>
              <span className="text-slate-800 dark:text-slate-200 font-bold">Inside IR35 Calculator</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-3">
              UK Inside IR35 &amp; Umbrella Daily Rate Calculator (2026–27)
            </h1>
            <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
              Model exact net weekly and daily UK contractor pay under 15% Employer NI (above the £5,000 Secondary Threshold), 3% pension, 8%/2% Employee NI, and standard PAYE income tax bands.
            </p>
          </div>

          <Ir35UmbrellaCalculatorWidget />

          <section className="p-6 rounded-3xl bg-slate-900 text-white border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md">
            <div className="space-y-1">
              <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-400 font-bold">
                Complete 2026/27 Side-by-Side Breakdown
              </div>
              <h2 className="text-lg font-extrabold text-white">
                Compare Inside vs Outside IR35 Take-Home Pay (£350 to £800/Day)
              </h2>
              <p className="text-xs text-slate-300 leading-relaxed max-w-xl">
                Read our full 2026/27 guide comparing 15% Employer NI umbrella deductions against Limited Company 19%–25% Corporation Tax, 10.75%/35.75% Dividend Tax, and SIPP strategy.
              </p>
            </div>
            <Link
              href="/blog/inside-vs-outside-ir35-calculator-uk-take-home-pay-guide"
              className="shrink-0 inline-flex items-center justify-center px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm"
            >
              Read Inside vs Outside Guide &rarr;
            </Link>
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
            <Link href="/calculators/vinted-uk-fee-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Vinted UK vs eBay UK Calculator &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">£0 seller fee + buyer protection checker.</div>
            </Link>
            <Link href="/freelance-hourly-rate-calculator" className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-500 transition">
              <div className="text-sm font-bold text-slate-900 dark:text-white">Contractor Target Day-Rate Tool &rarr;</div>
              <div className="text-xs text-slate-500 mt-1">Negotiate higher assignment day rates to offset NI.</div>
            </Link>
          </section>
        </main>

        <SiteLegalFooter />
      </div>
    </>
  );
}
