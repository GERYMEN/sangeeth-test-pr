'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useCartStore } from '@/store/cart-store'
import { formatPrice } from '@/lib/utils'
import {
    Heart,
    ShoppingCart,
    Star,
    Truck,
    Shield,
    RotateCcw,
    Plus,
    Minus,
    Share2
} from 'lucide-react'
import Link from 'next/link'

interface Product {
    id: string
    name: string
    slug: string
    description: string
    shortDescription: string
    price: number
    comparePrice?: number
    sku: string
    inventory: number
    images: string[]
    specifications: any
    category: {
        name: string
        slug: string
    }
    variants: Array<{
        id: string
        name: string
        price: number
        sku: string
        stock: number
        attributes: any
    }>
    reviews: Array<{
        id: string
        rating: number
        title: string
        comment: string
        user: {
            name: string
        }
        createdAt: string
    }>
}

export default function ProductDetailPage() {
    const params = useParams()
    const { addItem } = useCartStore()
    const [product, setProduct] = useState<Product | null>(null)
    const [loading, setLoading] = useState(true)
    const [selectedVariant, setSelectedVariant] = useState<string | null>(null)
    const [quantity, setQuantity] = useState(1)
    const [selectedImage, setSelectedImage] = useState(0)
    const [isWishlisted, setIsWishlisted] = useState(false)

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`/api/products/${params.slug}`)
                if (response.ok) {
                    const productData = await response.json()
                    setProduct(productData)
                    if (productData.variants.length > 0) {
                        setSelectedVariant(productData.variants[0].id)
                    }
                }
            } catch (error) {
                console.error('Error fetching product:', error)
            } finally {
                setLoading(false)
            }
        }

        if (params.slug) {
            fetchProduct()
        }
    }, [params.slug])

    const handleAddToCart = () => {
        if (!product) return

        const variant = selectedVariant
            ? product.variants.find(v => v.id === selectedVariant)
            : null

        addItem({
            productId: product.id,
            variantId: selectedVariant || undefined,
            name: product.name,
            price: variant?.price || product.price,
            image: product.images[0] || '/placeholder.jpg',
            quantity,
            maxQuantity: variant?.stock || product.inventory,
        })
    }

    const handleBuyNow = () => {
        handleAddToCart()
        // Redirect to checkout
        window.location.href = '/checkout'
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="animate-pulse">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div className="space-y-4">
                                <div className="h-96 bg-gray-200 rounded-lg"></div>
                                <div className="flex space-x-2">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="h-20 w-20 bg-gray-200 rounded"></div>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
                                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                <div className="h-6 bg-gray-200 rounded w-1/4"></div>
                                <div className="h-32 bg-gray-200 rounded"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (!product) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">Product Not Found</h1>
                        <p className="text-lg text-gray-600 mb-8">
                            The product you're looking for doesn't exist or has been removed.
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    const currentPrice = selectedVariant
        ? product.variants.find(v => v.id === selectedVariant)?.price || product.price
        : product.price

    const currentStock = selectedVariant
        ? product.variants.find(v => v.id === selectedVariant)?.stock || product.inventory
        : product.inventory

    const averageRating = product.reviews.length > 0
        ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length
        : 0

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <nav className="mb-8">
                    <ol className="flex items-center space-x-2 text-sm text-gray-600">
                        <li><Link href="/" className="hover:text-blue-600">Home</Link></li>
                        <li>/</li>
                        <li><Link href={`/category/${product.category.slug}`} className="hover:text-blue-600">{product.category.name}</Link></li>
                        <li>/</li>
                        <li className="text-gray-900">{product.name}</li>
                    </ol>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        <div className="relative h-96 bg-white rounded-lg overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                <span className="text-6xl font-bold text-gray-400">
                                    {product.name.charAt(0)}
                                </span>
                            </div>
                        </div>

                        {product.images.length > 1 && (
                            <div className="flex space-x-2">
                                {product.images.slice(0, 4).map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`w-20 h-20 rounded-lg overflow-hidden border-2 ${selectedImage === index ? 'border-blue-600' : 'border-gray-200'
                                            }`}
                                    >
                                        <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                                            <span className="text-lg font-bold text-gray-400">
                                                {product.name.charAt(0)}
                                            </span>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>
                            <p className="text-gray-600">SKU: {product.sku}</p>
                        </div>

                        {/* Rating */}
                        {product.reviews.length > 0 && (
                            <div className="flex items-center space-x-2">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < Math.floor(averageRating)
                                                    ? 'text-yellow-400 fill-current'
                                                    : 'text-gray-300'
                                                }`}
                                        />
                                    ))}
                                </div>
                                <span className="text-sm text-gray-600">
                                    {averageRating.toFixed(1)} ({product.reviews.length} reviews)
                                </span>
                            </div>
                        )}

                        {/* Price */}
                        <div className="flex items-center space-x-4">
                            <span className="text-3xl font-bold text-gray-900">
                                {formatPrice(currentPrice)}
                            </span>
                            {product.comparePrice && (
                                <span className="text-xl text-gray-500 line-through">
                                    {formatPrice(product.comparePrice)}
                                </span>
                            )}
                            {product.comparePrice && (
                                <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-sm font-medium">
                                    {Math.round(((product.comparePrice - currentPrice) / product.comparePrice) * 100)}% OFF
                                </span>
                            )}
                        </div>

                        {/* Variants */}
                        {product.variants.length > 0 && (
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">Options</h3>
                                <div className="space-y-2">
                                    {product.variants.map((variant) => (
                                        <button
                                            key={variant.id}
                                            onClick={() => setSelectedVariant(variant.id)}
                                            className={`w-full p-3 border rounded-lg text-left ${selectedVariant === variant.id
                                                    ? 'border-blue-600 bg-blue-50'
                                                    : 'border-gray-200 hover:border-gray-300'
                                                }`}
                                        >
                                            <div className="flex justify-between items-center">
                                                <div>
                                                    <p className="font-medium">{variant.name}</p>
                                                    <p className="text-sm text-gray-600">SKU: {variant.sku}</p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold">{formatPrice(variant.price)}</p>
                                                    <p className="text-sm text-gray-600">Stock: {variant.stock}</p>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Quantity */}
                        <div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-3">Quantity</h3>
                            <div className="flex items-center space-x-3">
                                <button
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>
                                <span className="px-4 py-2 border border-gray-300 rounded-lg min-w-[3rem] text-center">
                                    {quantity}
                                </span>
                                <button
                                    onClick={() => setQuantity(Math.min(currentStock, quantity + 1))}
                                    className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>
                            </div>
                            <p className="text-sm text-gray-600 mt-2">
                                {currentStock} items available
                            </p>
                        </div>

                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <div className="flex space-x-3">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={currentStock === 0}
                                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold flex items-center justify-center space-x-2"
                                >
                                    <ShoppingCart className="h-5 w-5" />
                                    <span>Add to Cart</span>
                                </button>
                                <button
                                    onClick={handleBuyNow}
                                    disabled={currentStock === 0}
                                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
                                >
                                    Buy Now
                                </button>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setIsWishlisted(!isWishlisted)}
                                    className={`flex-1 py-3 px-6 rounded-lg border font-semibold flex items-center justify-center space-x-2 ${isWishlisted
                                            ? 'bg-red-50 border-red-200 text-red-600'
                                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                                        }`}
                                >
                                    <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
                                    <span>{isWishlisted ? 'Wishlisted' : 'Add to Wishlist'}</span>
                                </button>
                                <button className="flex-1 py-3 px-6 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold flex items-center justify-center space-x-2">
                                    <Share2 className="h-5 w-5" />
                                    <span>Share</span>
                                </button>
                            </div>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-blue-100 rounded-lg">
                                    <Truck className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Free Shipping</p>
                                    <p className="text-xs text-gray-600">On orders above ₹5,000</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-green-100 rounded-lg">
                                    <Shield className="h-5 w-5 text-green-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Quality Guarantee</p>
                                    <p className="text-xs text-gray-600">Premium materials</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-purple-100 rounded-lg">
                                    <RotateCcw className="h-5 w-5 text-purple-600" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm">Easy Returns</p>
                                    <p className="text-xs text-gray-600">30-day return policy</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Product Description */}
                <div className="mt-16">
                    <div className="bg-white rounded-lg shadow-sm p-8">
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">Product Description</h2>
                        <div className="prose max-w-none">
                            <p className="text-gray-600 leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Reviews */}
                {product.reviews.length > 0 && (
                    <div className="mt-16">
                        <div className="bg-white rounded-lg shadow-sm p-8">
                            <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
                            <div className="space-y-6">
                                {product.reviews.slice(0, 3).map((review) => (
                                    <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                                        <div className="flex items-center space-x-2 mb-2">
                                            <div className="flex items-center">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star
                                                        key={i}
                                                        className={`h-4 w-4 ${i < review.rating
                                                                ? 'text-yellow-400 fill-current'
                                                                : 'text-gray-300'
                                                            }`}
                                                    />
                                                ))}
                                            </div>
                                            <span className="font-medium">{review.user.name}</span>
                                            <span className="text-sm text-gray-500">
                                                {new Date(review.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        {review.title && (
                                            <h3 className="font-semibold text-gray-900 mb-2">{review.title}</h3>
                                        )}
                                        <p className="text-gray-600">{review.comment}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
