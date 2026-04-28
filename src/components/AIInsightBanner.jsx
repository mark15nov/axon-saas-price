import { Sparkles, ArrowRight } from 'lucide-react'

export default function AIInsightBanner() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-axon-yellow-bg via-white to-white border border-axon-yellow/30 rounded-xl p-5 mb-8 shadow-soft">
      <div className="absolute top-0 right-0 w-72 h-72 bg-axon-yellow/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/4 pointer-events-none"></div>

      <div className="relative flex flex-col md:flex-row md:items-center gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="w-11 h-11 rounded-xl axon-gradient flex items-center justify-center shrink-0 shadow-yellow">
            <Sparkles className="w-5 h-5 text-axon-ink" strokeWidth={2.5} />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-bold text-axon-yellow-dark uppercase tracking-[0.15em]">AXON Brain · Resumen del día</span>
            </div>
            <h3 className="text-base md:text-lg font-bold mb-1 leading-snug text-axon-ink">
              Tienes <span className="axon-text-gradient">3 cotizaciones críticas</span> para enviar hoy con margen optimizado.
            </h3>
            <p className="text-sm text-axon-gray-600">
              Si las envías a precio sugerido, podrías cerrar hasta{' '}
              <span className="text-axon-ink font-semibold">$487,000 MXN</span> en deals esta semana,
              con un margen <span className="text-emerald-700 font-semibold">+8% mayor</span> al histórico.
            </p>
          </div>
        </div>

        <button className="btn-primary flex items-center gap-2 px-4 py-2.5 text-sm shrink-0 group">
          <span>Ver oportunidades</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </div>
  )
}
