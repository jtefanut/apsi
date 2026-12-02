'use client'
import { useStore } from '@/lib/store'
import { Server, Layers, Globe, Mail, CheckCircle, AlertTriangle } from 'lucide-react'

const STATUS_LABELS: Record<string, string> = {
  pending: 'În așteptare',
  active: 'Activ',
  suspended: 'Suspendat',
  expired: 'Expirat',
}

const STATUS_COLOR: Record<string, string> = {
  pending: 'bg-amber-100 text-amber-700',
  active: 'bg-green-100 text-green-700',
  suspended: 'bg-red-100 text-red-700',
  expired: 'bg-slate-100 text-slate-700',
}

const TYPE_ICONS: Record<string, React.ComponentType<{ size?: number }>> = {
  hosting: Server,
  vps: Server,
  domeniu: Globe,
  email: Mail,
}

export default function ServicesPage() {
  const { services, addService } = useStore()

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif font-bold text-2xl text-slate-900">Servicii active</h1>
          <p className="text-slate-500">Evidența serviciilor clienților (hosting, VPS, domenii, e-mail)</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800">
          <PlusIcon size={18} /> Adaugă serviciu
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Total servicii" value={services.length} icon={<Server size={20} />} color="text-slate-900" />
        <StatCard title="Active" value={services.filter(s => s.status === 'active').length} icon={<CheckCircle size={20} />} color="text-green-600" />
        <StatCard title="În așteptare" value={services.filter(s => s.status === 'pending').length} icon={<AlertTriangle size={20} />} color="text-amber-600" />
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-slate-50 text-xs text-slate-500 border-b border-slate-100">
              <th className="px-6 py-3 font-medium">Serviciu</th>
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-6 py-3 font-medium">Tip</th>
              <th className="px-6 py-3 font-medium">Resurse</th>
              <th className="px-6 py-3 font-medium">Expiră</th>
              <th className="px-6 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {services.map((s) => {
              const Icon = TYPE_ICONS[s.type] || Server
              return (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-semibold text-slate-600">
                        <Icon size={16} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-900">{s.serviceNumber}</p>
                        <p className="text-xs text-slate-500">{s.productName}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{s.clientName}</td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {s.type === 'vps' ? 'VPS' : s.type === 'hosting' ? 'Hosting' : s.type === 'domeniu' ? 'Domeniu' : 'E-mail'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {s.type === 'vps' ? `${s.cpuCores ?? 0} vCPU • ${(s.ramMb ?? 0) / 1024} GB RAM • ${s.storageGb ?? 0} GB SSD` : '—'}
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    {new Date(s.expiresAt).toLocaleDateString('ro-RO')}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${STATUS_COLOR[s.status]}`}>
                      {STATUS_LABELS[s.status]}
                    </span>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

function PlusIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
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
