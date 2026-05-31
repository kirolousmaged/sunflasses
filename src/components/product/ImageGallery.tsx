'use client'

import { useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ImageGalleryProps {
  images: string[]
  name: string
}

export default function ImageGallery({ images, name }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(0)

  const changeImage = (index: number) => {
    setDirection(index > activeIndex ? 1 : -1)
    setActiveIndex(index)
  }

  return (
    <div className="flex gap-1 h-full">
      {/* Thumbnail strip */}
      {images.length > 1 && (
        <div className="flex flex-col gap-1 w-20 flex-shrink-0">
          {images.map((src, i) => (
            <button
              key={i}
              onClick={() => changeImage(i)}
              className={cn(
                'relative w-20 h-20 bg-boutiq-gray5 overflow-hidden flex-shrink-0 transition-all',
                activeIndex === i
                  ? 'ring-2 ring-boutiq-black ring-offset-0'
                  : 'opacity-60 hover:opacity-100'
              )}
              aria-label={`View image ${i + 1}`}
            >
              <Image src={src} alt={`${name} ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Main image */}
      <div className="flex-1 relative overflow-hidden bg-boutiq-gray5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, x: direction * 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -20 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0"
          >
            <Image
              src={images[activeIndex]}
              alt={`${name} — view ${activeIndex + 1}`}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 60vw"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
