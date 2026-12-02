'use client'
import { useStore } from '@/lib/store'
import { CreditCard, Banknote } from 'lucide-react'

export default function PaymentsPage() {
  const { payments, invoices } = useStore()

  const totalCollected = payments.reduce((s, p) => p.status === 'completed' ? s + p.amount : s, 0)

  return (
    <div className="space-y-3">
      <div>
        <h1 className="font-serif font-bold text-lg text-slate-900">Plăți</h1>
        <p className="text-[10px] text-slate-500">Înregistrarea și urmărirea plăților clienților</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Încasat total</p>
          <p className="text-sm font-bold text-slate-900">{totalCollected.toFixed(2)} RON</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Așteptare confirmare</p>
          <p className="text-sm font-bold text-slate-900">{payments.filter(p => p.status === 'pending').length}</p>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <p className="text-[9px] font-medium text-slate-500 uppercase">Facturi active</p>
          <p className="text-sm font-bold text-slate-900">{invoices.length}</p>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-100">
              <th className="px-3 py-2 font-medium text-slate-500">Factură</th>
              <th className="px-3 py-2 font-medium text-slate-500">Client</th>
              <th className="px-3 py-2 font-medium text-slate-500 text-right">Sumă</th>
              <th className="px-3 py-2 font-medium text-slate-500">Metodă</th>
              <th className="px-3 py-2 font-medium text-slate-500">Status</th>
              <th className="px-3 py-2 font-medium text-slate-500">Dată</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {payments.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center text-slate-500 text-xs">
                  Nu există plăți înregistrate.
                </td>
              </tr>
            ) : (
              payments.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-3 py-2.5">
                    <p className="text-xs font-medium text-slate-900">{p.invoiceNumber}</p>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">{p.clientName}</td>
                  <td className="px-3 py-2.5 text-xs font-medium text-slate-900 text-right">{p.amount} RON</td>
                  <td className="px-3 py-2.5 text-slate-600">
                    {p.method === 'transfer' ? 'Transfer bancar' : p.method === 'card' ? 'Card' : p.method === 'cash' ? 'Cash' : 'Online'}
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">
                    <span className={`px-1.5 py-0.5 rounded text-[9px] font-medium ${p.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                      {p.status === 'completed' ? 'Finalizată' : 'În așteptare'}
                    </span>
                  </td>
                  <td className="px-3 py-2.5 text-slate-600">
                    {new Date(p.paidAt).toLocaleDateString('ro-RO')}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
        <h2 className="text-[10px] font-semibold text-slate-700 uppercase mb-2">Înregistrează plată nouă</h2>
        <p className="text-[10px] text-slate-500 mb-2">Asociează o plată la o factură neachitată.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <div>
            <label className="text-[9px] font-medium text-slate-700 block mb-1">Factură</label>
            <select className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs">
              {invoices.filter(i => i.status === 'unpaid').map(i => (
                <option key={i.id} value={i.id}>{i.invoiceNumber} - {i.clientName}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-[9px] font-medium text-slate-700 block mb-1">Sumă (RON)</label>
            <input type="number" className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs" />
          </div>
          <div className="md:col-span-2">
            <label className="text-[9px] font-medium text-slate-700 block mb-1">Metodă de plată</label>
            <select className="w-full px-2.5 py-1.5 border border-slate-300 rounded-md focus:ring-1.5 focus:ring-slate-900 focus:outline-none text-xs">
              <option value="transfer">Transfer bancar</option>
              <option value="card">Card bancar</option>
              <option value="cash">Cash</option>
              <option value="online">Plată online</option>
            </select>
          </div>
          <button className="mt-2 px-3 py-1.5 bg-slate-900 text-white rounded-md hover:bg-slate-800 text-[11px]">
            Salvează plată
          </button>
        </div>
      </div>
    </div>
  )
}
