'use client'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Headphones, Mail, Banknote, Clock, MessageCircle } from 'lucide-react'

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

const PRIORITY_COLOR: Record<string, string> = {
  low: 'text-slate-400',
  normal: 'text-blue-600',
  high: 'text-amber-600',
  urgent: 'text-red-600',
}

export default function TicketsPage() {
  const { tickets, addTicket } = useStore()
  const [open, setOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [clientName, setClientName] = useState('')

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">Tichete de suport</h1>
          <p className="text-slate-500">Gestionarea solicitărilor de asistență clienți</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800"
        >
          <MessageCircle size={18} /> Nou tichet
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Deschise" value={tickets.filter(t => t.status === 'open').length} icon={<MessageCircle />} color="text-amber-600" />
        <StatCard title="În curs" value={tickets.filter(t => t.status === 'in_progress').length} icon={<Clock />} color="text-blue-600" />
        <StatCard title="Rezolvate" value={tickets.filter(t => t.status === 'resolved').length} icon={<Mail />} color="text-green-600" />
        <StatCard title="Total" value={tickets.length} icon={<Headphones />} color="text-slate-900" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Tichet</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium">Subiect</th>
              <th className="px-6 py-3 font-medium">Prioritate</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Dată</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tickets.map((t) => (
              <tr key={t.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-900">{t.ticketNumber}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{t.clientName}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{t.subject}</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`text-xs font-medium ${PRIORITY_COLOR[t.priority]}`}>
                    {t.priority === 'low' ? 'Scăzută' : t.priority === 'normal' ? 'Normală' : t.priority === 'high' ? 'Înaltă' : 'Urgenta'}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${STATUS_COLOR[t.status]}`}>
                    {STATUS_LABELS[t.status]}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {new Date(t.createdAt).toLocaleDateString('ro-RO')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="font-bold text-lg mb-4">Deschide tichet</h2>
            <form onSubmit={(e) => { e.preventDefault(); setOpen(false) }} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Client</label>
                <input
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Nume client"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Subiect</label>
                <input
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
              <div className="flex gap-2 pt-4">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="flex-1 px-3 py-2 text-slate-600 rounded-lg hover:bg-slate-100"
                >
                  Anulează
                </button>
                <button
                  type="submit"
                  className="flex-1 px-3 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800"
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

function StatCard({ title, value, icon, color }: { title: string; value: number | string; icon: React.ReactNode; color: string }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500 uppercase">{title}</p>
          <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
        <div className="p-2 rounded-lg bg-slate-50">{icon}</div>
      </div>
    </div>
  )
}
