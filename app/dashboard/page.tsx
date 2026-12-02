'use client'
import { useStore } from '@/lib/store'
import { User, Package, FileText, CreditCard, Headphones, TrendingUp, DollarSign } from 'lucide-react'

const statCards = [
  { title: 'Clienți activi', value: '12', icon: User, change: '+12%', color: 'text-slate-900' },
  { title: 'Comenzi așteptare', value: '3', icon: Package, change: '+2', color: 'text-amber-600' },
  { title: 'Facturi neachitate', value: '8', icon: FileText, change: '-3', color: 'text-red-600' },
  { title: 'Venituri lunare', value: '2.450 RON', icon: DollarSign, change: '+8%', color: 'text-green-600' },
]

export default function DashboardPage() {
  const { orders, invoices, payments, tickets } = useStore()

  const totalRevenue = payments.reduce(
    (s, p) => (p.status === 'completed' ? s + p.amount : s),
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
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div>
          <h1 className="font-serif font-bold text-xl text-slate-900">Panou de control</h1>
          <p className="text-slate-500 text-xs">Vizualizare generală a activității companiei</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-medium text-slate-500 uppercase">{card.title}</p>
                  <p className="text-lg font-bold text-slate-900">{card.value}</p>
                  <p className="text-[10px] text-green-600">{card.change} vs luna trecută</p>
                </div>
                <div className="p-1.5 rounded-md bg-slate-50">
                  <Icon size={14} className={card.color} />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white p-3.5 rounded-lg border border-slate-200 shadow-sm">
          <h2 className="text-[10px] font-semibold text-slate-700 uppercase mb-3">Activitate recentă</h2>
          <div className="space-y-2.5">
            {[
              { user: 'Administrator', action: 'Comandă EHMS-2026-003 confirmată', time: '2 ore în urmă' },
              { user: 'Sistem', action: 'Serviciu SRV-2026-001 provisionat (VPS)', time: '5 ore în urmă' },
              { user: 'Administrator', action: 'Factură F-2026-002 emisă', time: '1 zi în urmă' },
              { user: 'Client', action: 'Tichet TK-2026-002 deschis', time: '2 zile în urmă' },
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-900">
                  {i + 1}
                </div>
                <div>
                  <p className="text-xs text-slate-900 font-medium">{item.action}</p>
                  <p className="text-[10px] text-slate-400">{item.user} • {item.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-sm">
          <h2 className="text-[10px] font-semibold text-slate-700 uppercase mb-3">Stare comenzi</h2>
          <div className="space-y-2">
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
                <div key={status} className="flex items-center justify-between text-xs">
                  <span className="text-slate-600">{label[status]}</span>
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${color[status]}`}>
                    {count}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        <div className="bg-white p-3.5 rounded-lg border border-slate-200 shadow-sm">
          <h2 className="text-[10px] font-semibold text-slate-700 uppercase mb-3">Indicatori rapidi</h2>
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">Încasat total</span>
              <span className="text-xs font-bold text-slate-900">{totalRevenue.toFixed(2)} RON</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">Comenzi așteptare</span>
              <span className="text-xs font-bold text-slate-900">{pendingOrders}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">Facturi neachitate</span>
              <span className="text-xs font-bold text-slate-900">{unpaidInvoices}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-600">Tichete deschise</span>
              <span className="text-xs font-bold text-slate-900">{openTickets}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
