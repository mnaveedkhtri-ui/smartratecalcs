import type { Metadata } from 'next';
import HomeClient from '../components/HomeClient';

export const metadata: Metadata = {
  title: 'SmartRateCalcs | 2026 Fee, Tax & Payout Calculators',
  description:
    'Free 2026 fee, tax, and net take-home calculators for Wise, Payoneer, Stripe, PayPal, Vinted UK, Airtasker AU, ABN GST, and Inside IR35.',
  alternates: {
    canonical: 'https://www.smartratecalcs.com',
  },
};

export default function HomePage() {
  const suiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'SmartRateCalcs 2026 Financial & Payout Calculators',
    url: 'https://www.smartratecalcs.com',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Payoneer Fee Calculator', url: 'https://www.smartratecalcs.com/payoneer-fee-calculator' },
      { '@type': 'ListItem', position: 2, name: 'Stripe Fee Calculator', url: 'https://www.smartratecalcs.com/stripe-fee-calculator' },
      { '@type': 'ListItem', position: 3, name: 'PayPal Fee Calculator', url: 'https://www.smartratecalcs.com/paypal-fee-calculator' },
      { '@type': 'ListItem', position: 4, name: '1099 Tax Calculator', url: 'https://www.smartratecalcs.com/1099-tax-calculator' },
      { '@type': 'ListItem', position: 5, name: 'Airtasker Fee Calculator Australia', url: 'https://www.smartratecalcs.com/calculators/airtasker-fee-calculator' },
      { '@type': 'ListItem', position: 6, name: 'Australia ABN Tax, GST & Super Calculator', url: 'https://www.smartratecalcs.com/calculators/abn-gst-super-calculator' },
      { '@type': 'ListItem', position: 7, name: 'Vinted UK vs eBay UK Seller Calculator', url: 'https://www.smartratecalcs.com/calculators/vinted-uk-fee-calculator' },
      { '@type': 'ListItem', position: 8, name: 'UK Inside IR35 Umbrella Calculator', url: 'https://www.smartratecalcs.com/calculators/ir35-umbrella-calculator' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(suiteSchema) }}
      />
      <HomeClient />
    </>
  );
}
