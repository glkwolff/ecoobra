import Navbar from './components/Navbar'
import Marketplace from './screens/Marketplace'
import MaterialDetail from './screens/MaterialDetail'
import PublishMaterial from './screens/PublishMaterial'
import ImpactDashboard from './screens/ImpactDashboard'
import { NavProvider, useNav } from './nav'

function Screens() {
  const { activeTab, selectedMaterial } = useNav()

  let content
  if (activeTab === 'Publicar sobra') {
    content = <PublishMaterial />
  } else if (activeTab === 'Impacto' || activeTab === 'Retiradas') {
    // "Retiradas" não tem tela própria no design — cai no painel.
    content = <ImpactDashboard />
  } else if (selectedMaterial) {
    content = <MaterialDetail material={selectedMaterial} />
  } else {
    content = <Marketplace />
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <Navbar />
      <main className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-6">{content}</main>
    </div>
  )
}

export default function App() {
  return (
    <NavProvider>
      <Screens />
    </NavProvider>
  )
}
