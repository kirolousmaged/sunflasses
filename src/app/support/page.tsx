import type { Metadata } from 'next'
import FAQAccordion from '@/components/ui/FAQAccordion'
import { FAQ_ITEMS } from '@/lib/data'
import { EnvelopeSimple, Phone } from '@phosphor-icons/react/dist/ssr'

export const metadata: Metadata = {
  title: 'Support — BOUTIQ',
  description: 'Get help with your BOUTIQ order. FAQ, shipping, returns, and contact information.',
}

export default function SupportPage() {
  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1
          className="font-urbanist font-medium text-boutiq-black"
          style={{ fontSize: 40, lineHeight: '1.2em' }}
        >
          Support
        </h1>
      </div>

      {/* FAQ */}
      <section className="w-full px-9 py-16">
        <div className="max-w-3xl">
          <h2 className="font-urbanist font-medium text-boutiq-black mb-8" style={{ fontSize: 24, lineHeight: '32px' }}>
            Frequently Asked Questions
          </h2>
          <FAQAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      {/* Still have questions? */}
      <section className="w-full px-9 py-16 bg-boutiq-gray5">
        <div className="max-w-3xl">
          <h2
            className="font-urbanist font-medium text-boutiq-black mb-4"
            style={{ fontSize: 24, lineHeight: '32px' }}
          >
            Still have questions?
          </h2>
          <p
            className="font-urbanist font-normal text-boutiq-gray60 mb-8"
            style={{ fontSize: 16, lineHeight: '1.6em' }}
          >
            Our support team is available Monday–Friday, 9am–6pm PST. We aim to respond to all
            inquiries within 24 hours.
          </p>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <EnvelopeSimple size={20} color="#646768" weight="light" />
              <a
                href="mailto:support@boutiq.com"
                className="font-urbanist font-medium text-base text-boutiq-black hover:text-boutiq-gray60 transition-colors underline"
              >
                support@boutiq.com
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone size={20} color="#646768" weight="light" />
              <a
                href="tel:+13105551234"
                className="font-urbanist font-medium text-base text-boutiq-black hover:text-boutiq-gray60 transition-colors underline"
              >
                +1 (310) 555-1234
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
