
import DashboardCards from '../components/DashboardCards'
import UploadArea from '../components/UploadArea'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">Sistema de Remessas Contábeis</h1>
      <DashboardCards />
      <div className="mt-8">
        <UploadArea />
      </div>
    </main>
  )
}
