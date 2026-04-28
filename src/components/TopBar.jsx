import { Search, Bell, Plus } from 'lucide-react'

export default function TopBar({ title, subtitle, action, onAction }) {
  return (
    <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-axon-gray-150">
      <div className="flex items-center justify-between px-8 py-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-axon-ink">{title}</h1>
          {subtitle && (
            <p className="text-xs text-axon-gray-500 mt-0.5">{subtitle}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative hidden md:block">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-axon-gray-400" />
            <input
              type="text"
              placeholder="Buscar cotización, cliente..."
              className="bg-axon-gray-50 border border-axon-gray-150 rounded-lg pl-9 pr-4 py-2 text-sm w-72 focus:outline-none focus:bg-white focus:border-axon-yellow focus:ring-2 focus:ring-axon-yellow/20 transition-all"
            />
          </div>

          <button className="relative p-2 rounded-lg bg-white border border-axon-gray-200 hover:border-axon-gray-300 transition-colors">
            <Bell className="w-4 h-4 text-axon-gray-600" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full pulse-dot"></span>
          </button>

          {action && (
            <button
              onClick={onAction}
              className="btn-yellow flex items-center gap-2 px-4 py-2 text-sm"
            >
              <Plus className="w-4 h-4" strokeWidth={2.5} />
              <span>{action}</span>
            </button>
          )}
        </div>
      </div>
    </header>
  )
}
