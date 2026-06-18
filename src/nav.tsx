import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Material, Tab } from './types'

interface NavState {
  activeTab: Tab
  selectedMaterial: Material | null
  setActiveTab: (tab: Tab) => void
  openMaterial: (material: Material) => void
  goBack: () => void
}

const NavContext = createContext<NavState | null>(null)

export function NavProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTabState] = useState<Tab>('Início')
  const [selectedMaterial, setSelectedMaterial] = useState<Material | null>(null)

  const setActiveTab = (tab: Tab) => {
    setActiveTabState(tab)
    if (tab !== 'Materiais') setSelectedMaterial(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const openMaterial = (material: Material) => {
    setSelectedMaterial(material)
    setActiveTabState('Materiais')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const goBack = () => {
    setSelectedMaterial(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <NavContext.Provider value={{ activeTab, selectedMaterial, setActiveTab, openMaterial, goBack }}>
      {children}
    </NavContext.Provider>
  )
}

export function useNav(): NavState {
  const ctx = useContext(NavContext)
  if (!ctx) throw new Error('useNav deve ser usado dentro de <NavProvider>')
  return ctx
}
