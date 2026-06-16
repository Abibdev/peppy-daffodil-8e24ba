import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  Title, Tooltip, Legend,
} from 'chart.js'
import { Bar, Doughnut } from 'react-chartjs-2'
import { Briefcase, Users, DollarSign, CheckCircle, Clock, AlertCircle } from 'lucide-react'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend)

export const Route = createFileRoute('/')({ component: Dashboard })

const SECTOR_LABELS: Record<string, string> = {
  energie: 'Énergie', agriculture: 'Agriculture', elevage: 'Élevage',
  sante: 'Santé', education: 'Éducation', emploi: 'Emploi',
  hydraulique: 'Hydraulique', environnement: 'Environnement', justice: 'Justice',
}
const SECTOR_COLORS: Record<string, string> = {
  energie: '#f59e0b', agriculture: '#10b981', elevage: '#84cc16',
  sante: '#ef4444', education: '#3b82f6', emploi: '#8b5cf6',
  hydraulique: '#06b6d4', environnement: '#14b8a6', justice: '#f97316',
}

function StatCard({ icon: Icon, label, value, sub, color }: { icon: any, label: string, value: string, sub?: string, color: string }) {
  return (
    <div className="bg-white rounded-xl shadow-sm p-5 flex items-center gap-4">
      <div className={`${color} p-3 rounded-lg`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <div>
        <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
        {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
      </div>
    </div>
  )
}

function Dashboard() {
  const [stats, setStats] = useState<any>(null)
  const [projects, setProjects] = useState<any[]>([])
  const [seeded, setSeeded] = useState(false)

  useEffect(() => {
    fetch('/api/seed', { method: 'POST' })
      .then(() => setSeeded(true))
      .catch(() => setSeeded(true))
  }, [])

  useEffect(() => {
    if (!seeded) return
    fetch('/api/stats').then(r => r.json()).then(setStats)
    fetch('/api/projects').then(r => r.json()).then(setProjects)
  }, [seeded])

  const recentProjects = projects.slice(0, 5)

  const sectorChartData = stats ? {
    labels: Object.keys(stats.bySector).map(k => SECTOR_LABELS[k] || k),
    datasets: [{
      label: 'Projets par secteur',
      data: Object.values(stats.bySector).map((v: any) => v.count),
      backgroundColor: Object.keys(stats.bySector).map(k => SECTOR_COLORS[k] || '#6b7280'),
      borderRadius: 4,
    }],
  } : null

  const statusChartData = stats ? {
    labels: ['En cours', 'Terminé', 'Planifié'],
    datasets: [{
      data: [
        stats.byStatus['en_cours'] || 0,
        stats.byStatus['termine'] || 0,
        stats.byStatus['planifie'] || 0,
      ],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b'],
      borderWidth: 0,
    }],
  } : null

  const fmt = (n: number) => n >= 1000000
    ? `${(n / 1000000).toFixed(1)}M`
    : n >= 1000 ? `${(n / 1000).toFixed(0)}K` : n.toString()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="bg-gradient-to-r from-[#1a3c5e] to-[#2563eb] rounded-2xl p-6 mb-8 text-white">
        <h1 className="text-2xl font-bold mb-1">Système d'Information Géographique du Hodh El Chargui</h1>
        <p className="text-blue-200 text-sm">Suivi et coordination des projets de développement — Mauritanie</p>
        {!stats && <p className="text-blue-300 text-xs mt-2 animate-pulse">Chargement des données...</p>}
      </div>

      {/* Stats */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard icon={Briefcase} label="Projets total" value={stats.totalProjects.toString()} color="bg-blue-500" />
          <StatCard icon={Users} label="Bénéficiaires" value={fmt(stats.totalBeneficiaries)} sub="personnes ciblées" color="bg-emerald-500" />
          <StatCard icon={DollarSign} label="Budget total" value={`${fmt(stats.totalBudget)} USD`} sub={`${fmt(stats.totalSpent)} USD dépensé`} color="bg-amber-500" />
          <StatCard icon={CheckCircle} label="Projets terminés" value={(stats.byStatus['termine'] || 0).toString()} sub={`${stats.byStatus['en_cours'] || 0} en cours`} color="bg-violet-500" />
        </div>
      )}

      {/* Charts */}
      {stats && sectorChartData && statusChartData && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Projets par secteur</h2>
            <Bar
              data={sectorChartData}
              options={{
                responsive: true,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } },
              }}
            />
          </div>
          <div className="bg-white rounded-xl shadow-sm p-5">
            <h2 className="font-semibold text-gray-800 mb-4">Statut des projets</h2>
            <Doughnut
              data={statusChartData}
              options={{ responsive: true, plugins: { legend: { position: 'bottom' } } }}
            />
          </div>
        </div>
      )}

      {/* Budget by sector */}
      {stats && (
        <div className="bg-white rounded-xl shadow-sm p-5 mb-8">
          <h2 className="font-semibold text-gray-800 mb-4">Budget par secteur (USD)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-2 px-3 text-gray-600 font-medium">Secteur</th>
                  <th className="text-right py-2 px-3 text-gray-600 font-medium">Projets</th>
                  <th className="text-right py-2 px-3 text-gray-600 font-medium">Budget</th>
                  <th className="text-right py-2 px-3 text-gray-600 font-medium">Bénéficiaires</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {Object.entries(stats.bySector).map(([sector, data]: [string, any]) => (
                  <tr key={sector} className="hover:bg-gray-50">
                    <td className="py-2 px-3">
                      <span className="inline-flex items-center gap-2">
                        <span className="w-3 h-3 rounded-full" style={{ background: SECTOR_COLORS[sector] || '#6b7280' }} />
                        {SECTOR_LABELS[sector] || sector}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-right">{data.count}</td>
                    <td className="py-2 px-3 text-right font-medium">{fmt(data.budget)} USD</td>
                    <td className="py-2 px-3 text-right">{fmt(data.beneficiaries)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Recent projects */}
      {recentProjects.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm p-5">
          <h2 className="font-semibold text-gray-800 mb-4">Projets récents</h2>
          <div className="space-y-3">
            {recentProjects.map((p: any) => (
              <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-800 text-sm">{p.name}</p>
                  <p className="text-xs text-gray-500">{p.department} · {SECTOR_LABELS[p.sector] || p.sector}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  p.status === 'termine' ? 'bg-emerald-100 text-emerald-700' :
                  p.status === 'en_cours' ? 'bg-blue-100 text-blue-700' :
                  'bg-amber-100 text-amber-700'
                }`}>
                  {p.status === 'termine' ? 'Terminé' : p.status === 'en_cours' ? 'En cours' : 'Planifié'}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
