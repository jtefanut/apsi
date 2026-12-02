'use client'
import Link from 'next/link'
import {
  Server,
  Users,
  Package,
  CreditCard,
  Headphones,
  Building,
  DollarSign,
  TrendingUp,
} from 'lucide-react'

export default function ShowPage() {
  const stats = [
    { label: 'Clienți activi', value: '12', icon: Users },
    { label: 'Comenzi în așteptare', value: '3', icon: Package },
    { label: 'Facturi neachitate', value: '8', icon: CreditCard },
    { label: 'Venituri lunare (MRR)', value: '2.450 RON', icon: DollarSign },
  ]

  const features = [
    { label: 'Evidență clienți', desc: 'Persoane fizice și juridice, date de contact și conturi.', icon: Users },
    { label: 'Produse și prețuri', desc: 'Hosting, VPS, domenii, e-mail, suport, administrate.', icon: Package },
    { label: 'Comenzi și facturi', desc: 'Înregistrare, confirmare, facturare și plăți.', icon: CreditCard },
    { label: 'Servicii active', desc: 'VPS, hosting, domenii, e-mail cu resurse alocate.', icon: Server },
    { label: 'Tichete de asistență', desc: 'Solicități clienți cu prioritate și stare.', icon: Headphones },
    { label: 'Furnizori', desc: 'Infrastructură, conectivitate, domenii, securitate, plăți.', icon: Building },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="border-b border-slate-200 bg-white px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="font-serif font-bold text-xl tracking-tight">
            EHMS
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="px-3 py-2 bg-slate-900 text-white text-sm rounded-md hover:bg-slate-800">
              Intra în sistem
            </Link>
          </div>
        </div>
      </nav>

      <header className="px-4 py-8 text-center">
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-slate-900 mb-3">
          EHMS — Eloquence Hosting Management
        </h1>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          Sistemul centralizează clienții, comenzile, facturile, plățile, serviciile, ticketurile de asistență
          și furnizorii unei companii de hosting. Departamentele Comercial, Financiar-Contabil și Tehnic lucrează
          în același interfață, cu roluri și drepturi de acces diferite.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/dashboard"
            className="px-6 py-3 bg-slate-900 text-white text-sm font-medium rounded-md hover:bg-slate-800 transition-colors"
          >
            Accesează panoul de control
          </Link>
        </div>
      </header>

      <div className="px-4 py-6">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Indicatori</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          {stats.map((s) => (
            <div key={s.label} className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-500 uppercase">{s.label}</p>
                <s.icon className="w-5 h-5 text-slate-900" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 py-6">
        <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Ce face sistemul</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {features.map((f) => (
            <div key={f.label} className="bg-white border border-slate-200 p-4 rounded-lg shadow-sm">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 mb-3">
                <f.icon className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-medium text-slate-900 mb-1">{f.label}</h3>
              <p className="text-xs text-slate-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <footer className="border-t border-slate-200 bg-white px-4 py-4 text-center">
        <p className="text-xs text-slate-500">
          ELOQUENCE HOSTING S.R.L. — Proiect demonstrativ EHMS. Toate datele sunt simulate.
        </p>
      </footer>
    </div>
  )
}
