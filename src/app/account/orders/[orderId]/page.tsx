'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { formatPrice, formatDate } from '@/lib/utils'
import {
    Package,
    Truck,
    CheckCircle,
    Clock,
    XCircle,
    ArrowLeft,
    Download,
    RotateCcw
} from 'lucide-react'
import Link from 'next/link'

interface OrderItem {
    id: string
    productId: string
    name: string
    price: number
    quantity: number
    image: string
    status: string
}

interface OrderStatusHistory {
    id: string
    status: string
    description: string
    createdAt: string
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
    statusHistory: OrderStatusHistory[]
    createdAt: string
    estimatedDelivery?: string
}

export default function OrderDetailPage() {
    const params = useParams()
    const { data: session, status } = useSession()
    const router = useRouter()
    const [order, setOrder] = useState<Order | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin')
            return
        }

        if (status === 'authenticated' && params.orderId) {
            fetchOrder()
        }
    }, [status, params.orderId, router])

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

    const getStatusIcon = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return <Clock className="h-5 w-5 text-yellow-500" />
            case 'confirmed':
            case 'processing':
                return <Package className="h-5 w-5 text-blue-500" />
            case 'shipped':
                return <Truck className="h-5 w-5 text-purple-500" />
            case 'delivered':
                return <CheckCircle className="h-5 w-5 text-green-500" />
            case 'cancelled':
                return <XCircle className="h-5 w-5 text-red-500" />
            default:
                return <Clock className="h-5 w-5 text-gray-500" />
        }
    }

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'pending':
                return 'bg-yellow-100 text-yellow-800'
            case 'confirmed':
            case 'processing':
                return 'bg-blue-100 text-blue-800'
            case 'shipped':
                return 'bg-purple-100 text-purple-800'
            case 'delivered':
                return 'bg-green-100 text-green-800'
            case 'cancelled':
                return 'bg-red-100 text-red-800'
            default:
                return 'bg-gray-100 text-gray-800'
        }
    }

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
                        <div className="bg-white rounded-lg shadow-sm p-6">
                            <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                            <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                        </div>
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
                            href="/account/orders"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            <ArrowLeft className="mr-2 h-5 w-5" />
                            Back to Orders
                        </Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-8">
                    <Link
                        href="/account/orders"
                        className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-4"
                    >
                        <ArrowLeft className="mr-2 h-5 w-5" />
                        Back to Orders
                    </Link>
                    <h1 className="text-3xl font-bold text-gray-900">Order Details</h1>
                </div>

                {/* Order Status */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-2">
                                    {getStatusIcon(order.status)}
                                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status)}`}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                    </span>
                                </div>
                                <div>
                                    <h2 className="text-xl font-semibold text-gray-900">
                                        Order #{order.orderNumber}
                                    </h2>
                                    <p className="text-sm text-gray-600">
                                        Placed on {formatDate(new Date(order.createdAt))}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 sm:mt-0 text-right">
                                <p className="text-2xl font-bold text-gray-900">
                                    {formatPrice(order.totalAmount)}
                                </p>
                                <p className="text-sm text-gray-600">
                                    {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Status Timeline */}
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Status</h3>
                        <div className="space-y-4">
                            {order.statusHistory.map((status, index) => (
                                <div key={status.id} className="flex items-start space-x-3">
                                    <div className="flex-shrink-0">
                                        {getStatusIcon(status.status)}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-gray-900">
                                            {status.status.charAt(0).toUpperCase() + status.status.slice(1)}
                                        </p>
                                        {status.description && (
                                            <p className="text-sm text-gray-600">{status.description}</p>
                                        )}
                                        <p className="text-xs text-gray-500">
                                            {formatDate(new Date(status.createdAt))}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Items */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Order Items</h3>
                    </div>

                    <div className="divide-y">
                        {order.items.map((item) => (
                            <div key={item.id} className="p-6">
                                <div className="flex items-center space-x-4">
                                    <div className="w-20 h-20 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <span className="text-gray-600 font-medium">
                                            {item.name.charAt(0)}
                                        </span>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <h4 className="font-medium text-gray-900">{item.name}</h4>
                                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                                        <p className="text-sm text-gray-600">Price: {formatPrice(item.price)} each</p>
                                    </div>

                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">
                                            {formatPrice(item.price * item.quantity)}
                                        </p>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                                            {item.status}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Shipping Information */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Shipping Information</h3>
                    </div>

                    <div className="p-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <h4 className="font-medium text-gray-900 mb-2">Delivery Address</h4>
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

                            <div>
                                <h4 className="font-medium text-gray-900 mb-2">Delivery Information</h4>
                                <div className="text-gray-600">
                                    <p>Standard Delivery</p>
                                    {order.estimatedDelivery && (
                                        <p>Estimated Delivery: {formatDate(new Date(order.estimatedDelivery))}</p>
                                    )}
                                    <p>Tracking: Not available yet</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white rounded-lg shadow-sm mb-8">
                    <div className="p-6 border-b border-gray-200">
                        <h3 className="text-lg font-semibold text-gray-900">Order Summary</h3>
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
                <div className="flex flex-col sm:flex-row gap-4">
                    <button className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center justify-center space-x-2">
                        <Download className="h-5 w-5" />
                        <span>Download Invoice</span>
                    </button>

                    {order.status.toLowerCase() === 'delivered' && (
                        <button className="flex-1 bg-gray-100 text-gray-900 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center space-x-2">
                            <RotateCcw className="h-5 w-5" />
                            <span>Reorder</span>
                        </button>
                    )}

                    {['pending', 'confirmed', 'processing'].includes(order.status.toLowerCase()) && (
                        <button className="flex-1 bg-red-100 text-red-700 py-3 px-6 rounded-lg hover:bg-red-200 transition-colors font-medium">
                            Cancel Order
                        </button>
                    )}
                </div>
            </div>
        </div>
    )
}
