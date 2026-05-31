import type { Product, JournalPost, TeamMember, FAQItem } from './types'

export const PRODUCTS: Product[] = [
  {
    id: '1',
    slug: 'orbix',
    name: 'Orbix',
    price: 199.95,
    images: [
      'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
      'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
      'https://placehold.co/714x740/E9EBEC/646768?text=Orbix',
      'https://placehold.co/714x740/D7D9DA/646768?text=Orbix+Detail',
    ],
    category: 'all',
    collection: 'new-arrivals',
    description:
      'The Orbix redefines modern eyewear with its sleek circular frame and premium UV-protective lenses. Crafted for those who appreciate bold minimalism, these sunglasses pair effortlessly with any look.',
    features: [
      'Lightweight titanium frame',
      '100% UVA/UVB polarized lenses',
      'Spring-loaded hinges for flexibility',
      'Anti-scratch and anti-reflective coating',
      'Comes with premium carrying case',
    ],
    sizes: [
      { size: 'XS', lensWidth: '45-47', bridgeWidth: '18-20', templeLength: '128-130' },
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
      { size: 'XXL', lensWidth: '60+', bridgeWidth: '22+', templeLength: '150+' },
    ],
    isNew: true,
  },
  {
    id: '2',
    slug: 'lumex',
    name: 'Lumex',
    price: 249.95,
    images: [
      'https://framerusercontent.com/images/QqxYgIW2scOCLEvZgvsddfKYf8.jpeg',
      'https://framerusercontent.com/images/vSUqSibej9pMMijW21WmxAWpc.jpg',
      'https://placehold.co/714x740/E9EBEC/646768?text=Lumex',
      'https://placehold.co/714x740/D7D9DA/646768?text=Lumex+Detail',
    ],
    category: 'all',
    collection: 'new-arrivals',
    description:
      'Lumex combines luminous clarity with architectural precision. The oversized square frame makes a statement while the graduated lenses offer impeccable sun protection.',
    features: [
      'Handcrafted acetate frame',
      'Gradient polarized lenses',
      'Adjustable nose pads',
      'UV400 protection',
      'Signature Boutiq case included',
    ],
    sizes: [
      { size: 'XS', lensWidth: '45-47', bridgeWidth: '18-20', templeLength: '128-130' },
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
      { size: 'XXL', lensWidth: '60+', bridgeWidth: '22+', templeLength: '150+' },
    ],
    isNew: true,
  },
  {
    id: '3',
    slug: 'shade-pro',
    name: 'Shade Pro',
    price: 179.95,
    salePrice: 143.96,
    images: [
      'https://placehold.co/714x740/F4F5F5/646768?text=Shade+Pro',
      'https://placehold.co/714x740/E9EBEC/646768?text=Shade+Pro+2',
      'https://placehold.co/714x740/D7D9DA/646768?text=Shade+Pro+3',
    ],
    category: 'all',
    collection: 'sale',
    description:
      'The Shade Pro is engineered for active lifestyles. Its wraparound design and shatter-resistant lenses make it perfect for outdoor adventures without sacrificing style.',
    features: [
      'Wraparound sport frame',
      'Shatter-resistant polycarbonate lenses',
      'Rubberized grip on temples and nose',
      'Hydrophobic lens coating',
      'Floating lens technology',
    ],
    sizes: [
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
    ],
    isSale: true,
  },
  {
    id: '4',
    slug: 'vero-classic',
    name: 'Vero Classic',
    price: 149.95,
    salePrice: 119.96,
    images: [
      'https://placehold.co/714x740/F4F5F5/131415?text=Vero+Classic',
      'https://placehold.co/714x740/E9EBEC/131415?text=Vero+Classic+2',
    ],
    category: 'all',
    collection: 'sale',
    description:
      'Timeless elegance in its purest form. The Vero Classic draws inspiration from mid-century design, featuring a slim metal frame that works with every face shape.',
    features: [
      'Slim stainless steel frame',
      'Mineral glass lenses',
      'Classic keyhole bridge',
      'UV400 protection',
      'Available in 6 colorways',
    ],
    sizes: [
      { size: 'XS', lensWidth: '45-47', bridgeWidth: '18-20', templeLength: '128-130' },
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
    ],
    isSale: true,
  },
  {
    id: '5',
    slug: 'clarity-x',
    name: 'Clarity X',
    price: 299.95,
    images: [
      'https://placehold.co/714x740/F4F5F5/646768?text=Clarity+X',
      'https://placehold.co/714x740/E9EBEC/646768?text=Clarity+X+2',
    ],
    category: 'all',
    description:
      'Crystal-clear vision meets uncompromising design. The Clarity X features ultra-thin lenses with the highest optical clarity rating, set in a distinctive geometric frame.',
    features: [
      'Geometric acetate frame',
      'High-definition optical lenses',
      'Photochromic technology',
      '100% UV protection',
      'Handmade in Italy',
    ],
    sizes: [
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
    ],
  },
  {
    id: '6',
    slug: 'glare-wave',
    name: 'Glare Wave',
    price: 219.95,
    images: [
      'https://placehold.co/714x740/F4F5F5/131415?text=Glare+Wave',
      'https://placehold.co/714x740/E9EBEC/131415?text=Glare+Wave+2',
    ],
    category: 'all',
    description:
      'Inspired by ocean light, the Glare Wave features undulating temple arms and mirror-coated lenses that reflect your world in vivid color.',
    features: [
      'Bio-acetate sustainable frame',
      'Mirrored polarized lenses',
      'Flexible titanium core in temples',
      'Anti-salt-spray coating',
      'Includes microfiber pouch',
    ],
    sizes: [
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
    ],
  },
  {
    id: '7',
    slug: 'solara-edge',
    name: 'Solara Edge',
    price: 349.95,
    images: [
      'https://placehold.co/714x740/F4F5F5/646768?text=Solara+Edge',
      'https://placehold.co/714x740/E9EBEC/646768?text=Solara+Edge+2',
    ],
    category: 'all',
    description:
      'Our flagship model. The Solara Edge represents the pinnacle of eyewear craftsmanship, with handmade Japanese acetate and individually fitted lenses.',
    features: [
      'Handmade Japanese Zyl acetate',
      'Individually hand-fitted lenses',
      'Seven-barrel hinge',
      'Optical-grade polycarbonate lenses',
      'Numbered limited edition',
    ],
    sizes: [
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
    ],
  },
  {
    id: '8',
    slug: 'vivid-sport',
    name: 'Vivid Sport',
    price: 129.95,
    images: [
      'https://placehold.co/714x740/F4F5F5/131415?text=Vivid+Sport',
      'https://placehold.co/714x740/E9EBEC/131415?text=Vivid+Sport+2',
    ],
    category: 'all',
    description:
      'High-performance sunglasses built for movement. The Vivid Sport keeps up with your most demanding activities while keeping your look sharp.',
    features: [
      'Lightweight nylon frame',
      'Impact-resistant lenses',
      'Anti-sweat grip coating',
      'Ventilated lens design',
      'Compatible with prescription inserts',
    ],
    sizes: [
      { size: 'S', lensWidth: '48-50', bridgeWidth: '18-20', templeLength: '130-135' },
      { size: 'M', lensWidth: '51-53', bridgeWidth: '19-21', templeLength: '135-140' },
      { size: 'L', lensWidth: '54-56', bridgeWidth: '19-21', templeLength: '140-145' },
      { size: 'XL', lensWidth: '57-59', bridgeWidth: '20-22', templeLength: '145-150' },
    ],
  },
]

export const JOURNAL_POSTS: JournalPost[] = [
  {
    id: '1',
    slug: 'how-to-choose-the-right-sunglasses',
    title: 'How to Choose the Right Sunglasses for Your Face Shape',
    category: 'Style Guide',
    image: 'https://placehold.co/475x560/F4F5F5/646768?text=Style+Guide',
    date: 'January 15, 2025',
    excerpt: 'Finding the perfect pair starts with understanding your face shape. Our comprehensive guide walks you through every frame style.',
    content:
      'Choosing sunglasses is more than just picking what looks cool on the shelf. The key is finding frames that complement your natural face shape. Round faces benefit from angular frames that add definition. Square faces look great with round or oval frames that soften strong jawlines. Heart-shaped faces suit frames that are wider at the bottom. Oval faces are the most versatile and can pull off virtually any style.\n\nBeyond face shape, consider your lifestyle. Active outdoors? Look for wraparound frames with polarized lenses. City commuter? Classic wayfarers or aviators offer timeless versatility. Beach lover? Go for oversized frames with UV400 protection.\n\nColor matters too. Tortoiseshell and neutral tones work with everything. Bold colors make a statement. Mirrored lenses add edge. The best sunglasses are the ones you actually reach for every day.',
  },
  {
    id: '2',
    slug: 'caring-for-your-sunglasses',
    title: 'The Complete Guide to Caring for Your Sunglasses',
    category: 'Care Guide',
    image: 'https://placehold.co/475x560/E9EBEC/646768?text=Care+Guide',
    date: 'February 3, 2025',
    excerpt: 'A quality pair of sunglasses is an investment. Here is how to make them last for years.',
    content:
      'Premium sunglasses deserve premium care. Follow these guidelines to keep your Boutiq frames in perfect condition for years.\n\nCleaning: Always use the microfiber cloth included with your sunglasses. For deeper cleaning, rinse with lukewarm water and a drop of dish soap. Avoid paper towels, which can scratch lenses. Never clean dry — always wet the lens first.\n\nStorage: Store in the hard case when not wearing. Never leave sunglasses in a hot car — heat warps acetate frames and damages lens coatings. Keep away from hair products, perfume, and sunscreen, which degrade coatings over time.\n\nMaintenance: Tighten loose screws with a micro screwdriver. If hinges feel stiff, a single drop of mineral oil helps. For major repairs, visit an authorized Boutiq service center.\n\nWith proper care, your sunglasses will last a decade or more.',
  },
  {
    id: '3',
    slug: 'summer-2025-trends',
    title: 'Eyewear Trends to Watch in Summer 2025',
    category: 'Trends',
    image: 'https://placehold.co/475x560/F4F5F5/131415?text=Trends+2025',
    date: 'March 10, 2025',
    excerpt: 'From oversized geometric frames to tinted lenses in unexpected colors, here is what is dominating runways this season.',
    content:
      'Summer 2025 is shaping up to be the most exciting season for eyewear in years. Here are the trends our style team is tracking.\n\nOversized everything: Bigger frames continue their reign. Think 70s-inspired oversized squares and dramatic cat-eyes. The bolder, the better.\n\nTinted lenses in unexpected hues: Forget classic grey and brown. This season it is all about amber, pink, and even lavender tints. Wear them with neutral outfits to let the lenses do the talking.\n\nGeometric shapes: Hexagons, octagons, and irregular polygons are having a major moment. These architectural frames pair surprisingly well with both casual and formal looks.\n\nSustainable materials: Bio-acetate, recycled ocean plastic, and plant-based materials are no longer niche — they are mainstream. Consumers want style without environmental compromise.',
  },
  {
    id: '4',
    slug: 'behind-the-brand',
    title: 'Behind the Brand: The Story of Boutiq',
    category: 'Brand Story',
    image: 'https://placehold.co/475x560/E9EBEC/131415?text=Brand+Story',
    date: 'April 5, 2025',
    excerpt: 'Ten years in the making. The story behind our obsession with perfect eyewear.',
    content:
      'Boutiq was born from a simple frustration: why did the best-looking sunglasses always have mediocre lenses, and why did the best lenses come in frames that nobody wanted to wear?\n\nOur founders spent three years sourcing the finest frame materials from Italy, Japan, and France, and partnering with lens manufacturers who refused to cut corners. The result was a collection that made no compromises.\n\nToday, a decade later, we still operate on the same principles. Every frame is tested for durability. Every lens is calibrated for optical clarity. Every pair of sunglasses leaves our studio only when it meets our exacting standards.\n\nWe believe in timeless over trendy. In quality over quantity. In sunglasses that you will still love in ten years. That is what Boutiq means to us — and hopefully, to you.',
  },
]

export const TEAM_MEMBERS = [
  {
    id: '1',
    name: 'Aria Nakamura',
    role: 'Creative Director',
    image: 'https://placehold.co/356x367/F4F5F5/646768?text=AN',
  },
  {
    id: '2',
    name: 'Luca Ferretti',
    role: 'Head of Design',
    image: 'https://placehold.co/356x367/E9EBEC/646768?text=LF',
  },
  {
    id: '3',
    name: 'Sophie Chen',
    role: 'Brand Strategist',
    image: 'https://placehold.co/356x367/F4F5F5/131415?text=SC',
  },
  {
    id: '4',
    name: 'Marcus Webb',
    role: 'Technical Director',
    image: 'https://placehold.co/356x367/E9EBEC/131415?text=MW',
  },
]

export const BRANDS = ['Lumin', 'Shade', 'Clarity', 'Vero', 'Glare', 'Vivid', 'Solara']

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'How long does shipping take?',
    answer:
      'Standard shipping takes 3–5 business days within the US. Express shipping (1–2 days) is available at checkout. International orders typically arrive within 7–14 business days depending on the destination.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes, we ship to over 50 countries worldwide. International shipping rates and delivery times vary by location. All international orders are shipped with full tracking. Customs duties and taxes may apply depending on your country.',
  },
  {
    question: 'What is your return policy?',
    answer:
      'We offer hassle-free returns within 30 days of purchase. Items must be in original condition with all packaging. To initiate a return, email us at support@boutiq.com with your order number and reason for return. We will send a prepaid return label.',
  },
  {
    question: 'How do I find my size?',
    answer:
      'Each product page includes a detailed size guide with lens width, bridge width, and temple length measurements. You can also measure your current sunglasses to compare. Our team is happy to help — contact us at support@boutiq.com.',
  },
  {
    question: 'Are the lenses UV-protected?',
    answer:
      'All Boutiq sunglasses feature 100% UVA and UVB (UV400) protection. Our polarized models also eliminate glare from reflective surfaces. Premium models feature additional photochromic or mirror coatings.',
  },
  {
    question: 'How do I care for my sunglasses?',
    answer:
      'Clean lenses with the included microfiber cloth. For deeper cleaning, use lukewarm water and a drop of dish soap. Store in the hard case when not in use. Avoid leaving in hot cars or exposing to harsh chemicals, hair products, or sunscreen.',
  },
  {
    question: 'Can I track my order?',
    answer:
      'Yes. Once your order ships, you will receive an email with a tracking number. You can track your order directly on the carrier website. Orders typically ship within 1 business day of being placed.',
  },
  {
    question: 'How do I contact customer support?',
    answer:
      'Our support team is available Monday–Friday, 9am–6pm PST. Email us at support@boutiq.com or call +1 (310) 555-1234. We aim to respond to all inquiries within 24 hours.',
  },
]
