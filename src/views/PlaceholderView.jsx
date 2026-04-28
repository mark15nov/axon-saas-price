import { Construction } from 'lucide-react'

export default function PlaceholderView({ title, description }) {
  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-16 h-16 rounded-2xl bg-axon-yellow-bg text-axon-yellow-dark flex items-center justify-center mb-4">
          <Construction className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold mb-2 text-axon-ink">{title}</h2>
        <p className="text-axon-gray-500 max-w-md">{description}</p>
        <button className="mt-6 btn-yellow px-5 py-2.5 text-sm">
          Notificarme cuando esté listo
        </button>
      </div>
    </div>
  )
}
