import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy — BOUTIQ',
}

const SECTIONS = [
  {
    title: 'Information We Collect',
    content:
      'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes your name, email address, postal address, phone number, and payment information. We also automatically collect certain information when you visit our website, including your IP address, browser type, referring/exit pages, and operating system.',
  },
  {
    title: 'How We Use Your Information',
    content:
      'We use the information we collect to process transactions, send you order confirmations and updates, respond to your comments and questions, send you marketing communications (where you have opted in), improve our website and services, and comply with legal obligations. We do not sell your personal information to third parties.',
  },
  {
    title: 'Cookies',
    content:
      'We use cookies and similar tracking technologies to track activity on our website and hold certain information. Cookies are files with a small amount of data. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent. However, if you do not accept cookies, you may not be able to use some portions of our Service.',
  },
  {
    title: 'Third-Party Services',
    content:
      'We may employ third-party companies and individuals to facilitate our Service, provide the Service on our behalf, perform Service-related services, or assist us in analyzing how our Service is used. These third parties have access to your Personal Data only to perform these tasks and are obligated not to disclose or use it for any other purpose.',
  },
  {
    title: 'Data Security',
    content:
      'The security of your data is important to us. We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the Internet or method of electronic storage is 100% secure.',
  },
  {
    title: 'Your Rights',
    content:
      'Depending on your location, you may have certain rights regarding your personal information, including the right to access, correct, or delete your personal data. To exercise these rights, please contact us at support@boutiq.com. We will respond to your request within 30 days.',
  },
  {
    title: 'Children\'s Privacy',
    content:
      'Our Service does not address anyone under the age of 16. We do not knowingly collect personally identifiable information from anyone under 16. If you are a parent or guardian and you are aware that your child has provided us with personal data, please contact us.',
  },
  {
    title: 'Changes to This Policy',
    content:
      'We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this page.',
  },
  {
    title: 'Contact Us',
    content:
      'If you have any questions about this Privacy Policy, please contact us at support@boutiq.com or by mail at 123 Sunlight Avenue, Los Angeles, CA 90015.',
  },
]

export default function PrivacyPolicyPage() {
  return (
    <div className="w-full px-9 pt-[164px] pb-16">
      <div className="max-w-3xl">
        <div className="mb-12">
          <h1
            className="font-urbanist font-medium text-boutiq-black mb-3"
            style={{ fontSize: 40, lineHeight: '1.2em' }}
          >
            Privacy Policy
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
      </div>
    </div>
  )
}
