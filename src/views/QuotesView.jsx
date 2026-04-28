import { useState } from 'react'
import { Filter, ArrowDownUp } from 'lucide-react'
import RecentQuotesTable from '../components/RecentQuotesTable'

export default function QuotesView() {
  const [filter, setFilter] = useState('todas')

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Stats summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4">
          <div className="text-xs text-axon-gray-500 mb-1">Total cotizaciones</div>
          <div className="text-2xl font-bold text-axon-ink">187</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-axon-gray-500 mb-1">Pendientes</div>
          <div className="text-2xl font-bold text-axon-ink">12</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-axon-gray-500 mb-1">Ganadas</div>
          <div className="text-2xl font-bold text-emerald-700">119</div>
        </div>
        <div className="card p-4">
          <div className="text-xs text-axon-gray-500 mb-1">Win rate</div>
          <div className="text-2xl font-bold axon-text-gradient">64%</div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex items-center gap-1 p-1 bg-axon-gray-100 rounded-lg">
          {[
            { id: 'todas', label: 'Todas' },
            { id: 'pendiente', label: 'Pendientes' },
            { id: 'enviada', label: 'Enviadas' },
            { id: 'ganada', label: 'Ganadas' },
            { id: 'perdida', label: 'Perdidas' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setFilter(tab.id)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                filter === tab.id
                  ? 'bg-white text-axon-ink shadow-soft'
                  : 'text-axon-gray-600 hover:text-axon-ink'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button className="btn-secondary flex items-center gap-2 px-3 py-2 text-xs">
            <Filter className="w-3.5 h-3.5" />
            <span>Filtros</span>
          </button>
          <button className="btn-secondary flex items-center gap-2 px-3 py-2 text-xs">
            <ArrowDownUp className="w-3.5 h-3.5" />
            <span>Ordenar</span>
          </button>
        </div>
      </div>

      <RecentQuotesTable />
    </div>
  )
}
