'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { useCartStore } from '@/store/cart-store'
import { formatPrice } from '@/lib/utils'
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react'

// Mock data - replace with actual API data
const featuredProducts = [
    {
        id: '1',
        name: 'Modern TV Unit with LED Strip',
        slug: 'modern-tv-unit-led-strip',
        price: 25999,
        comparePrice: 32999,
        image: '/images/products/tv-unit-1.jpg',
        rating: 4.8,
        reviews: 124,
        category: 'TV Units',
        inStock: true,
    },
    {
        id: '2',
        name: 'Sliding Door Wardrobe',
        slug: 'sliding-door-wardrobe',
        price: 45999,
        comparePrice: 54999,
        image: '/images/products/wardrobe-1.jpg',
        rating: 4.9,
        reviews: 89,
        category: 'Wardrobes',
        inStock: true,
    },
    {
        id: '3',
        name: 'Modular Kitchen Set',
        slug: 'modular-kitchen-set',
        price: 89999,
        comparePrice: 109999,
        image: '/images/products/kitchen-1.jpg',
        rating: 4.7,
        reviews: 67,
        category: 'Kitchen Modules',
        inStock: true,
    },
    {
        id: '4',
        name: 'Study Table with Storage',
        slug: 'study-table-storage',
        price: 18999,
        comparePrice: 22999,
        image: '/images/products/study-1.jpg',
        rating: 4.6,
        reviews: 156,
        category: 'Study Tables',
        inStock: true,
    },
]

export function FeaturedProducts() {
    const [wishlist, setWishlist] = useState<string[]>([])
    const { addItem } = useCartStore()

    const toggleWishlist = (productId: string) => {
        setWishlist(prev =>
            prev.includes(productId)
                ? prev.filter(id => id !== productId)
                : [...prev, productId]
        )
    }

    const handleAddToCart = (product: typeof featuredProducts[0]) => {
        addItem({
            productId: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            maxQuantity: 10,
        })
    }

    return (
        <section className="py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Featured Products
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Discover our handpicked selection of premium modular furniture
                        that combines style, functionality, and exceptional value
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {featuredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                        >
                            <div className="relative h-64 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center space-y-2">
                                        <div className="w-20 h-20 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
                                            <span className="text-white font-bold text-xl">
                                                {product.name.charAt(0)}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-600">Product Image</p>
                                    </div>
                                </div>

                                {/* Badges */}
                                <div className="absolute top-4 left-4">
                                    {product.comparePrice && (
                                        <span className="bg-red-500 text-white px-2 py-1 rounded-full text-xs font-medium">
                                            {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
                                        </span>
                                    )}
                                </div>

                                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                                    <button
                                        onClick={() => toggleWishlist(product.id)}
                                        className={`p-2 rounded-full transition-colors ${wishlist.includes(product.id)
                                                ? 'bg-red-500 text-white'
                                                : 'bg-white text-gray-600 hover:bg-gray-100'
                                            }`}
                                    >
                                        <Heart className="h-4 w-4" />
                                    </button>
                                    <Link
                                        href={`/product/${product.slug}`}
                                        className="p-2 bg-white text-gray-600 rounded-full hover:bg-gray-100 transition-colors"
                                    >
                                        <Eye className="h-4 w-4" />
                                    </Link>
                                </div>

                                {/* Quick Add to Cart */}
                                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => handleAddToCart(product)}
                                        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                        <span>Add to Cart</span>
                                    </button>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="mb-2">
                                    <span className="text-xs text-blue-600 font-medium">
                                        {product.category}
                                    </span>
                                </div>

                                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    <Link href={`/product/${product.slug}`}>
                                        {product.name}
                                    </Link>
                                </h3>

                                <div className="flex items-center space-x-1 mb-3">
                                    <div className="flex items-center">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`h-4 w-4 ${i < Math.floor(product.rating)
                                                        ? 'text-yellow-400 fill-current'
                                                        : 'text-gray-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-gray-600">
                                        {product.rating} ({product.reviews})
                                    </span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center space-x-2">
                                        <span className="text-xl font-bold text-gray-900">
                                            {formatPrice(product.price)}
                                        </span>
                                        {product.comparePrice && (
                                            <span className="text-sm text-gray-500 line-through">
                                                {formatPrice(product.comparePrice)}
                                            </span>
                                        )}
                                    </div>

                                    {!product.inStock && (
                                        <span className="text-sm text-red-500 font-medium">
                                            Out of Stock
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/products"
                        className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        View All Products
                    </Link>
                </div>
            </div>
        </section>
    )
}
