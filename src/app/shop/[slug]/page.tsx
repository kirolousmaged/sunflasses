import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import ImageGallery from '@/components/product/ImageGallery'
import SizeTable from '@/components/product/SizeTable'
import BenefitCard from '@/components/cards/BenefitCard'
import ProductCard from '@/components/cards/ProductCard'
import Divider from '@/components/ui/Divider'
import AddToCart from './AddToCart'
import { PRODUCTS } from '@/lib/data'
import { formatPrice } from '@/lib/utils'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) return { title: 'Product — BOUTIQ' }
  return {
    title: `${product.name} — BOUTIQ`,
    description: product.description,
  }
}

const TRUST_BENEFITS = [
  { title: 'Secure Payment', description: 'Make purchases confidently with safe, encrypted transactions.', iconName: 'money-wavy' },
  { title: '30 Days Return', description: 'Shop confidently with our hassle-free 30-day return policy.', iconName: 'arrow-u-up-left' },
  { title: 'Worldwide Shipping', description: 'Enjoy reliable and efficient delivery to any destination around the globe.', iconName: 'package' },
  { title: 'Online Support', description: 'Our friendly team is ready to assist you anytime, anywhere.', iconName: 'headset' },
]

const GOOD_TO_KNOW = [
  { stat: '70%', desc: 'Made from recycled materials for sustainability and durability.' },
  { stat: '100%', desc: 'The lenses offer 100% UVA and UVB protection to keep your eyes safe.' },
  { stat: '2X', desc: 'Scratch-resistant coating ensures twice the durability of standard lenses.' },
  { stat: '5 sizes', desc: 'Available in multiple sizes to perfectly match your face shape.' },
]

const SIZE_IMAGES = [
  'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
  'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
]

export default function ProductPage({ params }: Props) {
  const product = PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) notFound()

  const price = product!.isSale && product!.salePrice ? product!.salePrice : product!.price
  const relatedProducts = PRODUCTS.filter((p) => p.id !== product!.id).slice(0, 3)

  return (
    <div className="w-full pt-16">
      {/* Main product view */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1">
          {/* Left: Image Gallery */}
          <div className="w-full md:w-[60%]" style={{ height: 724 }}>
            <ImageGallery images={product!.images} name={product!.name} />
          </div>

          {/* Right: Product info */}
          <div
            className="w-full md:w-[40%] overflow-auto flex flex-col gap-8 px-8"
            style={{ paddingTop: 244 }}
          >
            {/* Name + Price */}
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <h1
                className="font-urbanist font-medium text-boutiq-black flex-1"
                style={{ fontSize: 40, lineHeight: '1.2em' }}
              >
                {product!.name}
              </h1>
              <div className="flex-shrink-0 text-right">
                {product!.isSale && product!.salePrice ? (
                  <div className="flex flex-col items-end">
                    <span className="font-urbanist text-base text-boutiq-gray30 line-through">
                      {formatPrice(product!.price)}
                    </span>
                    <span
                      className="font-urbanist font-medium text-boutiq-black"
                      style={{ fontSize: 24, lineHeight: '28px' }}
                    >
                      {formatPrice(product!.salePrice)}
                    </span>
                  </div>
                ) : (
                  <span
                    className="font-urbanist font-medium text-boutiq-black"
                    style={{ fontSize: 24, lineHeight: '28px' }}
                  >
                    {formatPrice(price)}
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p
              className="font-urbanist font-normal text-boutiq-gray60"
              style={{ fontSize: 16, lineHeight: '1.6em' }}
            >
              {product!.description}
            </p>

            {/* Add to cart (client) */}
            <AddToCart product={product!} />
          </div>
        </div>
      </section>

      <Divider />

      {/* Features */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1 py-[100px] px-1">
          <div className="w-full md:w-1/2 px-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black md:sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Features
            </h2>
          </div>
          <div className="w-full md:w-1/2 px-2">
            <ul className="flex flex-col gap-4">
              {product!.features.map((feature, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-urbanist font-normal text-base text-boutiq-gray60 leading-[1.6em]"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-boutiq-black mt-2 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Divider />

      {/* Size */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1 py-[100px] px-1">
          <div className="w-full md:w-1/2 px-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black md:sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Size
            </h2>
          </div>
          <div className="w-full md:w-1/2 flex flex-col gap-4 px-2">
            <div className="grid grid-cols-2 gap-1">
              {SIZE_IMAGES.map((src, i) => (
                <div
                  key={i}
                  className="relative bg-boutiq-gray5 overflow-hidden"
                  style={{ height: 400 }}
                >
                  <Image src={src} alt={`Size guide ${i + 1}`} fill className="object-cover" sizes="25vw" />
                </div>
              ))}
            </div>
            <SizeTable sizes={product!.sizes} />
          </div>
        </div>
      </section>

      <Divider />

      {/* Good to Know */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1 py-[100px] px-1">
          <div className="w-full md:w-1/2 px-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black md:sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Good to Know
            </h2>
          </div>
          <div className="w-full md:w-1/2 px-2">
            <div className="grid grid-cols-2 gap-16">
              {GOOD_TO_KNOW.map((item) => (
                <div key={item.stat} className="flex flex-col gap-2 pb-16">
                  <span
                    className="font-urbanist font-medium text-boutiq-black"
                    style={{ fontSize: 32, lineHeight: '36px' }}
                  >
                    {item.stat}
                  </span>
                  <span
                    className="font-urbanist font-normal text-boutiq-gray60"
                    style={{ fontSize: 16, lineHeight: '1.6em' }}
                  >
                    {item.desc}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Divider />

      {/* Why Trust Us */}
      <section className="w-full p-1">
        <div className="flex flex-col md:flex-row gap-1 py-[100px] px-1">
          <div className="w-full md:w-1/2 px-8">
            <h2
              className="font-urbanist font-medium text-boutiq-black md:sticky top-24"
              style={{ fontSize: 40, lineHeight: '1.2em' }}
            >
              Why Trust Us
            </h2>
          </div>
          <div className="w-full md:w-1/2">
            <div className="grid grid-cols-2 gap-1">
              {TRUST_BENEFITS.map((b) => (
                <BenefitCard
                  key={b.title}
                  title={b.title}
                  description={b.description}
                  iconName={b.iconName}
                  height={240}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More You'll Love */}
      <section className="w-full overflow-hidden">
        <div className="flex items-center justify-between px-8 py-8">
          <h2
            className="font-urbanist font-medium text-boutiq-black"
            style={{ fontSize: 40, lineHeight: '1.2em' }}
          >
            More You&apos;ll Love
          </h2>
          <Link
            href="/shop/category/all"
            className="font-urbanist font-medium text-base text-boutiq-black underline hover:text-boutiq-gray60 transition-colors"
          >
            View All
          </Link>
        </div>
        <div className="w-full p-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} height={492} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
