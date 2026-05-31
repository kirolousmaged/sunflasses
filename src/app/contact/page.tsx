'use client'

import { useState } from 'react'
import type { Metadata } from 'next'
import { MapPin, EnvelopeSimple, Phone } from '@phosphor-icons/react'
import Divider from '@/components/ui/Divider'

// Note: metadata cannot be exported from a 'use client' component,
// so this page is client-only. For SSR metadata use a wrapper.

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="w-full">
      {/* Page header */}
      <div className="px-9 pt-[164px] pb-8 flex justify-end">
        <h1
          className="font-urbanist font-medium text-boutiq-black w-1/2 text-right"
          style={{ fontSize: 40, lineHeight: '1.2em' }}
        >
          Contact
        </h1>
      </div>

      {/* Intro + Image */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          {/* Left: intro text + address */}
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 py-16 flex flex-col gap-16">
            <p
              className="font-urbanist font-normal text-boutiq-black"
              style={{ fontSize: 24, lineHeight: '36px' }}
            >
              We&apos;d love to hear from you! If you have a question, need assistance, or just
              want to say hello, feel free to reach out to us.
            </p>

            {/* Contact info card */}
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} color="#646768" weight="light" className="mt-0.5 flex-shrink-0" />
                <p className="font-urbanist font-normal text-base text-boutiq-gray60 leading-[1.6em]">
                  123 Sunlight Avenue
                  <br />
                  Los Angeles, CA 90015
                </p>
              </div>
              <div className="flex items-center gap-3">
                <EnvelopeSimple size={20} color="#646768" weight="light" className="flex-shrink-0" />
                <a
                  href="mailto:support@butiq.com"
                  className="font-urbanist font-normal text-base text-boutiq-gray60 hover:text-boutiq-black transition-colors"
                >
                  support@butiq.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} color="#646768" weight="light" className="flex-shrink-0" />
                <a
                  href="tel:+13105551234"
                  className="font-urbanist font-normal text-base text-boutiq-gray60 hover:text-boutiq-black transition-colors"
                >
                  +1 (310) 555-1234
                </a>
              </div>
            </div>
          </div>

          {/* Right: image placeholder */}
          <div
            className="w-full md:w-1/2 bg-boutiq-gray5 flex items-center justify-end overflow-hidden"
            style={{ paddingTop: 100, paddingBottom: 100 }}
          >
            <div
              className="relative bg-boutiq-gray8 flex items-center justify-center"
              style={{ maxWidth: 338, width: '100%', height: 432 }}
            >
              <span className="font-urbanist font-medium text-boutiq-gray30 text-sm tracking-widest uppercase">
                BOUTIQ
              </span>
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Get in Touch form */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          {/* Left: title */}
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-[162px] pb-[100px]">
            <h2
              className="font-urbanist font-medium text-boutiq-black sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Get In Touch
            </h2>
          </div>

          {/* Right: form */}
          <div className="w-full md:w-1/2 bg-boutiq-gray5 px-8 pt-8 pb-[100px] flex items-start">
            {submitted ? (
              <div className="flex flex-col gap-4 pt-8">
                <div className="w-12 h-12 bg-boutiq-gray5 border border-boutiq-gray8 rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12l5 5 9-9"
                      stroke="#131415"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3 className="font-urbanist font-medium text-xl text-boutiq-black">
                  Message sent!
                </h3>
                <p className="font-urbanist text-base text-boutiq-gray60">
                  Thank you for reaching out. We&apos;ll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col gap-1 w-full max-w-[338px]"
              >
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    className="w-full border-b border-boutiq-gray15 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 bg-transparent outline-none focus:border-boutiq-black transition-colors"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col gap-2">
                  <input
                    type="email"
                    placeholder="Your email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    className="w-full border-b border-boutiq-gray15 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 bg-transparent outline-none focus:border-boutiq-black transition-colors"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <textarea
                    placeholder="Your message"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    required
                    rows={5}
                    className="w-full border-b border-boutiq-gray15 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 bg-transparent outline-none focus:border-boutiq-black transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-14 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors mt-2"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}
