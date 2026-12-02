'use client'
import { useStore } from '@/lib/store'
import { CreditCard, Banknote, TrendingUp, RefreshCw } from 'lucide-react'

export default function PaymentsPage() {
  const { payments, invoices } = useStore()

  const totalCollected = payments.reduce((s, p) => p.status === 'completed' ? s + p.amount : s, 0)
  const pendingPayments = payments.filter(p => p.status === 'pending').length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif font-bold text-2xl text-slate-900">Plăți</h1>
        <p className="text-slate-500">Înregistrarea și urmărirea plăților clienților</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Încasat total</p>
          <p className="text-2xl font-bold text-slate-900">{totalCollected.toFixed(2)} RON</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Așteptare confirmare</p>
          <p className="text-2xl font-bold text-slate-900">{pendingPayments}</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-xs font-medium text-slate-500 uppercase">Facturi active</p>
          <p className="text-2xl font-bold text-slate-900">{invoices.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Factură</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium text-right">Sumă</th>
              <th className="px-6 py-3 font-medium">Metodă</th>
              <th className="px-6 py-3 font-medium">Status</th>
              <th className="px-6 py-3 font-medium">Dată</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                  Nu există plăți înregistrate.
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-slate-900">{p.invoiceNumber}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{p.clientName}</td>
                  <td className="px-6 py-4 text-sm font-medium text-slate-900 text-right">{p.amount} RON</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {p.method === 'transfer' ? 'Transfer bancar' : p.method === 'card' ? 'Card' : p.method === 'cash' ? 'Cash' : 'Online'}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${p.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {p.status === 'completed' ? 'Finalizată' : 'În așteptare'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(p.paidAt).toLocaleDateString('ro-RO')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-sm font-semibold text-slate-700 mb-4">Înregistrează o plată nouă</h2>
        <p className="text-sm text-slate-500 mb-4">Asociează o plată la o factură neachitată.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Factură</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none">
              {invoices.filter(i => i.status === 'unpaid').map(i => (
                <option key={i.id} value={i.id}>{i.invoiceNumber} - {i.clientName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Sumă (RON)</label>
            <input type="number" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none" />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-medium text-slate-700 mb-1">Metodă de plată</label>
            <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:outline-none">
              <option value="transfer">Transfer bancar</option>
              <option value="card">Card bancar</option>
              <option value="cash">Cash</option>
              <option value="online">Plată online</option>
            </select>
          </div>
          <button className="mt-4 px-4 py-2 bg-slate-900 text-white rounded-lg hover:bg-slate-800">
            Salvează plată
          </button>
        </div>
      </div>
    </div>
  )
}
