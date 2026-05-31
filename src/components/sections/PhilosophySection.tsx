'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Button from '@/components/ui/Button'

export default function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="w-full p-1">
      <div className="w-full bg-boutiq-gray5 px-8 py-[116px]">
        <div className="flex flex-col md:flex-row gap-1" ref={ref}>
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 flex items-center justify-center"
          >
            <div
              className="relative w-full bg-boutiq-gray8"
              style={{ maxWidth: '50%', height: 456, aspectRatio: '0.748' }}
            >
              <Image
                src="https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg"
                alt="Boutiq sunglasses — our philosophy"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Right: Text + link */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
            className="flex-1 flex flex-col justify-between gap-4 pt-2"
          >
            <p className="font-urbanist font-normal text-xl leading-[30px] text-boutiq-black max-w-[432px]">
              Discover stylish, high-quality sunglasses designed to elevate your look and protect
              your eyes. Find your perfect pair today!
            </p>
            <Button href="/about" variant="underline-dark-small">
              More About
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
