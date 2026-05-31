import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

const SIZES = [
  { size: 'XS', lensWidth: '45-47', bridgeWidth: '18-20', templeLength: '128-130' },
  { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
  { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
  { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
  { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
]

async function main() {
  console.log('🌱 Seeding database...')

  // Admin user
  const adminPassword = await bcrypt.hash('admin123', 12)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@boutiq.com' },
    update: {},
    create: {
      email: 'admin@boutiq.com',
      password: adminPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  })
  console.log('✅ Admin user:', admin.email)

  // Demo customer
  const customerPassword = await bcrypt.hash('customer123', 12)
  await prisma.user.upsert({
    where: { email: 'demo@boutiq.com' },
    update: {},
    create: {
      email: 'demo@boutiq.com',
      password: customerPassword,
      name: 'Demo Customer',
      phone: '+20 100 000 0000',
      role: 'CUSTOMER',
    },
  })

  // Categories
  const catAll = await prisma.category.upsert({
    where: { slug: 'all' },
    update: {},
    create: { name: 'All', slug: 'all' },
  })
  const catNew = await prisma.category.upsert({
    where: { slug: 'new-arrivals' },
    update: {},
    create: { name: 'New Arrivals', slug: 'new-arrivals' },
  })
  const catSale = await prisma.category.upsert({
    where: { slug: 'sale' },
    update: {},
    create: { name: 'Sale', slug: 'sale' },
  })

  // Products
  const products = [
    {
      name: 'Orbix',
      slug: 'orbix',
      description: 'The Orbix redefines modern eyewear with its sleek circular frame and premium UV-protective lenses. Crafted for those who appreciate bold minimalism.',
      price: 199.95,
      stock: 45,
      isNew: true,
      isSale: false,
      categoryId: catNew.id,
      features: ['Lightweight titanium frame', '100% UVA/UVB polarized lenses', 'Spring-loaded hinges', 'Anti-scratch coating', 'Premium carrying case'],
      image: 'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
    },
    {
      name: 'Lumex',
      slug: 'lumex',
      description: 'Lumex combines luminous clarity with architectural precision. The oversized square frame makes a statement while offering impeccable sun protection.',
      price: 249.95,
      stock: 32,
      isNew: true,
      isSale: false,
      categoryId: catNew.id,
      features: ['Handcrafted acetate frame', 'Gradient polarized lenses', 'Adjustable nose pads', 'UV400 protection', 'Signature Boutiq case'],
      image: 'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
    },
    {
      name: 'Shade Pro',
      slug: 'shade-pro',
      description: 'The Shade Pro is engineered for active lifestyles. Its wraparound design and shatter-resistant lenses make it perfect for outdoor adventures.',
      price: 179.95,
      salePrice: 143.96,
      stock: 18,
      isNew: false,
      isSale: true,
      categoryId: catSale.id,
      features: ['Wraparound sport frame', 'Shatter-resistant lenses', 'Rubberized grip', 'Hydrophobic coating', 'Floating lens technology'],
      image: 'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
    },
    {
      name: 'Vero Classic',
      slug: 'vero-classic',
      description: 'Timeless elegance in its purest form. The Vero Classic features a slim metal frame that works with every face shape.',
      price: 149.95,
      salePrice: 119.96,
      stock: 24,
      isNew: false,
      isSale: true,
      categoryId: catSale.id,
      features: ['Slim stainless steel frame', 'Mineral glass lenses', 'Classic keyhole bridge', 'UV400 protection', 'Available in 6 colorways'],
      image: 'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
    },
    {
      name: 'Clarity X',
      slug: 'clarity-x',
      description: 'Crystal-clear vision meets uncompromising design. Ultra-thin lenses with the highest optical clarity rating.',
      price: 299.95,
      stock: 15,
      isNew: false,
      isSale: false,
      categoryId: catAll.id,
      features: ['Geometric acetate frame', 'High-definition optical lenses', 'Photochromic technology', 'UV protection', 'Handmade in Italy'],
      image: 'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
    },
    {
      name: 'Glare Wave',
      slug: 'glare-wave',
      description: 'Inspired by ocean light, featuring undulating temple arms and mirror-coated lenses that reflect your world in vivid color.',
      price: 219.95,
      stock: 28,
      isNew: false,
      isSale: false,
      categoryId: catAll.id,
      features: ['Bio-acetate sustainable frame', 'Mirrored polarized lenses', 'Flexible titanium core', 'Anti-salt-spray coating', 'Microfiber pouch'],
      image: 'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
    },
    {
      name: 'Solara Edge',
      slug: 'solara-edge',
      description: 'Our flagship model. The Solara Edge represents the pinnacle of eyewear craftsmanship with handmade Japanese acetate.',
      price: 349.95,
      stock: 8,
      isNew: false,
      isSale: false,
      categoryId: catAll.id,
      features: ['Handmade Japanese Zyl acetate', 'Individually fitted lenses', 'Seven-barrel hinge', 'Optical-grade polycarbonate', 'Numbered limited edition'],
      image: 'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
    },
    {
      name: 'Vivid Sport',
      slug: 'vivid-sport',
      description: 'High-performance sunglasses built for movement. Keeps up with your most demanding activities.',
      price: 129.95,
      stock: 52,
      isNew: false,
      isSale: false,
      categoryId: catAll.id,
      features: ['Lightweight nylon frame', 'Impact-resistant lenses', 'Anti-sweat grip coating', 'Ventilated lens design', 'Prescription insert compatible'],
      image: 'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
    },
  ]

  for (const p of products) {
    const { image, ...data } = p
    const product = await prisma.product.upsert({
      where: { slug: data.slug },
      update: {},
      create: {
        ...data,
        sizes: SIZES,
        images: {
          create: [
            { url: image, alt: data.name, position: 0 },
            { url: image, alt: `${data.name} detail`, position: 1 },
          ],
        },
      },
    })
    console.log('✅ Product:', product.name)
  }

  // Default settings
  await prisma.setting.upsert({
    where: { key: 'shipping' },
    update: {},
    create: {
      key: 'shipping',
      value: {
        freeShippingThreshold: 300,
        standardRate: 50,
        expressRate: 100,
        internationalRate: 200,
      },
    },
  })

  await prisma.setting.upsert({
    where: { key: 'instapay' },
    update: {},
    create: {
      key: 'instapay',
      value: {
        phoneNumber: '01000000000',
        accountName: 'BOUTIQ Store',
        instructions: 'Send payment to 01000000000 on Instapay, then enter the transaction reference number.',
      },
    },
  })

  await prisma.setting.upsert({
    where: { key: 'store' },
    update: {},
    create: {
      key: 'store',
      value: {
        name: 'BOUTIQ',
        email: 'support@boutiq.com',
        phone: '+1 310 555 1234',
        address: '123 Sunlight Avenue, Los Angeles, CA 90015',
        currency: 'EGP',
        currencySymbol: 'EGP',
      },
    },
  })

  console.log('✅ Settings seeded')
  console.log('\n🎉 Seed complete!')
  console.log('Admin: admin@boutiq.com / admin123')
  console.log('Customer: demo@boutiq.com / customer123')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
