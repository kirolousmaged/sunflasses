import type { Metadata } from 'next'
import Divider from '@/components/ui/Divider'
import TeamCard from '@/components/cards/TeamCard'
import { TEAM_MEMBERS, BRANDS } from '@/lib/data'

export const metadata: Metadata = {
  title: 'About — BOUTIQ',
  description: 'Learn about BOUTIQ, our mission, team, and the brands we carry.',
}

const ABOUT_BENEFITS = [
  {
    title: 'Design',
    description:
      'Timeless, elegant, and versatile—our sunglasses are crafted to complement any outfit and occasion.',
  },
  {
    title: 'Quality',
    description:
      'We handpick sunglasses that never go out of style, ensuring they\'re a staple in your wardrobe for years to come.',
  },
  {
    title: 'Experience',
    description:
      'Your satisfaction is our priority. From easy shopping to exceptional support, we make your journey seamless.',
  },
  {
    title: 'Collaboration',
    description:
      'We team up with talented designers to create exclusive collections that stand out from the rest.',
  },
]

const NUMBERS = [
  { stat: '4 Millions', label: 'pairs of sunglasses sold worldwide' },
  { stat: '10 Years', label: 'of experience in eyewear design' },
  { stat: '98% orders', label: 'shipped within 24 hours' },
  { stat: '75K+', label: 'customers served globally' },
]

export default function AboutPage() {
  return (
    <div className="w-full">
      {/* Page header */}
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40, lineHeight: '1.2em' }}>
          About
        </h1>
      </div>

      {/* Hero image strip */}
      <section className="w-full p-1">
        <div className="w-full bg-boutiq-gray5 flex items-center justify-end overflow-hidden" style={{ paddingTop: 175, paddingBottom: 175 }}>
          <div className="relative w-1/2 bg-boutiq-gray8" style={{ height: 432 }}>
            {/* Placeholder image representing the about brand image */}
            <div className="absolute inset-0 bg-boutiq-gray5 flex items-center justify-center">
              <span className="font-urbanist font-medium text-boutiq-gray30 text-xl tracking-widest uppercase">
                BOUTIQ
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About + Benefits */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          {/* Left: sticky title */}
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-[162px] pb-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              About
            </h2>
          </div>

          {/* Right: content */}
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-8 pb-16 flex flex-col gap-16">
            <p
              className="font-urbanist font-normal text-boutiq-black"
              style={{ fontSize: 24, lineHeight: '36px' }}
            >
              Boutiq is your go-to destination for stylish and high-quality sunglasses. Our mission
              is to deliver eyewear that elevates your style while safeguarding your eyes from
              harmful UV rays. Perfect for sunny days, outdoor adventures, or everyday wear, our
              sunglasses blend fashion with functionality effortlessly.
            </p>

            {/* 2×2 Benefits grid */}
            <div className="grid grid-cols-2 gap-1">
              {ABOUT_BENEFITS.map((item) => (
                <div key={item.title} className="flex flex-col gap-2 pr-8 pb-16">
                  <h3 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 20, lineHeight: '1.4em' }}>
                    {item.title}
                  </h3>
                  <p className="font-urbanist font-normal text-boutiq-gray60" style={{ fontSize: 16, lineHeight: '1.6em' }}>
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Team */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-[162px] pb-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Team
            </h2>
          </div>
          <div className="w-full md:w-1/2 bg-boutiq-gray5 pt-8 pb-16">
            <div className="grid grid-cols-2 gap-1">
              {TEAM_MEMBERS.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Numbers */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-[162px] pb-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Numbers
            </h2>
          </div>
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-8 pb-16">
            <div className="grid grid-cols-2 gap-16">
              {NUMBERS.map((item) => (
                <div key={item.stat} className="flex flex-col gap-2">
                  <span
                    className="font-urbanist font-medium text-boutiq-black"
                    style={{ fontSize: 32, lineHeight: '36px' }}
                  >
                    {item.stat}
                  </span>
                  <span
                    className="font-urbanist font-normal text-boutiq-gray60"
                    style={{ fontSize: 16, lineHeight: '1.6em' }}
                  >
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Brands */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-[162px] pb-[100px]">
            <h2
              className="font-urbanist font-medium text-boutiq-black sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Brands
            </h2>
          </div>
          <div className="w-full md:w-1/2 bg-boutiq-gray5 pt-[262px] pb-[100px]">
            <div className="flex flex-col gap-3 px-1">
              {BRANDS.map((brand) => (
                <div key={brand} className="border-b border-boutiq-gray8 pb-3">
                  <span
                    className="font-urbanist font-medium text-boutiq-black"
                    style={{ fontSize: 32, lineHeight: '36px' }}
                  >
                    {brand}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
