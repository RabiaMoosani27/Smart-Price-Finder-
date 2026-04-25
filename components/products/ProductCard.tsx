'use client'
import { useState } from 'react'
import { Star, Heart, Bell, ChevronDown, ChevronUp, ExternalLink, MapPin } from 'lucide-react'
import Link from 'next/link'
import type { Product } from '@/lib/mockData'

export default function ProductCard({ product }: { product: Product }) {
  const [showAllStores, setShowAllStores] = useState(false)
  const [wishlisted, setWishlisted] = useState(false)

  const sortedListings = [...product.listings].sort((a, b) => a.priceInPKR - b.priceInPKR)
  const bestListing = sortedListings[0]
  const displayListings = showAllStores ? sortedListings : sortedListings.slice(0, 3)

  const formatPrice = (pkr: number) => {
    return `PKR ${pkr.toLocaleString()}`
  }

  return (
    <div
      className="glass-card overflow-hidden transition-all duration-300 hover:scale-[1.02]"
      style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.3)' }}
    >
      {/* Product Image */}
      <div className="relative">
        <div
          className="h-48 flex items-center justify-center p-4"
          style={{ background: 'rgba(255,255,255,0.05)' }}
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-40 w-full object-contain"
            onError={(e) => {
              ;(e.target as HTMLImageElement).src =
                'https://via.placeholder.com/200x200?text=Product'
            }}
          />
        </div>
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span
            className="text-xs px-2 py-1 rounded-full font-bold text-white"
            style={{ background: 'linear-gradient(135deg,#6C63FF,#00D9FF)' }}
          >
            {product.listings.length} STORES
          </span>
        </div>
        <div className="absolute top-3 right-3 flex gap-2">
          <button
            onClick={() => setWishlisted(!wishlisted)}
            className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
            style={{ background: 'rgba(0,0,0,0.5)' }}
          >
            <Heart
              size={14}
              className={wishlisted ? 'fill-red-500 text-red-500' : 'text-white'}
            />
          </button>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center"
            style={{ background: 'rgba(0,0,0,0.5)' }}
          >
            <Bell size={14} className="text-white" />
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4">
        <p className="text-xs text-purple-400 font-medium mb-1">
          {product.brand} • {product.category}
        </p>
        <h3 className="text-white font-semibold text-sm mb-2 line-clamp-2">{product.name}</h3>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex">
            {[1, 2, 3, 4, 5].map((i) => (
              <Star
                key={i}
                size={12}
                className={
                  i <= Math.floor(product.productRating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-600'
                }
              />
            ))}
          </div>
          <span className="text-gray-400 text-xs">({product.reviewCount.toLocaleString()})</span>
        </div>

        {/* Best Price */}
        <div
          className="p-3 rounded-xl mb-3"
          style={{
            background: 'rgba(108,99,255,0.15)',
            border: '1px solid rgba(108,99,255,0.3)',
          }}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-gray-400 mb-0.5">Best Price</p>
              <p className="text-2xl font-bold" style={{ color: '#6C63FF' }}>
                {formatPrice(bestListing.priceInPKR)}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-green-400 font-medium">
                {bestListing.countryFlag} {bestListing.store}
              </p>
              <p className="text-xs text-gray-400">{bestListing.deliveryTime}</p>
              {bestListing.shippingCost === 0 && (
                <p className="text-xs text-green-400">Free Shipping</p>
              )}
            </div>
          </div>
          {bestListing.couponCode && (
            <div
              className="mt-2 text-xs px-2 py-1 rounded-lg inline-block"
              style={{ background: 'rgba(255,193,7,0.2)', color: '#FFC107' }}
            >
              🏷️ Code: {bestListing.couponCode}
            </div>
          )}
        </div>

        {/* Store Listings */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <p className="text-xs text-gray-400 font-medium">
              All Stores ({product.listings.length})
            </p>
            <button
              onClick={() => setShowAllStores(!showAllStores)}
              className="flex items-center gap-1 text-xs text-purple-400 hover:text-purple-300"
            >
              {showAllStores ? 'Show Less' : 'Show All'}
              {showAllStores ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
            </button>
          </div>

          {displayListings.map((listing, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-2 rounded-lg transition-all hover:bg-white/5"
              style={{
                border:
                  index === 0
                    ? '1px solid rgba(0,245,160,0.3)'
                    : '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <div className="flex items-center gap-2">
                <span className="text-base">{listing.storeLogo}</span>
                <div>
                  <p className="text-xs text-white font-medium">
                    {listing.countryFlag} {listing.store}
                  </p>
                  <p className="text-xs text-gray-500">{listing.deliveryTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="text-right">
                  <p className="text-sm font-bold text-white">{formatPrice(listing.priceInPKR)}</p>
                  {listing.shippingCost > 0 && (
                    <p className="text-xs text-gray-500">+{formatPrice(listing.shippingCost)} ship</p>
                  )}
                </div>
                <a
                  href={listing.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-purple-500/20 transition-all"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ExternalLink size={12} className="text-purple-400" />
                </a>
              </div>
              {index === 0 && (
                <span className="absolute text-xs px-1 py-0.5 rounded text-green-400 -mt-8 ml-2 font-bold">
                  ✓ BEST
                </span>
              )}
            </div>
          ))}
        </div>

        {/* View Details Button */}
        <Link href={`/product/${product.id}`} className="block mt-3">
          <button
            className="w-full py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:opacity-90 hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg,#6C63FF,#00D9FF)' }}
          >
            View Full Comparison →
          </button>
        </Link>

        {/* Location Button */}
        <button
          onClick={() => {
            const query = encodeURIComponent(product.name + ' store near me')
            window.open(`https://www.google.com/maps/search/${query}`, '_blank')
          }}
          className="w-full mt-2 py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2 hover:bg-white/10"
          style={{ border: '1px solid rgba(255,255,255,0.1)', color: '#A0A0B0' }}
        >
          <MapPin size={14} className="text-cyan-400" />
          Find {product.name} Stores Nearby
        </button>
      </div>
    </div>
  )
}
