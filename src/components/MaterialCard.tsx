import { Box, Heart, MapPin } from 'lucide-react'
import SafeImage from './SafeImage'
import ConditionBadge from './ConditionBadge'
import type { Material } from '../types'

interface MaterialCardProps {
  material: Material
  onOpen?: (m: Material) => void
}

export default function MaterialCard({ material, onOpen }: MaterialCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <div className="relative h-40 w-full bg-gray-200">
        <SafeImage src={material.imagem} alt={material.titulo} className="w-full h-full object-cover" />
        <button className="absolute top-3 right-3 p-1.5 bg-white rounded-full text-gray-400 hover:text-red-500 shadow-sm transition-colors">
          <Heart className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 mb-2 truncate">{material.titulo}</h3>

        <div className="flex items-center mb-4">
          <ConditionBadge condicao={material.condicao} />
        </div>

        <div className="space-y-2 mt-auto">
          <div className="flex text-sm text-gray-600">
            <Box className="w-4 h-4 mr-2 text-gray-400 shrink-0" />
            <div className="flex-1">
              <span className="text-xs text-gray-400 block">Quantidade</span>
              <span className="font-medium">{material.quantidade}</span>
            </div>
            <MapPin className="w-4 h-4 mr-2 text-gray-400 shrink-0 ml-2" />
            <div className="flex-1">
              <span className="text-xs text-gray-400 block">Localização</span>
              <span className="truncate block max-w-[110px]" title={material.localizacao}>
                {material.localizacao}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
          <span className="text-xs text-gray-400">Publicado {material.publicado}</span>
          <button
            onClick={() => onOpen?.(material)}
            className="text-sm font-medium text-green-700 border border-green-700 rounded px-3 py-1.5 hover:bg-green-50 transition-colors"
          >
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  )
}
