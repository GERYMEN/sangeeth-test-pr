'use client'

import { SessionProvider } from 'next-auth/react'
import { Header } from './header'
import { Footer } from './footer'
import { CartSidebar } from '@/components/cart/cart-sidebar'

interface MainLayoutProps {
    children: React.ReactNode
}

export function MainLayout({ children }: MainLayoutProps) {
    return (
        <SessionProvider>
            <div className="min-h-screen flex flex-col">
                <Header />
                <main className="flex-1">
                    {children}
                </main>
                <Footer />
                <CartSidebar />
            </div>
        </SessionProvider>
    )
}
