import { cn } from '@/lib/utils'

// Simple SVG icons to avoid SSR issues with phosphor icons
const ICONS: Record<string, React.FC<{ size: number; color: string }>> = {
  'money-wavy': ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M128 72a56 56 0 1 0 56 56 56.06 56.06 0 0 0-56-56Zm0 96a40 40 0 1 1 40-40 40 40 0 0 1-40 40Z" fill={color} opacity="0.4"/>
      <path d="M128 136a8 8 0 0 1-8-8v-8h-8a8 8 0 0 1 0-16h16a8 8 0 0 1 8 8v16a8 8 0 0 1-8 8Z" fill={color}/>
    </svg>
  ),
  'arrow-u-up-left': ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M200 152a72 72 0 0 1-144 0V88" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M88 40L40 88l48 48" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
  package: ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M224 88l-96 56-96-56" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M128 144v72" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M32 88v80a8 8 0 0 0 4 7l88 48a8 8 0 0 0 8 0l88-48a8 8 0 0 0 4-7V88L128 40Z" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M80 64l96 40" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  headset: ({ size, color }) => (
    <svg width={size} height={size} viewBox="0 0 256 256" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M128 32a96 96 0 0 0-96 96v40a24 24 0 0 0 24 24h8a24 24 0 0 0 24-24v-24a24 24 0 0 0-24-24h-8a97 97 0 0 1 0-24h8a24 24 0 0 0 24-24V72" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      <path d="M224 168v-40a96 96 0 0 0-96-96" stroke={color} strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </svg>
  ),
}

interface BenefitCardProps {
  title: string
  description: string
  iconName: string
  className?: string
  height?: number
}

export default function BenefitCard({
  title,
  description,
  iconName,
  className,
  height = 396,
}: BenefitCardProps) {
  const Icon = ICONS[iconName] ?? ICONS['package']

  return (
    <div
      className={cn(
        'w-full bg-boutiq-gray5 overflow-hidden flex flex-col px-12 py-8',
        className
      )}
      style={{ minHeight: height }}
    >
      <Icon size={48} color="#131415" />

      <div className="mt-8 flex flex-col gap-2">
        <h3 className="font-urbanist font-medium text-xl leading-[1.4em] text-boutiq-black">
          {title}
        </h3>
        <p className="font-urbanist font-normal text-base leading-[1.6em] text-boutiq-gray60">
          {description}
        </p>
      </div>
    </div>
  )
}
