'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { FileText, AlertCircle, CheckCircle2 } from 'lucide-react'

const STATUS_LABELS: Record<string, string> = {
  unpaid: 'Neachitat',
  paid: 'Achitat',
  overdue: 'Întârziat',
  cancelled: 'Anulat',
}

const STATUS_COLOR: Record<string, string> = {
  unpaid: 'bg-amber-100 text-amber-700',
  paid: 'bg-green-100 text-green-700',
  overdue: 'bg-red-100 text-red-700',
  cancelled: 'bg-slate-100 text-slate-700',
}

export default function InvoicesPage() {
  const { invoices, addInvoice } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Facturi</h1>
          <p className="text-[10px] text-slate-500">Gestionarea facturării și emisierea facturilor</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <FileText size={14} /> Nou factură
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Total emis</p>
          <p className="text-sm font-bold text-slate-900">{invoices.reduce((s, i) => s + i.total, 0).toFixed(2)} RON</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Neachitate</p>
          <p className="text-sm font-bold text-slate-900">{invoices.filter(i => i.status === 'unpaid').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Achitate</p>
          <p className="text-sm font-bold text-slate-900">{invoices.filter(i => i.status === 'paid').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Întârziate</p>
          <p className="text-sm font-bold text-slate-900">{invoices.filter(i => i.status === 'overdue').length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Factură</th>
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Total</th>
              <th className="px-3 py-2 font-medium text-slate-500">Scadentă</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <p className="text-xs font-medium text-slate-900">{i.invoiceNumber}</p>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{i.clientName}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">{i.total} RON</td>
                <td className="px-3 py-2.5 text-slate-600">{new Date(i.dueAt).toLocaleDateString('ro-RO')}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${STATUS_COLOR[i.status]}`}>
                    {STATUS_LABELS[i.status]}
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
            <h2 className="font-bold text-sm mb-3">Emitere factură</h2>
            <p className="text-[10px] text-slate-500 mb-3">Facturile pot fi generate automat după confirmarea unei comenzi.</p>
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
                Generează factură
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
