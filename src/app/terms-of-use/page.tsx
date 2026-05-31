import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Use — BOUTIQ',
}

const SECTIONS = [
  {
    title: 'Acceptance of Terms',
    content:
      'By accessing and using the BOUTIQ website (boutiq.com), you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website. These terms apply to all visitors, users, and others who access or use the Service.',
  },
  {
    title: 'Use of Site',
    content:
      'You may use our website for lawful purposes only. You agree not to use the site in any way that violates applicable local, national, or international law or regulation. You must not misuse our site by knowingly introducing viruses, trojans, worms, logic bombs, or other material that is malicious or technologically harmful.',
  },
  {
    title: 'Intellectual Property',
    content:
      'The content on this website, including without limitation, the text, software, scripts, graphics, photos, sounds, music, videos, interactive features, and the like and the trademarks, service marks, and logos contained therein, are owned by or licensed to BOUTIQ. You may not reproduce, distribute, or create derivative works without our express written permission.',
  },
  {
    title: 'Product Information',
    content:
      'We attempt to be as accurate as possible in our product descriptions, pricing, and availability. However, we do not warrant that product descriptions or other content is accurate, complete, reliable, current, or error-free. If a product offered by BOUTIQ is not as described, your sole remedy is to return it in unused condition.',
  },
  {
    title: 'Disclaimer of Warranties',
    content:
      'The website and its content are provided "as is" and "as available" without any warranties of any kind, either express or implied, including but not limited to implied warranties of merchantability, fitness for a particular purpose, or non-infringement. BOUTIQ does not warrant that the website will be uninterrupted, error-free, or free of viruses or other harmful components.',
  },
  {
    title: 'Limitation of Liability',
    content:
      'To the fullest extent permitted by law, BOUTIQ shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of (or inability to access or use) the website.',
  },
  {
    title: 'Governing Law',
    content:
      'These Terms shall be governed and construed in accordance with the laws of the State of California, United States, without regard to its conflict of law provisions. Any disputes arising under these Terms shall be subject to the exclusive jurisdiction of courts located in Los Angeles County, California.',
  },
  {
    title: 'Changes to Terms',
    content:
      'We reserve the right to modify these Terms at any time. Changes will be effective immediately upon posting to the website. Your continued use of the website after any changes constitutes your acceptance of the new Terms. We recommend reviewing these Terms periodically.',
  },
]

export default function TermsOfUsePage() {
  return (
    <div className="w-full px-9 pt-[164px] pb-16">
      <div className="max-w-3xl">
        <div className="mb-12">
          <h1
            className="font-urbanist font-medium text-boutiq-black mb-3"
            style={{ fontSize: 40, lineHeight: '1.2em' }}
          >
            Terms of Use
          </h1>
          <p className="font-urbanist font-normal text-boutiq-gray60" style={{ fontSize: 14, lineHeight: '1.6em' }}>
            Last updated: January 2025
          </p>
        </div>

        <div className="flex flex-col gap-12">
          {SECTIONS.map((section) => (
            <div key={section.title}>
              <h2
                className="font-urbanist font-medium text-boutiq-black mb-4"
                style={{ fontSize: 20, lineHeight: '1.4em' }}
              >
                {section.title}
              </h2>
              <p
                className="font-urbanist font-normal text-boutiq-gray60"
                style={{ fontSize: 16, lineHeight: '1.6em' }}
              >
                {section.content}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-boutiq-gray8">
          <p
            className="font-urbanist font-normal text-boutiq-gray60"
            style={{ fontSize: 14, lineHeight: '1.6em' }}
          >
            If you have any questions about these Terms, please contact us at{' '}
            <a
              href="mailto:support@boutiq.com"
              className="text-boutiq-black underline hover:text-boutiq-gray60 transition-colors"
            >
              support@boutiq.com
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  )
}
