import { Lock, ArrowUUpLeft, Package, Headset } from '@phosphor-icons/react/dist/ssr'
import { cn } from '@/lib/utils'

const ICONS = {
  'money-wavy': Lock,
  'arrow-u-up-left': ArrowUUpLeft,
  package: Package,
  headset: Headset,
} as const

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
  const Icon = ICONS[iconName as keyof typeof ICONS] ?? Package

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
