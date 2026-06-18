import { useState } from 'react'
import {
  ArrowLeft, Heart, Recycle, Tag, ChevronLeft, ChevronRight, ZoomIn, Box, MapPin,
  Calendar, Truck, CheckCircle, Users, Star, MessageSquare, Bookmark, Lock, AlertTriangle,
} from 'lucide-react'
import SafeImage from '../components/SafeImage'
import ConditionBadge from '../components/ConditionBadge'
import MapPlaceholder from '../components/MapPlaceholder'
import SuccessModal from '../components/SuccessModal'
import { useNav } from '../nav'
import type { Material } from '../types'

export default function MaterialDetail({ material }: { material: Material }) {
  const { goBack } = useNav()
  const galeria = material.galeria ?? [material.imagem]
  const [imgAtiva, setImgAtiva] = useState(0)
  const [modalAberto, setModalAberto] = useState(false)

  return (
    <div>
      <button
        onClick={goBack}
        className="flex items-center text-sm font-medium text-green-700 hover:text-green-800 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Voltar para resultados
      </button>

      <div className="flex items-center justify-between mb-4">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-3">
          {material.titulo}
          <button className="text-gray-400 hover:text-red-500 transition-colors">
            <Heart className="w-6 h-6" />
          </button>
        </h1>
      </div>

      <div className="flex gap-2 mb-8">
        <ConditionBadge condicao={material.condicao} size="md" />
        {material.tags?.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold text-green-800 bg-green-100 border border-green-200"
          >
            <Tag className="w-3.5 h-3.5 mr-1.5" />
            {tag}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Galeria + descrição */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
            <div className="relative h-80 rounded-lg overflow-hidden bg-gray-100 group">
              <SafeImage src={galeria[imgAtiva]} alt={material.titulo} className="w-full h-full object-cover" />
              <button
                onClick={() => setImgAtiva((i) => (i - 1 + galeria.length) % galeria.length)}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-700 shadow-md transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setImgAtiva((i) => (i + 1) % galeria.length)}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-700 shadow-md transition-all opacity-0 group-hover:opacity-100"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
              <button className="absolute top-3 right-3 w-8 h-8 bg-white/90 hover:bg-white rounded-full flex items-center justify-center text-gray-700 shadow-sm transition-all">
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            {galeria.length > 1 && (
              <div className="flex gap-2 mt-2">
                {galeria.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setImgAtiva(idx)}
                    className={`h-20 flex-1 rounded-md overflow-hidden border-2 ${idx === imgAtiva ? 'border-green-600' : 'border-transparent'}`}
                  >
                    <SafeImage src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Descrição do material</h2>
            <p className="text-gray-700 text-sm mb-4 leading-relaxed">
              {material.descricao || 'Sem descrição detalhada disponível para este item.'}
            </p>

            {material.detalhes && (
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-2 mb-6">
                {material.detalhes.map((d, idx) => (
                  <li key={idx}>{d}</li>
                ))}
              </ul>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <h3 className="flex items-center font-semibold text-amber-800 mb-2 text-sm">
                <AlertTriangle className="w-4 h-4 mr-2" />
                Observações importantes
              </h3>
              <p className="text-xs text-amber-800 leading-relaxed">
                O material está armazenado na área externa da obra, protegido da chuva. Recomenda-se
                trazer proteção adequada para o transporte.
              </p>
            </div>
          </div>
        </div>

        {/* Infos + doador + mapa */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Informações do material</h2>
            <div className="space-y-4">
              <InfoRow icon={<Recycle className="w-5 h-5 text-gray-400" />} label="Condição">
                <ConditionBadge condicao={material.condicao} />
              </InfoRow>
              <InfoRow icon={<Box className="w-5 h-5 text-gray-400" />} label="Quantidade disponível">
                <p className="text-sm font-medium text-gray-900">{material.quantidade}</p>
              </InfoRow>
              <InfoRow icon={<MapPin className="w-5 h-5 text-gray-400" />} label="Localização">
                <p className="text-sm font-medium text-gray-900">{material.localizacao}</p>
              </InfoRow>
              <InfoRow icon={<Calendar className="w-5 h-5 text-gray-400" />} label="Data da publicação">
                <p className="text-sm font-medium text-gray-900">{material.dataPublicacao || material.publicado}</p>
              </InfoRow>
              <InfoRow icon={<Truck className="w-5 h-5 text-gray-400" />} label="Tipo de retirada">
                <p className="text-sm font-medium text-gray-900">{material.tipoRetirada || 'A combinar'}</p>
              </InfoRow>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-5">Sobre o doador</h2>
            <div className="flex items-start mb-5">
              <div className="w-14 h-14 bg-gray-100 rounded-full flex-shrink-0 border border-gray-200 overflow-hidden mr-4">
                <SafeImage
                  src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&q=80&w=150"
                  alt="Avatar do doador"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 flex items-center">
                  {material.doador?.nome || 'Doador Anônimo'}
                  <CheckCircle className="w-4 h-4 text-green-600 ml-1.5" />
                </h3>
                <p className="text-xs text-gray-500 mt-1">{material.doador?.projeto || 'Obra não especificada'}</p>
                <div className="flex items-center mt-1.5">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${i < Math.floor(material.doador?.rating || 0) ? 'fill-current' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 ml-1.5">{material.doador?.rating ?? '0.0'}</span>
                  <span className="text-xs text-gray-400 ml-1">({material.doador?.avaliacoes ?? 0} avaliações)</span>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-5">
              <div className="flex items-center text-sm text-gray-600">
                <CheckCircle className="w-4 h-4 text-gray-400 mr-2" />
                Doador verificado
              </div>
              <div className="flex items-center text-sm text-gray-600">
                <Users className="w-4 h-4 text-gray-400 mr-2" />
                Membro desde {material.doador?.membroDesde || '2024'}
              </div>
            </div>

            <button className="w-full text-sm font-semibold text-green-700 hover:text-green-800 text-center">
              Ver mais informações do doador
            </button>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Localização aproximada</h2>
            <MapPlaceholder className="w-full h-32 rounded-lg">
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <MapPin className="w-8 h-8 text-green-700 fill-green-100" />
                <span className="mt-1 text-xs font-bold bg-white/90 px-2 py-0.5 rounded text-gray-800 uppercase tracking-wider">
                  Xaxim
                </span>
              </div>
            </MapPlaceholder>
          </div>
        </div>

        {/* Ações */}
        <div className="lg:col-span-3 space-y-6">
          <div className="space-y-3">
            <button
              onClick={() => setModalAberto(true)}
              className="w-full bg-green-700 hover:bg-green-800 text-white py-3.5 rounded-lg font-bold shadow-sm transition-colors flex items-center justify-center gap-2"
            >
              <Truck className="w-5 h-5" />
              Solicitar retirada
            </button>
            <button className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-lg font-semibold shadow-sm transition-colors flex items-center justify-center gap-2">
              <MessageSquare className="w-5 h-5" />
              Falar com responsável
            </button>
            <button className="w-full bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-lg font-semibold shadow-sm transition-colors flex items-center justify-center gap-2">
              <Bookmark className="w-5 h-5" />
              Salvar material
            </button>
          </div>

          <div className="text-center text-xs text-gray-500 leading-relaxed px-2">
            <Lock className="w-3 h-3 inline mr-1 mb-0.5" />
            Seus dados estão protegidos.
            <br />
            A comunicação é feita dentro da plataforma.
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-base font-bold text-gray-900 mb-5">Como funciona a retirada</h2>
            <div className="space-y-6">
              <Passo n={1} ativo titulo="Solicitar retirada" texto="Envie sua solicitação ao doador pelo botão acima." />
              <Passo n={2} titulo="Combinar horário" texto="Aguarde o contato do responsável para combinar data e horário." />
              <Passo n={3} titulo="Retirar material" texto="Vá até o local combinado e faça a retirada com segurança." />
            </div>
            <p className="mt-6 text-xs text-gray-500 pt-5 border-t border-gray-100">
              Dúvidas? Veja nossas{' '}
              <a href="#" className="font-semibold text-green-700 hover:underline">dicas de retirada</a>
            </p>
          </div>
        </div>
      </div>

      <SuccessModal
        open={modalAberto}
        title="Solicitação enviada!"
        message="O doador vai receber seu pedido e entrará em contato pela plataforma para combinar a retirada."
        onClose={() => setModalAberto(false)}
      />
    </div>
  )
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start">
      <span className="mr-3 mt-0.5 shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-gray-500 mb-0.5">{label}</p>
        {children}
      </div>
    </div>
  )
}

function Passo({ n, titulo, texto, ativo = false }: { n: number; titulo: string; texto: string; ativo?: boolean }) {
  return (
    <div className="flex items-start">
      <div
        className={`h-7 w-7 rounded-full flex items-center justify-center ring-4 ring-white shrink-0 ${ativo ? 'bg-green-700' : 'bg-green-100'}`}
      >
        <span className={`text-xs font-bold ${ativo ? 'text-white' : 'text-green-700'}`}>{n}</span>
      </div>
      <div className="ml-3 mt-0.5">
        <h3 className="text-sm font-bold text-gray-900">{titulo}</h3>
        <p className="text-xs text-gray-500 mt-1 leading-relaxed">{texto}</p>
      </div>
    </div>
  )
}
