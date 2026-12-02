'use client'
import { useStore } from '@/lib/store'
import { Building2 } from 'lucide-react'

export default function SuppliersPage() {
  const { suppliers } = useStore()

  const totalMonthlyCost = suppliers.reduce((s, sup) => s + sup.monthlyCost, 0)

  return (
    <div className="space-y-3">
      <div>
        <h1 className="font-serif font-bold text-lg text-slate-900">Furnizori</h1>
        <p className="text-[10px] text-slate-500">Evidența furnizorilor de infrastructură și servicii auxiliare</p>
      </div>

      <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm mb-3">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-medium text-slate-700">Cost total lunar infrastructură</span>
          <span className="text-sm font-bold text-slate-900">{totalMonthlyCost} RON</span>
        </div>
        <div className="bg-slate-50 rounded-md p-2.5">
          <p className="text-[10px] text-slate-600">
            Colaborăm cu furnizori de datacenter, conectivitate, înregistrare domenii, securitate, plăți online, licențe și backup.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Furnizor</th>
              <th className="px-3 py-2 font-medium text-slate-500">Tip serviciu</th>
              <th className="px-3 py-2 font-medium text-slate-500">Contact e-mail</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Cost lunar</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {suppliers.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-600">
                      <Building2 size={14} />
                    </div>
                    <p className="text-xs font-medium text-slate-900">{s.name}</p>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{s.serviceType}</td>
                <td className="px-3 py-2.5 text-slate-600">{s.contactEmail || '—'}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">{s.monthlyCost} RON</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className="px-1.5 py-0.5 rounded bg-green-100 text-green-700 text-[9px] border border-green-100">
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
