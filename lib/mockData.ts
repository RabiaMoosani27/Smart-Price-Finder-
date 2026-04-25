export interface StoreListing {
  store: string
  storeLogo: string
  storeUrl: string
  country: string
  countryFlag: string
  price: number
  currency: string
  priceInPKR: number
  sellerRating: number
  deliveryTime: string
  shippingCost: number
  inStock: boolean
  stockCount: number
  couponCode: string | null
  isBestValue: boolean
}

export interface Product {
  id: string
  name: string
  brand: string
  category: string
  image: string
  description: string
  productRating: number
  reviewCount: number
  listings: StoreListing[]
}

function createListings(baseRange: [number, number]): StoreListing[] {
  const [min, max] = baseRange
  const range = max - min

  return [
    {
      store: 'Daraz',
      storeLogo: '🛒',
      storeUrl: 'https://daraz.pk',
      country: 'Pakistan',
      countryFlag: '🇵🇰',
      price: Math.round(min + range * 0.3),
      currency: 'PKR',
      priceInPKR: Math.round(min + range * 0.3),
      sellerRating: 4.2,
      deliveryTime: '3-5 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 45,
      couponCode: 'SAVE10',
      isBestValue: false,
    },
    {
      store: 'PriceOye',
      storeLogo: '💰',
      storeUrl: 'https://priceoye.pk',
      country: 'Pakistan',
      countryFlag: '🇵🇰',
      price: Math.round(min + range * 0.05),
      currency: 'PKR',
      priceInPKR: Math.round(min + range * 0.05),
      sellerRating: 4.5,
      deliveryTime: '2-4 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 12,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'Telemart',
      storeLogo: '📱',
      storeUrl: 'https://telemart.pk',
      country: 'Pakistan',
      countryFlag: '🇵🇰',
      price: Math.round(min + range * 0.25),
      currency: 'PKR',
      priceInPKR: Math.round(min + range * 0.25),
      sellerRating: 4.3,
      deliveryTime: '1-3 days',
      shippingCost: 200,
      inStock: true,
      stockCount: 8,
      couponCode: 'TM5OFF',
      isBestValue: false,
    },
    {
      store: 'Homeshopping',
      storeLogo: '🏠',
      storeUrl: 'https://homeshopping.pk',
      country: 'Pakistan',
      countryFlag: '🇵🇰',
      price: Math.round(min + range * 0.35),
      currency: 'PKR',
      priceInPKR: Math.round(min + range * 0.35),
      sellerRating: 4.0,
      deliveryTime: '4-7 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 3,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'Symbios',
      storeLogo: '⚡',
      storeUrl: 'https://symbios.pk',
      country: 'Pakistan',
      countryFlag: '🇵🇰',
      price: Math.round(min + range * 0.15),
      currency: 'PKR',
      priceInPKR: Math.round(min + range * 0.15),
      sellerRating: 4.4,
      deliveryTime: '2-3 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 20,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'Amazon US',
      storeLogo: '📦',
      storeUrl: 'https://amazon.com',
      country: 'USA',
      countryFlag: '🇺🇸',
      price: Math.round((min + range * 0.4) / 280),
      currency: 'USD',
      priceInPKR: Math.round(min + range * 0.4),
      sellerRating: 4.7,
      deliveryTime: '7-14 days',
      shippingCost: 50,
      inStock: true,
      stockCount: 999,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'Amazon UK',
      storeLogo: '📦',
      storeUrl: 'https://amazon.co.uk',
      country: 'UK',
      countryFlag: '🇬🇧',
      price: Math.round((min + range * 0.45) / 355),
      currency: 'GBP',
      priceInPKR: Math.round(min + range * 0.45),
      sellerRating: 4.6,
      deliveryTime: '10-15 days',
      shippingCost: 80,
      inStock: true,
      stockCount: 999,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'AliExpress',
      storeLogo: '🛍️',
      storeUrl: 'https://aliexpress.com',
      country: 'China',
      countryFlag: '🇨🇳',
      price: Math.round((min - range * 0.1) / 280),
      currency: 'USD',
      priceInPKR: Math.round(min - range * 0.1),
      sellerRating: 3.8,
      deliveryTime: '15-30 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 500,
      couponCode: 'AE10',
      isBestValue: false,
    },
    {
      store: 'eBay',
      storeLogo: '🏷️',
      storeUrl: 'https://ebay.com',
      country: 'USA',
      countryFlag: '🇺🇸',
      price: Math.round((min + range * 0.38) / 280),
      currency: 'USD',
      priceInPKR: Math.round(min + range * 0.38),
      sellerRating: 4.1,
      deliveryTime: '10-20 days',
      shippingCost: 60,
      inStock: true,
      stockCount: 30,
      couponCode: null,
      isBestValue: false,
    },
    {
      store: 'Noon AE',
      storeLogo: '🌙',
      storeUrl: 'https://noon.com',
      country: 'UAE',
      countryFlag: '🇦🇪',
      price: Math.round((min + range * 0.32) / 76),
      currency: 'AED',
      priceInPKR: Math.round(min + range * 0.32),
      sellerRating: 4.3,
      deliveryTime: '5-10 days',
      shippingCost: 0,
      inStock: true,
      stockCount: 15,
      couponCode: null,
      isBestValue: false,
    },
  ]
}

export const mockProducts: Product[] = [
  {
    id: 'iphone-15-pro',
    name: 'Apple iPhone 15 Pro 256GB',
    brand: 'Apple',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1695048133142-1a20484429be?w=400&auto=format&fit=crop',
    description: 'Latest iPhone with titanium design and A17 Pro chip',
    productRating: 4.8,
    reviewCount: 12453,
    listings: createListings([479000, 492000]),
  },
  {
    id: 'samsung-s24-ultra',
    name: 'Samsung Galaxy S24 Ultra',
    brand: 'Samsung',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1610945415295-d9bbf67b9ca2?w=400&auto=format&fit=crop',
    description: 'Premium Android flagship with S Pen and advanced camera',
    productRating: 4.7,
    reviewCount: 9821,
    listings: createListings([420000, 445000]),
  },
  {
    id: 'macbook-air-m3',
    name: 'MacBook Air M3 13-inch',
    brand: 'Apple',
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&auto=format&fit=crop',
    description: 'Powerful ultraportable laptop with Apple M3 chip',
    productRating: 4.9,
    reviewCount: 8765,
    listings: createListings([380000, 410000]),
  },
  {
    id: 'playstation-5',
    name: 'PlayStation 5 Console',
    brand: 'Sony',
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1607853202273-797f1c22a38e?w=400&auto=format&fit=crop',
    description: 'Next-gen gaming console with 4K support and DualSense controller',
    productRating: 4.6,
    reviewCount: 15632,
    listings: createListings([145000, 165000]),
  },
  {
    id: 'airpods-pro-2',
    name: 'AirPods Pro 2nd Generation',
    brand: 'Apple',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1588423771073-b8903fead714?w=400&auto=format&fit=crop',
    description: 'Premium wireless earbuds with active noise cancellation',
    productRating: 4.7,
    reviewCount: 11234,
    listings: createListings([89000, 98000]),
  },
  {
    id: 'oneplus-12',
    name: 'OnePlus 12',
    brand: 'OnePlus',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1511707271270-dd3b59af8b44?w=400&auto=format&fit=crop',
    description: 'Fast Android phone with 144Hz display and Snapdragon 8 Gen 3',
    productRating: 4.5,
    reviewCount: 7643,
    listings: createListings([195000, 215000]),
  },
  {
    id: 'dell-xps-15',
    name: 'Dell XPS 15 Laptop',
    brand: 'Dell',
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400&auto=format&fit=crop',
    description: 'High-performance laptop with InfinityEdge OLED display',
    productRating: 4.6,
    reviewCount: 6789,
    listings: createListings([320000, 355000]),
  },
  {
    id: 'ipad-pro-m4',
    name: 'iPad Pro M4 12.9-inch',
    brand: 'Apple',
    category: 'Tablets',
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&auto=format&fit=crop',
    description: 'Powerful tablet for creators and professionals with M4 chip',
    productRating: 4.8,
    reviewCount: 9234,
    listings: createListings([285000, 310000]),
  },
  {
    id: 'canon-eos-r50',
    name: 'Canon EOS R50 Camera',
    brand: 'Canon',
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=400&auto=format&fit=crop',
    description: 'Versatile mirrorless camera for content creators',
    productRating: 4.5,
    reviewCount: 4567,
    listings: createListings([175000, 195000]),
  },
  {
    id: 'sony-wh-1000xm5',
    name: 'Sony WH-1000XM5 Headphones',
    brand: 'Sony',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400&auto=format&fit=crop',
    description: 'Industry-leading noise-canceling wireless headphones',
    productRating: 4.8,
    reviewCount: 13456,
    listings: createListings([95000, 108000]),
  },
  {
    id: 'samsung-qled-65',
    name: 'Samsung 65" QLED 4K TV',
    brand: 'Samsung',
    category: 'TVs',
    image: 'https://images.unsplash.com/photo-1567690187548-f07b1d7bf5a9?w=400&auto=format&fit=crop',
    description: 'Premium 4K QLED television with Quantum HDR',
    productRating: 4.7,
    reviewCount: 8234,
    listings: createListings([280000, 320000]),
  },
  {
    id: 'dyson-v15',
    name: 'Dyson V15 Detect Vacuum',
    brand: 'Dyson',
    category: 'Appliances',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&auto=format&fit=crop',
    description: 'Advanced cordless vacuum with laser dust detection',
    productRating: 4.6,
    reviewCount: 5123,
    listings: createListings([145000, 165000]),
  },
  {
    id: 'nintendo-switch-oled',
    name: 'Nintendo Switch OLED',
    brand: 'Nintendo',
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&auto=format&fit=crop',
    description: 'Latest Nintendo gaming console with vivid OLED screen',
    productRating: 4.6,
    reviewCount: 10987,
    listings: createListings([75000, 88000]),
  },
  {
    id: 'gopro-hero-12',
    name: 'GoPro Hero 12 Black',
    brand: 'GoPro',
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1551649001-7a2482d98d05?w=400&auto=format&fit=crop',
    description: 'Rugged 5.3K action camera for adventure seekers',
    productRating: 4.5,
    reviewCount: 6543,
    listings: createListings([92000, 105000]),
  },
  {
    id: 'apple-watch-9',
    name: 'Apple Watch Series 9 45mm',
    brand: 'Apple',
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&auto=format&fit=crop',
    description: 'Advanced smartwatch with Double Tap gesture and always-on display',
    productRating: 4.7,
    reviewCount: 9876,
    listings: createListings([115000, 132000]),
  },
  {
    id: 'xiaomi-14-ultra',
    name: 'Xiaomi 14 Ultra',
    brand: 'Xiaomi',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1511707271270-dd3b59af8b44?w=400&auto=format&fit=crop',
    description: 'Flagship smartphone with Leica quad camera system',
    productRating: 4.6,
    reviewCount: 7234,
    listings: createListings([185000, 205000]),
  },
  {
    id: 'hp-spectre-x360',
    name: 'HP Spectre x360 14-inch',
    brand: 'HP',
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&auto=format&fit=crop',
    description: 'Premium convertible 2-in-1 laptop with OLED touch display',
    productRating: 4.6,
    reviewCount: 5432,
    listings: createListings([295000, 330000]),
  },
  {
    id: 'bose-qc45',
    name: 'Bose QuietComfort 45',
    brand: 'Bose',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop',
    description: 'Legendary Bose noise cancellation in an ultra-comfortable design',
    productRating: 4.6,
    reviewCount: 8765,
    listings: createListings([82000, 95000]),
  },
  {
    id: 'pixel-8-pro',
    name: 'Google Pixel 8 Pro',
    brand: 'Google',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&auto=format&fit=crop',
    description: 'AI-powered smartphone with Google Tensor G3 and 7-year updates',
    productRating: 4.7,
    reviewCount: 11234,
    listings: createListings([210000, 235000]),
  },
  {
    id: 'dji-mini-4-pro',
    name: 'DJI Mini 4 Pro Drone',
    brand: 'DJI',
    category: 'Cameras',
    image: 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=400&auto=format&fit=crop',
    description: 'Compact 4K/60fps drone with omnidirectional obstacle sensing',
    productRating: 4.7,
    reviewCount: 7654,
    listings: createListings([165000, 188000]),
  },
  {
    id: 'lg-oled-55',
    name: 'LG OLED C3 55-inch TV',
    brand: 'LG',
    category: 'TVs',
    image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=400&auto=format&fit=crop',
    description: 'Award-winning OLED TV with perfect blacks and Dolby Vision',
    productRating: 4.8,
    reviewCount: 9876,
    listings: createListings([245000, 275000]),
  },
  {
    id: 'asus-rog-phone-8',
    name: 'Asus ROG Phone 8 Pro',
    brand: 'Asus',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1511707271270-dd3b59af8b44?w=400&auto=format&fit=crop',
    description: 'Ultimate gaming smartphone with 165Hz AMOLED and AeroActive Cooler',
    productRating: 4.6,
    reviewCount: 6543,
    listings: createListings([225000, 250000]),
  },
  {
    id: 'realme-gt-5-pro',
    name: 'Realme GT 5 Pro',
    brand: 'Realme',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400&auto=format&fit=crop',
    description: 'Flagship killer with Snapdragon 8 Gen 3 and 240W charging',
    productRating: 4.5,
    reviewCount: 5678,
    listings: createListings([95000, 115000]),
  },
  {
    id: 'samsung-tab-s9',
    name: 'Samsung Galaxy Tab S9',
    brand: 'Samsung',
    category: 'Tablets',
    image: 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?w=400&auto=format&fit=crop',
    description: 'Premium Android tablet with Dynamic AMOLED and S Pen included',
    productRating: 4.6,
    reviewCount: 7432,
    listings: createListings([185000, 210000]),
  },
  {
    id: 'jbl-charge-5',
    name: 'JBL Charge 5 Speaker',
    brand: 'JBL',
    category: 'Audio',
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&auto=format&fit=crop',
    description: 'Portable IP67 waterproof Bluetooth speaker with 20h battery',
    productRating: 4.5,
    reviewCount: 8234,
    listings: createListings([28000, 35000]),
  },
  {
    id: 'anker-powerbank-26800',
    name: 'Anker PowerBank 26800mAh',
    brand: 'Anker',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&auto=format&fit=crop',
    description: 'High-capacity portable charger with triple USB ports and fast charging',
    productRating: 4.7,
    reviewCount: 12354,
    listings: createListings([12000, 16000]),
  },
  {
    id: 'mi-band-8',
    name: 'Xiaomi Smart Band 8',
    brand: 'Xiaomi',
    category: 'Wearables',
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&auto=format&fit=crop',
    description: 'Budget fitness tracker with 1.62" AMOLED and 16-day battery',
    productRating: 4.4,
    reviewCount: 9876,
    listings: createListings([6000, 8500]),
  },
  {
    id: 'logitech-mx-master-3',
    name: 'Logitech MX Master 3S Mouse',
    brand: 'Logitech',
    category: 'Accessories',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&auto=format&fit=crop',
    description: 'Premium wireless mouse with MagSpeed scroll and 8K DPI sensor',
    productRating: 4.7,
    reviewCount: 6543,
    listings: createListings([32000, 38000]),
  },
  {
    id: 'tecno-phantom-v2',
    name: 'Tecno Phantom V2 5G',
    brand: 'Tecno',
    category: 'Smartphones',
    image: 'https://images.unsplash.com/photo-1592890288564-76628a30a657?w=400&auto=format&fit=crop',
    description: 'Stylish mid-range phone with curved display and slim profile',
    productRating: 4.3,
    reviewCount: 4567,
    listings: createListings([85000, 95000]),
  },
  {
    id: 'lenovo-thinkpad-x1',
    name: 'Lenovo ThinkPad X1 Carbon Gen 12',
    brand: 'Lenovo',
    category: 'Laptops',
    image: 'https://images.unsplash.com/photo-1588702547919-26089e690ecc?w=400&auto=format&fit=crop',
    description: 'Business ultrabook with legendary ThinkPad durability and Intel Core Ultra',
    productRating: 4.7,
    reviewCount: 7654,
    listings: createListings([355000, 390000]),
  },
]

// Mark cheapest listing as best value
mockProducts.forEach((product) => {
  const cheapest = product.listings.reduce((prev, curr) =>
    prev.priceInPKR < curr.priceInPKR ? prev : curr
  )
  product.listings.forEach((listing) => {
    listing.isBestValue = listing === cheapest
  })
})

export const getProductById = (id: string) =>
  mockProducts.find((p) => p.id === id)

export const searchProducts = (query: string, filters?: {
  store?: string
  country?: string
  minPrice?: number
  maxPrice?: number
}) => {
  let results = query
    ? mockProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.brand.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase())
      )
    : [...mockProducts]

  if (filters?.store && filters.store !== 'all') {
    results = results.filter((p) =>
      p.listings.some((l) => l.store.toLowerCase() === filters.store!.toLowerCase())
    )
  }

  if (filters?.country && filters.country !== 'all') {
    results = results
      .map((p) => ({
        ...p,
        listings: p.listings.filter((l) => l.country === filters.country),
      }))
      .filter((p) => p.listings.length > 0)
  }

  if (filters?.minPrice || filters?.maxPrice) {
    const min = filters?.minPrice ?? 0
    const max = filters?.maxPrice ?? 9999999
    results = results.filter((p) =>
      p.listings.some((l) => l.priceInPKR >= min && l.priceInPKR <= max)
    )
  }

  return results
}

export const getAllMockProducts = () => mockProducts

export const getDealOfTheDayProducts = () => {
  return mockProducts.slice(0, 8).map((p) => ({
    ...p,
    dealPrice: p.listings[0].priceInPKR,
    originalPrice: Math.floor(p.listings[0].priceInPKR * 1.2),
    discount: 20,
    store: p.listings[0].store,
    storeFlag: p.listings[0].countryFlag,
  }))
}

export const getRandomMockProducts = (limit: number) => {
  const copy = [...mockProducts]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, limit)
}

export const getRelatedMockProducts = (productId: string, limit = 8) => {
  const product = mockProducts.find((p) => p.id === productId)
  if (!product) return mockProducts.slice(0, limit)
  return mockProducts
    .filter(
      (p) =>
        p.id !== productId &&
        (p.category === product.category || p.brand === product.brand)
    )
    .slice(0, limit)
}

export interface PriceHistory {
  date: string
  price: number
}

export const generatePriceHistory = (
  basePrice: number,
  seed: number
): PriceHistory[] => {
  const out: PriceHistory[] = []
  for (let i = 89; i >= 0; i--) {
    const d = new Date()
    d.setUTCDate(d.getUTCDate() - i)
    const wave =
      Math.sin((i + seed) / 11) * 0.045 + Math.cos((i + seed) / 19) * 0.025
    const noise = (((i * 17 + seed * 31) % 97) / 97 - 0.5) * 0.02
    const mult = 1 + wave + noise
    const price = Math.max(5000, Math.round(basePrice * mult))
    out.push({ date: d.toISOString().slice(0, 10), price })
  }
  return out
}

export const getPriceHistoryForProduct = (id: string): PriceHistory[] => {
  const product = mockProducts.find((p) => p.id === id)
  if (!product) return []
  const best = product.listings.reduce((prev, curr) =>
    prev.priceInPKR < curr.priceInPKR ? prev : curr
  )
  return generatePriceHistory(best.priceInPKR, id.length + product.listings.length)
}