import { Download, ChevronDown, Leaf, DollarSign, Users } from 'lucide-react'
import KpiCard from '../components/KpiCard'
import StatusBadge from '../components/StatusBadge'
import MapPlaceholder from '../components/MapPlaceholder'
import EvolucaoChart from '../components/EvolucaoChart'
import Icon from '../components/Icon'
import { kpis, bolhasDistribuicao, beneficios, operacional } from '../data/impacto'
import { retiradasRecentes } from '../data/retiradas'
import { downloadCsv } from '../lib/csv'

export default function ImpactDashboard() {
  const exportar = () => {
    downloadCsv('ecoobra-relatorio-impacto.csv', [
      ['Indicador', 'Valor'],
      ...kpis.map((k) => [k.titulo, k.valor]),
      [],
      ['Retirada', 'Material', 'Local', 'Solicitada', 'Agendada', 'Status'],
      ...retiradasRecentes.map((r) => [r.id, r.material, r.local, r.solicitada, r.agendada, r.status]),
    ])
  }

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">Painel de impacto e retiradas</h1>
          <p className="text-sm text-gray-500">
            Acompanhe o impacto positivo gerado e gerencie as retiradas de materiais.
          </p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative">
            <select className="appearance-none bg-white border border-gray-300 rounded-lg pl-3 pr-9 py-2 shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-green-500 focus:border-green-500">
              <option>Últimos 6 meses</option>
              <option>Últimos 12 meses</option>
              <option>Este ano</option>
            </select>
            <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
          </div>
          <button
            onClick={exportar}
            className="flex items-center bg-white border border-gray-300 rounded-lg px-4 py-2 shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar relatório
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
        {kpis.map((k) => (
          <KpiCard key={k.titulo} icon={k.icon} cor={k.cor} valor={k.valor} titulo={k.titulo} sub={k.sub} />
        ))}
      </div>

      {/* Gráfico + mapa */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <h2 className="text-base font-bold text-gray-900">Evolução mensal de retiradas (kg)</h2>
          </div>
          <EvolucaoChart />
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h2 className="text-base font-bold text-gray-900 mb-4">Distribuição por bairros/cidades</h2>
          <MapPlaceholder className="flex-1 rounded-lg border border-gray-200 min-h-[220px]">
            {bolhasDistribuicao.map((b, i) => {
              const cor =
                b.valor >= 60 ? 'bg-green-700' : b.valor >= 30 ? 'bg-green-600' : b.valor >= 10 ? 'bg-green-500' : 'bg-green-400'
              const size = b.valor >= 60 ? 'w-10 h-10 text-sm' : b.valor >= 30 ? 'w-9 h-9 text-sm' : 'w-7 h-7 text-xs'
              return (
                <div
                  key={i}
                  className={`absolute ${cor} ${size} text-white rounded-full flex items-center justify-center font-bold shadow-md ring-4 ring-white/40`}
                  style={{ top: b.top, left: b.left }}
                >
                  {b.valor}
                </div>
              )
            })}
            <div className="absolute bottom-3 right-3 bg-white/95 p-3 rounded-lg shadow-sm border border-gray-200 text-xs">
              <p className="font-semibold text-gray-800 mb-2">Retiradas concluídas</p>
              <ul className="space-y-1.5">
                <LegItem cls="bg-green-700" label="60+" />
                <LegItem cls="bg-green-600" label="30 - 59" />
                <LegItem cls="bg-green-500" label="10 - 29" />
                <LegItem cls="bg-green-400" label="1 - 9" />
              </ul>
            </div>
            <p className="absolute bottom-2 left-2 text-[9px] text-gray-500 bg-white/70 px-1 rounded">
              Fonte: EcoObra • Dados dos últimos 6 meses
            </p>
          </MapPlaceholder>
        </div>
      </div>

      {/* Tabela + benefícios */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 mb-6">
        <div className="xl:col-span-7 bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col">
          <h2 className="text-base font-bold text-gray-900 mb-4">Retiradas recentes</h2>
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-100 text-[11px] uppercase tracking-wider text-gray-400 font-semibold">
                  <th className="pb-3 pr-4">ID</th>
                  <th className="pb-3 px-4">Material</th>
                  <th className="pb-3 px-4">Local</th>
                  <th className="pb-3 px-4 text-center">Data solicitada</th>
                  <th className="pb-3 px-4 text-center">Data agendada</th>
                  <th className="pb-3 pl-4">Status</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {retiradasRecentes.map((item) => (
                  <tr key={item.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50 transition-colors">
                    <td className="py-3 pr-4 font-medium text-gray-900 text-xs">{item.id}</td>
                    <td className="py-3 px-4 text-gray-600 text-xs">{item.material}</td>
                    <td className="py-3 px-4 text-gray-600 text-xs">{item.local}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs text-center">{item.solicitada}</td>
                    <td className="py-3 px-4 text-gray-500 text-xs text-center">{item.agendada}</td>
                    <td className="py-3 pl-4"><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="pt-4 mt-auto flex justify-center border-t border-gray-100">
            <button className="text-sm font-medium text-gray-700 border border-gray-300 rounded-lg px-4 py-2 hover:bg-gray-50 transition-colors">
              Ver todas as retiradas
            </button>
          </div>
        </div>

        <div className="xl:col-span-5 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-base font-bold text-gray-900 mb-5">Benefícios gerados</h2>
          <div className="grid grid-cols-3 gap-6">
            <BenefCol titulo="Ambiental" icon={<Leaf className="w-4 h-4 text-green-700" />} itens={beneficios.ambiental} tint="text-green-600" />
            <BenefCol titulo="Econômico" icon={<DollarSign className="w-4 h-4 text-amber-500" />} itens={beneficios.economico} tint="text-amber-500" />
            <BenefCol titulo="Social" icon={<Users className="w-4 h-4 text-blue-500" />} itens={beneficios.social} tint="text-blue-500" />
          </div>
        </div>
      </div>

      {/* Operacional */}
      <div className="mb-2">
        <h2 className="text-base font-bold text-gray-900 mb-4">Acompanhamento operacional</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {operacional.map((op) => (
            <div key={op.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
              <div className="w-10 h-10 shrink-0 text-green-700 bg-green-50 flex items-center justify-center rounded-xl">
                <Icon name={op.icon} className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-lg text-gray-900 flex items-baseline gap-1">
                  {op.valor}
                  {'unidade' in op && op.unidade && (
                    <span className="text-xs font-semibold text-green-700">{op.unidade}</span>
                  )}
                </div>
                <div className="text-[11px] text-gray-600 font-medium leading-tight">{op.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function LegItem({ cls, label }: { cls: string; label: string }) {
  return (
    <li className="flex items-center text-gray-600">
      <span className={`w-3 h-3 rounded-full mr-2 ${cls}`} /> {label}
    </li>
  )
}

function BenefCol({
  titulo, icon, itens, tint,
}: {
  titulo: string
  icon: React.ReactNode
  itens: readonly { icon: string; valor: string; label: string }[]
  tint: string
}) {
  return (
    <div className="space-y-6">
      <h3 className="text-sm font-bold text-gray-800 flex items-center gap-2 border-b border-gray-100 pb-2">
        {icon} {titulo}
      </h3>
      <div className="space-y-5">
        {itens.map((it, idx) => (
          <div key={idx}>
            <div className="flex items-center gap-2 mb-1">
              <Icon name={it.icon} className={`w-4 h-4 ${tint}`} />
              <span className="font-bold text-sm text-gray-900">{it.valor}</span>
            </div>
            <p className="text-[10px] text-gray-500 pl-6">{it.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
