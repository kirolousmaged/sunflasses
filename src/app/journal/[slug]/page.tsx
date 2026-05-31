import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import JournalCard from '@/components/cards/JournalCard'
import Divider from '@/components/ui/Divider'
import { JOURNAL_POSTS } from '@/lib/data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return JOURNAL_POSTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = JOURNAL_POSTS.find((p) => p.slug === slug)
  if (!post) return { title: 'Journal — BOUTIQ' }
  return { title: `${post.title} — BOUTIQ`, description: post.excerpt }
}

export default async function JournalPostPage({ params }: Props) {
  const { slug } = await params
  const post = JOURNAL_POSTS.find((p) => p.slug === slug)
  if (!post) notFound()

  const related = JOURNAL_POSTS.filter((p) => p.slug !== slug).slice(0, 3)

  return (
    <div className="w-full">
      {/* Header */}
      <div className="px-9 pt-[164px] pb-8">
        <span className="font-urbanist font-medium text-[12px] uppercase tracking-wider text-boutiq-gray30">
          {post!.category}
        </span>
        <h1
          className="font-urbanist font-medium text-boutiq-black mt-2"
          style={{ fontSize: 40, lineHeight: '1.2em' }}
        >
          {post!.title}
        </h1>
        <p className="font-urbanist font-normal text-boutiq-gray30 mt-3 text-sm">
          {post!.date}
        </p>
      </div>

      {/* Hero image */}
      <div className="w-full relative" style={{ height: '60vh', minHeight: 400 }}>
        <Image
          src={post!.image}
          alt={post!.title}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
      </div>

      {/* Article content */}
      <article className="max-w-2xl mx-auto px-4 py-16">
        <p className="font-urbanist font-normal text-boutiq-gray60" style={{ fontSize: 18, lineHeight: '1.6em' }}>
          {post!.excerpt}
        </p>
        <div className="mt-8 flex flex-col gap-6">
          {post!.content.split('\n\n').map((paragraph, i) => (
            <p
              key={i}
              className="font-urbanist font-normal text-boutiq-gray60"
              style={{ fontSize: 18, lineHeight: '1.6em' }}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <>
          <Divider />
          <section className="w-full px-9 py-16">
            <div className="flex items-center justify-between mb-8">
              <h2
                className="font-urbanist font-medium text-boutiq-black"
                style={{ fontSize: 32, lineHeight: '40px' }}
              >
                More Articles
              </h2>
              <Link
                href="/journal/category/style-guide"
                className="font-urbanist text-base text-boutiq-gray60 hover:text-boutiq-black transition-colors underline"
              >
                View All
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
              {related.map((p) => (
                <JournalCard key={p.id} post={p} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
