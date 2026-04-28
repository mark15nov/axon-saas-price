import { Trophy } from 'lucide-react'
import { equipoVentas } from '../data/mockData'

export default function TeamPanel() {
  const sorted = [...equipoVentas].sort((a, b) => b.dealsGanados - a.dealsGanados)
  const maxDeals = Math.max(...sorted.map(s => s.dealsGanados))

  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-axon-yellow-dark" />
          <h3 className="text-base font-bold text-axon-ink">Top vendedores · Abril</h3>
        </div>
        <button className="text-xs font-semibold text-axon-yellow-dark hover:text-axon-ink">
          Ver equipo
        </button>
      </div>

      <div className="space-y-3">
        {sorted.map((v, i) => {
          const pct = (v.dealsGanados / maxDeals) * 100
          const rank = i + 1
          const initials = v.nombre.split(' ').map(w => w[0]).join('')

          return (
            <div key={v.nombre} className="flex items-center gap-3">
              <div className={`relative w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${
                rank === 1
                  ? 'bg-axon-yellow text-axon-ink'
                  : 'bg-axon-gray-100 text-axon-gray-700'
              }`}>
                {initials}
                {rank === 1 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-axon-ink rounded-full flex items-center justify-center text-[9px] font-bold text-axon-yellow">
                    1
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <div className="text-sm font-semibold text-axon-ink truncate">{v.nombre}</div>
                  <div className="text-xs font-bold text-axon-ink shrink-0 ml-2">
                    {v.dealsGanados} <span className="font-normal text-axon-gray-500">deals</span>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-axon-gray-500 mb-1.5">
                  <span>Margen <span className="font-semibold text-axon-ink">{v.margenPromedio}%</span></span>
                  <span>Disciplina <span className="font-semibold text-emerald-700">{v.disciplinaPrecio}%</span></span>
                </div>
                <div className="h-1.5 bg-axon-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      rank === 1
                        ? 'bg-gradient-to-r from-axon-yellow-dark to-axon-yellow'
                        : 'bg-axon-gray-300'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
