'use client'
import { useStore } from '@/lib/store'
import { BarChart3, TrendingUp, DollarSign, Clock, Users, AlertTriangle } from 'lucide-react'

export default function ReportsPage() {
  const { orders, invoices, payments, clients } = useStore()

  const totalRevenue = payments.reduce((s, p) => p.status === 'completed' ? s + p.amount : s, 0)
  const totalInvoiced = invoices.reduce((s, i) => s + i.total, 0)
  const unpaidAmount = invoices.filter(i => i.status === 'unpaid' || i.status === 'overdue').reduce((s, i) => s + i.total, 0)
  const paidInvoices = invoices.filter(i => i.status === 'paid').length
  const paymentRate = invoices.length > 0 ? Math.round((paidInvoices / invoices.length) * 100) : 0
  const avgOrderValue = orders.length > 0 ? (orders.reduce((s, o) => s + o.total, 0) / orders.length).toFixed(2) : '0'
  const mrr = totalRevenue // Simplificat: venituri lunare

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-bold text-2xl text-slate-900">Rapoarte economico-finanțare</h1>
        <p className="text-slate-500">Indicatori de afacere și performanță financiară</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <IndicatorCard
          title="Cifra de afacere (total inkasat)"
          value={`${totalRevenue.toFixed(2)} RON`}
          trend="+12% vs luna trecută"
          icon={<DollarSign size={20} />}
          color="text-green-600"
        />
        <IndicatorCard
          title="Venituri recurente lunare (MRR)"
          value={`${mrr.toFixed(2)} RON`}
          trend="+8% vs luna trecută"
          icon={<TrendingUp size={20} />}
          color="text-blue-600"
        />
        <IndicatorCard
          title="Valoare medie comandă"
          value={`${avgOrderValue} RON`}
          trend="Pe 30 de zile"
          icon={<BarChart3 size={20} />}
          color="text-purple-600"
        />
        <IndicatorCard
          title="Rata facturilor achitate"
          value={`${paymentRate}%`}
          trend={`${paidInvoices} din ${invoices.length} facturi`}
          icon={<CheckCircleIcon size={20} />}
          color="text-amber-600"
        />
        <IndicatorCard
          title="Suma neîncasată"
          value={`${unpaidAmount.toFixed(2)} RON`}
          trend="Facturi neachitate"
          icon={<AlertTriangle size={20} />}
          color="text-red-600"
        />
        <IndicatorCard
          title="Clienți înregistrați"
          value={clients.length}
          trend="Activi și inactivi"
          icon={<Users size={20} />}
          color="text-slate-600"
        />
      </div>

      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Situația financiară pe categorii</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-4 py-3 font-medium text-slate-500">Categorie</th>
                <th className="px-4 py-3 font-medium text-slate-500 text-right">Venituri</th>
                <th className="px-4 py-3 font-medium text-slate-500 text-right">Cheltuieli estimate</th>
                <th className="px-4 py-3 font-medium text-slate-500 text-right">Profit brut</th>
                <th className="px-4 py-3 font-medium text-slate-500 text-right">Margine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { cat: 'Web Hosting', rev: 850, cost: 320, margin: 62 },
                { cat: 'VPS Hosting', rev: 1200, cost: 540, margin: 55 },
                { cat: 'Domenii', rev: 450, cost: 180, margin: 60 },
                { cat: 'E-mail profesional', rev: 300, cost: 90, margin: 70 },
                { cat: 'Suport tehnic', rev: 200, cost: 150, margin: 25 },
              ].map((item, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 text-slate-600">{item.cat}</td>
                  <td className="px-4 py-3 text-right text-slate-900 font-medium">{item.rev} RON</td>
                  <td className="px-4 py-3 text-right text-slate-500">{item.cost} RON</td>
                  <td className="px-4 py-3 text-right text-slate-900 font-medium">{item.rev - item.cost} RON</td>
                  <td className="px-4 py-3 text-right">
                    <span className="text-xs font-medium text-green-600">{item.margin}%</span>
                  </td>
                </tr>
              ))}
              <tr className="border-t border-slate-200 bg-slate-50 font-bold">
                <td className="px-4 py-3 text-slate-900">Total</td>
                <td className="px-4 py-3 text-right text-slate-900">3.000 RON</td>
                <td className="px-4 py-3 text-right text-slate-500">1.280 RON</td>
                <td className="px-4 py-3 text-right text-slate-900">1.720 RON</td>
                <td className="px-4 py-3 text-right">
                  <span className="text-xs font-medium text-green-600">57%</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Notă metodologică</h2>
          <p className="text-sm text-slate-500 leading-relaxed">
            Valorile afișate sunt indicatori proiectați în cadrul proiectului de informatizare. 
            Societatea ELOQUENCE HOSTING S.R.L. nu are încă rezultate comerciale istorice confirmate. 
            Datele sunt simulate pentru demonstrarea funcționalității aplicației EHMS.
          </p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-700 mb-4">Departamente utilizatori</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            <li className="flex justify-between">
              <span>Comercial</span>
              <span className="font-medium">Clienți și comenzi</span>
            </li>
            <li className="flex justify-between">
              <span>Financiar-Contabil</span>
              <span className="font-medium">Facturi și plăți</span>
            </li>
            <li className="flex justify-between">
              <span>Tehnic</span>
              <span className="font-medium">Servicii și infrastructură</span>
            </li>
            <li className="flex justify-between">
              <span>Administrator</span>
              <span className="font-medium">Rapoarte centralizate</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  )
}

function IndicatorCard({ title, value, trend, icon, color }: { title: string; value: number | string; trend: string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
          <p className="text-xs text-slate-400">{trend}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-50">
          <span className={color}>{icon}</span>
        </div>
      </div>
    </div>
  )
}

function CheckCircleIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
