import { useState } from 'react'
import { Sparkles, Building2, Package, Zap, AlertTriangle, Info, ChevronRight, Send, Save, RefreshCw, Check } from 'lucide-react'
import { cotizacionActiva, formatMXN } from '../data/mockData'

const urgenciaConfig = {
  baja: { label: 'Baja', color: 'bg-axon-gray-100 text-axon-gray-700' },
  media: { label: 'Media', color: 'bg-blue-50 text-blue-700' },
  alta: { label: 'Alta', color: 'bg-orange-50 text-orange-700' },
  critica: { label: 'Crítica', color: 'bg-red-50 text-red-700' },
}

function PriceRangeCard({ tier, data, isSelected, onSelect }) {
  const isOptimal = tier === 'optimo'
  const isAggressive = tier === 'agresivo'
  const isFloor = tier === 'piso'

  const labels = {
    piso: 'Piso',
    optimo: 'Óptimo',
    agresivo: 'Agresivo',
  }

  const subtitles = {
    piso: 'No bajar de aquí',
    optimo: 'Cotiza con confianza',
    agresivo: 'Si hay urgencia confirmada',
  }

  const colors = {
    piso: {
      ring: 'border-axon-gray-200',
      bg: 'bg-white',
      label: 'bg-axon-gray-100 text-axon-gray-700',
      barGradient: 'from-axon-gray-400 to-axon-gray-500',
    },
    optimo: {
      ring: 'border-axon-yellow shadow-yellow-lg',
      bg: 'bg-gradient-to-br from-axon-yellow-bg to-white',
      label: 'bg-axon-yellow text-axon-ink',
      barGradient: 'from-axon-yellow-dark to-axon-yellow',
    },
    agresivo: {
      ring: 'border-axon-gray-200',
      bg: 'bg-white',
      label: 'bg-emerald-100 text-emerald-700',
      barGradient: 'from-emerald-500 to-emerald-600',
    },
  }

  const c = colors[tier]

  return (
    <button
      onClick={() => onSelect(tier)}
      className={`relative text-left rounded-xl border-2 p-5 transition-all hover:shadow-medium ${c.ring} ${c.bg} ${
        isSelected ? 'scale-[1.02] shadow-medium' : ''
      }`}
    >
      {isOptimal && (
        <div className="absolute -top-3 left-5 flex items-center gap-1 bg-axon-yellow text-axon-ink text-[10px] font-bold px-2.5 py-1 rounded-full shadow-yellow uppercase tracking-wider">
          <Sparkles className="w-3 h-3" />
          Recomendado
        </div>
      )}

      <div className="flex items-center justify-between mb-3">
        <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${c.label}`}>
          {labels[tier]}
        </span>
        {isSelected && (
          <div className="w-5 h-5 rounded-full bg-axon-ink flex items-center justify-center">
            <Check className="w-3 h-3 text-white" strokeWidth={3} />
          </div>
        )}
      </div>

      <div className="text-xs text-axon-gray-500 mb-2">{subtitles[tier]}</div>

      <div className="text-2xl font-bold text-axon-ink tracking-tight mb-1">
        {formatMXN(data.precio)}
      </div>
      <div className="text-xs text-axon-gray-500 mb-4">
        ${data.precioUnitario}/kg · Margen {data.margen}%
      </div>

      {/* Probability bar */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs">
          <span className="text-axon-gray-600">Prob. ganar</span>
          <span className="font-bold text-axon-ink">{data.probabilidad}%</span>
        </div>
        <div className="h-2 bg-axon-gray-100 rounded-full overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${c.barGradient} rounded-full transition-all duration-500`}
            style={{ width: `${data.probabilidad}%` }}
          />
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-axon-gray-100">
        <div className="flex items-center justify-between text-xs">
          <span className="text-axon-gray-500">Ganancia</span>
          <span className="font-bold text-emerald-700">{formatMXN(data.ganancia)}</span>
        </div>
      </div>
    </button>
  )
}

export default function PricingWorkspace() {
  const [selectedTier, setSelectedTier] = useState('optimo')
  const [analyzing, setAnalyzing] = useState(false)
  const [showResult, setShowResult] = useState(true)

  const c = cotizacionActiva
  const selected = c.rangos[selectedTier]

  const handleReanalyze = () => {
    setAnalyzing(true)
    setShowResult(false)
    setTimeout(() => {
      setAnalyzing(false)
      setShowResult(true)
    }, 1600)
  }

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      {/* Workspace header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2 text-xs text-axon-gray-500 mb-1">
            <span>Cotizaciones</span>
            <ChevronRight className="w-3 h-3" />
            <span>Nueva</span>
          </div>
          <h2 className="text-2xl font-bold text-axon-ink">Análisis de pricing</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReanalyze}
            disabled={analyzing}
            className="btn-secondary flex items-center gap-2 px-3 py-2 text-sm"
          >
            <RefreshCw className={`w-4 h-4 ${analyzing ? 'animate-spin' : ''}`} />
            <span>{analyzing ? 'Analizando...' : 'Re-analizar'}</span>
          </button>
          <button className="btn-secondary flex items-center gap-2 px-3 py-2 text-sm">
            <Save className="w-4 h-4" />
            <span>Guardar borrador</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT: Input form (1 col) */}
        <div className="space-y-4">
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                <Building2 className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-axon-ink">Cliente</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="label-field block mb-1.5">Empresa</label>
                <input type="text" className="input-field" defaultValue={c.cliente} />
              </div>
              <div>
                <label className="label-field block mb-1.5">Contacto</label>
                <input type="text" className="input-field" defaultValue={c.contacto} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="label-field block mb-1.5">Industria</label>
                  <input type="text" className="input-field" defaultValue={c.industria} />
                </div>
                <div>
                  <label className="label-field block mb-1.5">Plazo</label>
                  <input type="text" className="input-field" defaultValue={c.plazoEntrega} />
                </div>
              </div>
            </div>

            {/* Auto-detected info */}
            <div className="mt-4 pt-4 border-t border-axon-gray-100">
              <div className="text-[10px] font-bold uppercase tracking-wider text-axon-yellow-dark mb-2 flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                Datos detectados por AXON
              </div>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-axon-gray-500">Facturación anual</span>
                  <span className="font-semibold text-axon-ink">{formatMXN(c.empresa.facturacionAnual)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-axon-gray-500">Empleados</span>
                  <span className="font-semibold text-axon-ink">{c.empresa.empleados}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-axon-gray-500">Cliente desde</span>
                  <span className="font-semibold text-axon-ink">{Math.floor(c.historial.totalDeals && 1460/365)} años</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-axon-gray-500">Deals históricos</span>
                  <span className="font-semibold text-axon-ink">{c.historial.deals_ganados}/{c.historial.totalDeals} ganados</span>
                </div>
              </div>
            </div>
          </div>

          {/* Producto */}
          <div className="card p-5">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-axon-ink">Producto</h3>
            </div>

            <div className="space-y-3">
              <div>
                <label className="label-field block mb-1.5">Descripción</label>
                <textarea
                  rows={2}
                  className="input-field resize-none"
                  defaultValue={c.producto}
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="label-field block mb-1.5">Cantidad</label>
                  <input type="number" className="input-field" defaultValue={c.cantidad} />
                </div>
                <div>
                  <label className="label-field block mb-1.5">Unidad</label>
                  <input type="text" className="input-field" defaultValue={c.unidad} />
                </div>
              </div>
              <div>
                <label className="label-field block mb-1.5">Urgencia</label>
                <div className="flex gap-1.5">
                  {Object.entries(urgenciaConfig).map(([key, conf]) => (
                    <button
                      key={key}
                      className={`flex-1 text-xs font-semibold py-2 rounded-lg transition-all ${
                        c.urgencia === key
                          ? `${conf.color} ring-2 ring-offset-1 ring-current`
                          : 'bg-axon-gray-50 text-axon-gray-500 hover:bg-axon-gray-100'
                      }`}
                    >
                      {conf.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: AI Recommendation (2 cols) */}
        <div className="lg:col-span-2 space-y-4">
          {/* AI Header */}
          <div className="card p-5 bg-gradient-to-br from-white via-axon-yellow-bg to-white border-axon-yellow/30">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="w-11 h-11 rounded-xl axon-gradient flex items-center justify-center shadow-yellow">
                  <Zap className="w-5 h-5 text-axon-ink" strokeWidth={2.5} />
                </div>
                {!analyzing && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white pulse-dot"></span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <h3 className="text-base font-bold text-axon-ink">Análisis de AXON Brain</h3>
                  {!analyzing && (
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded">
                      Listo
                    </span>
                  )}
                </div>
                <p className="text-sm text-axon-gray-600">
                  {analyzing
                    ? 'Procesando 14 deals históricos, 3 competidores, perfil del prospecto...'
                    : c.analisisIA.perfilCliente}
                </p>
              </div>
            </div>

            {!analyzing && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-axon-yellow/30">
                <div className="text-xs">
                  <span className="text-axon-gray-500">Elasticidad detectada: </span>
                  <span className="text-axon-ink font-medium">{c.analisisIA.elasticidadDetectada}</span>
                </div>
                <div className="text-xs">
                  <span className="text-axon-gray-500">Señal de urgencia: </span>
                  <span className="text-emerald-700 font-semibold">{c.analisisIA.señalUrgencia}</span>
                </div>
              </div>
            )}

            {analyzing && (
              <div className="space-y-2">
                <div className="h-2 bg-axon-yellow-bg rounded-full overflow-hidden">
                  <div className="h-full bg-axon-yellow animate-shimmer rounded-full" style={{ width: '60%' }}></div>
                </div>
                <div className="flex items-center justify-between text-xs text-axon-gray-500">
                  <span>Analizando histórico de deals...</span>
                  <span>60%</span>
                </div>
              </div>
            )}
          </div>

          {/* Price ranges */}
          {showResult && (
            <div className="animate-slide-up">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-axon-ink">Rangos de precio sugeridos</h3>
                <span className="text-xs text-axon-gray-500">Basado en perfil + histórico + mercado</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3">
                <PriceRangeCard
                  tier="piso"
                  data={c.rangos.piso}
                  isSelected={selectedTier === 'piso'}
                  onSelect={setSelectedTier}
                />
                <PriceRangeCard
                  tier="optimo"
                  data={c.rangos.optimo}
                  isSelected={selectedTier === 'optimo'}
                  onSelect={setSelectedTier}
                />
                <PriceRangeCard
                  tier="agresivo"
                  data={c.rangos.agresivo}
                  isSelected={selectedTier === 'agresivo'}
                  onSelect={setSelectedTier}
                />
              </div>
            </div>
          )}

          {/* Argumentos de venta */}
          {showResult && (
            <div className="card p-5 animate-slide-up">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-sm font-bold text-axon-ink">Argumentos para defender el precio</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-axon-yellow-bg text-axon-yellow-dark px-2 py-0.5 rounded">
                  Generado por IA
                </span>
              </div>

              <div className="space-y-2.5">
                {c.argumentos.map((arg, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 bg-axon-gray-50 rounded-lg">
                    <div className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                      arg.peso === 'alto' ? 'bg-axon-yellow text-axon-ink' : 'bg-axon-gray-200 text-axon-gray-600'
                    }`}>
                      {i + 1}
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold text-axon-ink mb-0.5">{arg.titulo}</div>
                      <div className="text-xs text-axon-gray-600">{arg.detalle}</div>
                    </div>
                    {arg.peso === 'alto' && (
                      <span className="text-[10px] font-bold bg-axon-ink text-white px-1.5 py-0.5 rounded shrink-0">
                        FUERTE
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Alertas */}
          {showResult && (
            <div className="space-y-2 animate-slide-up">
              {c.alertas.map((alerta, i) => {
                const isWarning = alerta.tipo === 'warning'
                const Icon = isWarning ? AlertTriangle : Info
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 p-3.5 rounded-lg border ${
                      isWarning
                        ? 'bg-orange-50 border-orange-200 text-orange-900'
                        : 'bg-blue-50 border-blue-200 text-blue-900'
                    }`}
                  >
                    <Icon className={`w-4 h-4 mt-0.5 shrink-0 ${isWarning ? 'text-orange-600' : 'text-blue-600'}`} />
                    <p className="text-sm">{alerta.mensaje}</p>
                  </div>
                )
              })}
            </div>
          )}

          {/* Action buttons */}
          {showResult && (
            <div className="flex items-center gap-3 p-5 bg-axon-ink rounded-xl animate-slide-up">
              <div className="flex-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-axon-yellow mb-1">
                  Cotización seleccionada
                </div>
                <div className="text-2xl font-bold text-white">
                  {formatMXN(selected.precio)}
                </div>
                <div className="text-xs text-axon-gray-400 mt-0.5">
                  Margen {selected.margen}% · Prob {selected.probabilidad}% · Ganancia {formatMXN(selected.ganancia)}
                </div>
              </div>
              <button className="btn-secondary px-4 py-3 text-sm">
                Generar PDF
              </button>
              <button className="btn-yellow flex items-center gap-2 px-5 py-3 text-sm">
                <Send className="w-4 h-4" />
                <span>Enviar cotización</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
