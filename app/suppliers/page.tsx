'use client'
import { useStore } from '@/lib/store'
import { Building2, Truck, CreditCard, RefreshCw } from 'lucide-react'

export default function SuppliersPage() {
  const { suppliers } = useStore()

  const totalMonthlyCost = suppliers.reduce((s, sup) => s + sup.monthlyCost, 0)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-bold text-2xl text-slate-900">Furnizori</h1>
        <p className="text-slate-500">Evidența furnizorilor de infrastructură și servicii auxiliare</p>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-slate-700">Cost total lunar infrastructură</span>
          <span className="text-xl font-bold text-slate-900">{totalMonthlyCost} RON</span>
        </div>
        <div className="bg-slate-50 rounded-lg p-4">
          <p className="text-sm text-slate-600">
            Colaborăm cu furnizori de datacenter, conectivitate, înregistrare domenii, securitate, plăți online, licențe și backup.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Furnizor</th>
              <th className="px-6 py-3 font-medium">Tip serviciu</th>
              <th className="px-6 py-3 font-medium">Contact e-mail</th>
              <th className="px-6 py-3 font-medium text-right">Cost lunar</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {suppliers.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600">
                      <Building2 size={16} />
                    </div>
                    <p className="text-sm font-medium text-slate-900">{s.name}</p>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{s.serviceType}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{s.contactEmail || '—'}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">{s.monthlyCost} RON</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 rounded bg-green-100 text-green-700 text-xs border border-green-100">
                    Activ
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
