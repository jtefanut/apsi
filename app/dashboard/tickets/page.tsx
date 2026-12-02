'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Headphones, MessageCircle } from 'lucide-react'

const STATUS_LABELS: Record<string, string> = {
  open: 'Deschis',
  in_progress: 'În curs',
  waiting_client: 'Așteaptă clientul',
  resolved: 'Rezolvat',
  closed: 'Închis',
}

const STATUS_COLOR: Record<string, string> = {
  open: 'bg-amber-100 text-amber-700',
  in_progress: 'bg-blue-100 text-blue-700',
  waiting_client: 'bg-purple-100 text-purple-700',
  resolved: 'bg-green-100 text-green-700',
  closed: 'bg-slate-100 text-slate-700',
}

const PRIORITY_LABEL: Record<string, string> = {
  low: 'Scăzută',
  normal: 'Normală',
  high: 'Înaltă',
  urgent: 'Urgenta',
}

export default function TicketsPage() {
  const { tickets, addTicket } = useStore()
  const [open, setOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [clientName, setClientName] = useState('')

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Tichete de asistență</h1>
          <p className="text-[10px] text-slate-500">Gestionarea solicitărilor de asistență clienți</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <MessageCircle size={14} /> Nou tichet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Deschise</p>
          <p className="text-sm font-bold text-slate-900">{tickets.filter(t => t.status === 'open').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">În curs</p>
          <p className="text-sm font-bold text-slate-900">{tickets.filter(t => t.status === 'in_progress').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Rezolvate</p>
          <p className="text-sm font-bold text-slate-900">{tickets.filter(t => t.status === 'resolved').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Total</p>
          <p className="text-sm font-bold text-slate-900">{tickets.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Tichet</th>
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500">Subiect</th>
              <th className="px-3 py-2 font-medium text-slate-500">Prioritate</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
              <th className="px-3 py-2 font-medium text-slate-500">Dată</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <p className="text-xs font-medium text-slate-900">{t.ticketNumber}</p>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{t.clientName}</td>
                <td className="px-3 py-2.5 text-slate-600">{t.subject}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className="text-[9px] font-medium">{PRIORITY_LABEL[t.priority]}</span>
                </td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${STATUS_COLOR[t.status]}`}>
                    {STATUS_LABELS[t.status]}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{new Date(t.createdAt).toLocaleDateString('ro-RO')}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-4">
            <h2 className="font-bold text-sm mb-3">Deschide tichet</h2>
            <form onSubmit={(e) => { e.preventDefault(); setOpen(false) }} className="space-y-2">
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Client</label>
                <input
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Nume client"
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Subiect</label>
                <input
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="flex gap-1.5 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 px-2.5 py-1.5 text-slate-600 rounded-md hover:bg-slate-100 text-[11px]"
                >
                  Anulează
                </button>
                <button
                  type="submit"
                  className="flex-1 px-2.5 py-1.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-[11px]"
                >
                  Trimite
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
