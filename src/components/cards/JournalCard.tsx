import Link from 'next/link'
import Image from 'next/image'
import type { JournalPost } from '@/lib/types'
import { cn } from '@/lib/utils'

interface JournalCardProps {
  post: JournalPost
  className?: string
}

export default function JournalCard({ post, className }: JournalCardProps) {
  return (
    <Link
      href={`/journal/${post.slug}`}
      className={cn(
        'group block w-full bg-boutiq-gray5 overflow-hidden flex flex-col',
        className
      )}
      style={{ minHeight: 560 }}
    >
      {/* Image */}
      <div className="relative w-full" style={{ height: 280 }}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="flex flex-col gap-1 p-8 flex-1">
        <span className="font-urbanist font-medium text-base text-boutiq-black">
          {post.category}
        </span>
        <h3 className="font-urbanist font-medium text-xl leading-[1.4em] text-boutiq-black mt-1 group-hover:text-boutiq-gray60 transition-colors">
          {post.title}
        </h3>
        <p className="font-urbanist font-normal text-base leading-[1.6em] text-boutiq-gray60 mt-2 line-clamp-3">
          {post.excerpt}
        </p>
        <span className="font-urbanist font-normal text-[14px] text-boutiq-gray30 mt-auto pt-4">
          {post.date}
        </span>
      </div>
    </Link>
  )
}
