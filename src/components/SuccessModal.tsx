import { CheckCircle, X } from 'lucide-react'

interface SuccessModalProps {
  open: boolean
  title: string
  message: string
  onClose: () => void
}

export default function SuccessModal({ open, title, message, onClose }: SuccessModalProps) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-6 text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          onClick={onClose}
          aria-label="Fechar"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-1">{title}</h3>
        <p className="text-sm text-gray-500 mb-5">{message}</p>
        <button
          onClick={onClose}
          className="w-full bg-green-700 hover:bg-green-800 text-white py-2.5 rounded-lg font-semibold transition-colors"
        >
          Entendi
        </button>
      </div>
    </div>
  )
}
