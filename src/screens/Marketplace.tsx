import {
  Search, Eraser, Filter, MapPin, ChevronDown, ChevronLeft, ChevronRight, Leaf,
} from 'lucide-react'
import MaterialCard from '../components/MaterialCard'
import ImpactStat from '../components/ImpactStat'
import { materiais } from '../data/materiais'
import { useNav } from '../nav'

const CONDICOES = ['Novo', 'Seminovo', 'Usado - bom estado', 'Usado - necessita reparos']

export default function Marketplace() {
  const { openMaterial, setActiveTab } = useNav()

  return (
    <>
      {/* Barra de busca */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-green-500 focus:border-green-500 sm:text-sm shadow-sm"
            placeholder="O que procura? Ex.: tijolos, portas, telhas, tubos..."
          />
        </div>
        <div className="flex gap-3">
          <button className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2">
            <Search className="w-4 h-4" /> Buscar
          </button>
          <button className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-3 rounded-lg font-medium shadow-sm transition-colors flex items-center gap-2">
            <Eraser className="w-4 h-4" /> Limpar filtros
          </button>
        </div>
      </div>

      {/* Layout 3 colunas */}
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Filtros */}
        <aside className="w-full lg:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-900">Filtros</h2>
              <Filter className="w-5 h-5 text-green-700" />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Categoria</label>
              <div className="relative">
                <select className="block w-full pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border appearance-none">
                  <option>Todas as categorias</option>
                  <option>Alvenaria</option>
                  <option>Madeira</option>
                  <option>Hidráulica</option>
                  <option>Cobertura</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Condição</label>
              <div className="space-y-3">
                {CONDICOES.map((cond, idx) => (
                  <div key={idx} className="flex items-start">
                    <input
                      id={`cond-${idx}`}
                      type="checkbox"
                      className="focus:ring-green-500 h-4 w-4 text-green-600 border-gray-300 rounded mt-0.5"
                    />
                    <label htmlFor={`cond-${idx}`} className="ml-3 text-sm text-gray-600 cursor-pointer">
                      {cond}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Localização</label>
              <div className="relative">
                <input
                  type="text"
                  className="block w-full pl-3 pr-10 py-2 border border-gray-300 rounded-md focus:ring-green-500 focus:border-green-500 sm:text-sm"
                  placeholder="Digite um bairro ou cidade"
                />
                <MapPin className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Distância</label>
              <div className="text-sm text-gray-600 mb-2">Até 50 km</div>
              <div className="relative w-full h-2 bg-gray-200 rounded-full mb-2">
                <div className="absolute top-0 left-0 h-full bg-green-700 rounded-full w-1/2" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-green-700 rounded-full border-2 border-white shadow" />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>1 km</span>
                <span>100 km</span>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Quantidade mínima</label>
              <div className="relative">
                <select className="block w-full pl-3 pr-10 py-2 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border appearance-none">
                  <option>Qualquer quantidade</option>
                  <option>Mais de 10</option>
                  <option>Mais de 50</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            <button className="w-full bg-green-700 hover:bg-green-800 text-white py-2.5 rounded-lg font-medium shadow-sm transition-colors">
              Aplicar filtros
            </button>
          </div>
        </aside>

        {/* Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h1 className="text-xl font-bold text-gray-900">Materiais disponíveis</h1>
              <p className="text-sm text-gray-500">
                <span className="font-semibold text-green-700">156</span> resultados encontrados
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 hidden sm:block">Ordenar por</span>
              <div className="relative">
                <select className="block w-full pl-3 pr-8 py-1.5 text-sm border-gray-300 focus:outline-none focus:ring-green-500 focus:border-green-500 rounded-md border appearance-none bg-white font-medium text-gray-700">
                  <option>Mais recentes</option>
                  <option>Menor distância</option>
                </select>
                <ChevronDown className="absolute right-2 top-2 w-4 h-4 text-gray-500 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            {materiais.map((m) => (
              <MaterialCard key={m.id} material={m} onOpen={openMaterial} />
            ))}
          </div>

          {/* Paginação */}
          <div className="mt-8 flex items-center justify-between">
            <span className="text-sm text-gray-500">Mostrando 1-12 de 156</span>
            <div className="flex items-center space-x-1">
              <button className="p-1 rounded text-gray-400 hover:text-gray-600"><ChevronLeft className="w-5 h-5" /></button>
              <button className="px-3 py-1 rounded bg-green-700 text-white font-medium text-sm">1</button>
              {[2, 3, 4, 5].map((n) => (
                <button key={n} className="px-3 py-1 rounded text-gray-600 hover:bg-gray-100 font-medium text-sm">{n}</button>
              ))}
              <span className="px-1 text-gray-400">...</span>
              <button className="px-3 py-1 rounded text-gray-600 hover:bg-gray-100 font-medium text-sm">13</button>
              <button className="p-1 rounded text-gray-400 hover:text-gray-600"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </div>

        {/* Impacto */}
        <aside className="w-full lg:w-72 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
            <div className="flex items-center gap-2 mb-2">
              <Leaf className="w-6 h-6 text-green-700" />
              <h2 className="text-lg font-bold text-gray-900">Impacto EcoObra</h2>
            </div>
            <p className="text-sm text-gray-500 mb-8">Juntos gerando um futuro mais sustentável.</p>

            <div className="space-y-8">
              <ImpactStat icon="recycle" cor="green" valor="12.580" titulo="Materiais reaproveitados" sub="unidades disponíveis" />
              <ImpactStat icon="leaf" cor="blue" valor="245.760 kg" titulo="Kg desviados do descarte" sub="equivalente a 245,7 toneladas" />
              <ImpactStat icon="users" cor="orange" valor="3.842" titulo="Retiradas concluídas" sub="com impacto positivo" />
            </div>

            <button
              onClick={() => setActiveTab('Impacto')}
              className="w-full mt-8 bg-white border border-green-700 text-green-700 hover:bg-green-50 py-2.5 rounded-lg font-medium transition-colors"
            >
              Ver mais impacto
            </button>
          </div>
        </aside>
      </div>
    </>
  )
}
