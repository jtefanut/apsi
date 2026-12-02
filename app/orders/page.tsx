'use client'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Plus, Search, ShoppingCart, Clock, CheckCircle, AlertTriangle } from 'lucide-react'

const STATUS_LABELS: Record<string, string> = {
  pending: 'În așteptare',
  confirmed: 'Confirmată',
  processing: 'În procesare',
  completed: 'Completată',
  cancelled: 'Anulată',
}

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  confirmed: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  completed: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function OrdersPage() {
  const { orders, addOrder, confirmOrder, provisionService } = useStore()
  const [open, setOpen] = useState(false)
  const [clientId, setClientId] = useState('')
  const [productId, setProductId] = useState('')

  const handleConfirm = (id: number) => {
    confirmOrder(id, 1)
  }

  const handleProvision = (id: number) => {
    provisionService(id)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">Comenzi</h1>
          <p className="text-slate-500">Înregistrarea și verificarea comenzilor clienților</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800"
        >
          <Plus size={18} /> Nou comandă
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100">
          <input
            type="text"
            placeholder="Caută comandă, client, produs..."
            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
          />
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Comandă</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium">Produs</th>
              <th className="px-6 py-3 font-medium text-right">Total</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Acțiuni</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-slate-900">{o.orderNumber}</p>
                  <p className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleDateString('ro-RO')}</p>
                </td>
                <td className="px-6 py-4 text-sm text-slate-600">{o.clientName}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{o.productName}</td>
                <td className="px-6 py-4 text-sm font-medium text-right">{o.total} RON</td>
                <td className="px-6 py-4 text-sm">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${STATUS_COLOR[o.status]}`}>
                    {STATUS_LABELS[o.status]}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm">
                  {o.status === 'pending' && (
                    <button
                      onClick={() => handleConfirm(o.id)}
                      className="px-3 py-1 bg-blue-600 text-white rounded text-xs hover:bg-blue-700"
                    >
                      Confirmă
                    </button>
                  )}
                  {o.status === 'confirmed' && (
                    <button
                      onClick={() => handleProvision(o.id)}
                      className="px-3 py-1 bg-green-600 text-white rounded text-xs hover:bg-green-700"
                    >
                      Provizionează
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="font-bold text-lg mb-4">Nou comandă</h2>
            <form onSubmit={(e) => { e.preventDefault(); setOpen(false) }} className="space-y-3">
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Client</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={clientId}
                  onChange={(e) => setClientId(e.target.value)}
                >
                  <option value="">Selectează clientul</option>
                  <option value="1">Ion Popescu (SC Popescu SRL)</option>
                  <option value="2">Maria Ionescu</option>
                  <option value="3">TechDev SRL</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Produs</label>
                <select
                  required
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none"
                  value={productId}
                  onChange={(e) => setProductId(e.target.value)}
                >
                  <option value="">Selectează produsul</option>
                  <option value="1">Hosting Start - 19,99 RON/lună</option>
                  <option value="2">Hosting Business - 49,99 RON/lună</option>
                  <option value="3">VPS Start - 59,99 RON/lună</option>
                  <option value="4">VPS Pro - 119,99 RON/lună</option>
                  <option value="5">Domeniu .ro - 45 RON/an</option>
                  <option value="6">Email Business - 12 RON/lună</option>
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
                  Creează comandă
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
