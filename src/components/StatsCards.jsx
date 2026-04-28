import { FileText, Trophy, TrendingUp, DollarSign, ArrowUp, ArrowDown } from 'lucide-react'
import { dashboardStats, formatMXN } from '../data/mockData'

function StatCard({ icon: Icon, label, value, sublabel, accent, delta, deltaIsGood, deltaSuffix = '%' }) {
  return (
    <div className="card card-hover p-5">
      <div className="flex items-start justify-between mb-4">
        <div className={`w-9 h-9 rounded-lg ${accent} flex items-center justify-center`}>
          <Icon className="w-4.5 h-4.5" strokeWidth={2} />
        </div>
        {delta !== undefined && (
          <div className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-md ${
            deltaIsGood ? 'text-emerald-700 bg-emerald-50' : 'text-red-700 bg-red-50'
          }`}>
            {deltaIsGood ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
            <span>{Math.abs(delta)}{deltaSuffix}</span>
          </div>
        )}
      </div>
      <div className="text-[28px] font-bold tracking-tight mb-0.5 text-axon-ink leading-none">{value}</div>
      <div className="text-sm text-axon-gray-600 mt-2">{label}</div>
      {sublabel && (
        <div className="text-xs text-axon-gray-500 mt-3 pt-3 border-t border-axon-gray-100">
          {sublabel}
        </div>
      )}
    </div>
  )
}

export default function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <StatCard
        icon={FileText}
        label="Cotizaciones este mes"
        value={dashboardStats.cotizacionesMes}
        sublabel="vs 142 del mes pasado"
        accent="bg-blue-50 text-blue-600"
        delta={32}
        deltaIsGood={true}
      />
      <StatCard
        icon={Trophy}
        label="Tasa de cierre"
        value={`${dashboardStats.tasaGanada}%`}
        sublabel="Win rate con precio sugerido"
        accent="bg-axon-yellow-soft text-axon-yellow-dark"
        delta={dashboardStats.tasaGanadaDelta}
        deltaIsGood={true}
      />
      <StatCard
        icon={TrendingUp}
        label="Margen promedio"
        value={`${dashboardStats.margenPromedio}%`}
        sublabel="Mejora vs último trimestre"
        accent="bg-emerald-50 text-emerald-600"
        delta={dashboardStats.margenDelta}
        deltaIsGood={true}
      />
      <StatCard
        icon={DollarSign}
        label="Ingreso extra generado"
        value={formatMXN(dashboardStats.ingresoExtra)}
        sublabel={`+${formatMXN(dashboardStats.margenPerdidoEvitado)} en margen recuperado`}
        accent="bg-axon-yellow-soft text-axon-yellow-dark"
        delta={dashboardStats.ingresoExtraDelta}
        deltaIsGood={true}
      />
    </div>
  )
}
