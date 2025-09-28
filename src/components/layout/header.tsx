'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useSession, signOut } from 'next-auth/react'
import { useCartStore } from '@/store/cart-store'
import { useAuthStore } from '@/store/auth-store'
import {
    ShoppingCart,
    User,
    Search,
    Menu,
    X,
    Heart,
    Package
} from 'lucide-react'
import { cn } from '@/lib/utils'

const categories = [
    { name: 'TV Units', href: '/category/tv-units' },
    { name: 'Wardrobes', href: '/category/wardrobes' },
    { name: 'Kitchen Modules', href: '/category/kitchen-modules' },
    { name: 'Bathroom Vanities', href: '/category/bathroom-vanities' },
    { name: 'Study Tables', href: '/category/study-tables' },
    { name: 'Dining Sets', href: '/category/dining-sets' },
    { name: 'Storage Solutions', href: '/category/storage-solutions' },
    { name: 'Custom Modules', href: '/category/custom-modules' },
]

export function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const [isSearchOpen, setIsSearchOpen] = useState(false)
    const { data: session } = useSession()
    const { getTotalItems, toggleCart } = useCartStore()
    const { user } = useAuthStore()

    const totalItems = getTotalItems()

    return (
        <header className="bg-white shadow-sm border-b">
            {/* Top Bar */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center py-2 text-sm">
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-600">Free shipping on orders above ₹5,000</span>
                        </div>
                        <div className="flex items-center space-x-4">
                            {session?.user ? (
                                <div className="flex items-center space-x-4">
                                    <Link href="/account" className="text-gray-600 hover:text-gray-900">
                                        My Account
                                    </Link>
                                    <Link href="/account/orders" className="text-gray-600 hover:text-gray-900">
                                        Orders
                                    </Link>
                                    <button
                                        onClick={() => signOut()}
                                        className="text-gray-600 hover:text-gray-900"
                                    >
                                        Sign Out
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center space-x-4">
                                    <Link href="/auth/signin" className="text-gray-600 hover:text-gray-900">
                                        Sign In
                                    </Link>
                                    <Link href="/auth/signup" className="text-gray-600 hover:text-gray-900">
                                        Sign Up
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center py-4">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Package className="h-8 w-8 text-blue-600" />
                        <span className="ml-2 text-2xl font-bold text-gray-900">
                            LivinCraft
                        </span>
                    </Link>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-lg mx-8">
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <Search className="h-5 w-5 text-gray-400" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search for products..."
                                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>
                    </div>

                    {/* Right Side Icons */}
                    <div className="flex items-center space-x-4">
                        {/* Wishlist */}
                        <Link href="/wishlist" className="relative p-2 text-gray-600 hover:text-gray-900">
                            <Heart className="h-6 w-6" />
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-gray-600 hover:text-gray-900"
                        >
                            <ShoppingCart className="h-6 w-6" />
                            {totalItems > 0 && (
                                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {totalItems}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="md:hidden p-2 text-gray-600 hover:text-gray-900"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="hidden md:block border-t">
                    <div className="flex space-x-8 py-4">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>
                </nav>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden border-t bg-white">
                    <div className="px-4 py-2 space-y-1">
                        {categories.map((category) => (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="block px-3 py-2 text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {category.name}
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </header>
    )
}
