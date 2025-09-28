import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const categories = [
    {
        name: 'TV Units',
        slug: 'tv-units',
        description: 'Modern entertainment centers',
        image: '/images/categories/tv-units.jpg',
        count: 24,
    },
    {
        name: 'Wardrobes',
        slug: 'wardrobes',
        description: 'Spacious storage solutions',
        image: '/images/categories/wardrobes.jpg',
        count: 18,
    },
    {
        name: 'Kitchen Modules',
        slug: 'kitchen-modules',
        description: 'Complete kitchen solutions',
        image: '/images/categories/kitchen.jpg',
        count: 32,
    },
    {
        name: 'Bathroom Vanities',
        slug: 'bathroom-vanities',
        description: 'Elegant bathroom storage',
        image: '/images/categories/bathroom.jpg',
        count: 15,
    },
    {
        name: 'Study Tables',
        slug: 'study-tables',
        description: 'Productive workspace',
        image: '/images/categories/study.jpg',
        count: 22,
    },
    {
        name: 'Dining Sets',
        slug: 'dining-sets',
        description: 'Family dining solutions',
        image: '/images/categories/dining.jpg',
        count: 16,
    },
    {
        name: 'Storage Solutions',
        slug: 'storage-solutions',
        description: 'Smart storage options',
        image: '/images/categories/storage.jpg',
        count: 28,
    },
    {
        name: 'Custom Modules',
        slug: 'custom-modules',
        description: 'Tailored to your needs',
        image: '/images/categories/custom.jpg',
        count: 12,
    },
]

export function CategoriesGrid() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Shop by Category
                    </h2>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Explore our comprehensive range of modular furniture designed to
                        transform every corner of your home
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {categories.map((category) => (
                        <Link
                            key={category.slug}
                            href={`/category/${category.slug}`}
                            className="group bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden"
                        >
                            <div className="relative h-48 overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-100 to-blue-200" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-center space-y-2">
                                        <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                                            <span className="text-white font-bold text-lg">
                                                {category.name.charAt(0)}
                                            </span>
                                        </div>
                                        <h3 className="text-lg font-semibold text-gray-900">
                                            {category.name}
                                        </h3>
                                    </div>
                                </div>
                                <div className="absolute top-4 right-4 bg-white bg-opacity-90 px-2 py-1 rounded-full text-sm font-medium text-gray-700">
                                    {category.count} items
                                </div>
                            </div>

                            <div className="p-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                                    {category.name}
                                </h3>
                                <p className="text-gray-600 text-sm mb-4">
                                    {category.description}
                                </p>
                                <div className="flex items-center text-blue-600 font-medium text-sm group-hover:translate-x-1 transition-transform">
                                    <span>Explore Collection</span>
                                    <ArrowRight className="ml-1 h-4 w-4" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                <div className="text-center mt-12">
                    <Link
                        href="/categories"
                        className="inline-flex items-center px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors"
                    >
                        View All Categories
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    )
}
