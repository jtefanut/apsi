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
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar desktop */}
      <aside className="fixed left-0 top-0 h-full w-60 bg-white border-r border-slate-200 z-30 transform -translate-x-full transition-transform duration-200 md:translate-x-0 md:relative md:static md:z-auto">
        <div className="flex items-center justify-between h-14 px-4 border-b border-slate-200">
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

        <nav className="p-2 space-y-0.5">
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

        <div className="absolute bottom-0 w-full p-3 border-t border-slate-200 bg-white">
          <button
            onClick={() => {}}
            className="flex w-full items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium text-red-600 hover:bg-red-50 transition-colors"
          >
            <LogOut size={16} />
            Deconectare
          </button>
        </div>
      </aside>

      {/* Mobile toggle */}
      <div className="md:hidden fixed left-0 top-0 h-14 px-3 z-40">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-2 text-slate-500 hover:text-slate-900"
        >
          <Menu size={20} />
        </button>
      </div>

      <div className="md:pl-60 min-h-screen">
        <main className="p-4">{children}</main>
      </div>
    </div>
  )
}
