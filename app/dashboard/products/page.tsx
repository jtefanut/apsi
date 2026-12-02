'use client'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Plus, Package } from 'lucide-react'

const CATEGORY_LABELS: Record<string, string> = {
  hosting: 'Web Hosting',
  vps: 'VPS Hosting',
  domeniu: 'Domenii',
  email: 'E-mail profesional',
  suport: 'Suport tehnic',
  administrate: 'Servicii administrate',
}

export default function ProductsPage() {
  const { products, addProduct } = useStore()
  const [open, setOpen] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState<'hosting' | 'vps' | 'domeniu' | 'email' | 'suport' | 'administrate'>('hosting')
  const [price, setPrice] = useState('')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    addProduct({ name, category, description: '', price: parseFloat(price) || 0, billingPeriod: 'lunar', features: [], isActive: true })
    setName('')
    setPrice('')
    setOpen(false)
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Produse</h1>
          <p className="text-[10px] text-slate-500">Portofoliul de servicii și prețuri</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <Plus size={14} /> Adaugă produs
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Produs</th>
              <th className="px-3 py-2 font-medium text-slate-500">Categorie</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Preț</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Perioadă</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-600">
                      <Package size={14} />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-slate-900">{p.name}</p>
                      <p className="text-[9px] text-slate-500">{p.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{CATEGORY_LABELS[p.category]}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">{p.price} RON</td>
                <td className="px-3 py-2.5 text-slate-600 text-right">{p.billingPeriod === 'lunar' ? '/ lunar' : '/ anual'}</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${
                    p.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}>
                    {p.isActive ? 'Activ' : 'Inactiv'}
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
            <h2 className="font-bold text-sm mb-3">Adaugă produs</h2>
            <form onSubmit={(e) => { e.preventDefault(); setOpen(false) }} className="space-y-2">
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Denumire produs</label>
                <input
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Categorie</label>
                <select
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                >
                  <option value="hosting">Web Hosting</option>
                  <option value="vps">VPS Hosting</option>
                  <option value="domeniu">Domenii</option>
                  <option value="email">E-mail profesional</option>
                  <option value="suport">Suport tehnic</option>
                  <option value="administrate">Servicii administrate</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Preț (RON)</label>
                <input
                  type="number"
                  required
                  className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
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
