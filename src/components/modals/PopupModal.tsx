'use client'

import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from '@phosphor-icons/react'

export default function PopupModal() {
  const [isVisible, setIsVisible] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    // Don't show if user has already dismissed
    const dismissed = localStorage.getItem('boutiq_popup_closed')
    if (dismissed) return

    const timer = setTimeout(() => {
      setIsVisible(true)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem('boutiq_popup_closed', '1')
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  const handleDone = () => {
    handleClose()
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 z-50"
            onClick={handleClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="bg-white max-w-md w-full p-12 relative pointer-events-auto">
              {/* Close */}
              <button
                onClick={handleClose}
                className="absolute top-5 right-5 text-boutiq-gray30 hover:text-boutiq-black transition-colors"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              {submitted ? (
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-12 h-12 bg-boutiq-gray5 rounded-full flex items-center justify-center">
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
                  <h2 className="font-urbanist font-medium text-2xl text-boutiq-black">
                    You&apos;re all set!
                  </h2>
                  <p className="font-urbanist text-base text-boutiq-gray60">
                    Check your email for your 20% discount code.
                  </p>
                  <button
                    onClick={handleDone}
                    className="mt-4 w-full h-12 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors"
                  >
                    Start Shopping
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <p className="font-urbanist font-medium text-[12px] uppercase tracking-wider text-boutiq-gray30">
                      Exclusive Offer
                    </p>
                    <h2 className="font-urbanist font-medium text-3xl text-boutiq-black leading-[1.2em]">
                      Get 20% off—shop now and save!
                    </h2>
                    <p className="font-urbanist text-base text-boutiq-gray60 mt-1">
                      Subscribe to our newsletter and receive your discount code instantly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Your email address"
                      required
                      className="w-full border border-boutiq-gray15 px-4 py-3 font-urbanist text-base text-boutiq-black placeholder:text-boutiq-gray30 outline-none focus:border-boutiq-black transition-colors"
                    />
                    <button
                      type="submit"
                      className="w-full h-12 bg-boutiq-black text-white font-urbanist font-medium text-base hover:bg-boutiq-hover transition-colors"
                    >
                      Claim Offer
                    </button>
                  </form>

                  <button
                    onClick={handleClose}
                    className="font-urbanist text-[14px] text-boutiq-gray60 hover:text-boutiq-black transition-colors text-center"
                  >
                    No thanks, I&apos;ll pay full price
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
