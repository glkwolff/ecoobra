import { Bell, ChevronDown, PlusCircle } from 'lucide-react'
import Logo from './Logo'
import SafeImage from './SafeImage'
import { useNav } from '../nav'
import type { Tab } from '../types'

const TABS: Tab[] = ['Início', 'Materiais', 'Publicar sobra', 'Retiradas', 'Impacto']

export default function Navbar() {
  const { activeTab, setActiveTab } = useNav()

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <button
            className="flex items-center gap-2"
            onClick={() => setActiveTab('Início')}
          >
            <Logo className="w-9 h-9" />
            <div className="flex flex-col text-left">
              <span className="font-bold text-xl leading-tight text-gray-900">EcoObra</span>
              <span className="text-[10px] text-gray-500 leading-tight">
                Reaproveitamento de
                <br />
                materiais da construção civil
              </span>
            </div>
          </button>

          {/* Links centrais */}
          <div className="hidden md:flex space-x-8 h-full">
            {TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium h-full gap-1
                  ${
                    activeTab === tab
                      ? 'border-green-700 text-green-700'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
              >
                {tab}
                {tab === 'Publicar sobra' && <PlusCircle className="w-4 h-4 ml-1" />}
              </button>
            ))}
          </div>

          {/* Perfil e notificações */}
          <div className="flex items-center gap-4">
            <button className="text-gray-400 hover:text-gray-500 relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
            </button>
            <div className="flex items-center gap-2 cursor-pointer border-l pl-4 border-gray-200">
              <SafeImage
                className="h-8 w-8 rounded-full object-cover"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
                alt="Avatar da Ana"
              />
              <span className="text-sm font-medium text-gray-700 hidden sm:block">Olá, Ana</span>
              <ChevronDown className="w-4 h-4 text-gray-400" />
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
