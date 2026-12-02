'use client'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Plus, Search, Package, Tag, Layers, Shield, Headphones } from 'lucide-react'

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
  const [period, setPeriod] = useState<'lunar' | 'anual'>('lunar')

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault()
    addProduct({ name, category, description: '', price: parseFloat(price) || 0, billingPeriod: period, features: [], isActive: true })
    setName('')
    setPrice('')
    setOpen(false)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">Produse</h1>
          <p className="text-slate-500">Portofoliul de servicii și prețuri</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800"
        >
          <Plus size={18} /> Adaugă produs
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input
            type="text"
            placeholder="Caută produs, categorie..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
          />
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Produs</th>
              <th className="px-6 py-3 font-medium">Categorie</th>
              <th className="px-6 py-3 font-medium text-right">Preț</th>
              <th className="px-6 py-3 font-medium text-right">Perioadă</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600">
                      <Package size={16} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{p.name}</p>
                      <p className="text-xs text-slate-500">{p.description}</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">
                  {CATEGORY_LABELS[p.category]}
                </td>
                <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">
                  {p.price} RON
                </td>
                <td className="px-6 py-4 text-sm text-slate-600 text-right">
                  {p.billingPeriod === 'lunar' ? '/ lunar' : '/ anual'}
                </td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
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
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="font-bold text-lg mb-4">Adaugă produs</h2>
            <form onSubmit={handleAdd} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Denumire produs</label>
                <input
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Categorie</label>
                <select
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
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
                <label className="block text-xs font-medium text-slate-700 mb-1">Preț (RON)</label>
                <input
                  type="number"
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Perioadă de facturare</label>
                <select
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={period}
                  onChange={(e) => setPeriod(e.target.value as any)}
                >
                  <option value="lunar">Lunar</option>
                  <option value="anual">Anual</option>
                </select>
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
