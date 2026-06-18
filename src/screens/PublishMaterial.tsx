import { useRef, useState } from 'react'
import {
  Box, MapPin, Camera, UploadCloud, User, Clock, ChevronDown, Eye, ShieldCheck,
  Check, Bookmark, Send, Heart, Truck, X,
} from 'lucide-react'
import SafeImage from '../components/SafeImage'
import ConditionBadge from '../components/ConditionBadge'
import SuccessModal from '../components/SuccessModal'
import { useNav } from '../nav'
import type { Condicao } from '../types'

const REGRAS = [
  'Publique apenas materiais reutilizáveis e seguros.',
  'Materiais devem estar limpos, estáveis e em condições adequadas de uso.',
  'Resíduos perigosos, contaminados ou com risco à saúde não são permitidos.',
  'Informações verdadeiras geram confiança e mais impacto positivo.',
]

const FOTOS_DEMO = [
  'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1510006764491-9cbcd6c0cead?auto=format&fit=crop&q=80&w=200',
  'https://images.unsplash.com/photo-1506807604313-050dd02720b0?auto=format&fit=crop&q=80&w=200',
]

export default function PublishMaterial() {
  const { setActiveTab } = useNav()
  const [titulo, setTitulo] = useState('')
  const [condicao, setCondicao] = useState<Condicao>('Bom estado')
  const [quantidade, setQuantidade] = useState('')
  const [cidade, setCidade] = useState('')
  const [descricao, setDescricao] = useState('')
  const [fotos, setFotos] = useState<string[]>(FOTOS_DEMO)
  const [modalAberto, setModalAberto] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const adicionarFotos = (files: FileList | null) => {
    if (!files) return
    const novas = Array.from(files).map((f) => URL.createObjectURL(f))
    setFotos((prev) => [...prev, ...novas].slice(0, 8))
  }

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-1">Publicar sobra de material</h1>
        <p className="text-sm text-gray-500">
          Preencha as informações abaixo para disponibilizar seu material para reaproveitamento.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Formulário */}
        <div className="flex-1 bg-white rounded-xl shadow-sm border border-gray-100 p-6 lg:p-8 space-y-10">
          {/* 1. Informações */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 flex items-center mb-5">
              <Box className="w-5 h-5 text-green-700 mr-2" /> 1. Informações do material
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <Field className="md:col-span-2" label="Título do material">
                <input
                  type="text"
                  value={titulo}
                  onChange={(e) => setTitulo(e.target.value)}
                  placeholder="Ex.: Tijolos cerâmicos de demolição"
                  className={inputCls}
                />
              </Field>
              <Field label="Categoria">
                <SelectShell>
                  <select className={selectCls}>
                    <option>Selecione uma categoria</option>
                    <option>Alvenaria</option>
                    <option>Madeira</option>
                    <option>Hidráulica</option>
                    <option>Cobertura</option>
                  </select>
                </SelectShell>
              </Field>
              <Field label="Condição">
                <SelectShell>
                  <select
                    value={condicao}
                    onChange={(e) => setCondicao(e.target.value as Condicao)}
                    className={selectCls}
                  >
                    <option>Novo</option>
                    <option>Bom estado</option>
                    <option>Seminovo</option>
                    <option>Usado - bom estado</option>
                    <option>Usado - necessita reparos</option>
                  </select>
                </SelectShell>
              </Field>
              <Field className="md:col-span-2" label="Quantidade">
                <input
                  type="text"
                  value={quantidade}
                  onChange={(e) => setQuantidade(e.target.value)}
                  placeholder="Ex.: 120 un."
                  className={inputCls}
                />
              </Field>
              <Field className="md:col-span-2" label="Unidade">
                <SelectShell>
                  <select className={selectCls}>
                    <option>Selecione a unidade</option>
                    <option>Unidades (un.)</option>
                    <option>Metros quadrados (m²)</option>
                    <option>Metros cúbicos (m³)</option>
                    <option>Quilos (kg)</option>
                  </select>
                </SelectShell>
              </Field>
              <Field className="col-span-full" label="Descrição">
                <textarea
                  rows={4}
                  value={descricao}
                  maxLength={500}
                  onChange={(e) => setDescricao(e.target.value)}
                  placeholder="Descreva o estado do material, dimensões, características e observações importantes."
                  className={`${inputCls} resize-none`}
                />
                <div className="text-right mt-1 text-xs text-gray-400">{descricao.length}/500</div>
              </Field>
            </div>
          </section>

          {/* 2. Localização */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 flex items-center mb-5">
              <MapPin className="w-5 h-5 text-green-700 mr-2" /> 2. Localização e retirada
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              <Field className="md:col-span-2" label="Endereço">
                <input type="text" placeholder="Digite o endereço completo" className={inputCls} />
              </Field>
              <Field label="Bairro">
                <input type="text" placeholder="Ex.: Centro" className={inputCls} />
              </Field>
              <Field label="Cidade / UF">
                <input
                  type="text"
                  value={cidade}
                  onChange={(e) => setCidade(e.target.value)}
                  placeholder="Ex.: Curitiba / PR"
                  className={inputCls}
                />
              </Field>
              <Field className="md:col-span-2" label="Disponibilidade para retirada">
                <SelectShell>
                  <select className={selectCls}>
                    <option>Selecione a disponibilidade</option>
                    <option>Imediata</option>
                    <option>A combinar</option>
                  </select>
                </SelectShell>
              </Field>
              <div className="md:col-span-2 flex items-center pt-7">
                <Clock className="w-5 h-5 text-gray-400 mr-2 shrink-0" />
                <p className="text-xs text-gray-500 leading-tight">
                  Informe quando o material estará disponível para retirada.
                </p>
              </div>
            </div>
          </section>

          {/* 3. Fotos */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 flex items-center mb-1">
              <Camera className="w-5 h-5 text-green-700 mr-2" /> 3. Fotos do material
            </h2>
            <p className="text-xs text-gray-500 mb-5 pl-7">
              Adicione fotos reais do material para aumentar a confiança e o interesse.
            </p>

            <input
              ref={fileRef}
              type="file"
              accept="image/png,image/jpeg"
              multiple
              className="hidden"
              onChange={(e) => adicionarFotos(e.target.files)}
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full border-2 border-dashed border-green-300 bg-green-50/50 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:bg-green-50 transition-colors mb-5"
            >
              <UploadCloud className="w-8 h-8 text-green-600 mb-2" />
              <p className="text-sm font-semibold text-green-700 mb-1">
                Clique para enviar <span className="text-gray-500 font-normal">ou arraste as imagens aqui</span>
              </p>
              <p className="text-xs text-gray-400">Formatos: JPG, PNG • Máx. 10 MB por imagem • Até 8 fotos</p>
            </button>

            <div className="flex gap-3 overflow-x-auto pb-2">
              {fotos.map((img, idx) => (
                <div key={idx} className="relative w-20 h-20 rounded-md overflow-hidden flex-shrink-0 group">
                  <SafeImage src={img} alt={`Foto ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    onClick={() => setFotos((prev) => prev.filter((_, i) => i !== idx))}
                    className="absolute top-1 right-1 w-5 h-5 bg-black/60 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
              {fotos.length < 8 && (
                <button
                  onClick={() => fileRef.current?.click()}
                  className="w-20 h-20 rounded-md border border-dashed border-gray-300 flex items-center justify-center text-gray-400 hover:text-green-600 hover:border-green-400 hover:bg-green-50 flex-shrink-0 transition-colors"
                >
                  <UploadCloud className="w-6 h-6" />
                </button>
              )}
            </div>
          </section>

          {/* 4. Contato */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 flex items-center mb-5">
              <User className="w-5 h-5 text-green-700 mr-2" /> 4. Contato do doador
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-4">
              <Field label="Nome">
                <input type="text" defaultValue="Ana Silva" className={inputCls} />
              </Field>
              <Field label="Telefone / WhatsApp">
                <input type="text" defaultValue="(41) 99999-9999" className={inputCls} />
              </Field>
              <Field label="E-mail">
                <input type="email" defaultValue="ana@email.com" className={inputCls} />
              </Field>
            </div>
            <div className="flex items-start bg-gray-50 rounded-md p-3">
              <Check className="w-4 h-4 text-gray-400 mr-2 shrink-0 mt-0.5" />
              <p className="text-xs text-gray-500">
                Seus dados de contato serão exibidos apenas para pessoas interessadas após o contato
                inicial pela plataforma.
              </p>
            </div>
          </section>

          <div className="pt-4">
            <button className="flex items-center text-sm font-semibold text-gray-700 border border-gray-300 bg-white hover:bg-gray-50 px-5 py-2.5 rounded-lg transition-colors">
              <Bookmark className="w-4 h-4 mr-2" />
              Salvar rascunho
            </button>
          </div>
        </div>

        {/* Preview + regras */}
        <aside className="w-full lg:w-[400px] flex-shrink-0 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <h2 className="text-base font-bold text-gray-900 flex items-center mb-1">
              <Eye className="w-5 h-5 text-green-700 mr-2" /> Prévia do anúncio
            </h2>
            <p className="text-xs text-gray-500 mb-5">Veja como seu material será exibido na plataforma.</p>

            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
              <div className="relative h-48 w-full bg-gray-200">
                <SafeImage src={fotos[0] ?? FOTOS_DEMO[0]} alt="Prévia" className="w-full h-full object-cover" />
                <button className="absolute top-3 right-3 p-1.5 bg-white rounded-full text-gray-400 hover:text-red-500 shadow-sm transition-colors">
                  <Heart className="w-4 h-4" />
                </button>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h3 className="font-bold text-gray-900 mb-2 truncate">
                  {titulo || 'Tijolos cerâmicos de demolição'}
                </h3>
                <div className="flex items-center mb-4">
                  <ConditionBadge condicao={condicao} />
                </div>
                <div className="flex flex-wrap text-xs text-gray-500 gap-4 mb-4">
                  <div className="flex items-center"><Box className="w-3.5 h-3.5 mr-1" /> {quantidade || '120 un.'}</div>
                  <div className="flex items-center"><MapPin className="w-3.5 h-3.5 mr-1" /> {cidade || 'Curitiba, PR'}</div>
                  <div className="flex items-center"><Truck className="w-3.5 h-3.5 mr-1" /> Retirada disp.</div>
                </div>
                <p className="text-xs text-gray-600 line-clamp-2 mb-5">
                  {descricao ||
                    'Tijolos cerâmicos inteiros, sem trincas, ideais para reaproveitamento em novas construções ou reformas.'}
                </p>
                <button className="w-full text-sm font-medium text-green-700 border border-green-700 rounded px-3 py-2 hover:bg-green-50 transition-colors mt-auto">
                  Ver detalhes
                </button>
              </div>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h2 className="text-base font-bold text-gray-900 flex items-center mb-4">
              <ShieldCheck className="w-5 h-5 text-green-700 mr-2" /> Regras e boas práticas
            </h2>
            <ul className="space-y-3 mb-5">
              {REGRAS.map((rule, idx) => (
                <li key={idx} className="flex items-start text-xs text-gray-700 leading-relaxed">
                  <Check className="w-4 h-4 text-green-600 mr-2 shrink-0 mt-0.5" />
                  {rule}
                </li>
              ))}
            </ul>
            <p className="text-xs text-gray-600 pt-4 border-t border-green-200/50">
              Dúvidas? Consulte nossas{' '}
              <a href="#" className="font-semibold text-green-700 hover:underline">diretrizes completas</a>.
            </p>
          </div>

          <button
            onClick={() => setModalAberto(true)}
            className="w-full bg-green-700 hover:bg-green-800 text-white py-4 rounded-lg font-bold shadow-sm transition-colors flex items-center justify-center gap-2 text-lg"
          >
            <Send className="w-5 h-5" />
            Publicar material
          </button>
        </aside>
      </div>

      <SuccessModal
        open={modalAberto}
        title="Material publicado!"
        message="Seu anúncio já está disponível no marketplace para quem busca reaproveitar."
        onClose={() => {
          setModalAberto(false)
          setActiveTab('Início')
        }}
      />
    </div>
  )
}

const inputCls =
  'block w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 text-sm'
const selectCls =
  'block w-full pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border appearance-none bg-white text-gray-700'

function Field({ label, children, className = '' }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-sm font-semibold text-gray-700 mb-1.5">
        {label} <span className="text-red-500">*</span>
      </label>
      {children}
    </div>
  )
}

function SelectShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative">
      {children}
      <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  )
}
