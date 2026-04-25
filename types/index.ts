export interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
  currency: string;
  store: string;
  storeUrl: string;
  storeLogo: string;
  sellerRating: number;
  productRating: number;
  reviewCount: number;
  deliveryTime: string;
  shippingCost: number;
  inStock: boolean;
  stockCount: number;
  isBestValue: boolean;
  couponCode: string | null;
  country: string;
  discount: number;
  originalPrice: number;
  // Add these:
  category?: string;
  brand?: string;
  description?: string;
}

export interface PriceHistory {
  date: string;
  price: number;
}

export interface NearbyStore {
  name: string;
  address: string;
  distance: number;
  rating: number;
  phone: string;
  openNow: boolean;
  location: { lat: number; lng: number };
  placeId: string;
}

export interface GlobalPrice {
  country: string;
  countryCode: string;
  flag: string;
  store: string;
  price: number;
  currency: string;
  priceInPKR: number;
}

export interface Alert {
  id: string;
  userId: string;
  productId: string;
  productName: string;
  productImage: string;
  currentPrice: number;
  targetPrice: number;
  email: string;
  createdAt: string;
}

export interface WishlistItem {
  id: string;
  userId: string;
  product: Product;
  addedAt: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
