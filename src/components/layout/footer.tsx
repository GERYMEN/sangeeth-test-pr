import Link from 'next/link'
import { Package, Mail, Phone, MapPin } from 'lucide-react'

const footerLinks = {
    company: [
        { name: 'About Us', href: '/about' },
        { name: 'Our Story', href: '/our-story' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
    ],
    customer: [
        { name: 'Contact Us', href: '/contact' },
        { name: 'Help Center', href: '/help' },
        { name: 'Shipping Info', href: '/shipping' },
        { name: 'Returns', href: '/returns' },
    ],
    legal: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Cookie Policy', href: '/cookies' },
        { name: 'Refund Policy', href: '/refund' },
    ],
}

export function Footer() {
    return (
        <footer className="bg-gray-900 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <Package className="h-8 w-8 text-blue-400" />
                            <span className="ml-2 text-2xl font-bold">LivinCraft</span>
                        </div>
                        <p className="text-gray-300 text-sm">
                            Your trusted partner for premium modular interior solutions.
                            Transform your space with our innovative designs and quality craftsmanship.
                        </p>
                        <div className="space-y-2">
                            <div className="flex items-center text-sm text-gray-300">
                                <Phone className="h-4 w-4 mr-2" />
                                <span>+91 98765 43210</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                                <Mail className="h-4 w-4 mr-2" />
                                <span>info@livincraft.com</span>
                            </div>
                            <div className="flex items-center text-sm text-gray-300">
                                <MapPin className="h-4 w-4 mr-2" />
                                <span>Mumbai, Maharashtra, India</span>
                            </div>
                        </div>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
                        <ul className="space-y-2">
                            {footerLinks.customer.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Legal</h3>
                        <ul className="space-y-2">
                            {footerLinks.legal.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-gray-300 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-8 pt-8">
                    <div className="flex flex-col md:flex-row justify-between items-center">
                        <p className="text-gray-400 text-sm">
                            © 2024 LivinCraft Interior. All rights reserved.
                        </p>
                        <div className="flex space-x-6 mt-4 md:mt-0">
                            <Link href="/privacy" className="text-gray-400 hover:text-white text-sm">
                                Privacy
                            </Link>
                            <Link href="/terms" className="text-gray-400 hover:text-white text-sm">
                                Terms
                            </Link>
                            <Link href="/cookies" className="text-gray-400 hover:text-white text-sm">
                                Cookies
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}
