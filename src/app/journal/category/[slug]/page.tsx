import type { Metadata } from 'next'
import JournalCard from '@/components/cards/JournalCard'
import { JOURNAL_POSTS } from '@/lib/data'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const categorySet = new Set(JOURNAL_POSTS.map((p) => p.category.toLowerCase().replace(/\s+/g, '-')))
  const categories = Array.from(categorySet)
  return categories.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const label = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  return { title: `${label} — BOUTIQ Journal` }
}

export default async function JournalCategoryPage({ params }: Props) {
  const { slug } = await params
  const label = slug.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
  const posts = JOURNAL_POSTS.filter(
    (p) => p.category.toLowerCase().replace(/\s+/g, '-') === slug
  )
  const displayPosts = posts.length > 0 ? posts : JOURNAL_POSTS

  return (
    <div className="w-full">
      <div className="px-9 pt-[164px] pb-8">
        <h1 className="font-urbanist font-medium text-boutiq-black" style={{ fontSize: 40, lineHeight: '1.2em' }}>
          {label}
        </h1>
      </div>
      <section className="w-full p-1">
        {displayPosts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {displayPosts.map((post) => (
              <JournalCard key={post.id} post={post} />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-64">
            <p className="font-urbanist text-base text-boutiq-gray60">No articles in this category yet.</p>
          </div>
        )}
      </section>
    </div>
  )
}
