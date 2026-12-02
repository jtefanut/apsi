'use client'
import { useStore } from '@/lib/store'
import {
  User,
  Package,
  CreditCard,
  Headphones,
  TrendingUp,
  DollarSign,
  Clock,
  FileText,
  ShoppingCart,
} from 'lucide-react'

const statCards = [
  {
    title: 'Clienți activi',
    value: '12',
    icon: User,
    change: '+12%',
    color: 'text-slate-900',
  },
  {
    title: 'Comenzi asteptare',
    value: '3',
    icon: Package,
    change: '+2',
    color: 'text-amber-600',
  },
  {
    title: 'Facturi neachitate',
    value: '8',
    icon: FileTextIcon,
    change: '-3',
    color: 'text-red-600',
  },
  {
    title: 'Venituri lunare (MRR)',
    value: '2.450 RON',
    icon: DollarSign,
    change: '+8%',
    color: 'text-green-600',
  },
  {
    title: 'Servicii active',
    value: '24',
    icon: Package,
    change: '+5',
    color: 'text-blue-600',
  },
  {
    title: 'Tichete deschise',
    value: '6',
    icon: Headphones,
    change: '-1',
    color: 'text-purple-600',
  },
]

function FileTextIcon({ className }: { className?: string }) {
  return <FileText className={className} />
}

export default function DashboardPage() {
  const { clients, orders, invoices, payments, tickets, services } = useStore()

  const totalRevenue = payments.reduce(
    (sum, p) => (p.status === 'completed' ? sum + p.amount : sum),
    0
  )
  const pendingOrders = orders.filter((o) => o.status === 'pending').length
  const unpaidInvoices = invoices.filter(
    (i) => i.status === 'unpaid' || i.status === 'overdue'
  ).length
  const openTickets = tickets.filter(
    (t) => t.status === 'open' || t.status === 'in_progress'
  ).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">
            Panoul de control
          </h1>
          <p className="text-slate-500">Vizualizare generală a activității companiei</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800">
            Export rapoarte
          </button>
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div
              key={card.title}
              className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{card.title}</p>
                  <p className="text-2xl font-bold text-slate-900">{card.value}</p>
                  <p className="text-xs text-green-600">{card.change} vs luna trecută</p>
                </div>
                <div className="p-2 rounded-lg bg-slate-100">
                  <Icon size={20} className={card.color} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Quick actions */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Acțiuni rapide</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            <User className="w-4 h-4" /> Nou client
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            <ShoppingCart className="w-4 h-4" /> Nou comandă
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            <CreditCard className="w-4 h-4" /> Registrează plată
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm text-slate-700 hover:bg-slate-100">
            <Headphones className="w-4 h-4" /> Nuou tichet
          </button>
        </div>
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Activitate recentă</h2>
          <div className="space-y-3">
            {[
              { user: 'Administrator', action: 'Comandă EHMS-2026-003 confirmată', time: '2 ore în urmă' },
              { user: 'Sistem', action: 'Serviciu SRV-2026-001 provisionat (VPS)', time: '5 ore în urmă' },
              { user: 'Administrator', action: 'Factură F-2026-002 emisă', time: '1 zi în urmă' },
              { user: 'Client', action: 'Tichet TK-2026-002 deschis', time: '2 zile în urmă' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 text-xs font-bold">
                  {i + 1}
                </div>
                <div>
                  <p className="text-sm text-slate-900">{item.action}</p>
                  <p className="text-xs text-slate-400">{item.user} • {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Stare comenzi</h2>
          <div className="space-y-3">
            {['pending', 'confirmed', 'processing', 'completed'].map((status) => {
              const count = orders.filter((o) => o.status === status).length
              const label: Record<string, string> = {
                pending: 'În așteptare',
                confirmed: 'Confirmate',
                processing: 'În procesare',
                completed: 'Completate',
              }
              const color: Record<string, string> = {
                pending: 'bg-amber-100 text-amber-700',
                confirmed: 'bg-blue-100 text-blue-700',
                processing: 'bg-purple-100 text-purple-700',
                completed: 'bg-green-100 text-green-700',
              }
              return (
                <div key={status} className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">{label[status]}</span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${color[status]}`}>
                    {count}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
