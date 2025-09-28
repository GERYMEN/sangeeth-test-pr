'use client'

import Link from 'next/link'
import { ArrowRight, Star, Truck, Shield, Headphones } from 'lucide-react'

export function HeroSection() {
    return (
        <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                                Transform Your Space with
                                <span className="block text-yellow-300">Premium Interiors</span>
                            </h1>
                            <p className="text-xl text-blue-100 max-w-lg">
                                Discover our exclusive collection of modular furniture designed to
                                elevate your home with style, functionality, and unmatched quality.
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                href="/category/tv-units"
                                className="inline-flex items-center justify-center px-8 py-4 bg-yellow-400 text-blue-900 font-semibold rounded-lg hover:bg-yellow-300 transition-colors"
                            >
                                Shop Now
                                <ArrowRight className="ml-2 h-5 w-5" />
                            </Link>
                            <Link
                                href="/about"
                                className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                                    <Truck className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Free Shipping</h3>
                                    <p className="text-sm text-blue-100">On orders above ₹5,000</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                                    <Shield className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">Quality Guarantee</h3>
                                    <p className="text-sm text-blue-100">Premium materials</p>
                                </div>
                            </div>

                            <div className="flex items-center space-x-3">
                                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                                    <Headphones className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">24/7 Support</h3>
                                    <p className="text-sm text-blue-100">Expert assistance</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="text-center space-y-4">
                                    <div className="w-32 h-32 bg-white bg-opacity-20 rounded-full flex items-center justify-center mx-auto">
                                        <Star className="h-16 w-16 text-yellow-300" />
                                    </div>
                                    <h3 className="text-2xl font-bold">Premium Quality</h3>
                                    <p className="text-blue-100">Crafted with precision</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
