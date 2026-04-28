import { ArrowUpRight, MoreHorizontal } from 'lucide-react'
import { cotizacionesRecientes, formatMXN } from '../data/mockData'

const estadoConfig = {
  pendiente: { label: 'Pendiente', color: 'bg-axon-gray-100 text-axon-gray-700', dot: 'bg-axon-gray-400' },
  enviada: { label: 'Enviada', color: 'bg-blue-50 text-blue-700', dot: 'bg-blue-500' },
  ganada: { label: 'Ganada', color: 'bg-emerald-50 text-emerald-700', dot: 'bg-emerald-500' },
  perdida: { label: 'Perdida', color: 'bg-red-50 text-red-700', dot: 'bg-red-500' },
}

const urgenciaConfig = {
  baja: 'text-axon-gray-500',
  media: 'text-blue-600',
  alta: 'text-orange-600',
  critica: 'text-red-600 font-bold',
}

export default function RecentQuotesTable() {
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center justify-between p-5 border-b border-axon-gray-100">
        <div>
          <h3 className="text-base font-bold text-axon-ink">Cotizaciones recientes</h3>
          <p className="text-xs text-axon-gray-500 mt-0.5">Últimos 7 días · Ordenado por fecha</p>
        </div>
        <button className="text-xs font-semibold text-axon-yellow-dark hover:text-axon-ink transition-colors flex items-center gap-1">
          Ver todas
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-axon-gray-100 bg-axon-gray-50/50">
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-5 py-3">Cliente</th>
              <th className="text-left text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-3 py-3">Producto</th>
              <th className="text-right text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-3 py-3">Precio sugerido</th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-3 py-3">Margen</th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-3 py-3">Prob.</th>
              <th className="text-center text-[10px] font-bold uppercase tracking-wider text-axon-gray-500 px-3 py-3">Estado</th>
              <th className="px-3 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {cotizacionesRecientes.map((q) => {
              const estado = estadoConfig[q.estado]
              return (
                <tr
                  key={q.id}
                  className="border-b border-axon-gray-100 last:border-b-0 hover:bg-axon-gray-50/50 transition-colors cursor-pointer group"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-lg bg-axon-gray-100 flex items-center justify-center text-xs font-bold text-axon-gray-700 shrink-0">
                        {q.cliente.split(' ').slice(0, 2).map(w => w[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-axon-ink truncate">{q.cliente}</div>
                        <div className="text-xs text-axon-gray-500 flex items-center gap-1.5">
                          <span>{q.industria}</span>
                          <span>·</span>
                          <span className={urgenciaConfig[q.urgencia]}>
                            Urgencia {q.urgencia}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4">
                    <div className="text-sm text-axon-ink truncate max-w-[220px]">{q.producto}</div>
                    <div className="text-xs text-axon-gray-500">
                      {q.cantidad} {q.unidad}
                    </div>
                  </td>
                  <td className="px-3 py-4 text-right">
                    <div className="text-sm font-bold text-axon-ink">{formatMXN(q.precioOptimo)}</div>
                    <div className="text-xs text-axon-gray-500">
                      Piso: {formatMXN(q.precioPiso)}
                    </div>
                  </td>
                  <td className="px-3 py-4 text-center">
                    <span className="text-sm font-semibold text-emerald-700">
                      {q.margenOptimo}%
                    </span>
                  </td>
                  <td className="px-3 py-4 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-sm font-bold text-axon-ink">{q.probabilidadGanar}%</span>
                      <div className="w-12 h-1 bg-axon-gray-100 rounded-full overflow-hidden mt-1">
                        <div
                          className="h-full bg-axon-yellow rounded-full"
                          style={{ width: `${q.probabilidadGanar}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td className="px-3 py-4 text-center">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${estado.color}`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${estado.dot}`}></span>
                      {estado.label}
                    </span>
                  </td>
                  <td className="px-3 py-4">
                    <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-axon-gray-100 transition-all">
                      <MoreHorizontal className="w-4 h-4 text-axon-gray-500" />
                    </button>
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
