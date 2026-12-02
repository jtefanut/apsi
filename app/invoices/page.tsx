'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { FileText, CreditCard, AlertCircle, CheckCircle2 } from 'lucide-react'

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
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">Facturi</h1>
          <p className="text-slate-500">Gestionarea facturării și emisierea facturilor</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800"
        >
          <FileText size={18} /> Nou factură
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Total emis" value={`${invoices.reduce((s, i) => s + i.total, 0).toFixed(2)} RON`} icon={<FileText />} color="text-slate-900" />
        <StatCard title="Neachitate" value={invoices.filter(i => i.status === 'unpaid').length} icon={<AlertCircle />} color="text-amber-600" />
        <StatCard title="Achitate" value={invoices.filter(i => i.status === 'paid').length} icon={<CheckCircle2 />} color="text-green-600" />
        <StatCard title="Întârziate" value={invoices.filter(i => i.status === 'overdue').length} icon={<AlertCircle />} color="text-red-600" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Factură</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium text-right">Total</th>
              <th className="px-6 py-3 font-medium">Scadentă</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {invoices.map((i) => (
              <tr key={i.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-900">{i.invoiceNumber}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{i.clientName}</td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">{i.total} RON</td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {new Date(i.dueAt).toLocaleDateString('ro-RO')}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${STATUS_COLOR[i.status]}`}>
                    {STATUS_LABELS[i.status]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="font-bold text-lg mb-4">Emitere factură</h2>
            <p className="text-sm text-slate-500 mb-4">Facturile pot fi generate automat după confirmarea unei comenzi.</p>
            <div className="flex gap-2 pt-4">
              <button
                onClick={() => setOpen(false)}
                className="flex-1 px-3 py-2 text-slate-600 rounded-lg hover:bg-slate-100"
              >
                Anulează
              </button>
              <button
                onClick={() => setOpen(false)}
                className="flex-1 px-3 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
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

function StatCard({ title, value, icon, color }: { title: string; value: number | string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-50">
          {icon}
        </div>
      </div>
    </div>
  )
}
