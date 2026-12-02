'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  LayoutDashboard,
  Users,
  Package,
  ShoppingCart,
  FileText,
  CreditCard,
  Headphones,
  Server,
  Building2,
  BarChart3,
  Menu,
  X,
} from 'lucide-react'

import './globals.css'

const NAV_ITEMS = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Clienți', href: '/clients', icon: Users },
  { name: 'Produse', href: '/products', icon: Package },
  { name: 'Comenzi', href: '/orders', icon: ShoppingCart },
  { name: 'Facturi', href: '/invoices', icon: FileText },
  { name: 'Plăți', href: '/payments', icon: CreditCard },
  { name: 'Servicii', href: '/services', icon: Server },
  { name: 'Tichete Suport', href: '/tickets', icon: Headphones },
  { name: 'Furnizori', href: '/suppliers', icon: Building2 },
  { name: 'Rapoarte', href: '/reports', icon: BarChart3 },
]

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <html lang="ro">
      <body className="bg-slate-50 text-slate-900 antialiased">
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        <aside className="fixed left-0 top-0 h-full w-64 bg-white border-r border-slate-200 z-30 transform -translate-x-full transition-transform duration-200 md:translate-x-0 md:relative md:static md:z-auto">
          <div className="flex items-center justify-between h-16 px-6 border-b border-slate-200">
            <Link href="/" className="font-serif font-bold text-xl tracking-tight">
              EHMS
            </Link>
            <button
              className="md:hidden p-2 text-slate-500 hover:text-slate-900"
              onClick={() => setSidebarOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          <nav className="p-4 space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                >
                  <Icon size={18} />
                  {item.name}
                </Link>
              )
            })}
          </nav>
        </aside>

        <div className="md:hidden fixed left-0 top-0 h-16 px-4 z-40">
          <button
            onClick={() => setSidebarOpen(true)}
            className="p-2 text-slate-500 hover:text-slate-900"
          >
            <Menu size={20} />
          </button>
        </div>

        <div className={`md:pl-64 min-h-screen`}>
          <header className="sticky top-0 z-20 bg-white/80 backdrop-blur border-b border-slate-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="font-serif font-bold text-xl text-slate-900">
                  EHMS — Eloquence Hosting Management
                </h1>
                <p className="text-sm text-slate-500">
                  Panoul de control
                </p>
              </div>
            </div>
          </header>

          <main className="p-6">{children}</main>
        </div>
      </body>
    </html>
  )
}
