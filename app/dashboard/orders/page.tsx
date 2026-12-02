'use client'
import Link from 'next/link'
import { useStore } from '@/lib/store'
import { useState } from 'react'
import { Plus, ShoppingCart } from 'lucide-react'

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
  const { orders, addOrder } = useStore()
  const [open, setOpen] = useState(false)

  return (
    <div className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h1 className="font-serif font-bold text-lg text-slate-900">Comenzi</h1>
          <p className="text-[10px] text-slate-500">Înregistrarea și verificarea comenzilor clienților</p>
        </div>
        <button
          onClick={() => setOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white text-[11px] rounded-md hover:bg-slate-800"
        >
          <Plus size={14} /> Nou comandă
        </button>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Comandă</th>
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500">Produs</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Total</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-3 py-2.5">
                  <p className="text-xs font-medium text-slate-900">{o.orderNumber}</p>
                  <p className="text-[9px] text-slate-500">{new Date(o.createdAt).toLocaleDateString('ro-RO')}</p>
                </td>
                <td className="px-3 py-2.5 text-slate-600">{o.clientName}</td>
                <td className="px-3 py-2.5 text-slate-600">{o.productName}</td>
                <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">{o.total} RON</td>
                <td className="px-3 py-2.5 text-slate-600">
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${STATUS_COLOR[o.status]}`}>
                    {STATUS_LABELS[o.status]}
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
            <h2 className="font-bold text-sm mb-3">Nou comandă</h2>
            <form onSubmit={(e) => { e.preventDefault(); setOpen(false) }} className="space-y-2">
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Client</label>
                <select className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs">
                  <option value="">Selectează clientul</option>
                  <option value="1">Ion Popescu (SC Popescu SRL)</option>
                  <option value="2">Maria Ionescu</option>
                  <option value="3">TechDev SRL</option>
                </select>
              </div>
              <div>
                <label className="text-[9px] font-medium text-slate-700 block mb-1">Produs</label>
                <select className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs">
                  <option value="">Selectează produsul</option>
                  <option value="1">Hosting Start - 19,99 RON/lună</option>
                  <option value="2">Hosting Business - 49,99 RON/lună</option>
                  <option value="3">VPS Start - 59,99 RON/lună</option>
                  <option value="4">VPS Pro - 119,99 RON/lună</option>
                  <option value="5">Domeniu .ro - 45 RON/an</option>
                  <option value="6">Email Business - 12 RON/lună</option>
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
