import { LayoutDashboard, FileText, Users, TrendingUp, Settings, Brain, Zap, Target, Receipt } from 'lucide-react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'quote', label: 'Nueva cotización', icon: FileText, isPrimary: true },
  { id: 'quotes', label: 'Cotizaciones', icon: Receipt, badge: 12 },
  { id: 'clients', label: 'Clientes', icon: Users },
  { id: 'team', label: 'Equipo de ventas', icon: Target },
  { id: 'insights', label: 'Insights', icon: TrendingUp },
  { id: 'ai', label: 'AXON Brain', icon: Brain, isPro: true },
]

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <aside className="w-64 bg-white border-r border-axon-gray-150 flex flex-col h-screen sticky top-0">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-axon-gray-150">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 axon-gradient rounded-lg flex items-center justify-center shadow-yellow">
            <Zap className="w-4.5 h-4.5 text-axon-ink" strokeWidth={2.5} />
          </div>
          <div>
            <div className="font-bold text-base leading-none text-axon-ink">AXON</div>
            <div className="text-[10px] text-axon-gray-500 font-semibold tracking-[0.15em] mt-0.5">PRICE</div>
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-0.5">
        <div className="text-[10px] text-axon-gray-400 uppercase tracking-wider font-bold px-3 mb-2">
          Operación
        </div>
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id
          const isPrimary = item.isPrimary

          if (isPrimary) {
            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all my-2 ${
                  isActive
                    ? 'bg-axon-yellow text-axon-ink shadow-yellow'
                    : 'bg-axon-ink text-white hover:bg-axon-ink-soft'
                }`}
              >
                <Icon className="w-4 h-4" strokeWidth={2.2} />
                <span className="flex-1 text-left">{item.label}</span>
              </button>
            )
          }

          return (
            <button
              key={item.id}
              onClick={() => setActiveView(item.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive
                  ? 'bg-axon-yellow-bg text-axon-ink'
                  : 'text-axon-gray-600 hover:bg-axon-gray-50 hover:text-axon-ink'
              }`}
            >
              <Icon className="w-4 h-4" strokeWidth={2} />
              <span className="flex-1 text-left">{item.label}</span>
              {item.badge && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                  isActive ? 'bg-axon-yellow text-axon-ink' : 'bg-axon-gray-100 text-axon-gray-700'
                }`}>
                  {item.badge}
                </span>
              )}
              {item.isPro && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-axon-ink text-axon-yellow">
                  PRO
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Bottom: Settings + User */}
      <div className="px-3 py-3 border-t border-axon-gray-150 space-y-2">
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium text-axon-gray-600 hover:bg-axon-gray-50 hover:text-axon-ink transition-all">
          <Settings className="w-4 h-4" strokeWidth={2} />
          <span>Configuración</span>
        </button>
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-lg bg-axon-gray-50">
          <div className="w-8 h-8 rounded-full axon-gradient flex items-center justify-center text-axon-ink font-bold text-xs">
            MT
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-semibold truncate text-axon-ink">Mark Trachtman</div>
            <div className="text-xs text-axon-gray-500 truncate">Profit120</div>
          </div>
        </div>
      </div>
    </aside>
  )
}
