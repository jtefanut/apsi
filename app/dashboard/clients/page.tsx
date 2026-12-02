'use client'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Plus, User, Building, Banknote } from 'lucide-react'

export default function ClientsPage() {
  const { clients, addClient } = useStore()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [type, setType] = useState<'fizica' | 'juridica'>('fizica')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    addClient({ name, email, company: company || undefined, type: type === 'juridica' ? 'persoana_juridica' : 'persoana_fizica', status: 'activ' })
    setName('')
    setEmail('')
    setCompany('')
    setOpen(false)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Clienți</h1>
          <p className="text-[10px] text-slate-500">Evidență clienți și conturi de utilizator</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <Plus size={14} /> Adaugă client
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500">Companie</th>
              <th className="px-3 py-2 font-medium text-slate-500">E-mail</th>
              <th className="px-3 py-2 font-medium text-slate-500">Tip</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Cheltuit</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center text-[9px] font-bold">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-900">{c.name}</p>
                      <p className="text-[9px] text-slate-500">{c.phone}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{c.company || '—'}</td>
                <td className="px-3 py-2.5 text-slate-600">{c.email}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                    c.type === 'persoana_juridica' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                    {c.type === 'persoana_juridica' ? 'Juridică' : 'Fizică'}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                    c.status === 'activ' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {c.status === 'activ' ? 'Activ' : 'Inactiv'}
                  </span>
                </td>
                <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">
                  {c.totalSpent} RON
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-4">
            <h2 className="font-bold text-sm mb-3">Adaugă client</h2>
            <form onSubmit={handleAdd} className="space-y-2">
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Nume complet</label>
                <input
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">E-mail</label>
                <input
                  type="email"
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Companie (opțional)</label>
                <input
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Tip client</label>
                <select
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                >
                  <option value="fizica">Persoană fizică</option>
                  <option value="juridica">Persoană juridică</option>
                </select>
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
                  Salvează
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
