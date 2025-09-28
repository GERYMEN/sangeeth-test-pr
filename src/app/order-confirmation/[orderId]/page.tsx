'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { formatPrice, formatDate } from '@/lib/utils'
import { CheckCircle, Package, Truck, Home, Download } from 'lucide-react'
import Link from 'next/link'

interface OrderItem {
    id: string
    productId: string
    name: string
    price: number
    quantity: number
    image: string
}

interface Order {
    id: string
    orderNumber: string
    status: string
    totalAmount: number
    subtotal: number
    taxAmount: number
    shippingAmount: number
    shippingAddress: {
        fullName: string
        email: string
        phone: string
        address: string
        city: string
        state: string
        pincode: string
        country: string
    }
    items: OrderItem[]
    createdAt: string
    estimatedDelivery: string
}

export default function OrderConfirmationPage() {
    const params = useParams()
    const [order, setOrder] = useState<Order | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const response = await fetch(`/api/orders/${params.orderId}`)
                if (response.ok) {
                    const orderData = await response.json()
                    setOrder(orderData)
                }
            } catch (error) {
                console.error('Error fetching order:', error)
            } finally {
                setLoading(false)
            }
        }

        if (params.orderId) {
            fetchOrder()
        }
    }, [params.orderId])

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                        <p className="mt-4 text-gray-600">Loading order details...</p>
                    </div>
                </div>
            </div>
        )
    }

    if (!order) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900 mb-4">Order Not Found</h1>
                        <p className="text-lg text-gray-600 mb-8">
                            The order you're looking for doesn't exist or you don't have permission to view it.
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Go Home
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Success Message */}
                <div className="text-center mb-8">
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                        <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Order Confirmed!
                    </h1>
                    <p className="text-lg text-gray-600">
                        Thank you for your purchase. Your order has been successfully placed.
                    </p>
                </div>

                {/* Order Details */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b">
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-xl font-semibold text-gray-900">
                                    Order #{order.orderNumber}
                                </h2>
                                <p className="text-gray-600 mt-1">
                                    Placed on {formatDate(new Date(order.createdAt))}
                                </p>
                            </div>
                            <div className="text-right">
                                <p className="text-2xl font-bold text-gray-900">
                                    {formatPrice(order.totalAmount)}
                                </p>
                                <p className="text-sm text-gray-600">Total Amount</p>
                            </div>
                        </div>
                    </div>

                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Shipping Address */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                    Shipping Address
                                </h3>
                                <div className="text-gray-600">
                                    <p className="font-medium">{order.shippingAddress.fullName}</p>
                                    <p>{order.shippingAddress.address}</p>
                                    <p>
                                        {order.shippingAddress.city}, {order.shippingAddress.state} - {order.shippingAddress.pincode}
                                    </p>
                                    <p>{order.shippingAddress.country}</p>
                                    <p className="mt-2">Phone: {order.shippingAddress.phone}</p>
                                    <p>Email: {order.shippingAddress.email}</p>
                                </div>
                            </div>

                            {/* Order Status */}
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                                    Order Status
                                </h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <CheckCircle className="h-5 w-5 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Order Confirmed</p>
                                            <p className="text-sm text-gray-600">Your order has been received</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                                            <Package className="h-5 w-5 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">Processing</p>
                                            <p className="text-sm text-gray-600">Preparing your order</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                                            <Truck className="h-5 w-5 text-gray-400" />
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-500">Shipped</p>
                                            <p className="text-sm text-gray-500">Estimated delivery: {order.estimatedDelivery}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold text-gray-900">Order Items</h2>
                    </div>

                    <div className="divide-y">
                        {order.items.map((item) => (
                            <div key={item.id} className="p-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                                        <span className="text-gray-600 font-medium">
                                            {item.name.charAt(0)}
                                        </span>
                                    </div>

                                    <div className="flex-1">
                                        <h3 className="font-medium text-gray-900">{item.name}</h3>
                                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                        <p className="text-sm text-gray-600">
                                            {formatPrice(item.price)} each
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b">
                        <h2 className="text-xl font-semibold text-gray-900">Order Summary</h2>
                    </div>

                    <div className="p-6">
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600">Subtotal</span>
                                <span className="font-medium">{formatPrice(order.subtotal)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-600">Shipping</span>
                                <span className="font-medium">
                                    {order.shippingAmount === 0 ? 'Free' : formatPrice(order.shippingAmount)}
                                </span>
                            </div>

                            <div className="flex justify-between">
                                <span className="text-gray-600">Tax (GST)</span>
                                <span className="font-medium">{formatPrice(order.taxAmount)}</span>
                            </div>

                            <div className="border-t pt-3">
                                <div className="flex justify-between">
                                    <span className="text-lg font-semibold">Total</span>
                                    <span className="text-lg font-semibold">{formatPrice(order.totalAmount)}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/account/orders"
                        className="inline-flex items-center justify-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        <Package className="mr-2 h-5 w-5" />
                        View All Orders
                    </Link>

                    <button className="inline-flex items-center justify-center px-6 py-3 bg-gray-100 text-gray-900 font-semibold rounded-lg hover:bg-gray-200 transition-colors">
                        <Download className="mr-2 h-5 w-5" />
                        Download Invoice
                    </button>

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                    >
                        <Home className="mr-2 h-5 w-5" />
                        Continue Shopping
                    </Link>
                </div>

                {/* Support Information */}
                <div className="mt-12 text-center">
                    <div className="bg-blue-50 rounded-lg p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Need Help?
                        </h3>
                        <p className="text-gray-600 mb-4">
                            If you have any questions about your order, please don't hesitate to contact us.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <a
                                href="tel:+919876543210"
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Call: +91 98765 43210
                            </a>
                            <a
                                href="mailto:support@livincraft.com"
                                className="text-blue-600 hover:text-blue-700 font-medium"
                            >
                                Email: support@livincraft.com
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
