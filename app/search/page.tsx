'use client'

import { useSearchParams } from 'next/navigation'
import { useState, useEffect, useMemo } from 'react'
import { ChevronDown, ChevronUp, Filter, X } from 'lucide-react'
import { ProductCard } from '@/components/products/ProductCard'
import type { Product } from '@/lib/mockData'

const STORES = [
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
]

const CATEGORIES = [
  'Smartphones',
  'Laptops',
  'Audio',
  'Gaming',
  'Tablets',
  'Cameras',
  'Wearables',
  'TVs',
  'Accessories',
  'Appliances',
]

export default function SearchPage() {
  const params = useSearchParams()
  const query = params.get('q') || ''

  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(false)
  const [regionTab, setRegionTab] = useState<'all' | 'pk' | 'intl'>('all')
  const [selectedStores, setSelectedStores] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000])
  const [sort, setSort] = useState<'best' | 'price-low' | 'price-high' | 'rating'>('best')
  const [showFilters, setShowFilters] = useState(false)
  const [showStoreFilter, setShowStoreFilter] = useState(false)
  const [showCategoryFilter, setShowCategoryFilter] = useState(false)

  // Fetch products when query or filters change
  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true)
      try {
        const country =
          regionTab === 'pk' ? 'Pakistan' : regionTab === 'intl' ? 'all' : 'all'
        const store = selectedStores.length === 0 ? 'all' : selectedStores[0]

        const params = new URLSearchParams({
          q: query,
          store: store,
          country: country,
          minPrice: String(priceRange[0]),
          maxPrice: String(priceRange[1]),
          sort: sort,
        })

        const response = await fetch(`/api/search?${params}`)
        const data = await response.json()

        // Filter by categories if selected
        let results = data.products
        if (selectedCategories.length > 0) {
          results = results.filter((p: Product) => selectedCategories.includes(p.category))
        }

        setProducts(results)
      } catch (error) {
        console.error('Search failed:', error)
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [query, regionTab, selectedStores, selectedCategories, priceRange, sort])

  const regionCountry = useMemo(() => {
    if (regionTab === 'pk') return 'Pakistan'
    if (regionTab === 'intl') return 'International'
    return 'All Regions'
  }, [regionTab])

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0a0a0f] to-[#1a1a2e]">
      {/* Header */}
      <div className="border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-white mb-2">
            {query ? `Search results for "${query}"` : 'All Products'}
          </h1>
          <p className="text-sm text-gray-400">
            {loading ? 'Loading...' : `Found ${products.length} products`}
          </p>
        </div>
      </div>

      {/* Region Tabs */}
      <div className="border-b border-white/10 bg-[#0a0a0f]/60 backdrop-blur">
        <div className="max-w-7xl mx-auto px-4 py-3 flex gap-3">
          {(['all', 'pk', 'intl'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setRegionTab(tab)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all ${
                regionTab === tab
                  ? 'bg-purple-600 text-white'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10'
              }`}
            >
              {tab === 'all' ? 'All Regions' : tab === 'pk' ? 'Pakistan Only 🇵🇰' : 'International 🌍'}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar Filters - Desktop */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 space-y-4">
            {/* Price Filter */}
            <div className="glass-card p-4 rounded-lg">
              <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
                <span>💰 Price Range</span>
              </h3>
              <div className="space-y-2">
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full"
                />
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full"
                />
                <p className="text-xs text-gray-400">
                  PKR {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()}
                </p>
              </div>
            </div>

            {/* Store Filter */}
            <div className="glass-card p-4 rounded-lg">
              <h3 className="font-semibold text-white mb-3">🛒 Stores</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {STORES.map((store) => (
                  <label key={store} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedStores.includes(store)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedStores([...selectedStores, store])
                        } else {
                          setSelectedStores(selectedStores.filter((s) => s !== store))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-300 hover:text-white">{store}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="glass-card p-4 rounded-lg">
              <h3 className="font-semibold text-white mb-3">📦 Categories</h3>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {CATEGORIES.map((cat) => (
                  <label key={cat} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(cat)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedCategories([...selectedCategories, cat])
                        } else {
                          setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                        }
                      }}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-gray-300 hover:text-white">{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Sort */}
            <div className="glass-card p-4 rounded-lg">
              <h3 className="font-semibold text-white mb-3">⭐ Sort By</h3>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as any)}
                className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm text-white outline-none"
              >
                <option value="best">Best Value</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Best Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4 w-full">
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="w-full flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg font-medium"
          >
            <Filter size={18} />
            Filters
          </button>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="mt-4 space-y-3 glass-card p-4 rounded-lg">
              {/* Region Tabs */}
              <div>
                <label className="text-xs font-semibold text-gray-400 mb-2 block">REGION</label>
                <div className="flex gap-2">
                  {(['all', 'pk', 'intl'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setRegionTab(tab)}
                      className={`flex-1 px-3 py-1 text-xs rounded font-medium ${
                        regionTab === tab
                          ? 'bg-purple-600 text-white'
                          : 'bg-white/10 text-gray-300'
                      }`}
                    >
                      {tab === 'all' ? 'All' : tab === 'pk' ? 'PK' : 'Intl'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div>
                <label className="text-xs font-semibold text-gray-400 mb-2 block">PRICE RANGE</label>
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Number(e.target.value), priceRange[1]])}
                  className="w-full mb-1"
                />
                <input
                  type="range"
                  min="0"
                  max="500000"
                  step="10000"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Number(e.target.value)])}
                  className="w-full"
                />
                <p className="text-xs text-gray-400 mt-1">
                  {priceRange[0].toLocaleString()} - {priceRange[1].toLocaleString()}
                </p>
              </div>

              {/* Stores Collapsible */}
              <div>
                <button
                  onClick={() => setShowStoreFilter(!showStoreFilter)}
                  className="w-full text-xs font-semibold text-gray-400 flex items-center justify-between"
                >
                  STORES
                  {showStoreFilter ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {showStoreFilter && (
                  <div className="mt-2 space-y-2">
                    {STORES.map((store) => (
                      <label key={store} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedStores.includes(store)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedStores([...selectedStores, store])
                            } else {
                              setSelectedStores(selectedStores.filter((s) => s !== store))
                            }
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-xs text-gray-300">{store}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Categories Collapsible */}
              <div>
                <button
                  onClick={() => setShowCategoryFilter(!showCategoryFilter)}
                  className="w-full text-xs font-semibold text-gray-400 flex items-center justify-between"
                >
                  CATEGORIES
                  {showCategoryFilter ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {showCategoryFilter && (
                  <div className="mt-2 space-y-2">
                    {CATEGORIES.map((cat) => (
                      <label key={cat} className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedCategories([...selectedCategories, cat])
                            } else {
                              setSelectedCategories(selectedCategories.filter((c) => c !== cat))
                            }
                          }}
                          className="w-4 h-4"
                        />
                        <span className="text-xs text-gray-300">{cat}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>

              {/* Sort */}
              <div>
                <label className="text-xs font-semibold text-gray-400 mb-2 block">SORT</label>
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as any)}
                  className="w-full bg-white/10 border border-white/20 rounded text-xs text-white px-2 py-1"
                >
                  <option value="best">Best Value</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Best Rating</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Products Grid */}
        <div className="flex-1 min-w-0">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-400">Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-400">No products found. Try adjusting your filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
