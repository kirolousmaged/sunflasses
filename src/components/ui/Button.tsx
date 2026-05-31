'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

type ButtonVariant =
  | 'underline-dark-big'
  | 'underline-dark-small'
  | 'underline-white-big'
  | 'underline-white-small'
  | 'solid'
  | 'outline'

interface ButtonProps {
  href?: string
  onClick?: () => void
  variant?: ButtonVariant
  children: React.ReactNode
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  openInNewTab?: boolean
}

export default function Button({
  href,
  onClick,
  variant = 'underline-dark-small',
  children,
  className,
  type = 'button',
  disabled,
  openInNewTab,
}: ButtonProps) {
  if (variant === 'solid') {
    const solidClass = cn(
      'inline-flex items-center justify-center h-12 px-6',
      'bg-boutiq-black text-white font-urbanist font-medium text-base',
      'hover:bg-boutiq-hover transition-colors duration-200',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      className
    )
    if (href) {
      return (
        <Link href={href} className={solidClass} target={openInNewTab ? '_blank' : undefined}>
          {children}
        </Link>
      )
    }
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={solidClass}>
        {children}
      </button>
    )
  }

  if (variant === 'outline') {
    const outlineClass = cn(
      'inline-flex items-center justify-center h-12 px-6',
      'border border-boutiq-gray15 text-boutiq-black font-urbanist font-medium text-base',
      'hover:border-boutiq-black transition-colors duration-200',
      className
    )
    if (href) {
      return (
        <Link href={href} className={outlineClass} target={openInNewTab ? '_blank' : undefined}>
          {children}
        </Link>
      )
    }
    return (
      <button type={type} onClick={onClick} disabled={disabled} className={outlineClass}>
        {children}
      </button>
    )
  }

  // Underline variants
  const isWhite = variant.includes('white')
  const isBig = variant.includes('big')
  const textSize = isBig ? 'text-[32px] leading-[36px]' : 'text-base leading-[28px]'
  const textColor = isWhite ? 'text-white' : 'text-boutiq-black'
  const lineColor = isWhite ? 'bg-boutiq-gray30' : 'bg-boutiq-gray15'
  const lineHoverColor = isWhite ? 'bg-boutiq-gray30' : 'bg-boutiq-black'

  const inner = (
    <motion.span
      className={cn('group inline-flex flex-col items-start cursor-pointer', className)}
      whileHover="hover"
      initial="rest"
    >
      <span className={cn('font-urbanist font-medium', textSize, textColor)}>{children}</span>
      <motion.span
        className={cn('h-px w-full mt-0.5', lineColor)}
        variants={{
          rest: { backgroundColor: isWhite ? 'rgba(175,180,182,1)' : 'rgba(215,217,218,1)' },
          hover: { backgroundColor: isWhite ? 'rgba(215,217,218,1)' : 'rgba(19,20,21,1)' },
        }}
        transition={{ duration: 0.2 }}
      />
    </motion.span>
  )

  if (href) {
    return (
      <Link href={href} className="inline-flex" target={openInNewTab ? '_blank' : undefined}>
        {inner}
      </Link>
    )
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className="inline-flex">
      {inner}
    </button>
  )
}

// Convenience alias
export { Button }
export function ButtonLink(props: ButtonProps) {
  return <Button {...props} />
}
