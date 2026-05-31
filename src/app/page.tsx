import HeroSection from '@/components/sections/HeroSection'
import PhilosophySection from '@/components/sections/PhilosophySection'
import ProductCard from '@/components/cards/ProductCard'
import BenefitCard from '@/components/cards/BenefitCard'
import { PRODUCTS } from '@/lib/data'

const BENEFITS = [
  {
    title: 'Secure Payment',
    description: 'Make purchases confidently with safe, encrypted transactions.',
    iconName: 'money-wavy',
  },
  {
    title: '30 Days Return',
    description: 'Shop confidently with our hassle-free 30-day return policy.',
    iconName: 'arrow-u-up-left',
  },
  {
    title: 'Worldwide Shipping',
    description: 'Enjoy reliable and efficient delivery to any destination around the globe.',
    iconName: 'package',
  },
  {
    title: 'Online Support',
    description: 'Our friendly team is ready to assist you anytime, anywhere.',
    iconName: 'headset',
  },
]

export default function HomePage() {
  const productsRow1 = PRODUCTS.slice(0, 4)
  const productsRow2 = PRODUCTS.slice(4, 8)

  return (
    <>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Philosophy */}
      <PhilosophySection />

      {/* 3. Products Row 1 — 2×2 grid */}
      <section className="w-full p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
          {productsRow1.map((product) => (
            <ProductCard key={product.id} product={product} height={492} />
          ))}
        </div>
      </section>

      {/* 4. Benefits — 4-col grid */}
      <section className="w-full p-1">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {BENEFITS.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              title={benefit.title}
              description={benefit.description}
              iconName={benefit.iconName}
              height={396}
            />
          ))}
        </div>
      </section>

      {/* 5. Products Row 2 — 2×2 grid */}
      {productsRow2.length > 0 && (
        <section className="w-full p-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {productsRow2.map((product) => (
              <ProductCard key={product.id} product={product} height={492} />
            ))}
          </div>
        </section>
      )}
    </>
  )
}
