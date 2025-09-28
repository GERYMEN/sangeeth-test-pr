'use client'

import { useState, useEffect } from 'react'
import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { formatPrice, formatDate } from '@/lib/utils'
import {
    Package,
    Truck,
    CheckCircle,
    Clock,
    XCircle,
    Eye,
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
}

interface Order {
    id: string
    orderNumber: string
    status: string
    totalAmount: number
    items: OrderItem[]
    createdAt: string
    estimatedDelivery?: string
}

export default function OrdersPage() {
    const { data: session, status } = useSession()
    const router = useRouter()
    const [orders, setOrders] = useState<Order[]>([])
    const [loading, setLoading] = useState(true)
    const [activeTab, setActiveTab] = useState('all')

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/auth/signin')
            return
        }

        if (status === 'authenticated') {
            fetchOrders()
        }
    }, [status, router])

    const fetchOrders = async () => {
        try {
            const response = await fetch('/api/orders')
            if (response.ok) {
                const data = await response.json()
                setOrders(data.orders || [])
            }
        } catch (error) {
            console.error('Error fetching orders:', error)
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

    const filteredOrders = orders.filter(order => {
        if (activeTab === 'all') return true
        return order.status.toLowerCase() === activeTab
    })

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded w-1/4 mb-8"></div>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-lg shadow-sm p-6">
                                    <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
                    <p className="text-gray-600 mt-2">
                        Track and manage your orders
                    </p>
                </div>

                {/* Tabs */}
                <div className="mb-8">
                    <div className="border-b border-gray-200">
                        <nav className="-mb-px flex space-x-8">
                            {[
                                { id: 'all', label: 'All Orders', count: orders.length },
                                { id: 'pending', label: 'Pending', count: orders.filter(o => o.status.toLowerCase() === 'pending').length },
                                { id: 'processing', label: 'Processing', count: orders.filter(o => ['confirmed', 'processing'].includes(o.status.toLowerCase())).length },
                                { id: 'shipped', label: 'Shipped', count: orders.filter(o => o.status.toLowerCase() === 'shipped').length },
                                { id: 'delivered', label: 'Delivered', count: orders.filter(o => o.status.toLowerCase() === 'delivered').length },
                                { id: 'cancelled', label: 'Cancelled', count: orders.filter(o => o.status.toLowerCase() === 'cancelled').length },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`py-2 px-1 border-b-2 font-medium text-sm ${activeTab === tab.id
                                            ? 'border-blue-500 text-blue-600'
                                            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                        }`}
                                >
                                    {tab.label} ({tab.count})
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>

                {/* Orders List */}
                {filteredOrders.length === 0 ? (
                    <div className="text-center py-12">
                        <Package className="mx-auto h-24 w-24 text-gray-300 mb-6" />
                        <h3 className="text-lg font-medium text-gray-900 mb-2">
                            {activeTab === 'all' ? 'No orders yet' : `No ${activeTab} orders`}
                        </h3>
                        <p className="text-gray-600 mb-8">
                            {activeTab === 'all'
                                ? 'Start shopping to see your orders here.'
                                : `You don't have any ${activeTab} orders.`
                            }
                        </p>
                        <Link
                            href="/"
                            className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            Start Shopping
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {filteredOrders.map((order) => (
                            <div key={order.id} className="bg-white rounded-lg shadow-sm">
                                <div className="p-6 border-b border-gray-200">
                                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                        <div className="flex items-center space-x-4">
                                            <div className="flex items-center space-x-2">
                                                {getStatusIcon(order.status)}
                                                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                                                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                                </span>
                                            </div>
                                            <div>
                                                <h3 className="text-lg font-semibold text-gray-900">
                                                    Order #{order.orderNumber}
                                                </h3>
                                                <p className="text-sm text-gray-600">
                                                    Placed on {formatDate(new Date(order.createdAt))}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="mt-4 sm:mt-0 text-right">
                                            <p className="text-lg font-semibold text-gray-900">
                                                {formatPrice(order.totalAmount)}
                                            </p>
                                            <p className="text-sm text-gray-600">
                                                {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="space-y-4">
                                        {order.items.slice(0, 3).map((item) => (
                                            <div key={item.id} className="flex items-center space-x-4">
                                                <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                                                    <span className="text-gray-600 font-medium">
                                                        {item.name.charAt(0)}
                                                    </span>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <h4 className="font-medium text-gray-900 truncate">
                                                        {item.name}
                                                    </h4>
                                                    <p className="text-sm text-gray-600">
                                                        Qty: {item.quantity} × {formatPrice(item.price)}
                                                    </p>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-semibold text-gray-900">
                                                        {formatPrice(item.price * item.quantity)}
                                                    </p>
                                                </div>
                                            </div>
                                        ))}

                                        {order.items.length > 3 && (
                                            <p className="text-sm text-gray-600 text-center">
                                                +{order.items.length - 3} more items
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-6 flex flex-col sm:flex-row gap-3">
                                        <Link
                                            href={`/account/orders/${order.id}`}
                                            className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors text-center font-medium flex items-center justify-center space-x-2"
                                        >
                                            <Eye className="h-4 w-4" />
                                            <span>View Details</span>
                                        </Link>

                                        {order.status.toLowerCase() === 'delivered' && (
                                            <button className="flex-1 bg-gray-100 text-gray-900 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors font-medium flex items-center justify-center space-x-2">
                                                <RotateCcw className="h-4 w-4" />
                                                <span>Reorder</span>
                                            </button>
                                        )}

                                        {['pending', 'confirmed', 'processing'].includes(order.status.toLowerCase()) && (
                                            <button className="flex-1 bg-red-100 text-red-700 py-2 px-4 rounded-lg hover:bg-red-200 transition-colors font-medium">
                                                Cancel Order
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}
