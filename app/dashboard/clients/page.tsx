'use client'

import Link from 'next/link'
import { useStore } from '@/lib/store'

import { useState } from 'react'
import { Plus, Upload, User, CloudUpload } from 'lucide-react'

export default function ClientsPage() {
  const { clients, addClient } = useStore()
  const [addOpen, setAddOpen] = useState(false)
  const [csvOpen, setCsvOpen] = useState(false)
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [csvPreview, setCsvPreview] = useState<string[][]>([])
  const [csvError, setCsvError] = useState('')

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [type, setType] = useState<'fizica' | 'juridica'>('fizica')

  const now = new Date().toISOString()

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email) return
    addClient({
      name,
      email,
      company: company || undefined,
      type: type === 'juridica' ? 'persoana_juridica' : 'persoana_fizica',
      status: 'activ',
    })
    setName('')
    setEmail('')
    setCompany('')
    setAddOpen(false)
  }

  const handleCsvFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setCsvFile(file)
    setCsvError('')
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const text = ev.target?.result as string
      const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0)
      const rows = lines.map((l) => l.split(',').map((c) => c.trim()))
      setCsvPreview(rows)
    }
    reader.onerror = () => setCsvError('Nu s-a putut citit fișierul CSV.')
    reader.readAsText(file)
  }

  const handleImportCsv = () => {
    if (!csvFile) return
    const rows = csvPreview
    if (rows.length < 2) {
      setCsvError('CSV-ul trebuie să aibă un antet și cel puțin un rând.')
      return
    }
    const header = rows[0].map((h) => h.toLowerCase().trim())
    const idx = (name: string) => header.indexOf(name)
    const iName = idx('nume')
    const iEmail = idx('email')
    const iCompany = idx('companie')
    const iType = idx('tip')
    const iPhone = idx('telefon')

    let imported = 0
    for (let r = 1; r < rows.length; r++) {
      const row = rows[r]
      const clientName = row[iName]?.trim()
      const clientEmail = row[iEmail]?.trim()
      if (!clientName || !clientEmail) continue
      addClient({
        name: clientName,
        email: clientEmail,
        company: iCompany >= 0 ? (row[iCompany]?.trim() || undefined) : undefined,
        phone: iPhone >= 0 ? (row[iPhone]?.trim() || undefined) : undefined,
        type: iType >= 0 && row[iType]?.trim().toLowerCase() === 'juridica' ? 'persoana_juridica' : 'persoana_fizica',
        status: 'activ',
      })
      imported++
    }
    setCsvFile(null)
    setCsvPreview([])
    setCsvOpen(false)
    // Force a small UI refresh by toggling a dummy state
    setAddOpen(false)
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Clienți</h1>
          <p className="text-[9px] text-slate-500 leading-none">
            Evidență clienți și conturi de utilizator
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setCsvOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-100 text-slate-700 text-[10px] rounded-md hover:bg-slate-200"
          >
            <Upload size={14} /> Import CSV
          </button>
          <button
            onClick={() => setAddOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 bg-slate-900 text-white text-[10px] rounded-md hover:bg-slate-800"
          >
            <Plus size={14} /> Adaugă client
          </button>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-2.5 py-2 font-medium text-slate-500">Client</th>
              <th className="px-2.5 py-2 font-medium text-slate-500">Companie</th>
              <th className="px-2.5 py-2 font-medium text-slate-500">E-mail</th>
              <th className="px-2.5 py-2 font-medium text-slate-500">Telefon</th>
              <th className="px-2.5 py-2 font-medium text-slate-500">Tip</th>
              <th className="px-2.5 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {clients.map((c) => (
              <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-2.5 py-2">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-slate-200 flex items-center justify-center text-[8px] font-bold">
                      {c.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-900 leading-none">{c.name}</p>
                      <p className="text-[9px] text-slate-500 leading-none">{c.phone || '—'}</p>
                    </div>
                  </div>
                </td>
                <td className="px-2.5 py-2 text-slate-600">{c.company || '—'}</td>
                <td className="px-2.5 py-2 text-slate-600">{c.email}</td>
                <td className="px-2.5 py-2 text-slate-600">{c.phone || '—'}</td>
                <td className="px-2.5 py-2 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${
                    c.type === 'persoana_juridica' ? 'bg-blue-50 text-blue-700 border border-blue-100' : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>
                    {c.type === 'persoana_juridica' ? 'Juridică' : 'Fizică'}
                  </span>
                </td>
                <td className="px-2.5 py-2 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[8px] font-medium ${
                    c.status === 'activ' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {c.status === 'activ' ? 'Activ' : 'Inactiv'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add client modal */}
      {addOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-4">
            <h2 className="font-bold text-sm mb-3">Adaugă client</h2>
            <form onSubmit={handleAdd} className="space-y-2">
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Nume complet</label>
                <input
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-[10px]"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">E-mail</label>
                <input
                  type="email"
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-[10px]"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Companie (opțional)</label>
                <input
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-[10px]"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Tip client</label>
                <select
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-[10px]"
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
                  onClick={() => setAddOpen(false)}
                  className="flex-1 px-2.5 py-1.5 text-slate-600 rounded-md hover:bg-slate-100 text-[10px]"
                >
                  Anulează
                </button>
                <button
                  type="submit"
                  className="flex-1 px-2.5 py-1.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-[10px]"
                >
                  Salvează
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
 
      {/* Import CSV modal */}
      {csvOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-4">
            <h2 className="font-bold text-sm mb-3">Import clienți din CSV</h2>
            <p className="text-[9px] text-slate-500 mb-3 leading-none">
              Coloane așteptate: nume, email, companie, telefon, tip (fizica/juridica)
            </p>
            <div>
              <label className="block text-[9px] font-medium text-slate-700 mb-1">Selectează fișierul CSV</label>
              <input
                type="file"
                accept=".csv"
                className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-[10px]"
                onChange={handleCsvFile}
              />
              {csvFile && <p className="text-[9px] text-slate-500 mt-1">{csvFile.name}</p>}
            </div>
            {csvError && (
              <p className="text-[9px] text-red-600 mt-2">{csvError}</p>
            )}
            {csvPreview.length > 0 && !csvError && (
              <div className="mt-3 overflow-x-auto">
                <table className="w-full text-left text-[9px] border border-slate-200">
                  <thead>
                    <tr className="bg-slate-50">
                      {csvPreview[0].map((h, i) => (
                        <th key={i} className="px-2 py-1 font-medium text-slate-500 border-b border-slate-200">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {csvPreview.slice(1, 6).map((row, i) => (
                      <tr key={i}>
                        {row.map((cell, j) => (
                          <td key={j} className="px-2 py-1 border-b border-slate-200 text-slate-600">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                    {csvPreview.length > 6 && (
                      <tr>
                        <td className="px-2 py-1 text-slate-400 text-[9px]" colSpan={csvPreview[0].length}>
                          … și încă {csvPreview.length - 6} rânduri
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
            <div className="flex gap-1.5 pt-3">
              <button
                type="button"
                onClick={() => setCsvOpen(false)}
                className="flex-1 px-2.5 py-1.5 text-slate-600 rounded-md hover:bg-slate-100 text-[10px]"
              >
                Anulează
              </button>
              <button
                type="button"
                onClick={handleImportCsv}
                disabled={!csvFile || csvError !== '' || csvPreview.length < 2}
                className="flex-1 px-2.5 py-1.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-[10px] disabled:opacity-50"
              >
                Importă clienți
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
