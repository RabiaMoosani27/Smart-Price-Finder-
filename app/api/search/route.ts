import { NextRequest, NextResponse } from 'next/server'
import { searchProducts } from '@/lib/mockData'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('q') || ''
  const store = searchParams.get('store') || 'all'
  const country = searchParams.get('country') || 'all'
  const minPrice = Number(searchParams.get('minPrice')) || 0
  const maxPrice = Number(searchParams.get('maxPrice')) || 9999999
  const sort = searchParams.get('sort') || 'best'

  let products = searchProducts(query)

  // Filter by store if selected
  if (store !== 'all') {
    products = products.filter((p) =>
      p.listings.some((l) => l.store.toLowerCase() === store.toLowerCase())
    )
  }

  // Filter by country
  if (country !== 'all') {
    products = products
      .map((p) => ({
        ...p,
        listings: p.listings.filter((l) => l.country === country),
      }))
      .filter((p) => p.listings.length > 0)
  }

  // Filter by price range
  products = products.filter((p) =>
    p.listings.some((l) => l.priceInPKR >= minPrice && l.priceInPKR <= maxPrice)
  )

  // Sort listings within each product
  products = products.map((p) => ({
    ...p,
    listings: p.listings.sort((a, b) => {
      if (sort === 'price-low') return a.priceInPKR - b.priceInPKR
      if (sort === 'price-high') return b.priceInPKR - a.priceInPKR
      if (sort === 'rating') return b.sellerRating - a.sellerRating
      return a.priceInPKR - b.priceInPKR // default: cheapest first
    }),
  }))

  return Response.json({
    products,
    total: products.length,
    query,
    stores: [
      'Daraz',
      'PriceOye',
      'Telemart',
      'Homeshopping',
      'Symbios',
      'Amazon US',
      'Amazon UK',
      'AliExpress',
      'eBay',
      'Noon AE',
    ],
  })
}
