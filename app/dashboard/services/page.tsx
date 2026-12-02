'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Server, Plus } from 'lucide-react'

const TYPE_LABELS: Record<string, string> = {
  hosting: 'Hosting',
  vps: 'VPS',
  domeniu: 'Domeniu',
  email: 'E-mail',
}

const STATUS_LABELS: Record<string, string> = {
  pending: 'În așteptare',
  active: 'Activ',
  suspended: 'Suspendat',
  expired: 'Expirat',
}

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  active: 'bg-green-100 text-green-700',
  suspended: 'bg-red-100 text-red-700',
  expired: 'bg-slate-100 text-slate-700',
}

export default function ServicesPage() {
  const { services, addService } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Servicii active</h1>
          <p className="text-[10px] text-slate-500">Evidența serviciilor clienților (hosting, VPS, domenii, e-mail)</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <Plus size={14} /> Adaugă serviciu
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Total servicii</p>
          <p className="text-sm font-bold text-slate-900">{services.length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Active</p>
          <p className="text-sm font-bold text-slate-900">{services.filter(s => s.status === 'active').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">În așteptare</p>
          <p className="text-sm font-bold text-slate-900">{services.filter(s => s.status === 'pending').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Serviciu</th>
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500">Tip</th>
              <th className="px-3 py-2 font-medium text-slate-500">Resurse</th>
              <th className="px-3 py-2 font-medium text-slate-500">Expiră</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {services.map((s) => (
              <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-600">
                      <Server size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-900">{s.serviceNumber}</p>
                      <p className="text-[9px] text-slate-500">{s.productName}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{s.clientName}</td>
                <td className="px-3 py-2.5 text-slate-600">{TYPE_LABELS[s.type]}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  {s.type === 'vps' ? `${s.cpuCores ?? 0} vCPU • ${(s.ramMb ?? 0) / 1024} GB RAM • ${s.storageGb ?? 0} GB SSD` : '—'}
                </td>
                <td className="px-3 py-2.5 text-slate-600">{new Date(s.expiresAt).toLocaleDateString('ro-RO')}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${STATUS_COLOR[s.status]}`}>
                    {STATUS_LABELS[s.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-4">
            <h2 className="font-bold text-sm mb-3">Adaugă serviciu</h2>
            <p className="text-[10px] text-slate-500 mb-3">Provisionează un serviciu pentru un client.</p>
            <div className="flex gap-1.5 pt-2">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 px-2.5 py-1.5 text-slate-600 rounded-md hover:bg-slate-100 text-[11px]"
              >
                Anulează
              </button>
              <button
                onClick={() => setOpen(false)}
                className="flex-1 px-2.5 py-1.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-[11px]"
              >
                Salvează
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
