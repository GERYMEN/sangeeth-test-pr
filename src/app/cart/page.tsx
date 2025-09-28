'use client'

import { useCartStore } from '@/store/cart-store'
import { formatPrice } from '@/lib/utils'
import { Minus, Plus, X, ShoppingBag, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function CartPage() {
    const {
        items,
        updateQuantity,
        removeItem,
        getTotalPrice,
        clearCart
    } = useCartStore()

    const totalPrice = getTotalPrice()
    const shipping = totalPrice >= 5000 ? 0 : totalPrice >= 2000 ? 100 : 200
    const tax = Math.round(totalPrice * 0.18) // 18% GST
    const finalTotal = totalPrice + shipping + tax

    if (items.length === 0) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <ShoppingBag className="mx-auto h-24 w-24 text-gray-300 mb-6" />
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">
                            Your cart is empty
                        </h1>
                        <p className="text-lg text-gray-600 mb-8">
                            Looks like you haven't added any items to your cart yet.
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-5 w-5" />
                            Continue Shopping
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
                    <p className="text-gray-600 mt-2">
                        {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2">
                        <div className="bg-white rounded-lg shadow-sm">
                            <div className="p-6 border-b">
                                <div className="flex justify-between items-center">
                                    <h2 className="text-lg font-semibold">Cart Items</h2>
                                    <button
                                        onClick={clearCart}
                                        className="text-red-600 hover:text-red-700 text-sm font-medium"
                                    >
                                        Clear Cart
                                    </button>
                                </div>
                            </div>

                            <div className="divide-y">
                                {items.map((item) => (
                                    <div key={item.id} className="p-6">
                                        <div className="flex items-center space-x-4">
                                            <div className="relative w-20 h-20 flex-shrink-0">
                                                <div className="absolute inset-0 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg" />
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <span className="text-gray-600 font-medium text-sm">
                                                        {item.name.charAt(0)}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-lg font-medium text-gray-900 truncate">
                                                    {item.name}
                                                </h3>
                                                <p className="text-sm text-gray-500">
                                                    {formatPrice(item.price)} each
                                                </p>
                                            </div>

                                            <div className="flex items-center space-x-3">
                                                <div className="flex items-center border border-gray-300 rounded-lg">
                                                    <button
                                                        onClick={() => updateQuantity(
                                                            item.productId,
                                                            item.variantId,
                                                            item.quantity - 1
                                                        )}
                                                        className="p-2 hover:bg-gray-100 rounded-l-lg"
                                                    >
                                                        <Minus className="h-4 w-4" />
                                                    </button>
                                                    <span className="px-4 py-2 text-sm font-medium min-w-[3rem] text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(
                                                            item.productId,
                                                            item.variantId,
                                                            item.quantity + 1
                                                        )}
                                                        className="p-2 hover:bg-gray-100 rounded-r-lg"
                                                    >
                                                        <Plus className="h-4 w-4" />
                                                    </button>
                                                </div>

                                                <div className="text-right min-w-[6rem]">
                                                    <p className="text-lg font-semibold text-gray-900">
                                                        {formatPrice(item.price * item.quantity)}
                                                    </p>
                                                </div>

                                                <button
                                                    onClick={() => removeItem(item.productId, item.variantId)}
                                                    className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-lg shadow-sm sticky top-8">
                            <div className="p-6">
                                <h2 className="text-lg font-semibold mb-4">Order Summary</h2>

                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="font-medium">{formatPrice(totalPrice)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="font-medium">
                                            {shipping === 0 ? 'Free' : formatPrice(shipping)}
                                        </span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax (GST)</span>
                                        <span className="font-medium">{formatPrice(tax)}</span>
                                    </div>

                                    <div className="border-t pt-3">
                                        <div className="flex justify-between">
                                            <span className="text-lg font-semibold">Total</span>
                                            <span className="text-lg font-semibold">{formatPrice(finalTotal)}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-3">
                                    <Link
                                        href="/checkout"
                                        className="block w-full bg-blue-600 text-white text-center py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                                    >
                                        Proceed to Checkout
                                    </Link>

                                    <Link
                                        href="/"
                                        className="block w-full bg-gray-100 text-gray-900 text-center py-3 rounded-lg hover:bg-gray-200 transition-colors font-semibold"
                                    >
                                        Continue Shopping
                                    </Link>
                                </div>

                                {shipping > 0 && (
                                    <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                                        <p className="text-sm text-blue-800">
                                            Add {formatPrice(5000 - totalPrice)} more for free shipping!
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
