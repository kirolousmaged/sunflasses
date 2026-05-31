import Image from 'next/image'
import type { TeamMember } from '@/lib/types'
import { cn } from '@/lib/utils'

interface TeamCardProps {
  member: TeamMember
  className?: string
}

export default function TeamCard({ member, className }: TeamCardProps) {
  return (
    <div
      className={cn('w-full bg-boutiq-gray5 overflow-hidden flex flex-col', className)}
      style={{ minHeight: 367 }}
    >
      {/* Image */}
      <div className="relative w-full flex-1" style={{ minHeight: 260 }}>
        <Image
          src={member.image}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      {/* Name / Role */}
      <div className="flex flex-col gap-1 p-6">
        <h3 className="font-urbanist font-medium text-xl text-boutiq-black leading-[1.4em]">
          {member.name}
        </h3>
        <p className="font-urbanist font-normal text-base text-boutiq-gray60 leading-[1.6em]">
          {member.role}
        </p>
      </div>
    </div>
  )
}
