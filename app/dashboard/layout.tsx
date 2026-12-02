'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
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
  LogOut,
  Menu,
  X,
} from 'lucide-react'

const NAV_ITEMS = [
  { name: 'Panou de control', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Clienți', href: '/dashboard/clients', icon: Users },
  { name: 'Produse', href: '/dashboard/products', icon: Package },
  { name: 'Comenzi', href: '/dashboard/orders', icon: ShoppingCart },
  { name: 'Facturi', href: '/dashboard/invoices', icon: FileText },
  { name: 'Plăți', href: '/dashboard/payments', icon: CreditCard },
  { name: 'Servicii', href: '/dashboard/services', icon: Server },
  { name: 'Tichete asistență', href: '/dashboard/tickets', icon: Headphones },
  { name: 'Furnizori', href: '/dashboard/suppliers', icon: Building2 },
  { name: 'Rapoarte', href: '/dashboard/reports', icon: BarChart3 },
]

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Sidebar desktop: fix, 272px, 100vh */}
      <aside
        className="fixed left-0 top-0 h-screen w-[272px] bg-white border-r border-slate-200 z-30 transform -translate-x-full transition-transform duration-200 md:translate-x-0 md:relative md:static md:z-auto min-w-[272px]"
      >
        <div className="flex items-center justify-between h-14 px-4 border-b border-slate-200 flex-shrink-0">
          <Link href="/dashboard" className="font-serif font-bold text-lg tracking-tight">
            EHMS
          </Link>
          <button
            className="md:hidden p-2 text-slate-500 hover:text-slate-900"
            onClick={() => setSidebarOpen(false)}
          >
            <X size={18} />
          </button>
        </div>

        <nav className="p-2 space-y-0.5 flex-shrink-0">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-slate-100 text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon size={16} />
                {item.name}
              </Link>
            )
          })}
        </nav>

        <div className="absolute bottom-0 w-full p-3 border-t border-slate-200 bg-white flex-shrink-0">
          <button
            onClick={() => {}}
            className="flex w-full items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} />
            Deconectare
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content area: starts immediately under header, right of sidebar */}
      <div className="relative z-10 min-w-0 flex-1 md:ml-[272px]">
        {/* Header: positioned immediately at top of main content */}
        <header className="sticky top-0 z-20 flex-shrink-0 border-b border-slate-200 bg-white/80 backdrop-blur px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <Link href="/dashboard" className="font-serif font-bold text-lg tracking-tight">
                EHMS
              </Link>
              <p className="text-[10px] text-slate-500 leading-none">Panou de control</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[9px] font-semibold">
                A
              </span>
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0 overflow-y-auto p-4">
          {children}
        </main>
      </div>

      {/* Mobile hamburger toggle */}
      <div className="md:hidden fixed left-0 top-0 h-[4rem] px-3 z-40 flex-shrink-0">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-500 hover:text-slate-900"
        >
          <Menu size={20} />
        </button>
      </div>
    </div>
  )
}
