'use client'

import { ArrowDown } from '@phosphor-icons/react'
import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <section className="relative w-full h-screen overflow-hidden">
      {/* Background video */}
      <video
        src="https://framerusercontent.com/assets/MLWPbW1dUQawJLhhun3dBwpgJak.mp4"
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/20" />

      {/* Bottom-left: heading + CTA */}
      <div className="absolute bottom-12 left-9 z-10 flex flex-col gap-4">
        <h1
          className="font-urbanist font-medium text-white leading-[1.2em]"
          style={{ fontSize: 'clamp(24px, 3vw, 40px)', maxWidth: 388 }}
        >
          Where style meets sophistication.
        </h1>
        <Button href="/shop/category/all" variant="underline-white-big">
          Shop Now
        </Button>
      </div>

      {/* Bottom-right: arrow */}
      <div className="absolute bottom-12 right-9 z-10 text-white">
        <ArrowDown size={32} weight="light" />
      </div>
    </section>
  )
}
